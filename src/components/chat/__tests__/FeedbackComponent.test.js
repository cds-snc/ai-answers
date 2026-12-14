/**
 * @vitest-environment jsdom
 */
import React from 'react';
import { cleanup, render, fireEvent, screen, act, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../../hooks/useTranslations.js', () => ({
  useTranslations: () => ({
    t: (key) => key,
  }),
}));

const mockUseHasAnyRole = vi.fn();
vi.mock('../../RoleBasedUI.js', () => ({
  useHasAnyRole: (...args) => mockUseHasAnyRole(...args),
}));

const mockPersistExpertFeedback = vi.fn();
const mockPersistPublicFeedback = vi.fn();
vi.mock('../../../services/FeedbackService.js', () => ({
  default: {
    persistExpertFeedback: (...args) => mockPersistExpertFeedback(...args),
    persistPublicFeedback: (...args) => mockPersistPublicFeedback(...args),
  },
}));

import FeedbackComponent from '../FeedbackComponent.js';

afterEach(() => {
  cleanup();
  // Reset, not just cleared: tests set rejected/pending implementations.
  mockPersistExpertFeedback.mockReset();
  mockPersistPublicFeedback.mockReset();
});

const renderComponent = (props = {}) => {
  return render(
    <FeedbackComponent
      chatId="chat-1"
      userMessageId="msg-1"
      sentenceCount={1}
      sentences={['x']}
      {...props}
    />
  );
};

const sourceProps = {
  sentences: ['هل يمكنني التجديد عبر الإنترنت؟'],
  questionLanguage: 'ara',
  sentencesEnglish: ['Can I renew online?'],
};

// "Review the English source text" reuses ExpertFeedbackComponent's
// sentence-display flow (resolveDisplayContent, src/utils/answerLanguage.js)
// but with no detailed rating UI - just the sentences, plus a simple
// Good/Needs improvement choice at the bottom. Shown in place of direct
// Good/Needs improvement on the expert "How was this answer?" prompt
// (homepage.feedback.question) whenever the answer isn't already EN/FR - a
// reviewer can't meaningfully rate what they can't read without seeing AI
// Answers' own English source/working text first. This is not a translation
// service - the popout shows what AI Answers actually worked from, not a
// translation of anything.
describe('FeedbackComponent — source text view', () => {
  it('shows Good/Needs improvement directly for an expert reviewer when the answer is already EN/FR, no source-text link', () => {
    mockUseHasAnyRole.mockReturnValue(true);
    renderComponent({
      sentences: ['Can I renew online?'],
      questionLanguage: 'eng',
      sentencesEnglish: ['Can I renew online?'],
    });

    expect(screen.getByText('homepage.feedback.useful')).toBeTruthy();
    expect(screen.getByText('homepage.feedback.notUseful')).toBeTruthy();
    expect(screen.queryByText('homepage.feedback.viewSource')).toBeNull();
  });

  it('shows only "Review the English source text" (no direct Good/Needs improvement) for an expert reviewer when the answer needed AI Answers\' own English source text', () => {
    mockUseHasAnyRole.mockReturnValue(true);
    renderComponent(sourceProps);

    expect(screen.getByText('homepage.feedback.viewSource')).toBeTruthy();
    expect(screen.queryByText('homepage.feedback.useful')).toBeNull();
    expect(screen.queryByText('homepage.feedback.notUseful')).toBeNull();
  });

  it('opens a sentence view with a simple Good/Needs improvement choice but no detailed rating form', () => {
    mockUseHasAnyRole.mockReturnValue(true);
    renderComponent(sourceProps);

    fireEvent.click(screen.getByText('homepage.feedback.viewSource'));

    // The English fallback sentence is shown, tagged lang="en" ...
    const sentenceText = screen.getByText('Can I renew online?');
    expect(sentenceText.getAttribute('lang')).toBe('en');
    // ... a plain Good/Needs improvement choice is offered ...
    expect(screen.getByText('homepage.feedback.useful')).toBeTruthy();
    expect(screen.getByText('homepage.feedback.notUseful')).toBeTruthy();
    // ... but none of ExpertFeedbackComponent's detailed rating UI (radios,
    // explanation textarea, submit) renders - that's a separate, later step.
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
    expect(screen.queryAllByRole('textbox')).toHaveLength(0);
    expect(screen.queryByRole('button', { name: 'homepage.expertRating.submit' })).toBeNull();
  });

  it('persists positive expert feedback and shows the thank-you message when "Good" is chosen from inside the source-text view', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    renderComponent(sourceProps);

    fireEvent.click(screen.getByText('homepage.feedback.viewSource'));
    fireEvent.click(screen.getByText('homepage.feedback.useful'));

    expect(mockPersistExpertFeedback).toHaveBeenCalledWith(
      expect.objectContaining({
        expertFeedback: expect.objectContaining({ feedback: 'positive', totalScore: 100 }),
      })
    );
    expect(await screen.findByText('homepage.feedback.thankYou')).toBeTruthy();
  });

  it('opens the full detailed rating form when "Needs improvement" is chosen from inside the source-text view', () => {
    mockUseHasAnyRole.mockReturnValue(true);
    renderComponent(sourceProps);

    fireEvent.click(screen.getByText('homepage.feedback.viewSource'));
    fireEvent.click(screen.getByText('homepage.feedback.notUseful'));

    // The source-text-only view is gone, replaced by ExpertFeedbackComponent's
    // real rating form (radios present, submit button present).
    expect(screen.queryAllByRole('radio').length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: 'homepage.expertRating.submit' })).toBeTruthy();
  });

  it('never shows "Review the English source text" for a public (non-expert) reviewer, even when the answer needed it', () => {
    mockUseHasAnyRole.mockReturnValue(false);
    renderComponent(sourceProps);

    expect(screen.queryByText('homepage.feedback.viewSource')).toBeNull();
  });
});

// The summary used to wait for a click after "Thank you", which read as stuck.
// Now the parent gets the evaluation as soon as it's saved (so the summary
// shows), and "Thank you" stays until the next click.
describe('FeedbackComponent — expert eval submit', () => {
  const directProps = {
    sentences: ['Can I renew online?'],
    questionLanguage: 'eng',
    sentencesEnglish: ['Can I renew online?'],
  };

  it('hides the dot between the choices from screen readers and gives them "or" instead', () => {
    mockUseHasAnyRole.mockReturnValue(true);
    const { container } = renderComponent(directProps);

    const choices = container.querySelector('.feedback-choices');
    expect(choices.querySelector('.feedback-separator').getAttribute('aria-hidden')).toBe('true');
    expect(choices.querySelector('.sr-only').textContent).toBe('homepage.feedback.or');
  });

  it('moves focus onto the "Thank you" success box, which is not also announced', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    renderComponent({ ...directProps, onExpertFeedbackChange: vi.fn(), onThankYouDismissed: vi.fn() });

    fireEvent.click(screen.getByText('homepage.feedback.useful'));

    const thankYou = (await screen.findByText('homepage.feedback.thankYou')).closest('.status-message--success-box');
    expect(thankYou).not.toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(thankYou));
    expect(thankYou.getAttribute('data-announced-via')).toBe('focus');
  });

  it('hands the saved evaluation up as soon as it saves, and keeps "Thank you" showing', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    const onExpertFeedbackChange = vi.fn();
    const onThankYouDismissed = vi.fn();
    renderComponent({ ...directProps, onExpertFeedbackChange, onThankYouDismissed });

    fireEvent.click(screen.getByText('homepage.feedback.useful'));

    expect(await screen.findByText('homepage.feedback.thankYou')).toBeTruthy();
    expect(onExpertFeedbackChange).toHaveBeenCalledWith(
      expect.objectContaining({ feedback: 'positive', totalScore: 100, type: 'expert' })
    );
    expect(onThankYouDismissed).not.toHaveBeenCalled();
  });

  it('dismisses "Thank you" on the next click anywhere', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    const onThankYouDismissed = vi.fn();
    renderComponent({ ...directProps, onExpertFeedbackChange: vi.fn(), onThankYouDismissed });

    fireEvent.click(screen.getByText('homepage.feedback.useful'));
    await screen.findByText('homepage.feedback.thankYou');
    // Listener attachment is deferred one tick (setTimeout(0)) so it doesn't
    // also catch this same click while it's still bubbling to document.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    fireEvent.click(document.body);

    expect(onThankYouDismissed).toHaveBeenCalledTimes(1);
  });
});

// "Thank you" used to show without waiting for the server, so a refused or
// failed save looked saved.
describe('FeedbackComponent — expert eval save outcome', () => {
  const alreadyReviewed = () => Object.assign(new Error('refused'), { code: 'EXPERT_FEEDBACK_ALREADY_EXISTS' });
  const directProps = {
    sentences: ['Can I renew online?'],
    questionLanguage: 'eng',
    sentencesEnglish: ['Can I renew online?'],
  };

  const openAndSubmitForm = async () => {
    fireEvent.click(screen.getByText('homepage.feedback.notUseful'));
    fireEvent.click(screen.getAllByRole('radio')[0]);
    fireEvent.click(screen.getByRole('button', { name: 'homepage.expertRating.submit' }));
  };

  it('waits for the server before saying thank you', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    let finishSave;
    mockPersistExpertFeedback.mockReturnValue(new Promise((resolve) => { finishSave = resolve; }));
    renderComponent(directProps);

    fireEvent.click(screen.getByText('homepage.feedback.useful'));

    expect(screen.queryByText('homepage.feedback.thankYou')).toBeNull();
    await act(async () => finishSave({}));
    expect(screen.getByText('homepage.feedback.thankYou')).toBeTruthy();
  });

  it('keeps the form and its ratings open and says why when the answer was already reviewed', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mockPersistExpertFeedback.mockRejectedValue(alreadyReviewed());
    const onExpertFeedbackChange = vi.fn();
    renderComponent({ ...directProps, onExpertFeedbackChange });

    await openAndSubmitForm();

    expect(await screen.findByText('reviewPanels.expertFeedbackAlreadyReviewed')).toBeTruthy();
    expect(screen.queryByText('homepage.feedback.thankYou')).toBeNull();
    expect(screen.getAllByRole('radio')[0].checked).toBe(true);
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    fireEvent.click(document.body);
    expect(onExpertFeedbackChange).not.toHaveBeenCalled();
  });

  it('keeps the form open with a try-again message when the save fails for another reason', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mockPersistExpertFeedback.mockRejectedValue(new Error('Server detail never shown'));
    renderComponent(directProps);

    await openAndSubmitForm();

    expect(await screen.findByText('reviewPanels.expertFeedbackSaveFailed')).toBeTruthy();
    expect(screen.queryByText(/Server detail/)).toBeNull();
    expect(screen.getByRole('button', { name: 'homepage.expertRating.submit' })).toBeTruthy();
  });

  it('can save on a second try after a failure, and clears the message', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mockPersistExpertFeedback.mockRejectedValueOnce(new Error('down'));
    renderComponent(directProps);

    await openAndSubmitForm();
    await screen.findByText('reviewPanels.expertFeedbackSaveFailed');
    fireEvent.click(screen.getByRole('button', { name: 'homepage.expertRating.submit' }));

    expect(await screen.findByText('homepage.feedback.thankYou')).toBeTruthy();
    expect(screen.queryByText('reviewPanels.expertFeedbackSaveFailed')).toBeNull();
  });

  it('shows the refusal beside the buttons for a quick "Good", with no thank you', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mockPersistExpertFeedback.mockRejectedValue(alreadyReviewed());
    renderComponent(directProps);

    fireEvent.click(screen.getByText('homepage.feedback.useful'));

    expect(await screen.findByText('reviewPanels.expertFeedbackAlreadyReviewed')).toBeTruthy();
    expect(screen.queryByText('homepage.feedback.thankYou')).toBeNull();
    expect(screen.getByText('homepage.feedback.useful')).toBeTruthy();
  });

  it('saves once when pressed twice while a save is running', async () => {
    mockUseHasAnyRole.mockReturnValue(true);
    let finishSave;
    mockPersistExpertFeedback.mockReturnValue(new Promise((resolve) => { finishSave = resolve; }));
    renderComponent(directProps);

    await openAndSubmitForm();
    fireEvent.submit(screen.getAllByRole('radio')[0].closest('form'));

    expect(mockPersistExpertFeedback).toHaveBeenCalledTimes(1);
    await act(async () => finishSave({}));
  });
});

describe('FeedbackComponent — public feedback', () => {
  it('saves public feedback once', async () => {
    mockUseHasAnyRole.mockReturnValue(false);
    mockPersistPublicFeedback.mockResolvedValue({ message: 'Public feedback logged successfully' });
    renderComponent();

    fireEvent.click(screen.getByText('common.yes'));
    fireEvent.click(screen.getByLabelText('homepage.publicFeedback.yes.options.noCall'));
    await act(async () => {
      fireEvent.click(screen.getByText('homepage.publicFeedback.send'));
    });

    expect(mockPersistPublicFeedback).toHaveBeenCalledTimes(1);
    expect(mockPersistPublicFeedback).toHaveBeenCalledWith({
      chatId: 'chat-1',
      interactionId: 'msg-1',
      publicFeedback: expect.objectContaining({ feedback: 'yes', publicFeedbackScore: 1 }),
    });
    expect(screen.getByText('homepage.feedback.thankYou')).toBeTruthy();
  });

  it('keeps the form up and shows an error when the save fails', async () => {
    mockUseHasAnyRole.mockReturnValue(false);
    mockPersistPublicFeedback.mockRejectedValue(new Error('Failed to persist public feedback'));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    renderComponent();

    fireEvent.click(screen.getByText('common.yes'));
    fireEvent.click(screen.getByLabelText('homepage.publicFeedback.yes.options.noCall'));
    await act(async () => {
      fireEvent.click(screen.getByText('homepage.publicFeedback.send'));
    });

    expect(mockPersistPublicFeedback).toHaveBeenCalledTimes(1);
    const saveError = screen.getByText('homepage.publicFeedback.saveError');
    expect(saveError.className).toContain('form-error-message');
    expect(saveError.getAttribute('tabindex')).toBe('-1');
    expect(document.activeElement).toBe(saveError);
    expect(document.querySelector('.status-message--error-box')).toBeNull();
    expect(screen.queryByText('homepage.feedback.thankYou')).toBeNull();
    expect(screen.getByText('homepage.publicFeedback.send')).toBeTruthy();
    errorSpy.mockRestore();
  });

  it('shows the thank-you when feedback was already recorded', async () => {
    mockUseHasAnyRole.mockReturnValue(false);
    const alreadyRecorded = new Error('Public feedback already recorded');
    alreadyRecorded.status = 409;
    mockPersistPublicFeedback.mockRejectedValue(alreadyRecorded);
    renderComponent();

    fireEvent.click(screen.getByText('common.yes'));
    fireEvent.click(screen.getByLabelText('homepage.publicFeedback.yes.options.noCall'));
    await act(async () => {
      fireEvent.click(screen.getByText('homepage.publicFeedback.send'));
    });

    expect(mockPersistPublicFeedback).toHaveBeenCalledTimes(1);
    expect(screen.getByText('homepage.feedback.thankYou')).toBeTruthy();
    expect(screen.queryByText('homepage.publicFeedback.saveError')).toBeNull();
    expect(screen.queryByText('homepage.publicFeedback.send')).toBeNull();
  });

  it('sends once when Send is clicked twice before the first request finishes', async () => {
    mockUseHasAnyRole.mockReturnValue(false);
    let resolveSave;
    mockPersistPublicFeedback.mockReturnValue(new Promise((resolve) => {
      resolveSave = resolve;
    }));
    renderComponent();

    fireEvent.click(screen.getByText('common.yes'));
    fireEvent.click(screen.getByLabelText('homepage.publicFeedback.yes.options.noCall'));
    const send = screen.getByText('homepage.publicFeedback.send');
    fireEvent.click(send);
    fireEvent.click(send);

    expect(mockPersistPublicFeedback).toHaveBeenCalledTimes(1);
    await act(async () => {
      resolveSave({ message: 'Public feedback logged successfully' });
    });
  });

  it('asks for another try only when the save can still succeed', async () => {
    mockUseHasAnyRole.mockReturnValue(false);
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const serverError = new Error('Failed to log public feedback');
    serverError.status = 500;
    mockPersistPublicFeedback.mockRejectedValue(serverError);
    renderComponent();

    fireEvent.click(screen.getByText('common.yes'));
    fireEvent.click(screen.getByLabelText('homepage.publicFeedback.yes.options.noCall'));
    await act(async () => {
      fireEvent.click(screen.getByText('homepage.publicFeedback.send'));
    });

    expect(screen.getByText('homepage.publicFeedback.saveError')).toBeTruthy();
    expect(screen.getByText('homepage.publicFeedback.send').closest('button').disabled).toBe(false);
    errorSpy.mockRestore();
  });

  it('asks for another try when the save is rate limited', async () => {
    mockUseHasAnyRole.mockReturnValue(false);
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const rateLimited = new Error('Too many requests');
    rateLimited.status = 429;
    mockPersistPublicFeedback.mockRejectedValue(rateLimited);
    renderComponent();

    fireEvent.click(screen.getByText('common.yes'));
    fireEvent.click(screen.getByLabelText('homepage.publicFeedback.yes.options.noCall'));
    await act(async () => {
      fireEvent.click(screen.getByText('homepage.publicFeedback.send'));
    });

    expect(screen.getByText('homepage.publicFeedback.saveError')).toBeTruthy();
    expect(screen.queryByText('homepage.publicFeedback.saveFailed')).toBeNull();
    expect(screen.getByText('homepage.publicFeedback.send').closest('button').disabled).toBe(false);
    errorSpy.mockRestore();
  });

  it('asks for another try when the chat is not stored yet', async () => {
    mockUseHasAnyRole.mockReturnValue(false);
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const missing = new Error('Interaction not found');
    missing.status = 404;
    mockPersistPublicFeedback.mockRejectedValue(missing);
    renderComponent();

    fireEvent.click(screen.getByText('common.yes'));
    fireEvent.click(screen.getByLabelText('homepage.publicFeedback.yes.options.noCall'));
    await act(async () => {
      fireEvent.click(screen.getByText('homepage.publicFeedback.send'));
    });

    expect(screen.getByText('homepage.publicFeedback.saveError')).toBeTruthy();
    expect(screen.queryByText('homepage.publicFeedback.saveFailed')).toBeNull();
    expect(screen.getByText('homepage.publicFeedback.send').closest('button').disabled).toBe(false);
    errorSpy.mockRestore();
  });

  it('does not ask for another try when the session no longer owns the chat', async () => {
    mockUseHasAnyRole.mockReturnValue(false);
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const sessionError = new Error('ChatId does not belong to session');
    sessionError.status = 403;
    mockPersistPublicFeedback.mockRejectedValue(sessionError);
    renderComponent();

    fireEvent.click(screen.getByText('common.yes'));
    fireEvent.click(screen.getByLabelText('homepage.publicFeedback.yes.options.noCall'));
    await act(async () => {
      fireEvent.click(screen.getByText('homepage.publicFeedback.send'));
    });

    expect(screen.getByText('homepage.publicFeedback.sessionEnded')).toBeTruthy();
    expect(screen.queryByText('homepage.publicFeedback.saveError')).toBeNull();
    expect(screen.getByText('homepage.publicFeedback.send').closest('button').disabled).toBe(true);
    errorSpy.mockRestore();
  });

  it('does not ask for another try when the feedback was rejected', async () => {
    mockUseHasAnyRole.mockReturnValue(false);
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const rejected = new Error('Invalid public feedback');
    rejected.status = 400;
    mockPersistPublicFeedback.mockRejectedValue(rejected);
    renderComponent();

    fireEvent.click(screen.getByText('common.yes'));
    fireEvent.click(screen.getByLabelText('homepage.publicFeedback.yes.options.noCall'));
    await act(async () => {
      fireEvent.click(screen.getByText('homepage.publicFeedback.send'));
    });

    expect(screen.getByText('homepage.publicFeedback.saveFailed')).toBeTruthy();
    expect(screen.queryByText('homepage.publicFeedback.saveError')).toBeNull();
    expect(screen.getByText('homepage.publicFeedback.send').closest('button').disabled).toBe(true);
    errorSpy.mockRestore();
  });
});
