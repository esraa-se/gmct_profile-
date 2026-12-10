'use client';

import { useState } from 'react';
import Link from '../../components/LocalizedLink';
import AuthShell from '../../components/AuthShell';
import { useLanguage } from '../../components/LanguageProvider';
import { isValidEmailOrPhone, scrollAndFocusField } from '../../lib/validation';

export default function ForgotPasswordPage() {
  const { isEn } = useLanguage();
  const [identifier, setIdentifier] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanId = identifier.trim();

    if (!isValidEmailOrPhone(cleanId)) {
      setFieldError(
        isEn
          ? 'Enter a valid email address or phone number (8–15 digits).'
          : 'أدخل بريدًا إلكترونيًا صحيحًا أو رقم هاتف صحيحًا (8 إلى 15 رقمًا).',
      );
      requestAnimationFrame(() => scrollAndFocusField('fp-id'));
      return;
    }

    setFieldError('');
    setSubmitting(true);
    setTimeout(() => {
      setSentTo(cleanId);
      setSubmitting(false);
    }, 350);
  };

  return (
    <AuthShell mode="login">
      {sentTo ? (
        <div className="au-signed-box">
          <div className="au-avatar" aria-hidden="true">
            ✓
          </div>
          <h2>{isEn ? 'Reset Request Received' : 'تم استلام طلب الاستعادة'}</h2>
          <p className="au-signed-meta" dir="ltr">
            {sentTo}
          </p>
          <p className="au-signed-desc">
            {isEn
              ? 'If an account matches this contact, follow the instructions sent to you or reach our support team directly for immediate assistance.'
              : 'إذا كان هناك حساب مطابق لهذه البيانات، ستصلك تعليمات الاستعادة. يمكنك أيضًا التواصل مع فريق الدعم للمساعدة الفورية.'}
          </p>
          <div className="au-signed-actions">
            <Link href="/login" className="btn btn-primary">
              {isEn ? 'Back to Sign In' : 'العودة لتسجيل الدخول'}
            </Link>
            <a
              href="https://wa.me/201501468877"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              {isEn ? 'Support via WhatsApp' : 'الدعم عبر واتساب'}
            </a>
            <button
              type="button"
              className="au-logout-btn"
              onClick={() => {
                setSentTo('');
                setIdentifier('');
              }}
            >
              {isEn ? 'Try another email or phone' : 'تجربة بريد أو رقم آخر'}
            </button>
          </div>
        </div>
      ) : (
        <form className="au-form" onSubmit={handleSubmit} noValidate>
          <div className="au-form-head">
            <h2>{isEn ? 'Reset Password' : 'استعادة كلمة المرور'}</h2>
            <p>
              {isEn
                ? 'Enter your registered email or WhatsApp number to recover your account.'
                : 'أدخل بريدك الإلكتروني أو رقم الواتساب المسجل لاستعادة الوصول لحسابك.'}
            </p>
          </div>

          <div className="au-field">
            <label htmlFor="fp-id" className="ct-label">
              {isEn ? 'Email or WhatsApp Number' : 'البريد الإلكتروني أو رقم الواتساب'}
            </label>
            <input
              id="fp-id"
              type="text"
              className="ct-input"
              dir="auto"
              autoComplete="username"
              maxLength={254}
              aria-invalid={Boolean(fieldError)}
              aria-describedby={fieldError ? 'fp-id-error' : undefined}
              placeholder={isEn ? 'name@domain.com or +2010...' : 'name@domain.com أو +2010...'}
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (fieldError) setFieldError('');
              }}
              required
            />
            {fieldError && (
              <span id="fp-id-error" className="ct-field-error" role="alert">
                {fieldError}
              </span>
            )}
          </div>

          <button type="submit" className="btn btn-primary au-submit" disabled={submitting}>
            {submitting
              ? isEn
                ? 'Sending…'
                : 'جاري الإرسال…'
              : isEn
                ? 'Send Reset Link'
                : 'إرسال رابط الاستعادة'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>

          <p className="au-switch-note">
            {isEn ? (
              <>
                Remembered your password? <Link href="/login">Back to Sign In</Link>
              </>
            ) : (
              <>
                تذكرت كلمة المرور؟ <Link href="/login">العودة لتسجيل الدخول</Link>
              </>
            )}
          </p>
        </form>
      )}
    </AuthShell>
  );
}
