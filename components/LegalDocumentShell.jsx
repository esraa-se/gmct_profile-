'use client';

import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import FooterSection from './Footer';
import { useRevealAndLenis } from '../lib/useRevealAndLenis';
import { useLanguage } from './LanguageProvider';

function GlanceIcon({ name }) {
  if (name === 'lock') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 018 0v3" />
      </svg>
    );
  }
  if (name === 'user') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
      </svg>
    );
  }
  if (name === 'sliders') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
        <circle cx="16" cy="7" r="2" />
        <circle cx="8" cy="17" r="2" />
      </svg>
    );
  }
  if (name === 'doc') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </svg>
    );
  }
  if (name === 'card') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="6" width="18" height="13" rx="2.5" />
        <path d="M3 10h18M7 15h3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

/** Shared legal document shell with Works-style cosmic background, sticky TOC, and print support. */
export default function LegalDocumentShell({
  badge,
  titleStart,
  titleAccent,
  lead,
  updatedLabel,
  scopeLabel,
  tocTitle,
  glanceItems,
  tocItems,
  footerEyebrow,
  footerTitle,
  footerSubtitle,
  children,
}) {
  useRevealAndLenis();
  const { isEn } = useLanguage();
  const resolvedScope =
    scopeLabel || (isEn ? 'Applies to Website, Apps & Platforms' : 'تسري على الموقع والتطبيقات والمنصات');
  const [activeSec, setActiveSec] = useState(() => tocItems[0]?.id || '');
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && tocItems.some((item) => item.id === hash)) {
      setActiveSec(hash);
    }

    const sections = tocItems.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSec(entry.target.id);
          }
        }
      },
      { rootMargin: '-18% 0px -70% 0px', threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [tocItems]);

  const jumpToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveSec(id);
    setTocOpen(false);
    try {
      window.history.replaceState(null, '', `#${id}`);
    } catch (_) {}
  };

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
        <main className="page-main pp-main">
          <section className="pp-hero">
            <div className="pp-hero-inner" data-reveal style={{ '--rd': '15ms' }}>
              <span className="st-badge">{badge}</span>
              <h1 className="pp-hero-title">
                {titleStart} <em>{titleAccent}</em>
              </h1>
              <p className="pp-hero-sub">{lead}</p>

              <div className="pp-meta">
                <span className="pp-chip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="3" />
                    <path d="M8 3v4M16 3v4M3 10h18" />
                  </svg>
                  {updatedLabel}
                </span>
                <span className="pp-chip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="7" y="2" width="10" height="20" rx="2.5" />
                    <path d="M11 18h2" />
                  </svg>
                  {resolvedScope}
                </span>
                <button
                  type="button"
                  className="pp-chip pp-print-btn"
                  onClick={() => window.print()}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9V3h12v6" />
                    <rect x="3" y="9" width="18" height="9" rx="2" />
                    <path d="M7 15h10v6H7z" />
                  </svg>
                  {isEn ? 'Print / Save PDF' : 'طباعة / حفظ PDF'}
                </button>
              </div>
            </div>
          </section>

          <section className="pp-glance" aria-label={isEn ? 'Quick Summary' : 'ملخص سريع'} data-reveal style={{ '--rd': '70ms' }}>
            {glanceItems.map((card) => (
              <article key={card.id} className="pp-gl-card">
                <span className="pp-gl-icon">
                  <GlanceIcon name={card.icon} />
                </span>
                <h2>{card.title}</h2>
                <p>{card.desc}</p>
              </article>
            ))}
          </section>

          <section className="pp-layout">
            <aside className="pp-side" aria-label={isEn ? 'Table of Contents' : 'فهرس المحتويات'}>
              <button
                type="button"
                className="pp-toc-toggle"
                aria-expanded={tocOpen}
                aria-controls="legalTocNav"
                onClick={() => setTocOpen((v) => !v)}
              >
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 6h16M4 12h16M4 18h10" />
                  </svg>
                  {isEn ? 'Table of Contents' : 'فهرس المحتويات'}
                </span>
                <svg className="pp-toc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              <nav id="legalTocNav" className={`pp-toc${tocOpen ? ' is-open' : ''}`}>
                <div className="pp-toc-head">{tocTitle}</div>
                <ol>
                  {tocItems.map((item) => {
                    const isActive = activeSec === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={isActive ? 'on' : undefined}
                          aria-current={isActive ? 'true' : undefined}
                          onClick={(e) => jumpToSection(e, item.id)}
                        >
                          <b dir="ltr">{item.num}</b>
                          <span>{item.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </aside>

            <article className="pp-doc">{children}</article>
          </section>
        </main>

        <FooterSection eyebrow={footerEyebrow} title={footerTitle} subtitle={footerSubtitle} />
      </div>
    </>
  );
}
