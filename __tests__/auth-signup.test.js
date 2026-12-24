import { describe, it, expect, vi, beforeEach } from 'vitest';
import signupHandler, { SIGNUP_EMAIL_COOLDOWN_MS, SIGNUP_TOKEN_TTL_MS } from '../api/auth/auth-signup.js';
import { hashResetToken } from '../api/auth/reset-token.js';
import { User } from '../models/user.js';
import { SignupRequest } from '../models/signupRequest.js';
import GCNotifyService from '../services/GCNotifyService.js';
import { SettingsService } from '../services/SettingsService.js';

vi.mock('../models/user.js', () => {
    const UserMock = vi.fn();
    UserMock.exists = vi.fn();
    return { User: UserMock };
});

vi.mock('../models/signupRequest.js', () => ({
    SignupRequest: {
        findOneAndUpdate: vi.fn(),
        updateOne: vi.fn().mockResolvedValue({}),
    }
}));

vi.mock('../api/db/db-connect.js', () => ({
    default: vi.fn().mockResolvedValue(true)
}));

vi.mock('../services/GCNotifyService.js', () => ({
    default: { sendEmail: vi.fn().mockResolvedValue({ success: true }) }
}));

const SETTINGS = {
    'site.baseUrl': 'https://ai-answers.example',
    'notify.signupTemplateId': 'verify-template',
    'notify.signupExistsTemplateId': 'exists-template',
};
vi.mock('../services/SettingsService.js', () => ({
    SettingsService: { get: vi.fn() }
}));

const makeRes = () => ({ status: vi.fn().mockReturnThis(), json: vi.fn() });
const makeReq = (body) => ({ body, login: vi.fn((user, cb) => cb(null)) });
const duplicateKeyError = () => Object.assign(new Error('E11000 duplicate key'), { code: 11000 });

const LINK_EN = /^https:\/\/ai-answers\.example\/en\/register-complete\?code=([A-Za-z0-9_-]{43})$/;
const LINK_FR = /^https:\/\/ai-answers\.example\/fr\/finaliser-inscription\?code=([A-Za-z0-9_-]{43})$/;

const SENT_BODY = {
    success: true,
    message: 'If this address can be used, we sent it an email with the next step.'
};

describe('auth-signup (step 1: email the address)', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        SettingsService.get.mockImplementation((key) => SETTINGS[key] ?? null);
        User.exists.mockResolvedValue(null);
        SignupRequest.findOneAndUpdate.mockResolvedValue({ _id: 'request-id' });
    });

    it('emails a sign-up link to a new address and stores only the hash of its token', async () => {
        const res = makeRes();
        const before = Date.now();
        await signupHandler(makeReq({ email: '  New.Person@Example.COM ' }), res);

        const [filter, claim, options] = SignupRequest.findOneAndUpdate.mock.calls[0];
        expect(filter.email).toBe('new.person@example.com');
        expect(options).toMatchObject({ upsert: true });
        expect(claim.$set).not.toHaveProperty('tokenHash');

        const sent = GCNotifyService.sendEmail.mock.calls[0][0];
        expect(sent).toMatchObject({ email: 'new.person@example.com', templateId: 'verify-template' });
        const token = sent.personalisation.link_en.match(LINK_EN)[1];
        expect(sent.personalisation.link_fr.match(LINK_FR)[1]).toBe(token);

        // The token is stored after the send, only while the slot is still ours.
        const [storeFilter, update] = SignupRequest.updateOne.mock.calls[0];
        expect(storeFilter).toMatchObject({ _id: 'request-id', lastSentAt: claim.$set.lastSentAt });
        expect(update.$set.tokenHash).toBe(hashResetToken(token));
        expect(update.$set.tokenHash).not.toContain(token);
        expect(update.$set.expiresAt.getTime()).toBeGreaterThanOrEqual(before + SIGNUP_TOKEN_TTL_MS);

        expect(res.status).toHaveBeenCalledWith(202);
        expect(res.json).toHaveBeenCalledWith(SENT_BODY);
    });

    it('creates no account and no session', async () => {
        const req = makeReq({ email: 'new@example.com' });
        await signupHandler(req, makeRes());

        expect(User).not.toHaveBeenCalled();
        expect(req.login).not.toHaveBeenCalled();
    });

    it('sends an existing account a notice, with no link, and gives the same response', async () => {
        User.exists.mockResolvedValue({ _id: 'existing' });
        const res = makeRes();
        await signupHandler(makeReq({ email: 'exists@example.com' }), res);

        const update = SignupRequest.findOneAndUpdate.mock.calls[0][1];
        expect(update.$set).not.toHaveProperty('tokenHash');
        expect(update.$unset).toEqual({ tokenHash: '', expiresAt: '' });

        const sent = GCNotifyService.sendEmail.mock.calls[0][0];
        expect(sent.templateId).toBe('exists-template');
        expect(sent.personalisation).toEqual({
            signin_link_en: 'https://ai-answers.example/en/signin',
            signin_link_fr: 'https://ai-answers.example/fr/se-connecter',
            reset_link_en: 'https://ai-answers.example/en/reset-request',
            reset_link_fr: 'https://ai-answers.example/fr/reinitialisation',
        });

        expect(res.status).toHaveBeenCalledWith(202);
        expect(res.json).toHaveBeenCalledWith(SENT_BODY);
    });

    it('only claims the send slot once the cooldown is over', async () => {
        const before = Date.now();
        await signupHandler(makeReq({ email: 'new@example.com' }), makeRes());

        const filter = SignupRequest.findOneAndUpdate.mock.calls[0][0];
        expect(filter.lastSentAt.$lte.getTime()).toBeGreaterThanOrEqual(before - SIGNUP_EMAIL_COOLDOWN_MS);
        expect(filter.lastSentAt.$lte.getTime()).toBeLessThanOrEqual(Date.now() - SIGNUP_EMAIL_COOLDOWN_MS);
    });

    it('sends nothing inside the cooldown, with the same response', async () => {
        SignupRequest.findOneAndUpdate.mockRejectedValue(duplicateKeyError());
        const res = makeRes();
        await signupHandler(makeReq({ email: 'new@example.com' }), res);

        expect(GCNotifyService.sendEmail).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(202);
        expect(res.json).toHaveBeenCalledWith(SENT_BODY);
    });

    it('gives the slot back and keeps the earlier link working when the email fails to send', async () => {
        GCNotifyService.sendEmail.mockRejectedValueOnce(new Error('notify down'));
        const res = makeRes();
        await signupHandler(makeReq({ email: 'new@example.com' }), res);

        // The only write after the claim is the slot coming back: no new
        // token, so the earlier link's hash is still stored.
        expect(SignupRequest.updateOne).toHaveBeenCalledTimes(1);
        const [filter, update] = SignupRequest.updateOne.mock.calls[0];
        expect(filter._id).toBe('request-id');
        expect(filter.lastSentAt).toBeInstanceOf(Date);
        expect(update).toEqual({ $set: { lastSentAt: new Date(0) } });
        expect(res.status).toHaveBeenCalledWith(500);
    });

    it.each([
        ['missing', undefined],
        ['no @', 'account'],
        ['no domain dot', 'account@account'],
        ['spaces', 'a b@example.com'],
        ['too long', `${'a'.repeat(250)}@example.com`],
        ['not a string', ['a@example.com']],
    ])('refuses an invalid email (%s) with a code, without touching the database', async (_label, email) => {
        const res = makeRes();
        await signupHandler(makeReq({ email }), res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ code: 'INVALID_EMAIL' }));
        expect(User.exists).not.toHaveBeenCalled();
        expect(SignupRequest.findOneAndUpdate).not.toHaveBeenCalled();
    });

    it.each(['notify.signupTemplateId', 'notify.signupExistsTemplateId'])(
        'returns 500 without storing anything when %s is not set',
        async (missingKey) => {
            SettingsService.get.mockImplementation((key) => (key === missingKey ? null : SETTINGS[key] ?? null));
            const res = makeRes();
            await signupHandler(makeReq({ email: 'new@example.com' }), res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(SignupRequest.findOneAndUpdate).not.toHaveBeenCalled();
            expect(GCNotifyService.sendEmail).not.toHaveBeenCalled();
        }
    );
});
