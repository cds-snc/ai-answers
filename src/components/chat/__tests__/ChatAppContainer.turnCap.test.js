// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import React from 'react';
import { render, waitFor, cleanup, act } from '@testing-library/react';
import ChatAppContainer from '../ChatAppContainer';
import { ChatWorkflowService } from '../../../services/ChatWorkflowService';
import { usePageContext } from '../../../hooks/usePageParam';

// The turn cap comes from the server with each answer (the chat's service
// profile); the client keeps no copy of it.

vi.mock('../../../hooks/usePageParam', () => ({
    usePageContext: vi.fn(() => ({ url: '', department: '' })),
    DEPARTMENT_MAPPINGS: {},
}));
vi.mock('../../RoleBasedUI.js', () => ({ useHasAnyRole: vi.fn(() => false) }));
vi.mock('../../../hooks/useTranslations', () => ({ useTranslations: vi.fn(() => ({ t: (k) => k })) }));
vi.mock('../../../services/DataStoreService', () => ({ default: { getPublicSetting: vi.fn(() => Promise.resolve('azure')) } }));
vi.mock('../../../services/SessionService', () => ({ default: { getChatId: vi.fn(() => Promise.resolve('abc')) } }));
vi.mock('../../../services/AuthService', () => ({ default: { isAuthenticated: vi.fn(() => Promise.resolve(false)), getUserId: vi.fn(() => null) } }));
vi.mock('../../../services/ChatWorkflowService', () => ({ ChatWorkflowService: { processResponse: vi.fn() }, RedactionError: class { }, ShortQueryValidation: class { }, ChatRunInProgressError: class { } }));

let latestProps = null;
vi.mock('../ChatInterface', () => ({
    default: (props) => {
        latestProps = props;
        return <div data-testid="chat-interface" />;
    }
}));

const answerWithCap = (maxTurns) => ({
    chatId: 'abc',
    maxTurns,
    answer: { answerType: 'normal', content: 'An answer.' },
});

async function askAndGetAnswer() {
    await act(async () => {
        latestProps.handleInputChange({ target: { value: 'How do I renew my passport?' } });
    });
    await act(async () => {
        latestProps.handleSendMessage();
    });
}

describe('ChatAppContainer - turn cap', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(usePageContext).mockReturnValue({ url: '', department: '', mode: '' });
        latestProps = null;
    });
    afterEach(cleanup);

    it('has no cap and no limit before the first answer', () => {
        render(<ChatAppContainer lang="en" chatId="abc" />);
        expect(latestProps.maxTurns).toBeNull();
        expect(latestProps.limitReached).toBe(false);
    });

    // The page's ?mode= only asks; the server decides the profile and its cap.
    it('sends the page\'s ?mode= with the question', async () => {
        vi.mocked(usePageContext).mockReturnValue({ url: '', department: '', mode: 'canadalogin' });
        vi.mocked(ChatWorkflowService.processResponse).mockResolvedValue(answerWithCap(10));
        render(<ChatAppContainer lang="en" chatId="abc" />);

        await askAndGetAnswer();

        await waitFor(() => expect(ChatWorkflowService.processResponse).toHaveBeenCalledTimes(1));
        expect(vi.mocked(ChatWorkflowService.processResponse).mock.calls[0].at(-1)).toBe('canadalogin');
    });

    it('takes the cap from the answer', async () => {
        vi.mocked(ChatWorkflowService.processResponse).mockResolvedValue(answerWithCap(10));
        render(<ChatAppContainer lang="en" chatId="abc" />);

        await askAndGetAnswer();

        await waitFor(() => expect(latestProps.turnCount).toBe(1));
        expect(latestProps.maxTurns).toBe(10);
        expect(latestProps.limitReached).toBe(false);
    });

    // A ?chat= link reopens a chat live, with no new answer to carry the cap.
    it('shows the limit at once for a reopened chat that used every turn', async () => {
        const saved = [1, 2, 3].flatMap((n) => [
            { id: `u${n}`, sender: 'user', text: `q${n}` },
            { id: `a${n}`, sender: 'ai', interaction: { answer: { content: `a${n}` } } },
        ]);
        render(<ChatAppContainer lang="en" chatId="abc" initialMessages={saved} initialMaxTurns={3} />);

        await waitFor(() => expect(latestProps.limitReached).toBe(true));
        expect(ChatWorkflowService.processResponse).not.toHaveBeenCalled();
    });

    it('reaches the limit once the chat has the server\'s number of answers', async () => {
        vi.mocked(ChatWorkflowService.processResponse).mockResolvedValue(answerWithCap(1));
        render(<ChatAppContainer lang="en" chatId="abc" />);

        await askAndGetAnswer();

        await waitFor(() => expect(latestProps.limitReached).toBe(true));
        expect(latestProps.maxTurns).toBe(1);
    });
});
