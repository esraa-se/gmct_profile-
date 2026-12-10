'use client';

import { useEffect, useState } from 'react';
import Link from '../../components/LocalizedLink';
import OAuthButtons from '../../components/OAuthButtons';
import AuthShell from '../../components/AuthShell';
import { useLanguage } from '../../components/LanguageProvider';
import { signOut, useSession } from 'next-auth/react';
import { isValidEmail, isValidEmailOrPhone, scrollAndFocusField } from '../../lib/validation';

const AUTH_STORAGE_KEY = 'gmct_auth_user';

function EyeIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function LoginPage() {
  const { isEn, lang } = useLanguage();
  const { data: session } = useSession();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [showForgotHelp, setShowForgotHelp] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [activeUser, setActiveUser] = useState(null);

  useEffect(() => {
    if (session?.user) {
      setActiveUser({
        name: session.user.name || session.user.email || 'GMC User',
        email: session.user.email || '',
      });
      return;
    }
    try {
      const saved = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) setActiveUser(JSON.parse(saved));
    } catch (_) {}
  }, [session]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    let firstInvalidId = '';

    const cleanId = identifier.trim();
    if (!isValidEmailOrPhone(cleanId)) {
      errors.identifier = isEn
        ? 'Enter a valid email address or phone number (8–15 digits).'
        : 'أدخل بريدًا إلكترونيًا صحيحًا أو رقم هاتف صحيحًا (8 إلى 15 رقمًا).';
      firstInvalidId ||= 'login-id';
    }
    if (password.length < 6 || password.length > 128) {
      errors.password = isEn
        ? 'Password must be between 6 and 128 characters.'
        : 'كلمة المرور يجب أن تكون بين 6 و 128 حرفًا.';
      firstInvalidId ||= 'login-pass';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      requestAnimationFrame(() => scrollAndFocusField(firstInvalidId));
      return;
    }

    setFieldErrors({});

    setSubmitting(true);
    setTimeout(() => {
      const isEmail = isValidEmail(cleanId);
      const displayName = isEmail ? cleanId.split('@')[0] : cleanId;
      const userObj = {
        name: displayName,
        email: isEmail ? cleanId : '',
        phone: isEmail ? '' : cleanId,
        remember,
        loggedInAt: new Date().toISOString(),
      };
      try {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userObj));
        window.dispatchEvent(new Event('gmct-auth-change'));
      } catch (_) {}
      setActiveUser(userObj);
      setSubmitting(false);
    }, 350);
  };

  const handleLogout = () => {
    if (session?.user) {
      signOut({ callbackUrl: `/${lang}/login` });
      return;
    }
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      window.dispatchEvent(new Event('gmct-auth-change'));
    } catch (_) {}
    setActiveUser(null);
    setPassword('');
  };

  return (
    <AuthShell
      mode="login"
      badge={isEn ? 'Client Portal' : 'بوابة العملاء'}
      title={isEn ? 'Welcome Back to' : 'مرحبًا بعودتك إلى'}
      accentTitle={isEn ? 'Your Account' : 'حسابك'}
      subtitle={
        isEn
          ? 'Sign in to track your project milestones, preview builds, or reach our engineering support team directly.'
          : 'سجّل دخولك لمتابعة حالة مشروعك، مراجعة المراحل، أو التواصل مباشرة مع فريق GMC Technology.'
      }
    >
      {activeUser ? (
        <div className="au-signed-box">
          <div className="au-avatar" aria-hidden="true">
            {(activeUser.name || 'G').slice(0, 1).toUpperCase()}
          </div>
          <h2>{isEn ? `Welcome, ${activeUser.name}` : `مرحبًا، ${activeUser.name}`}</h2>
          <p className="au-signed-meta" dir="ltr">
            {activeUser.email || activeUser.phone}
          </p>
          <p className="au-signed-desc">
            {isEn
              ? 'You are signed in to the local preview session of GMC Technology portal.'
              : 'أنت مسجّل الدخول حاليًا في جلسة المعاينة المحلية لبوابة GMC Technology.'}
          </p>
          <div className="au-signed-actions">
            <Link href="/account" className="btn btn-primary">
              {isEn ? 'My Account' : 'صفحة حسابي'}
            </Link>
            <Link href="/contact" className="btn btn-outline">
              {isEn ? 'Contact Team' : 'تواصل مع الفريق'}
            </Link>
            <button type="button" className="au-logout-btn" onClick={handleLogout}>
              {isEn ? 'Sign Out' : 'تسجيل الخروج'}
            </button>
          </div>
        </div>
      ) : (
        <form className="au-form" onSubmit={handleSubmit} noValidate>
          <div className="au-form-head">
            <h2>{isEn ? 'Sign In' : 'تسجيل الدخول'}</h2>
            <p>{isEn ? 'Enter your credentials to access your account.' : 'أدخل بيانات حسابك للوصول إلى حسابك.'}</p>
          </div>

          <OAuthButtons />

          <div className="au-field">
            <label htmlFor="login-id" className="ct-label">
              {isEn ? 'Email or WhatsApp Number' : 'البريد الإلكتروني أو رقم الواتساب'}
            </label>
            <input
              id="login-id"
              type="text"
              className="ct-input"
              dir="auto"
              autoComplete="username"
              maxLength={254}
              aria-invalid={Boolean(fieldErrors.identifier)}
              aria-describedby={fieldErrors.identifier ? 'login-id-error' : undefined}
              placeholder={isEn ? 'name@domain.com or +2010...' : 'name@domain.com أو +2010...'}
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (fieldErrors.identifier) {
                  setFieldErrors((prev) => ({ ...prev, identifier: '' }));
                }
              }}
              required
            />
            {fieldErrors.identifier && (
              <span id="login-id-error" className="ct-field-error" role="alert">
                {fieldErrors.identifier}
              </span>
            )}
          </div>

          <div className="au-field">
            <div className="au-label-row">
              <label htmlFor="login-pass" className="ct-label">
                {isEn ? 'Password' : 'كلمة المرور'}
              </label>
              <Link href="/forgot-password" className="au-forgot-btn">
                {isEn ? 'Forgot password?' : 'نسيت كلمة المرور؟'}
              </Link>
            </div>
            <div className="au-pass-wrap">
              <input
                id="login-pass"
                type={showPassword ? 'text' : 'password'}
                className="ct-input au-pass-input"
                dir="ltr"
                autoComplete="current-password"
                maxLength={128}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? 'login-pass-error' : undefined}
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors((prev) => ({ ...prev, password: '' }));
                  }
                }}
                required
              />
              <button
                type="button"
                className="au-eye-btn"
                aria-label={
                  showPassword
                    ? isEn
                      ? 'Hide password'
                      : 'إخفاء كلمة المرور'
                    : isEn
                      ? 'Show password'
                      : 'إظهار كلمة المرور'
                }
                onClick={() => setShowPassword((v) => !v)}
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>
            {fieldErrors.password && (
              <span id="login-pass-error" className="ct-field-error" role="alert">
                {fieldErrors.password}
              </span>
            )}
          </div>

          {showForgotHelp && (
            <div className="au-alert au-alert--info" role="status">
              {isEn ? (
                <>
                  To reset your password quickly, email support at{' '}
                  <a href="mailto:contact@gmct.dev" dir="ltr">
                    contact@gmct.dev
                  </a>{' '}
                  or reach us via <Link href="/contact">Contact Page</Link>.
                </>
              ) : (
                <>
                  لاستعادة الوصول إلى حسابك سريعًا، راسل فريق الدعم على{' '}
                  <a href="mailto:contact@gmct.dev" dir="ltr">
                    contact@gmct.dev
                  </a>{' '}
                  أو عبر <Link href="/contact">صفحة التواصل</Link>.
                </>
              )}
            </div>
          )}

          <label className="au-check">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>{isEn ? 'Keep me signed in on this device' : 'تذكر تسجيل دخولي على هذا الجهاز'}</span>
          </label>

          <button type="submit" className="btn btn-primary au-submit" disabled={submitting}>
            {submitting ? (isEn ? 'Signing in…' : 'جاري تسجيل الدخول…') : isEn ? 'Sign In' : 'تسجيل الدخول'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>

          <p className="au-switch-note">
            {isEn ? (
              <>
                Don&apos;t have an account yet? <Link href="/register">Create a new account</Link>
              </>
            ) : (
              <>
                ليس لديك حساب بعد؟ <Link href="/register">أنشئ حسابًا جديدًا</Link>
              </>
            )}
          </p>
        </form>
      )}
    </AuthShell>
  );
}
