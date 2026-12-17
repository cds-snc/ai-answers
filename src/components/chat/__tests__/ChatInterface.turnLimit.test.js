// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { render, cleanup, screen } from '@testing-library/react';
import ChatInterface from '../ChatInterface';
import { translate } from '../../../utils/translate.js';

vi.mock('../../RoleBasedUI.js', () => ({ useHasAnyRole: vi.fn(() => false) }));
vi.mock('../../../hooks/useTranslations.js', () => ({ useTranslations: vi.fn(() => ({ t: (k) => k })) }));
vi.mock('../../../hooks/chat/useActiveScenarioOverride.js', () => ({
  default: vi.fn(() => ({ override: null })),
  useActiveScenarioOverride: vi.fn(() => ({ override: null })),
}));
vi.mock('../ChatOptions.js', () => ({ default: () => null }));
vi.mock('../ScenarioOverrideBanner.js', () => ({ default: () => null }));
vi.mock('../../scenario/ScenarioSubmitInstructions.js', () => ({ default: () => null }));

const props = (lang, overrides) => ({
  messages: [],
  inputText: '',
  isLoading: false,
  textareaKey: 0,
  handleInputChange: vi.fn(),
  handleSendMessage: vi.fn(),
  handleReload: vi.fn(),
  formatAIResponse: vi.fn(() => null),
  turnCount: 10,
  showFeedback: false,
  displayStatus: 'moderatingQuestion',
  maxTurns: 10,
  limitReached: true,
  t: (k) => translate(k, lang),
  lang,
  extractSentences: vi.fn(() => []),
  chatId: 'abc',
  userLeftChatRef: { current: false },
  ...overrides,
});

describe('ChatInterface - turn limit', () => {
  afterEach(cleanup);

  it('states the server\'s cap, not a fixed number', () => {
    render(<ChatInterface {...props('en')} />);
    expect(screen.getByText('Limit of 10 questions reached')).toBeTruthy();
    expect(screen.getByText(/You've reached the limit of 10 questions per conversation\./)).toBeTruthy();
  });

  it('states the cap in French too', () => {
    render(<ChatInterface {...props('fr')} />);
    expect(screen.getByText('Limite de 10 questions atteinte')).toBeTruthy();
    expect(screen.getByText(/Votre limite de 10 questions par conversation a été atteinte\./)).toBeTruthy();
  });

  it('hides the question box once the limit is reached', () => {
    const { rerender } = render(<ChatInterface {...props('en', { limitReached: false, turnCount: 2 })} />);
    expect(screen.getByRole('heading', { name: translate('homepage.chat.input.heading', 'en') })).toBeTruthy();
    rerender(<ChatInterface {...props('en')} />);
    expect(screen.queryByRole('heading', { name: translate('homepage.chat.input.heading', 'en') })).toBeNull();
  });
});
