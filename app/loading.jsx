'use client';

import { useLanguage } from '../components/LanguageProvider';

export default function GlobalLoading() {
  const { isEn } = useLanguage();

  return (
    <div
      className="gmct-route-loader"
      role="status"
      aria-live="polite"
      aria-label={isEn ? 'Loading page' : 'جاري تحميل الصفحة'}
    >
      <div className="gmct-route-loader-card">
        <div className="gmct-route-spinner" aria-hidden="true">
          <span className="gmct-route-ring" />
          <img src="/gmct-logo.png" alt="" />
        </div>
        <span className="gmct-route-label">{isEn ? 'Loading…' : 'جاري التحميل…'}</span>
        <div className="gmct-route-bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
