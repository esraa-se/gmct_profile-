'use client';

import Link from './LocalizedLink';
import Navbar from './Navbar';
import { useRevealAndLenis } from '../lib/useRevealAndLenis';
import { useLanguage } from './LanguageProvider';

/** Shared minimal centered wrapper for /login and /register pages. */
export default function AuthShell({ mode, children }) {
  useRevealAndLenis();
  const { isEn } = useLanguage();

  return (
    <>
      <div className="about-static-bg" aria-hidden="true">
        <img src="/about-earth-bg.webp" alt="" />
        <div className="about-static-aurora about-static-aurora--cyan" />
        <div className="about-static-aurora about-static-aurora--violet" />
        <div className="about-static-scrim" />
      </div>
      <Navbar />

      <div className="page" id="top">
        <main className="page-main au-main">
          <section className="au-card" data-reveal style={{ '--rd': '40ms' }}>
            <div className="au-tabs" role="tablist" aria-label={isEn ? 'Authentication mode' : 'اختر نوع الدخول'}>
              <Link
                href="/login"
                role="tab"
                aria-selected={mode === 'login'}
                className={`au-tab${mode === 'login' ? ' active' : ''}`}
              >
                {isEn ? 'Sign In' : 'تسجيل الدخول'}
              </Link>
              <Link
                href="/register"
                role="tab"
                aria-selected={mode === 'register'}
                className={`au-tab${mode === 'register' ? ' active' : ''}`}
              >
                {isEn ? 'Create Account' : 'حساب جديد'}
              </Link>
            </div>

            {children}
          </section>

          <p className="au-help-foot">
            <Link href="/contact" className="au-text-link">
              {isEn ? 'Need help? Contact our team →' : 'تحتاج مساعدة؟ تواصل معنا ←'}
            </Link>
          </p>
        </main>
      </div>
    </>
  );
}
