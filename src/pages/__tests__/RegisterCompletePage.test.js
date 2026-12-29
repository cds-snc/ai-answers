/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import RegisterCompletePage from '../RegisterCompletePage.js';
import AuthService from '../../services/AuthService.js';

let mockSearch = '';
const mockNavigate = vi.fn();

vi.mock('react-router-dom', () => ({
  Link: ({ children, to }) => React.createElement('a', { href: to }, children),
  useNavigate: () => mockNavigate,
  useSearchParams: () => [new URLSearchParams(mockSearch)],
}));

// Keys come back as-is, so assertions name the locale key shown. One `t` for
// every render, like the real hook: the page's link check depends on it.
vi.mock('../../hooks/useTranslations.js', () => {
  const t = (key) => key;
  return { useTranslations: () => ({ t }) };
});

vi.mock('../../services/AuthService.js', () => ({
  default: { completeSignup: vi.fn() },
}));

const PASSWORD = 'a-long-enough-password-1';

function submitPassword(password = PASSWORD, confirm = password) {
  fireEvent.change(screen.getByLabelText('signup.password'), { target: { value: password } });
  fireEvent.change(screen.getByLabelText('signup.confirmPassword'), { target: { value: confirm } });
  fireEvent.click(screen.getByRole('button', { name: 'signup.submit' }));
}

const focusedStatus = (key) => screen.getByText(key, { exact: false }).closest('[data-announced-via]');

describe('RegisterCompletePage', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    mockSearch = '';
  });

  it('moves focus to a broken link message and offers to start again', async () => {
    render(<RegisterCompletePage lang="en" />);
    await screen.findByText('signup.complete.invalid');
    await vi.waitFor(() => expect(document.activeElement).toBe(focusedStatus('signup.complete.invalid')));
    expect(screen.queryByRole('button', { name: 'signup.submit' })).toBeNull();
    expect(screen.getByRole('link', { name: 'signup.complete.startAgain' }).getAttribute('href')).toBe('/en/register');
  });

  it('sends the code from the link with the chosen password', async () => {
    mockSearch = 'code=abc123';
    AuthService.completeSignup.mockResolvedValue({ success: true, user: { active: false } });
    render(<RegisterCompletePage lang="en" />);
    submitPassword();
    await screen.findByText('signup.pendingReceived', { exact: false });
    expect(AuthService.completeSignup).toHaveBeenCalledWith({ code: 'abc123', password: PASSWORD });
  });

  it('shows the pending-activation message and hides the form and links once the account is created', async () => {
    mockSearch = 'code=abc123';
    AuthService.completeSignup.mockResolvedValue({ success: true, user: { active: false } });
    render(<RegisterCompletePage lang="en" />);
    submitPassword();
    await screen.findByText('signup.pendingReceived', { exact: false });
    await vi.waitFor(() => expect(document.activeElement).toBe(focusedStatus('signup.pendingReceived')));
    expect(screen.getByText('signup.pendingActivation', { exact: false })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'signup.submit' })).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('goes to the admin page when the account is active (the first user)', async () => {
    mockSearch = 'code=abc123';
    AuthService.completeSignup.mockResolvedValue({ success: true, user: { active: true } });
    render(<RegisterCompletePage lang="en" />);
    submitPassword();
    await vi.waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/en/admin'));
  });

  it('hides the form and offers to start again when the server refuses the link', async () => {
    mockSearch = 'code=abc123';
    AuthService.completeSignup.mockRejectedValue(Object.assign(new Error('x'), { code: 'SIGNUP_INVALID_LINK' }));
    render(<RegisterCompletePage lang="en" />);
    expect(screen.queryByRole('link', { name: 'signup.complete.startAgain' })).toBeNull();
    submitPassword();
    await screen.findByText('signup.complete.invalidLink');
    await vi.waitFor(() => expect(document.activeElement).toBe(focusedStatus('signup.complete.invalidLink')));
    expect(screen.queryByRole('button', { name: 'signup.submit' })).toBeNull();
    expect(screen.getByRole('link', { name: 'signup.complete.startAgain' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'login.form.signinLink' })).toBeTruthy();
  });

  it('shows a server password refusal as a field error and keeps the form', async () => {
    mockSearch = 'code=abc123';
    AuthService.completeSignup.mockRejectedValue(Object.assign(new Error('x'), { code: 'PASSWORD_RULE' }));
    render(<RegisterCompletePage lang="en" />);
    submitPassword();
    await screen.findByText('signup.passwordTooShort');
    expect(screen.getByLabelText('signup.password').getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByRole('button', { name: 'signup.submit' })).toBeTruthy();
  });

  it('checks the password rule and the match before calling the server', async () => {
    mockSearch = 'code=abc123';
    render(<RegisterCompletePage lang="en" />);
    submitPassword('short');
    expect(await screen.findByText('signup.passwordTooShort')).toBeTruthy();
    submitPassword(PASSWORD, `${PASSWORD}x`);
    expect(await screen.findByText('signup.passwordMismatch')).toBeTruthy();
    expect(AuthService.completeSignup).not.toHaveBeenCalled();
  });

  it('keeps the form for a retry after any other failure', async () => {
    mockSearch = 'code=abc123';
    AuthService.completeSignup.mockRejectedValue(new Error('network'));
    render(<RegisterCompletePage lang="en" />);
    submitPassword();
    await screen.findByText('signup.errorOccurred');
    expect(screen.getByRole('button', { name: 'signup.submit' })).toBeTruthy();
  });
});
