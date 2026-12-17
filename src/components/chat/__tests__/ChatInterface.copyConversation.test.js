// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { render, cleanup, fireEvent, screen, waitFor, act } from '@testing-library/react';
import ChatInterface from '../ChatInterface';

vi.mock('../../RoleBasedUI.js', () => ({ useHasAnyRole: vi.fn(() => false) }));
vi.mock('../../../hooks/useTranslations.js', () => ({ useTranslations: vi.fn(() => ({ t: (k) => k })) }));
vi.mock('../../../hooks/chat/useActiveScenarioOverride.js', () => ({
  default: vi.fn(() => ({ override: null })),
  useActiveScenarioOverride: vi.fn(() => ({ override: null })),
}));
vi.mock('../ChatOptions.js', () => ({ default: () => null }));
vi.mock('../ScenarioOverrideBanner.js', () => ({ default: () => null }));
vi.mock('../../scenario/ScenarioSubmitInstructions.js', () => ({ default: () => null }));

const answer = (id, text, citationUrl) => ({
  id,
  sender: 'ai',
  interaction: { citationUrl, answer: { answerType: 'normal', paragraphs: [`<s-1>${text}</s-1>`] } },
});

const baseProps = {
  messages: [
    { id: 'u1', sender: 'user', text: 'First?' },
    answer('a1', 'First answer.', 'https://www.canada.ca/one.html'),
    { id: 'u2', sender: 'user', text: 'Second?' },
    answer('a2', 'Second answer.', 'https://www.canada.ca/two.html'),
  ],
  inputText: '',
  isLoading: false,
  textareaKey: 0,
  handleInputChange: vi.fn(),
  handleSendMessage: vi.fn(),
  handleReload: vi.fn(),
  formatAIResponse: vi.fn(() => null),
  turnCount: 1,
  showFeedback: false,
  displayStatus: 'moderatingQuestion',
  maxTurns: 3,
  limitReached: false,
  t: (k) => k,
  lang: 'en',
  extractSentences: vi.fn(() => []),
  chatId: 'abc',
  userLeftChatRef: { current: false },
};

describe('ChatInterface - copy conversation', () => {
  // Undo every per-test stub here, so a failed assertion can't leave fake
  // timers or a stubbed clipboard on for the tests after it.
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    delete navigator.clipboard;
  });

  it('shows one button, under the newest answer only', () => {
    const { container } = render(<ChatInterface {...baseProps} />);
    const buttons = screen.getAllByRole('button', { name: 'homepage.chat.copyConversation.button' });
    expect(buttons).toHaveLength(1);
    expect(buttons[0].querySelector('.canada-ca-stable-label > :not([aria-hidden="true"])').textContent.trim()).toBe('homepage.chat.copyConversation.button');
    expect(container.querySelector('#interactionIda2').contains(buttons[0])).toBe(true);
  });

  it('hides the button while the next answer is loading', () => {
    const { rerender } = render(<ChatInterface {...baseProps} isLoading />);
    expect(screen.queryByRole('button', { name: 'homepage.chat.copyConversation.button' })).toBeNull();
    rerender(<ChatInterface {...baseProps} />);
    expect(screen.getByRole('button', { name: 'homepage.chat.copyConversation.button' })).toBeTruthy();
  });

  it('shows no button in review mode', () => {
    // Review-mode rendering reads the browser's `caches` global, which jsdom lacks.
    vi.stubGlobal('caches', {});
    render(<ChatInterface {...baseProps} readOnly />);
    expect(screen.queryByRole('button', { name: 'homepage.chat.copyConversation.button' })).toBeNull();
  });

  const clickCopy = () => fireEvent.click(screen.getByRole('button', { name: 'homepage.chat.copyConversation.button' }));
  // The label the button currently shows: the stacked label that isn't aria-hidden.
  const visibleLabel = (container) =>
    container.querySelector('.canada-ca-stable-label > :not([aria-hidden="true"])').textContent.trim();

  it('copies every question and answer plus the chat ID, then shows "Copied" on the button for a few seconds', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const announceToLiveRegion = vi.fn();

    const { container } = render(<ChatInterface {...baseProps} announceToLiveRegion={announceToLiveRegion} />);
    expect(visibleLabel(container)).toBe('homepage.chat.copyConversation.button');
    vi.useFakeTimers({ shouldAdvanceTime: true });
    clickCopy();

    await waitFor(() => expect(announceToLiveRegion).toHaveBeenCalledWith('homepage.chat.copyConversation.copied'));
    expect(writeText).toHaveBeenCalledWith(
      'homepage.chat.copyConversation.questionLabel: First?\n\n' +
      'homepage.chat.copyConversation.answerLabel:\nFirst answer.\n\n' +
      'homepage.chat.citation.heading\nhttps://www.canada.ca/one.html\n\n' +
      'homepage.chat.copyConversation.questionLabel: Second?\n\n' +
      'homepage.chat.copyConversation.answerLabel:\nSecond answer.\n\n' +
      'homepage.chat.citation.heading\nhttps://www.canada.ca/two.html\n\n' +
      'homepage.chat.chatId: abc'
    );
    expect(visibleLabel(container)).toBe('homepage.chat.copyConversation.buttonCopied');
    expect(container.querySelector('.status-message--error-box')).toBeNull();

    act(() => { vi.advanceTimersByTime(3000); });
    expect(visibleLabel(container)).toBe('homepage.chat.copyConversation.button');
  });

  it('shows a red message when the copy fails, cleared by the next click or key press elsewhere', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn(() => Promise.reject(new Error('denied'))) }, configurable: true });
    const announceToLiveRegion = vi.fn();

    const { container } = render(<ChatInterface {...baseProps} announceToLiveRegion={announceToLiveRegion} />);
    clickCopy();
    await waitFor(() => expect(announceToLiveRegion).toHaveBeenCalledWith('homepage.chat.copyConversation.error'));
    expect(screen.getByText('homepage.chat.copyConversation.error')).toBeTruthy();
    expect(visibleLabel(container)).toBe('homepage.chat.copyConversation.button');

    fireEvent.click(document.body);
    expect(screen.queryByText('homepage.chat.copyConversation.error')).toBeNull();

    clickCopy();
    await screen.findByText('homepage.chat.copyConversation.error');
    fireEvent.keyDown(document.body, { key: 'a' });
    expect(screen.queryByText('homepage.chat.copyConversation.error')).toBeNull();
  });
});
