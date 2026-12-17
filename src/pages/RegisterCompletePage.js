import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations.js';
import AuthService from '../services/AuthService.js';
import { getPath } from '../utils/routes.js';
import PasswordInput from '../components/auth/PasswordInput.js';
import AnnouncedError from '../components/auth/AnnouncedError.js';
import StatusMessage, { useRepeatableStatus } from '../components/admin/StatusMessage.js';
import { useAuthFormValidation } from '../hooks/auth/useAuthFormValidation.js';
import { useFocusOnChange } from '../hooks/useFocusOnChange.js';
import { meetsPasswordRule } from '../utils/auth/passwordRule.js';

// Sign-up, step 2: opened from the link in the sign-up email (RegisterPage,
// api/auth/auth-signup.js). The person chooses a password, and the server
// creates the account, inactive until an admin activates it.
const RegisterCompletePage = ({ lang = 'en' }) => {
  const { t } = useTranslations(lang);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const code = searchParams.get('code');
  const linkMissing = !code;
  // The server refused the link (expired, used, replaced, or mangled). It
  // will never work again, so the form goes away and the page points to
  // signing in or starting again instead.
  const [linkRefused, setLinkRefused] = useState(false);
  const linkDead = linkMissing || linkRefused;
  const [created, setCreated] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const { error, errorCount, errorRef, setError, clearError, validate, isFieldInvalid } = useAuthFormValidation();
  const [isLoading, setIsLoading] = useState(false);

  // Outcomes no field is at fault for (link missing, link refused, failure,
  // account created). A status, not a form error. Every one moves focus to
  // the message, because none has a focused control left to stay on: a
  // missing link is caught on mount, and a submit disables the button, which
  // drops focus to <body>. Focus reads the message, so announce={false}.
  // Same pattern as ResetCompletePage.
  const { message: statusText, variant: statusVariant, nonce: statusNonce, announce: showStatus, clear: clearStatus } = useRepeatableStatus();
  const statusRef = useFocusOnChange(statusNonce);

  useEffect(() => {
    if (!code) {
      showStatus(t('signup.complete.invalid'), { variant: 'error' });
    }
  }, [code, t, showStatus]);

  const submit = async (e) => {
    e && e.preventDefault();
    clearStatus();
    clearError();
    if (!validate({ password, confirm }, t)) {
      return;
    }
    if (!meetsPasswordRule(password)) {
      setError(t('signup.passwordTooShort'), ['password']);
      return;
    }
    if (password !== confirm) {
      setError(t('signup.passwordMismatch'), ['password', 'confirm']);
      return;
    }
    setIsLoading(true);
    try {
      const data = await AuthService.completeSignup({ code, password });
      // Only the very first user ever is active (and signed in) straight away.
      if (data.user?.active) {
        navigate(getPath('admin', lang));
        return;
      }
      setCreated(true);
      showStatus(
        `${t('signup.pendingReceived')} ${t('signup.pendingActivation')}`,
        { variant: 'success' }
      );
    } catch (err) {
      // The server refused the password. The page checks the same rule first,
      // so this only happens with a stale page bundle; it's still the
      // password's fault, so it's a field error like the page's own check.
      if (err.code === 'PASSWORD_RULE') {
        setError(t('signup.passwordTooShort'), ['password']);
        return;
      }
      if (err.code === 'SIGNUP_INVALID_LINK') {
        setLinkRefused(true);
        showStatus(t('signup.complete.invalidLink'), { variant: 'error' });
        return;
      }
      showStatus(t('signup.errorOccurred'), { variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-signup-container">
      <h1>{t('signup.complete.title')}</h1>
      <StatusMessage
        variant={statusVariant}
        message={statusText}
        ref={statusRef}
        tabIndex={-1}
        className="focus-target"
        announce={false}
        announcedVia="focus"
      />
      {error && (
        <AnnouncedError id="signup-complete-error" message={error} errorCount={errorCount} inputRef={errorRef} />
      )}
      {!linkDead && !created && (
        <form onSubmit={submit} noValidate>
          <PasswordInput
            id="password"
            name="password"
            label={t('signup.password')}
            hint={t('auth.passwordHint')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
            autoComplete="new-password"
            ariaDescribedBy={error ? 'signup-complete-error' : undefined}
            ariaInvalid={isFieldInvalid('password')}
            lang={lang}
          />
          <PasswordInput
            id="confirm"
            name="confirm"
            label={t('signup.confirmPassword')}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            disabled={isLoading}
            autoComplete="new-password"
            ariaDescribedBy={error ? 'signup-complete-error' : undefined}
            ariaInvalid={isFieldInvalid('confirm')}
            lang={lang}
          />
          <button type="submit" className="btn-primary-sm auth-submit-button" disabled={isLoading}>
            {isLoading ? t('signup.submitting') : t('signup.submit')}
          </button>
        </form>
      )}
      {/* Once the account is created it is pending approval: there is
          nothing to sign into yet, so no links. */}
      {!created && (
        <div className="auth-links">
          {linkDead && (
            <>
              <Link to={getPath('register', lang)}>{t('signup.complete.startAgain')}</Link>
              &nbsp;|&nbsp;
            </>
          )}
          <Link to={getPath('signin', lang)}>{t('login.form.signinLink')}</Link>
        </div>
      )}
    </div>
  );
};

export default RegisterCompletePage;
