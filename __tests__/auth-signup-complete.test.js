import { describe, it, expect, vi, beforeEach } from 'vitest';
import signupCompleteHandler from '../api/auth/auth-signup-complete.js';
import { hashResetToken } from '../api/auth/reset-token.js';
import { User } from '../models/user.js';
import { SignupRequest } from '../models/signupRequest.js';

vi.mock('../models/user.js', () => {
    const UserMock = vi.fn();
    UserMock.exists = vi.fn();
    return { User: UserMock };
});

const findOneRead = vi.fn();
vi.mock('../models/signupRequest.js', () => ({
    SignupRequest: {
        findOne: vi.fn(() => ({ read: findOneRead })),
        deleteOne: vi.fn().mockResolvedValue({}),
    }
}));

vi.mock('../api/db/db-connect.js', () => ({
    default: vi.fn().mockResolvedValue(true)
}));

const makeRes = () => ({ status: vi.fn().mockReturnThis(), json: vi.fn() });
const makeReq = (body) => ({ body, login: vi.fn((user, cb) => cb(null)) });
const duplicateKeyError = () => Object.assign(new Error('E11000 duplicate key'), { code: 11000 });

// `saveFor(data)` decides what each constructed user's save() does.
// A `function`, not an arrow: the handler calls `new User(...)`, and
// Vitest 4 can't construct an arrow-function mock.
const mockNewUser = (saveFor = () => Promise.resolve(true)) => {
    User.mockImplementation(function (data) {
        return { ...data, _id: 'new-id', save: vi.fn(() => saveFor(data)) };
    });
};

const TOKEN = 'a'.repeat(43);
const REQUEST = { _id: 'request-id', email: 'new@example.com' };

describe('auth-signup-complete (step 2: choose a password)', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        findOneRead.mockResolvedValue(REQUEST);
        // Not the first user unless a test says so
        User.exists.mockResolvedValue({ _id: 'older-id' });
        mockNewUser();
    });

    it('finds the request by the hash of the token, unexpired, from the primary', async () => {
        const before = Date.now();
        await signupCompleteHandler(makeReq({ code: TOKEN, password: 'password123' }), makeRes());

        const filter = SignupRequest.findOne.mock.calls[0][0];
        expect(filter.tokenHash).toBe(hashResetToken(TOKEN));
        expect(filter.expiresAt.$gt.getTime()).toBeGreaterThanOrEqual(before);
        expect(findOneRead).toHaveBeenCalledWith('primary');
    });

    it('creates an inactive partner for the address in the request, uses up the link, and does not log in', async () => {
        const req = makeReq({ code: TOKEN, password: 'password123' });
        const res = makeRes();
        await signupCompleteHandler(req, res);

        expect(User).toHaveBeenCalledTimes(1);
        expect(User.mock.calls[0][0]).toMatchObject({
            email: 'new@example.com', password: 'password123', role: 'partner', active: false
        });
        expect(User.mock.calls[0][0]).not.toHaveProperty('isFirstAdmin');
        expect(SignupRequest.deleteOne).toHaveBeenCalledWith({ _id: 'request-id', tokenHash: hashResetToken(TOKEN) });
        // Logging in would put passport.user on the session and move the
        // caller to the signed-in rate-limit bucket.
        expect(req.login).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
            user: expect.objectContaining({ role: 'partner', active: false })
        }));
    });

    it('takes the address only from the request, never from the body', async () => {
        await signupCompleteHandler(makeReq({ code: TOKEN, password: 'password123', email: 'other@example.com' }), makeRes());

        expect(User.mock.calls[0][0].email).toBe('new@example.com');
    });

    it('creates the first user as an active admin in one write and logs them in', async () => {
        User.exists.mockResolvedValue(null);
        const req = makeReq({ code: TOKEN, password: 'password123' });
        const res = makeRes();
        await signupCompleteHandler(req, res);

        expect(User).toHaveBeenCalledTimes(1);
        expect(User.mock.calls[0][0]).toMatchObject({ role: 'admin', active: true, isFirstAdmin: true });
        expect(req.login).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(201);
    });

    it('saves the loser of a first-admin race as an inactive partner', async () => {
        // Both sign-ups found the database empty; the other one claimed isFirstAdmin.
        User.exists.mockResolvedValue(null);
        mockNewUser((data) => (data.isFirstAdmin ? Promise.reject(duplicateKeyError()) : Promise.resolve(true)));
        const req = makeReq({ code: TOKEN, password: 'password123' });
        const res = makeRes();
        await signupCompleteHandler(req, res);

        expect(User).toHaveBeenCalledTimes(2);
        expect(User.mock.calls[1][0]).toMatchObject({ role: 'partner', active: false });
        expect(User.mock.calls[1][0]).not.toHaveProperty('isFirstAdmin');
        expect(req.login).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(201);
    });

    it('refuses the link when the address already has an account, and uses it up', async () => {
        mockNewUser(() => Promise.reject(duplicateKeyError()));
        const res = makeRes();
        await signupCompleteHandler(makeReq({ code: TOKEN, password: 'password123' }), res);

        expect(SignupRequest.deleteOne).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ code: 'SIGNUP_INVALID_LINK' }));
    });

    it('refuses the link when an empty-database sign-up collides on the email both times', async () => {
        User.exists.mockResolvedValue(null);
        mockNewUser(() => Promise.reject(duplicateKeyError()));
        const res = makeRes();
        await signupCompleteHandler(makeReq({ code: TOKEN, password: 'password123' }), res);

        expect(User).toHaveBeenCalledTimes(2);
        expect(res.status).toHaveBeenCalledWith(401);
    });

    it('refuses an unknown, used or expired token without creating anything', async () => {
        findOneRead.mockResolvedValue(null);
        const res = makeRes();
        await signupCompleteHandler(makeReq({ code: TOKEN, password: 'password123' }), res);

        expect(User).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ code: 'SIGNUP_INVALID_LINK' }));
    });

    it.each([undefined, '', 'undefined', 'null'])('refuses a link missing its code (%s)', async (code) => {
        const res = makeRes();
        await signupCompleteHandler(makeReq({ code, password: 'password123' }), res);

        expect(SignupRequest.findOne).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ code: 'SIGNUP_INVALID_LINK' }));
    });

    it.each([
        ['too short', 'short'],
        ['not a string', 12345678],
        ['missing', undefined],
    ])('refuses a password that breaks the rule (%s) and leaves the link usable', async (_label, password) => {
        const res = makeRes();
        await signupCompleteHandler(makeReq({ code: TOKEN, password }), res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ code: 'PASSWORD_RULE' }));
        expect(SignupRequest.findOne).not.toHaveBeenCalled();
        expect(SignupRequest.deleteOne).not.toHaveBeenCalled();
    });

    it('returns 500 for a save error that is not a duplicate key, and leaves the link usable', async () => {
        mockNewUser(() => Promise.reject(new Error('connection lost')));
        const res = makeRes();
        await signupCompleteHandler(makeReq({ code: TOKEN, password: 'password123' }), res);

        expect(SignupRequest.deleteOne).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(500);
    });
});
