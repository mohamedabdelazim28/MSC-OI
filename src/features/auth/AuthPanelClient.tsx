'use client';

import {useEffect, useRef, useState, type FormEvent} from 'react';
import {useViewTransition} from '@/hooks/useViewTransition';
import './AuthPanel.css';

type Feedback = {
  state: 'idle' | 'error' | 'submitting' | 'success';
  message: string;
};

type LoginErrors = Partial<Record<'email' | 'password', string>>;
type RegisterErrors = Partial<Record<'name' | 'email' | 'password' | 'confirmPassword' | 'terms', string>>;

const idleFeedback: Feedback = {state: 'idle', message: ''};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MicrosoftMark = () => (
  <svg aria-hidden="true" className="auth-provider-mark" viewBox="0 0 24 24">
    <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" fill="currentColor" />
  </svg>
);

const SubmitArrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
  </svg>
);

export function AuthPanel() {
  const {navigateWithTransition} = useViewTransition();
  const timersRef = useRef<number[]>([]);
  const [activeSubmission, setActiveSubmission] = useState<'login' | 'register' | 'microsoft' | null>(null);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [loginValues, setLoginValues] = useState({email: '', password: ''});
  const [registerValues, setRegisterValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false
  });
  const [loginErrors, setLoginErrors] = useState<LoginErrors>({});
  const [registerErrors, setRegisterErrors] = useState<RegisterErrors>({});
  const [loginFeedback, setLoginFeedback] = useState<Feedback>(idleFeedback);
  const [registerFeedback, setRegisterFeedback] = useState<Feedback>(idleFeedback);
  const [providerFeedback, setProviderFeedback] = useState<Feedback>(idleFeedback);

  useEffect(() => () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const focusField = (id: string) => {
    window.requestAnimationFrame(() => document.getElementById(id)?.focus());
  };

  const completeAccess = (
    mode: 'login' | 'register' | 'microsoft',
    setFeedback: (feedback: Feedback) => void
  ) => {
    setActiveSubmission(mode);
    setFeedback({state: 'submitting', message: mode === 'microsoft' ? 'Connecting your club Microsoft account…' : 'Verifying your member details…'});

    const successTimer = window.setTimeout(() => {
      setFeedback({state: 'success', message: 'Access confirmed. Opening your member dashboard…'});
      const navigationTimer = window.setTimeout(() => navigateWithTransition('/dashboard'), 650);
      timersRef.current.push(navigationTimer);
    }, 750);

    timersRef.current.push(successTimer);
  };

  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: LoginErrors = {};

    if (!emailPattern.test(loginValues.email.trim())) errors.email = 'Enter a valid club email address.';
    if (loginValues.password.length < 8) errors.password = 'Password must be at least 8 characters.';

    setLoginErrors(errors);
    if (Object.keys(errors).length) {
      setLoginFeedback({state: 'error', message: 'Check the highlighted fields and try again.'});
      focusField(errors.email ? 'login-email' : 'login-password');
      return;
    }

    completeAccess('login', setLoginFeedback);
  };

  const submitRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: RegisterErrors = {};
    const passwordHasLetter = /[A-Za-z]/.test(registerValues.password);
    const passwordHasNumber = /\d/.test(registerValues.password);

    if (registerValues.name.trim().length < 2) errors.name = 'Enter your full name.';
    if (!emailPattern.test(registerValues.email.trim())) errors.email = 'Enter a valid email address.';
    if (registerValues.password.length < 8 || !passwordHasLetter || !passwordHasNumber) errors.password = 'Use 8+ characters with a letter and number.';
    if (registerValues.confirmPassword !== registerValues.password) errors.confirmPassword = 'Passwords do not match.';
    if (!registerValues.terms) errors.terms = 'Accept the member terms to continue.';

    setRegisterErrors(errors);
    if (Object.keys(errors).length) {
      setRegisterFeedback({state: 'error', message: 'Complete the required fields before creating your account.'});
      const firstError = ['name', 'email', 'password', 'confirmPassword', 'terms'].find((field) => errors[field as keyof RegisterErrors]);
      focusField(`register-${firstError === 'confirmPassword' ? 'confirm-password' : firstError}`);
      return;
    }

    completeAccess('register', setRegisterFeedback);
  };

  const requestPasswordReset = () => {
    if (!emailPattern.test(loginValues.email.trim())) {
      setLoginErrors((current) => ({...current, email: 'Enter your email before requesting a reset.'}));
      setLoginFeedback({state: 'error', message: 'Add your club email so we know where to send the reset link.'});
      focusField('login-email');
      return;
    }

    setLoginErrors((current) => ({...current, email: undefined}));
    setLoginFeedback({state: 'success', message: `Reset instructions requested for ${loginValues.email.trim()}.`});
  };

  const isBusy = activeSubmission !== null;

  return (
    <section className="app-shell auth-shell">
      <div className="container auth-layout">
        <div className="app-header auth-header">
          <span className="auth-page-index" aria-hidden="true">Access / MSC OI</span>
          <p className="sm">Member gateway</p>
          <h1><span>Login</span><span aria-hidden="true">/</span><span>Register</span></h1>
          <p className="lg">One account keeps your course progress, ranked profile, projects, and club activity connected.</p>
          <div aria-label="Member account benefits" className="auth-trust-grid">
            <div><span>06</span><p>Technical tracks</p></div>
            <div><span>XP</span><p>Visible progression</p></div>
            <div><span>01</span><p>Connected profile</p></div>
          </div>
        </div>

        <div className="auth-card-grid">
          <article className="auth-card auth-card--login" data-step="01">
            <header className="auth-card-header"><p className="sm">Welcome back</p><h2>Login</h2><span>01 / Primary access</span></header>
            <button className="auth-provider-button" disabled={isBusy} onClick={() => completeAccess('microsoft', setProviderFeedback)} type="button">
              <MicrosoftMark />
              <span><small>Club-linked account</small><strong>Continue with Microsoft</strong></span>
              <SubmitArrow />
            </button>
            <p aria-live="polite" className="auth-feedback auth-feedback--provider" data-state={providerFeedback.state}>{providerFeedback.message}</p>
            <div className="auth-separator"><span>or use member email</span></div>

            <form className="auth-form" noValidate onSubmit={submitLogin}>
              <div className="auth-field">
                <label htmlFor="login-email">Email address</label>
                <input
                  aria-describedby={loginErrors.email ? 'login-email-error' : undefined}
                  aria-invalid={Boolean(loginErrors.email)}
                  autoComplete="email"
                  className="form-field"
                  dir="ltr"
                  id="login-email"
                  inputMode="email"
                  name="email"
                  onChange={(event) => {
                    setLoginValues((current) => ({...current, email: event.target.value}));
                    if (loginErrors.email) setLoginErrors((current) => ({...current, email: undefined}));
                  }}
                  placeholder="you@example.com"
                  type="email"
                  value={loginValues.email}
                />
                {loginErrors.email ? <p className="auth-field-error" id="login-email-error" role="alert">{loginErrors.email}</p> : null}
              </div>

              <div className="auth-field">
                <label htmlFor="login-password">Password</label>
                <div className="auth-password-control">
                  <input
                    aria-describedby={loginErrors.password ? 'login-password-error' : undefined}
                    aria-invalid={Boolean(loginErrors.password)}
                    autoComplete="current-password"
                    className="form-field"
                    dir="ltr"
                    id="login-password"
                    name="password"
                    onChange={(event) => {
                      setLoginValues((current) => ({...current, password: event.target.value}));
                      if (loginErrors.password) setLoginErrors((current) => ({...current, password: undefined}));
                    }}
                    placeholder="Enter your password"
                    type={showLoginPassword ? 'text' : 'password'}
                    value={loginValues.password}
                  />
                  <button aria-label={`${showLoginPassword ? 'Hide' : 'Show'} login password`} onClick={() => setShowLoginPassword((visible) => !visible)} type="button">{showLoginPassword ? 'Hide' : 'Show'}</button>
                </div>
                {loginErrors.password ? <p className="auth-field-error" id="login-password-error" role="alert">{loginErrors.password}</p> : null}
              </div>

              <button className="auth-text-action" disabled={isBusy} onClick={requestPasswordReset} type="button">Forgot password?</button>
              <p aria-live="polite" className="auth-feedback" data-state={loginFeedback.state}>{loginFeedback.message}</p>
              <button className="auth-submit auth-submit--accent" disabled={isBusy} type="submit"><span>{activeSubmission === 'login' ? 'Checking access…' : 'Continue to dashboard'}</span><SubmitArrow /></button>
            </form>
          </article>

          <article className="auth-card auth-card--register" data-step="02">
            <header className="auth-card-header"><p className="sm">New to MSC OI</p><h2>Register</h2><span>02 / New account</span></header>
            <p className="auth-card-intro">Create a member profile for learning paths, projects, rooms, and ranked practice.</p>

            <form className="auth-form" noValidate onSubmit={submitRegister}>
              <div className="auth-field">
                <label htmlFor="register-name">Full name</label>
                <input aria-describedby={registerErrors.name ? 'register-name-error' : undefined} aria-invalid={Boolean(registerErrors.name)} autoComplete="name" className="form-field" id="register-name" name="name" onChange={(event) => { setRegisterValues((current) => ({...current, name: event.target.value})); if (registerErrors.name) setRegisterErrors((current) => ({...current, name: undefined})); }} placeholder="Your name" value={registerValues.name} />
                {registerErrors.name ? <p className="auth-field-error" id="register-name-error" role="alert">{registerErrors.name}</p> : null}
              </div>

              <div className="auth-field">
                <label htmlFor="register-email">Email address</label>
                <input aria-describedby={registerErrors.email ? 'register-email-error' : undefined} aria-invalid={Boolean(registerErrors.email)} autoComplete="email" className="form-field" dir="ltr" id="register-email" inputMode="email" name="email" onChange={(event) => { setRegisterValues((current) => ({...current, email: event.target.value})); if (registerErrors.email) setRegisterErrors((current) => ({...current, email: undefined})); }} placeholder="you@example.com" type="email" value={registerValues.email} />
                {registerErrors.email ? <p className="auth-field-error" id="register-email-error" role="alert">{registerErrors.email}</p> : null}
              </div>

              <div className="auth-field">
                <label htmlFor="register-password">Password</label>
                <div className="auth-password-control">
                  <input aria-describedby={registerErrors.password ? 'register-password-error' : 'register-password-hint'} aria-invalid={Boolean(registerErrors.password)} autoComplete="new-password" className="form-field" dir="ltr" id="register-password" name="password" onChange={(event) => { setRegisterValues((current) => ({...current, password: event.target.value})); if (registerErrors.password) setRegisterErrors((current) => ({...current, password: undefined})); }} placeholder="Create a secure password" type={showRegisterPassword ? 'text' : 'password'} value={registerValues.password} />
                  <button aria-label={`${showRegisterPassword ? 'Hide' : 'Show'} registration password`} onClick={() => setShowRegisterPassword((visible) => !visible)} type="button">{showRegisterPassword ? 'Hide' : 'Show'}</button>
                </div>
                {registerErrors.password ? <p className="auth-field-error" id="register-password-error" role="alert">{registerErrors.password}</p> : <p className="auth-field-hint" id="register-password-hint">8+ characters with a letter and number.</p>}
              </div>

              <div className="auth-field">
                <label htmlFor="register-confirm-password">Confirm password</label>
                <input aria-describedby={registerErrors.confirmPassword ? 'register-confirm-password-error' : undefined} aria-invalid={Boolean(registerErrors.confirmPassword)} autoComplete="new-password" className="form-field" dir="ltr" id="register-confirm-password" name="confirmPassword" onChange={(event) => { setRegisterValues((current) => ({...current, confirmPassword: event.target.value})); if (registerErrors.confirmPassword) setRegisterErrors((current) => ({...current, confirmPassword: undefined})); }} placeholder="Repeat your password" type={showRegisterPassword ? 'text' : 'password'} value={registerValues.confirmPassword} />
                {registerErrors.confirmPassword ? <p className="auth-field-error" id="register-confirm-password-error" role="alert">{registerErrors.confirmPassword}</p> : null}
              </div>

              <div className="auth-consent-wrap">
                <label className="auth-consent" htmlFor="register-terms">
                  <input aria-describedby={registerErrors.terms ? 'register-terms-error' : undefined} aria-invalid={Boolean(registerErrors.terms)} checked={registerValues.terms} id="register-terms" name="terms" onChange={(event) => { setRegisterValues((current) => ({...current, terms: event.target.checked})); if (registerErrors.terms) setRegisterErrors((current) => ({...current, terms: undefined})); }} type="checkbox" />
                  <span>I agree to the MSC OI member terms and community guidelines.</span>
                </label>
                {registerErrors.terms ? <p className="auth-field-error" id="register-terms-error" role="alert">{registerErrors.terms}</p> : null}
              </div>

              <p aria-live="polite" className="auth-feedback" data-state={registerFeedback.state}>{registerFeedback.message}</p>
              <button className="auth-submit auth-submit--light" disabled={isBusy} type="submit"><span>{activeSubmission === 'register' ? 'Creating profile…' : 'Create member account'}</span><SubmitArrow /></button>
            </form>
          </article>
        </div>
      </div>
    </section>
  );
}
