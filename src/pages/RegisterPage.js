import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthService from '../services/AuthService.js';
import { useTranslations } from '../hooks/useTranslations.js';
import { getPath } from '../utils/routes.js';
import AnnouncedError from '../components/auth/AnnouncedError.js';
import StatusMessage from '../components/admin/StatusMessage.js';
import { useAuthFormValidation } from '../hooks/auth/useAuthFormValidation.js';
import { useAuthOutcomeMessages } from '../hooks/auth/useAuthOutcomeMessages.js';
import { normalizeEmail } from '../utils/auth/validateEmail.js';

// Sign-up, step 1: the email address only. The server emails a link to
// choose a password (RegisterCompletePage), or, if the address already has
// an account, a notice saying so. The page shows the same "check your email"
// message either way, so it can't be used to learn who has an account.
const RegisterPage = ({ lang = 'en' }) => {
  const { t } = useTranslations(lang);
  const [email, setEmail] = useState('');
  const { successMessage, setSuccessMessage, systemError, setSystemError, clearMessages } = useAuthOutcomeMessages();
  const { error, errorCount, errorRef, setError, clearError, validate, isFieldInvalid } = useAuthFormValidation();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();
    clearError();

    const trimmedEmail = normalizeEmail(email);
    if (!validate({ email: trimmedEmail }, t)) {
      return;
    }

    setIsLoading(true);
    try {
      await AuthService.signup(trimmedEmail);
      // Just a truthy flag here, not display text - the two sentences
      // below are rendered as separate <p>s via StatusMessage's
      // `children` escape hatch (one string can't become two paragraphs).
      setSuccessMessage(true);
    } catch (err) {
      // The server refused the address. The page checks the same rule first,
      // so this only happens with a stale page bundle; it's still the
      // field's fault, so it's a field error like the page's own check.
      if (err.code === 'INVALID_EMAIL') {
        setError(t('validation.emailInvalid'), ['email']);
        return;
      }
      // Never show err.message here — often just raw, always-English
      // browser/fetch error text (e.g. "Failed to fetch"). Always the generic
      // translated message.
      setSystemError(t('signup.errorOccurred'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-signup-container">
      <h1>{t('signup.title')}</h1>
      <StatusMessage variant="success">
        {successMessage && (
          <>
            <p>{t('signup.checkEmail')}</p>
            <p>{t('signup.checkEmailDetail')}</p>
          </>
        )}
      </StatusMessage>
      <StatusMessage variant="error" message={systemError} />
      {error && (
        <AnnouncedError id="signup-error" message={error} errorCount={errorCount} inputRef={errorRef} />
      )}
      {!successMessage && (
        <form onSubmit={handleSubmit} noValidate>
          <p>{t('signup.intro')}</p>
          <div className="auth-form-group">
            <label htmlFor="email">{t('signup.email')}</label>
            <input
              type="email"
              id="email"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              aria-describedby={error ? 'signup-error' : undefined}
              aria-invalid={isFieldInvalid('email')}
            />
          </div>
          <button type="submit" disabled={isLoading} className="btn-primary-sm auth-submit-button">
            {isLoading ? t('reset.request.sending') : t('signup.sendLink')}
          </button>
        </form>
      )}
      {/* Only useful before submit (someone who landed here by mistake and
          already has an account). Once the email is sent, it carries the
          next step, so the link would just be a distraction here. */}
      {!successMessage && (
        <div className="auth-links">
          <Link to={getPath('signin', lang)}>{t('login.form.signinLink')}</Link>
        </div>
      )}
    </div>
  );
};

export default RegisterPage;