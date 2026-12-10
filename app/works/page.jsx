'use client';

import { useEffect, useMemo, useState } from 'react';
import Navbar from '../../components/Navbar';
import FooterSection from '../../components/Footer';
import { useRevealAndLenis } from '../../lib/useRevealAndLenis';
import { WORK_FILTERS, WORKS_LIST, WORKS_STATS } from '../../lib/worksData';
import { useLanguage } from '../../components/LanguageProvider';

function StoreIcon({ type }) {
  if (type === 'app-store') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.36 12.7c-.02-2.12 1.73-3.15 1.81-3.2-.99-1.44-2.52-1.64-3.06-1.66-1.3-.13-2.55.77-3.21.77-.66 0-1.69-.75-2.78-.73-1.43.02-2.75.83-3.48 2.11-1.49 2.58-.38 6.4 1.07 8.49.71 1.03 1.56 2.18 2.67 2.14 1.07-.04 1.48-.69 2.78-.69 1.3 0 1.67.69 2.8.67 1.16-.02 1.89-1.05 2.59-2.08.82-1.19 1.15-2.35 1.17-2.41-.03-.01-2.34-.9-2.36-3.41ZM14.25 6.4c.59-.71.99-1.7.88-2.69-.85.03-1.88.57-2.49 1.28-.55.63-1.03 1.64-.9 2.61.95.07 1.92-.48 2.51-1.2Z" />
      </svg>
    );
  }
  if (type === 'google-play') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.5 3.65c-.3.32-.48.8-.48 1.43v13.84c0 .63.18 1.11.48 1.43l.08.08 7.75-7.75v-.18L4.58 3.57l-.08.08Zm10.33 10.52-2.58-2.58v-.18l2.58-2.58.06.03 3.06 1.74c.87.49.87 1.3 0 1.8l-3.06 1.74-.06.03Zm-2.58 2.58L4.58 20.43c.32.34.86.38 1.46.04l9.02-5.13-2.81-2.81Zm0-9.5L15.06 4.44 6.04-.69c-.6-.34-1.14-.3-1.46.04l7.67 7.67Z" transform="translate(0 1.5) scale(.92)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function WorksPage() {
  useRevealAndLenis();
  const { isEn } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedSlug, setHighlightedSlug] = useState('');

  const filterCounts = useMemo(() => {
    const counts = { all: WORKS_LIST.length };
    for (const item of WORKS_LIST) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredWorks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WORKS_LIST.filter((item) => {
      const matchesCategory = activeFilter === 'all' || item.category === activeFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = `${item.title} ${item.titleEn || ''} ${item.desc} ${item.descEn || ''} ${item.searchKeywords}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, searchQuery]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const targetSlug = params.get('project') || window.location.hash.replace(/^#/, '');
    if (!targetSlug) return;
    if (!WORKS_LIST.some((w) => w.slug === targetSlug)) return;

    setHighlightedSlug(targetSlug);
    const cards = Array.from(document.querySelectorAll('.pf-card[data-pf-reveal]'));
    cards.forEach((c) => c.classList.add('pf-in'));

    const t1 = setTimeout(() => {
      const el = document.getElementById(`work-${targetSlug}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 180);
    const t2 = setTimeout(() => setHighlightedSlug(''), 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll('.pf-card[data-pf-reveal]'));
    if (!cards.length) return;

    const params = new URLSearchParams(window.location.search);
    const hasProjectParam = Boolean(params.get('project'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || hasProjectParam) {
      cards.forEach((c) => c.classList.add('pf-in'));
      return;
    }

    const revealCard = (el) => el.classList.add('pf-in');
    const io = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealCard(entry.target);
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    );

    cards.forEach((c) => io.observe(c));

    const checkVisible = () => {
      const cutoff = window.innerHeight * 0.96;
      cards.forEach((el) => {
        if (!el.classList.contains('pf-in')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < cutoff && rect.bottom > 0) {
            revealCard(el);
            io.unobserve(el);
          }
        }
      });
    };

    const rafId = requestAnimationFrame(checkVisible);
    const fallbackTimer = setTimeout(() => {
      cards.forEach((c) => c.classList.add('pf-in'));
    }, 500);
    window.addEventListener('scroll', checkVisible, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(fallbackTimer);
      window.removeEventListener('scroll', checkVisible);
      io.disconnect();
    };
  }, [filteredWorks]);

  const resetFilters = () => {
    setActiveFilter('all');
    setSearchQuery('');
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
        <main className="page-main pf-main">
          <section id="portfolio" className="pf-hero">
            <div className="pf-hero-top" data-reveal style={{ '--rd': '15ms' }}>
              <span className="st-badge">{isEn ? 'Our Portfolio' : 'سابقة أعمالنا'}</span>
              <h1 className="pf-hero-title">
                {isEn ? (
                  <>
                    Live Digital Products <em>In Production</em>
                  </>
                ) : (
                  <>
                    مشاريع رقمية <em>على أرض الواقع</em>
                  </>
                )}
              </h1>
              <p className="pf-hero-sub">
                {isEn
                  ? 'Mobile apps, educational platforms, and e-commerce stores designed, built, and published for our clients.'
                  : 'تطبيقات ومنصات تعليمية ومتاجر إلكترونية نفذناها ونشرناها لشركاء نجاحنا على المتاجر والويب.'}
              </p>
            </div>

            <div className="pf-metrics" data-reveal style={{ '--rd': '90ms' }}>
              {WORKS_STATS.map((stat) => (
                <div key={stat.label} className="pf-metric-pill">
                  <strong dir="ltr">{stat.value}</strong>
                  <span>{isEn ? stat.labelEn : stat.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="pf-controls" aria-label={isEn ? 'Filter and search projects' : 'تصفية وبحث المشاريع'} data-reveal style={{ '--rd': '130ms' }}>
            <div className="pf-tabs" role="tablist" aria-label={isEn ? 'Filter by platform' : 'تصفية الأعمال حسب النوع'}>
              {WORK_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`pf-tab${isActive ? ' active' : ''}`}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    <span>{isEn ? filter.labelEn : filter.label}</span>
                    <span className="pf-tab-count" dir="ltr">
                      {filterCounts[filter.id] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pf-search-wrap">
              <label htmlFor="project-search" className="sr-only">
                {isEn ? 'Search projects' : 'ابحث عن مشروع'}
              </label>
              <svg className="pf-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="project-search"
                type="search"
                className="pf-search-input"
                placeholder={isEn ? 'Search by project or specialty…' : 'ابحث عن مشروع...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="pf-search-clear"
                  aria-label={isEn ? 'Clear search' : 'مسح البحث'}
                  onClick={() => setSearchQuery('')}
                >
                  ×
                </button>
              )}
            </div>
          </section>

          <section aria-label={isEn ? 'Projects grid' : 'قائمة المشاريع'}>
            {filteredWorks.length > 0 ? (
              <div className="pf-grid">
                {filteredWorks.map((work, idx) => {
                  const title = isEn ? work.titleEn || work.title : work.title;
                  const desc = isEn ? work.descEn || work.desc : work.desc;
                  return (
                    <article
                      key={work.slug}
                      id={`work-${work.slug}`}
                      data-pf-reveal
                      className={`pf-card${highlightedSlug === work.slug ? ' pf-card--highlighted pf-in' : ''}`}
                      style={{ '--card-delay': `${(idx % 3) * 70}ms` }}
                    >
                      <div className="pf-card-top">
                        <div className="pf-logo-badge">
                          <img src={work.img} alt={title} loading="lazy" />
                        </div>

                        <div className="pf-tags">
                          {work.tags.map((tag) => (
                            <span
                              key={tag.label}
                              className={`pf-tag${tag.primary ? ' pf-tag--primary' : ''}${tag.mono ? ' pf-tag--mono' : ''}`}
                            >
                              {isEn ? tag.labelEn || tag.label : tag.label}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pf-content">
                        <h2>{title}</h2>
                        <p>{desc}</p>
                      </div>

                      <div className="pf-links">
                        {work.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`pf-link-btn pf-link-btn--${link.type}`}
                          >
                            <StoreIcon type={link.type} />
                            <span className={link.type !== 'web' ? 'pf-link-mono' : undefined}>
                              {isEn ? link.labelEn || link.label : link.label}
                            </span>
                          </a>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="pf-empty">
                <h3>{isEn ? 'No matching projects found' : 'لا توجد مشاريع مطابقة'}</h3>
                <p>
                  {isEn
                    ? 'Try another category or start your project with us today.'
                    : 'تصفح باقي التصنيفات، أو ابدأ مشروعك معنا ليكون أول مشروع هنا.'}
                </p>
                <button type="button" className="btn btn-outline" onClick={resetFilters}>
                  {isEn ? 'Show All Projects' : 'عرض كل المشاريع'}
                </button>
              </div>
            )}
          </section>
        </main>

        <FooterSection
          eyebrow={isEn ? 'Start Your Project' : 'ابدأ مشروعك'}
          title={isEn ? 'Your Next Project Could Be Featured Here…' : 'مشروعك القادم يمكن أن يكون هنا...'}
          subtitle={
            isEn
              ? 'Launch your website, mobile app, or online academy with a dedicated team.'
              : 'ابدأ مشروعك معنا، وزد عدد مستخدميك وحضورك على الإنترنت.'
          }
        />
      </div>
    </>
  );
}
