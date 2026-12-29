/**
 * @vitest-environment jsdom
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import RegisterPage from '../RegisterPage.js';
import AuthService from '../../services/AuthService.js';

vi.mock('react-router-dom', () => ({
  Link: ({ children, to }) => React.createElement('a', { href: to }, children),
}));

vi.mock('../../hooks/useTranslations.js', () => {
  const t = (key) => key;
  return { useTranslations: () => ({ t }) };
});

vi.mock('../../services/AuthService.js', () => ({
  default: { signup: vi.fn() },
}));

function submitEmail(email) {
  fireEvent.change(screen.getByLabelText('signup.email'), { target: { value: email } });
  fireEvent.click(screen.getByRole('button', { name: 'signup.sendLink' }));
}

describe('RegisterPage', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('asks for the email only', () => {
    render(<RegisterPage lang="en" />);
    expect(screen.getByLabelText('signup.email')).toBeTruthy();
    expect(screen.queryByLabelText('signup.password')).toBeNull();
  });

  it('sends the trimmed email and shows "check your email" in place of the form', async () => {
    AuthService.signup.mockResolvedValue({ success: true });
    render(<RegisterPage lang="en" />);
    submitEmail('  person@example.com ');
    expect(await screen.findByText('signup.checkEmail')).toBeTruthy();
    expect(screen.getByText('signup.checkEmailDetail')).toBeTruthy();
    expect(AuthService.signup).toHaveBeenCalledWith('person@example.com');
    expect(screen.queryByLabelText('signup.email')).toBeNull();
  });

  it('refuses an invalid email before calling the server', async () => {
    render(<RegisterPage lang="en" />);
    submitEmail('not-an-email');
    expect(await screen.findByText('validation.emailInvalid')).toBeTruthy();
    expect(AuthService.signup).not.toHaveBeenCalled();
  });

  // SC 3.3.1: a server refusal of the address is the field's fault, so it is
  // a field error on the email input, not the generic message.
  it('shows a server refusal of the address as a field error', async () => {
    AuthService.signup.mockRejectedValue(Object.assign(new Error('x'), { code: 'INVALID_EMAIL' }));
    render(<RegisterPage lang="en" />);
    submitEmail('person@example.com');
    expect(await screen.findByText('validation.emailInvalid')).toBeTruthy();
    expect(screen.getByLabelText('signup.email').getAttribute('aria-invalid')).toBe('true');
    expect(screen.queryByText('signup.errorOccurred')).toBeNull();
  });

  it('shows the generic message for any other failure and keeps the form', async () => {
    AuthService.signup.mockRejectedValue(new Error('Failed to fetch'));
    render(<RegisterPage lang="en" />);
    submitEmail('person@example.com');
    expect(await screen.findByText('signup.errorOccurred')).toBeTruthy();
    expect(screen.queryByText('Failed to fetch')).toBeNull();
    expect(screen.getByLabelText('signup.email')).toBeTruthy();
  });
});
