// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { render, cleanup, act } from '@testing-library/react';
import ChatAppContainer from '../ChatAppContainer';
import { ChatWorkflowService } from '../../../services/ChatWorkflowService';

vi.mock('../../../hooks/usePageParam', () => ({
    usePageContext: vi.fn(() => ({ url: '', department: '' })),
    DEPARTMENT_MAPPINGS: {}
}));
vi.mock('../../RoleBasedUI.js', () => ({ useHasAnyRole: vi.fn(() => false) }));
vi.mock('../../../hooks/useTranslations', () => ({
    useTranslations: vi.fn(() => ({ t: (k) => k })),
}));
vi.mock('../../../services/DataStoreService', () => ({ default: { getPublicSetting: vi.fn(() => Promise.resolve('azure')) } }));
vi.mock('../../../services/SessionService', () => ({ default: { getChatId: vi.fn(() => Promise.resolve('abc')) } }));
vi.mock('../../../services/AuthService', () => ({ default: { isAuthenticated: vi.fn(() => Promise.resolve(false)), getUserId: vi.fn(() => null) } }));
vi.mock('../../../services/ChatWorkflowService', () => ({
    ChatWorkflowService: { processResponse: vi.fn() },
    RedactionError: class { },
    ShortQueryValidation: class { },
    ChatRunInProgressError: class { }
}));

let latestProps = null;
vi.mock('../ChatInterface', () => ({
    default: (props) => {
        latestProps = props;
        return <div data-testid="chat-interface" />;
    }
}));

async function sendQuestion() {
    await act(async () => {
        latestProps.handleInputChange({ target: { value: 'How do I renew my passport?' } });
    });
    await act(async () => {
        await latestProps.handleSendMessage();
    });
}

// When every search provider fails, the question is not answered
// without search results. The outage text is shown as a chat message, so the
// session survives a brief search outage.
describe('ChatAppContainer - every search provider failed', () => {
    afterEach(() => {
        cleanup();
        latestProps = null;
        vi.clearAllMocks();
    });

    it('shows the outage message in the chat, without ending the session', async () => {
        const error = Object.assign(new Error('No search provider returned results'), { name: 'SearchUnavailableError' });
        vi.mocked(ChatWorkflowService.processResponse).mockRejectedValue(error);
        const onSessionError = vi.fn();
        render(<ChatAppContainer lang="en" onSessionError={onSessionError} />);

        await sendQuestion();

        expect(onSessionError).not.toHaveBeenCalled();
        expect(latestProps.messages).toContainEqual(expect.objectContaining({ text: 'outage.message', sender: 'system', error: true }));
        expect(latestProps.messages.some((m) => m.text === 'homepage.chat.messages.error')).toBe(false);
        expect(latestProps.inputText).toBe('');
    });

    it('still shows the generic error for other failures', async () => {
        vi.mocked(ChatWorkflowService.processResponse).mockRejectedValue(new Error('boom'));
        const onSessionError = vi.fn();
        render(<ChatAppContainer lang="en" onSessionError={onSessionError} />);

        await sendQuestion();

        expect(onSessionError).not.toHaveBeenCalled();
        expect(latestProps.messages.some((m) => m.text === 'homepage.chat.messages.error')).toBe(true);
    });
});
