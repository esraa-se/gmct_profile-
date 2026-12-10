'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useLanguage } from './LanguageProvider';

function RouteLoaderInner() {
  const { isEn } = useLanguage();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [navigating, setNavigating] = useState(false);
  const navigatingRef = useRef(false);
  const fallbackTimerRef = useRef(null);
  const currentKey = `${pathname}?${searchParams?.toString() || ''}`;
  const prevKeyRef = useRef(currentKey);

  const stopLoader = () => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    navigatingRef.current = false;
    setNavigating(false);
  };

  // Clear loader once destination route commits
  useEffect(() => {
    if (prevKeyRef.current !== currentKey) {
      prevKeyRef.current = currentKey;
      const doneTimer = setTimeout(stopLoader, 160);
      return () => clearTimeout(doneTimer);
    }
    return undefined;
  }, [currentKey]);

  useEffect(() => {
    const handleClick = (e) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = e.target?.closest?.('a[href]');
      if (!anchor) return;

      // Block repeat clicks while a route transition is already active
      if (navigatingRef.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      if (anchor.hasAttribute('download')) return;
      const targetAttr = anchor.getAttribute('target');
      if (targetAttr && targetAttr !== '_self') return;

      const rawHref = anchor.getAttribute('href') || '';
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      let dest;
      try {
        dest = new URL(anchor.href, window.location.origin);
      } catch (_) {
        return;
      }

      if (dest.origin !== window.location.origin) return;

      // Ignore same-page hash jumps
      if (dest.pathname === window.location.pathname && dest.search === window.location.search) {
        return;
      }

      navigatingRef.current = true;
      setNavigating(true);

      // Safety fallback in case navigation is cancelled or slow
      fallbackTimerRef.current = setTimeout(stopLoader, 6000);
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    };
  }, []);

  if (!navigating) return null;

  return (
    <div className="gmct-route-loader" role="status" aria-live="polite" aria-label={isEn ? 'Loading page' : 'جاري تحميل الصفحة'}>
      <div className="gmct-route-loader-card">
        <div className="gmct-route-spinner" aria-hidden="true">
          <span className="gmct-route-ring" />
          <img src="/gmct-logo.png" alt="" />
        </div>
        <span className="gmct-route-label">{isEn ? 'Loading page…' : 'جاري الانتقال للصفحة…'}</span>
        <div className="gmct-route-bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}

export default function RouteLoader() {
  return (
    <Suspense fallback={null}>
      <RouteLoaderInner />
    </Suspense>
  );
}
