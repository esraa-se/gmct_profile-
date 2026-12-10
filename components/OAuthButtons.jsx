'use client';

import { useEffect, useState } from 'react';
import { getProviders, signIn } from 'next-auth/react';
import { useLanguage } from './LanguageProvider';

export default function OAuthButtons() {
  const { isEn, lang } = useLanguage();
  const [error, setError] = useState('');
  const [loadingProvider, setLoadingProvider] = useState('');
  const [availableProviders, setAvailableProviders] = useState({});
  const callbackUrl = `/${lang}/login`;

  useEffect(() => {
    let active = true;
    getProviders()
      .then((res) => {
        if (active && res) setAvailableProviders(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const startSignIn = async (provider) => {
    const isConfigured =
      Boolean(availableProviders[provider]) ||
      (provider === 'google' && Boolean(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID)) ||
      (provider === 'facebook' && Boolean(process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID));

    if (!isConfigured) {
      setError(
        isEn
          ? 'Social sign-in is not configured yet. Add the provider credentials to the server environment.'
          : 'تسجيل الدخول الاجتماعي غير مُعدّ بعد. أضف بيانات التطبيق إلى متغيرات بيئة الخادم.',
      );
      return;
    }

    setError('');
    setLoadingProvider(provider);
    try {
      await signIn(provider, { callbackUrl });
    } catch (_) {
      setError(
        isEn
          ? 'Unable to start social sign-in right now. Please try again.'
          : 'تعذّر بدء تسجيل الدخول الآن. يرجى المحاولة مرة أخرى.',
      );
      setLoadingProvider('');
    }
  };

  return (
    <div className="au-oauth">
      <div className="au-oauth-divider">
        <span>{isEn ? 'Or continue with' : 'أو المتابعة باستخدام'}</span>
      </div>
      <div className="au-oauth-buttons">
        <button
          type="button"
          className="au-oauth-btn"
          disabled={loadingProvider === 'google'}
          onClick={() => startSignIn('google')}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M21.6 12.23c0-.72-.06-1.42-.18-2.09H12v3.96h5.38a4.6 4.6 0 0 1-2 3.02v2.47h3.24c1.9-1.75 2.98-4.33 2.98-7.36Z" />
            <path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.41l-3.24-2.47c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.75-5.58-4.1H3.08v2.55A10 10 0 0 0 12 22Z" />
            <path fill="#FBBC05" d="M6.42 13.98a6.01 6.01 0 0 1 0-3.96V7.47H3.08a10 10 0 0 0 0 9.06l3.34-2.55Z" />
            <path fill="#EA4335" d="M12 5.92c1.47 0 2.8.5 3.84 1.52l2.88-2.88C16.95 2.93 14.7 2 12 2a10 10 0 0 0-8.92 5.47l3.34 2.55C7.2 7.67 9.4 5.92 12 5.92Z" />
          </svg>
          <span>{isEn ? 'Continue with Google' : 'المتابعة عبر Google'}</span>
        </button>
        <button
          type="button"
          className="au-oauth-btn au-oauth-btn--facebook"
          disabled={loadingProvider === 'facebook'}
          onClick={() => startSignIn('facebook')}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#1877F2" d="M24 12a12 12 0 1 0-13.88 11.86v-8.39H7.08V12h3.04V9.35c0-3 1.79-4.66 4.52-4.66 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.96.93-1.96 1.88V12h3.34l-.53 3.47h-2.81v8.39A12 12 0 0 0 24 12Z" />
          </svg>
          <span>{isEn ? 'Continue with Facebook' : 'المتابعة عبر Facebook'}</span>
        </button>
      </div>
      {error && <p className="au-alert au-alert--info" role="status">{error}</p>}
    </div>
  );
}
