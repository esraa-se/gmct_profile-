'use client';

import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import Link from '../../components/LocalizedLink';
import Navbar from '../../components/Navbar';
import FooterSection from '../../components/Footer';
import { useRevealAndLenis } from '../../lib/useRevealAndLenis';
import { FAQ_ITEMS, FAQ_QUICK_SEARCHES } from '../../lib/faqData';
import { useLanguage } from '../../components/LanguageProvider';

function normalizeSearch(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim();
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightedText({ text, query }) {
  const words = useMemo(
    () =>
      query
        .trim()
        .split(/\s+/)
        .filter((w) => w.length >= 2),
    [query],
  );

  if (!words.length) return <>{text}</>;

  const pattern = new RegExp(`(${words.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        const isMatch = words.some((w) => part.toLowerCase() === w.toLowerCase());
        return isMatch ? (
          <mark key={idx} className="fq-mark">
            {part}
          </mark>
        ) : (
          <Fragment key={idx}>{part}</Fragment>
        );
      })}
    </>
  );
}

export default function FaqPage() {
  useRevealAndLenis();
  const { isEn } = useLanguage();
  const [activeCat, setActiveCat] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState(() => new Set(['q1']));
  const searchInputRef = useRef(null);
  const bodyRef = useRef(null);

  const categories = useMemo(() => {
    const counts = new Map();
    const enLabels = new Map();
    for (const item of FAQ_ITEMS) {
      counts.set(item.cat, (counts.get(item.cat) || 0) + 1);
      enLabels.set(item.cat, item.catEn);
    }
    return [
      { id: 'all', label: isEn ? 'All Questions' : 'كل الأسئلة', count: FAQ_ITEMS.length },
      ...Array.from(counts.entries()).map(([cat, count]) => ({
        id: cat,
        label: isEn ? enLabels.get(cat) || cat : cat,
        count,
      })),
    ];
  }, [isEn]);

  const activeCategoryLabel = useMemo(() => {
    const found = categories.find((c) => c.id === activeCat);
    if (found) return activeCat === 'all' ? (isEn ? 'All Questions' : 'جميع الأسئلة') : found.label;
    return isEn ? 'All Questions' : 'جميع الأسئلة';
  }, [categories, activeCat, isEn]);

  const filteredItems = useMemo(() => {
    const qNorm = normalizeSearch(searchQuery);
    const words = qNorm ? qNorm.split(/\s+/).filter(Boolean) : [];

    return FAQ_ITEMS.filter((item) => {
      if (activeCat !== 'all' && item.cat !== activeCat) return false;
      if (!words.length) return true;

      const haystack = normalizeSearch(
        [
          item.q,
          item.qEn,
          item.kw,
          item.cat,
          item.catEn,
          ...(item.paragraphs || []),
          ...(item.paragraphsEn || []),
          ...(item.bullets || []),
          ...(item.bulletsEn || []),
          item.afterBullets || '',
          item.afterBulletsEn || '',
        ].join(' '),
      );

      return words.every((w) => haystack.includes(w));
    });
  }, [activeCat, searchQuery]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          searchInputRef.current?.focus();
        }
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        setSearchQuery('');
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    if (!FAQ_ITEMS.some((item) => item.id === hash)) return;

    setOpenIds(new Set([hash]));
    const timer = setTimeout(() => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 180);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) return;
    if (filteredItems.length > 0) {
      setOpenIds(new Set(filteredItems.slice(0, 3).map((item) => item.id)));
    }
  }, [searchQuery, filteredItems]);

  const allExpanded = useMemo(
    () => filteredItems.length > 0 && filteredItems.every((item) => openIds.has(item.id)),
    [filteredItems, openIds],
  );

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAllVisible = () => {
    if (allExpanded) {
      setOpenIds((prev) => {
        const next = new Set(prev);
        filteredItems.forEach((item) => next.delete(item.id));
        return next;
      });
    } else {
      setOpenIds((prev) => {
        const next = new Set(prev);
        filteredItems.forEach((item) => next.add(item.id));
        return next;
      });
    }
  };

  const handleQuickSearch = (query) => {
    setActiveCat('all');
    setSearchQuery(query);
    if (bodyRef.current) {
      bodyRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectCategory = (catId) => {
    setActiveCat(catId);
    setSearchQuery('');
    if (catId !== 'all') {
      const firstInCat = FAQ_ITEMS.find((item) => item.cat === catId);
      if (firstInCat) setOpenIds(new Set([firstInCat.id]));
    }
    if (bodyRef.current) {
      bodyRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetAll = () => {
    setActiveCat('all');
    setSearchQuery('');
    setOpenIds(new Set(['q1']));
    searchInputRef.current?.focus();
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
        <main className="page-main fq-main">
          <section className="fq-hero">
            <div className="fq-hero-inner" data-reveal style={{ '--rd': '15ms' }}>
              <span className="st-badge">{isEn ? 'Help Center & Answers' : 'مركز المساعدة والإجابات'}</span>
              <h1 className="fq-hero-title">
                {isEn ? (
                  <>
                    Frequently Asked <em>Questions</em>
                  </>
                ) : (
                  <>
                    الأسئلة <em>الشائعة</em>
                  </>
                )}
              </h1>
              <p className="fq-hero-sub">
                {isEn
                  ? 'Clear answers on our software services, pricing, timelines, LMS security, and ongoing support.'
                  : 'إجابات واضحة ومباشرة عن خدماتنا، التكلفة، مدة التنفيذ، المنصات التعليمية، والدعم الفني.'}
              </p>

              <div className="fq-search-box">
                <label htmlFor="gmcfQ" className="sr-only">
                  {isEn ? 'Search FAQs' : 'ابحث في الأسئلة الشائعة'}
                </label>
                <svg className="fq-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  ref={searchInputRef}
                  id="gmcfQ"
                  type="search"
                  className="fq-search-input"
                  placeholder={
                    isEn
                      ? 'Search questions… e.g. pricing, Android, timeline, delete account'
                      : 'ابحث عن أي سؤال… مثال: التكلفة، Android، مدة التنفيذ، حذف الحساب'
                  }
                  autoComplete="off"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery ? (
                  <button
                    type="button"
                    className="fq-search-clear"
                    aria-label={isEn ? 'Clear search' : 'مسح البحث'}
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                  >
                    ×
                  </button>
                ) : (
                  <kbd className="fq-kbd" title={isEn ? 'Press / to search' : 'اضغط / للبحث السريع'} dir="ltr">
                    /
                  </kbd>
                )}
              </div>

              <div className="fq-quick">
                <span className="fq-quick-label">{isEn ? 'Popular:' : 'الأكثر بحثًا:'}</span>
                <div className="fq-quick-list">
                  {FAQ_QUICK_SEARCHES.map((chip) => {
                    const chipQuery = isEn ? chip.queryEn : chip.query;
                    return (
                      <button
                        key={chip.label}
                        type="button"
                        className={`fq-quick-btn${searchQuery.trim().toLowerCase() === chipQuery.toLowerCase() ? ' active' : ''}`}
                        onClick={() => handleQuickSearch(chipQuery)}
                      >
                        {isEn ? chip.labelEn : chip.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <section id="fq-body" ref={bodyRef} className="fq-body">
            <div className="fq-cats-mobile" role="tablist" aria-label={isEn ? 'FAQ Categories' : 'تصنيفات الأسئلة'}>
              {categories.map((cat) => {
                const isActive = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`fq-cat-chip${isActive ? ' active' : ''}`}
                    onClick={() => selectCategory(cat.id)}
                  >
                    <span>{cat.label}</span>
                    <span className="fq-cat-count" dir="ltr">
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="fq-layout">
              <aside className="fq-side" aria-label={isEn ? 'Categories & Contact' : 'التصنيفات والتواصل'}>
                <div className="fq-cat-panel">
                  <div className="fq-cat-panel-head">
                    <span>{isEn ? 'Categories' : 'التصنيفات'}</span>
                    <span className="fq-cat-total" dir="ltr">
                      {categories.length - 1} {isEn ? 'topics' : 'أقسام'}
                    </span>
                  </div>
                  <div className="fq-cat-nav" role="tablist" aria-label={isEn ? 'FAQ Topics' : 'تصنيفات الأسئلة الشائعة'}>
                    {categories.map((cat) => {
                      const isActive = activeCat === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`fq-cat-item${isActive ? ' active' : ''}`}
                          onClick={() => selectCategory(cat.id)}
                        >
                          <span className="fq-cat-label">{cat.label}</span>
                          <span className="fq-cat-badge" dir="ltr">
                            {cat.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="fq-sidecard">
                  <span className="st-badge st-badge--sm">{isEn ? 'Free Consultation' : 'استشارة مجانية'}</span>
                  <h3>{isEn ? "Didn't find your answer?" : 'لم تجد إجابتك؟'}</h3>
                  <p>
                    {isEn
                      ? 'Share your idea with us and we will reply promptly with clear costs and timelines.'
                      : 'احكِ لنا فكرة مشروعك وسنرد عليك بالتفاصيل والتكلفة المتوقعة في أسرع وقت.'}
                  </p>
                  <Link href="/contact" className="btn btn-primary fq-side-btn">
                    {isEn ? 'Go to Contact Page' : 'انتقل لصفحة التواصل'}
                  </Link>
                  <a href="mailto:contact@gmct.dev" className="fq-side-mail" dir="ltr">
                    contact@gmct.dev
                  </a>
                </div>
              </aside>

              <div className="fq-main-col">
                <div className="fq-toolbar">
                  <div className="fq-toolbar-title">
                    <h2>{activeCategoryLabel}</h2>
                    <span className="fq-count" aria-live="polite">
                      {isEn
                        ? `${filteredItems.length} of ${FAQ_ITEMS.length} questions`
                        : `${filteredItems.length} من ${FAQ_ITEMS.length} سؤال`}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="fq-toggle-all"
                    onClick={toggleAllVisible}
                    disabled={filteredItems.length === 0}
                  >
                    {allExpanded
                      ? isEn
                        ? 'Collapse All'
                        : 'إغلاق الكل'
                      : isEn
                        ? 'Expand All'
                        : 'فتح الكل'}
                  </button>
                </div>

                <div className="fq-list" aria-label={isEn ? 'FAQ list' : 'قائمة الأسئلة الشائعة'}>
                  {filteredItems.length > 0 ? (
                    filteredItems.map((item) => {
                      const isOpen = openIds.has(item.id);
                      const question = isEn ? item.qEn : item.q;
                      const catLabel = isEn ? item.catEn : item.cat;
                      const paragraphs = isEn ? item.paragraphsEn : item.paragraphs;
                      const bullets = isEn ? item.bulletsEn : item.bullets;
                      const afterBullets = isEn ? item.afterBulletsEn : item.afterBullets;
                      const linkNote = isEn ? item.linkNoteEn : item.linkNote;

                      return (
                        <article
                          key={item.id}
                          id={item.id}
                          className={`fq-item${isOpen ? ' is-open' : ''}`}
                        >
                          <button
                            type="button"
                            className="fq-q"
                            aria-expanded={isOpen}
                            aria-controls={`${item.id}-panel`}
                            onClick={() => toggleItem(item.id)}
                          >
                            <div className="fq-q-main">
                              {activeCat === 'all' && <span className="fq-q-kicker">{catLabel}</span>}
                              <h3>
                                <HighlightedText text={question} query={searchQuery} />
                              </h3>
                            </div>
                            <span className="fq-ico" aria-hidden="true" />
                          </button>

                          <div id={`${item.id}-panel`} className="fq-a-wrap" aria-hidden={!isOpen}>
                            <div className="fq-a">
                              {paragraphs?.map((p, i) => (
                                <p key={i}>{p}</p>
                              ))}

                              {bullets?.length > 0 && (
                                <ul className="fq-bullets">
                                  {bullets.map((bullet, i) => (
                                    <li key={i}>{bullet}</li>
                                  ))}
                                </ul>
                              )}

                              {afterBullets && <p>{afterBullets}</p>}

                              {linkNote && (
                                <p className="fq-link-note">
                                  {linkNote.prefix}
                                  <Link href={linkNote.href}>{linkNote.label}</Link>
                                  {linkNote.suffix}
                                </p>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })
                  ) : (
                    <div className="fq-empty">
                      <h3>{isEn ? 'No matching answers found' : 'لم نعثر على إجابة مطابقة لبحثك'}</h3>
                      <p>
                        {isEn
                          ? 'Try a simpler keyword, switch category, or reach out to us directly.'
                          : 'جرّب كلمة أبسط أو اختر تصنيفًا آخر، أو تواصل معنا مباشرة وسنرد عليك سريعًا.'}
                      </p>
                      <div className="fq-empty-actions">
                        <Link href="/contact" className="btn btn-primary">
                          {isEn ? 'Ask Us Directly' : 'اسألنا مباشرة'}
                        </Link>
                        <button type="button" className="btn btn-outline" onClick={resetAll}>
                          {isEn ? 'Reset Search' : 'إعادة ضبط البحث'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>

        <FooterSection
          eyebrow={isEn ? 'Ready to Start?' : 'جاهز تبدأ مشروعك؟'}
          title={isEn ? 'Share Your Idea & Get a Clear Plan.' : 'احكِ لنا فكرتك وسنرد عليك بخطة واضحة.'}
          subtitle={
            isEn
              ? 'Our engineering team is ready to answer your questions and scope your ideal solution.'
              : 'فريقنا جاهز للإجابة على أي استفسار وتحديد أنسب حل تقني لمشروعك.'
          }
        />
      </div>
    </>
  );
}
