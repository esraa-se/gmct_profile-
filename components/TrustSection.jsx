'use client';

import Link from './LocalizedLink';
import { useLanguage } from './LanguageProvider';

const STATS_BASE = [
  {
    value: '4.9',
    unit: '/ 5',
    titleAr: 'تقييم أصحاب المنصات',
    titleEn: 'Client Rating',
    subAr: 'متوسط رضا المدرسين والسناتر',
    subEn: 'Educator & academy satisfaction',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" />
      </svg>
    ),
  },
  {
    value: '3,500',
    unitAr: 'ج.م',
    unitEn: 'EGP',
    titleAr: 'تبدأ باقات المنصات',
    titleEn: 'LMS Starting Price',
    subAr: 'دفعة واحدة لبداية سريعة',
    subEn: 'One-time rapid launch',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
  {
    value: '100%',
    unit: '',
    titleAr: 'ملكية كاملة لهويتك',
    titleEn: 'Full Brand Ownership',
    subAr: 'موقع وتطبيق باسم منصتك',
    subEn: 'Website & app under your name',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    value: '24/7',
    unit: '',
    titleAr: 'دعم فني مستمر',
    titleEn: 'Ongoing Support',
    subAr: 'متابعة وتطوير بعد الإطلاق',
    subEn: 'Maintenance & updates after launch',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
];

const TESTIMONIALS_AR = [
  {
    stars: 5,
    score: '5.0',
    quote:
      'نظام الاشتراكات والإشعارات وفّر علينا مجهود كبير في إدارة الطلاب. أنصح أي مدرس يبدأ منصته معاهم.',
    author: 'محمود حسن',
    org: 'منصة الريادة',
    initial: 'م',
    delay: '0ms',
  },
  {
    stars: 4,
    score: '4.5',
    quote:
      'فهموا فكرتنا من أول جلسة ونفذوها بشكل منظم، ولوحة التحكم سهلة وبتوفر وقت كبير في المتابعة اليومية.',
    author: 'منى إبراهيم',
    org: 'سنتر التفوق',
    initial: 'م',
    delay: '90ms',
  },
  {
    stars: 5,
    score: '5.0',
    quote:
      'تجربة ممتازة من التحليل للتصميم للتطوير. التطبيق سريع وشكله يشرف، والطلاب مبسوطين بيه جدًا.',
    author: 'كريم عادل',
    org: 'منصة المعرفة',
    initial: 'ك',
    delay: '180ms',
  },
];

const TESTIMONIALS_EN = [
  {
    stars: 5,
    score: '5.0',
    quote:
      'The subscription codes and notification workflow saved us hours of manual student tracking. Highly recommended for any educator.',
    author: 'Mahmoud Hassan',
    org: 'Al-Riyada Platform',
    initial: 'M',
    delay: '0ms',
  },
  {
    stars: 4,
    score: '4.5',
    quote:
      'They understood our workflow from the very first session and built a clean dashboard that streamlined daily center operations.',
    author: 'Mona Ibrahim',
    org: 'Al-Tafawuq Center',
    initial: 'M',
    delay: '90ms',
  },
  {
    stars: 5,
    score: '5.0',
    quote:
      'Smooth process from planning to UI design and launch. The app is fast, reliable, and our students love using it every day.',
    author: 'Karim Adel',
    org: 'Al-Maarefa Academy',
    initial: 'K',
    delay: '180ms',
  },
];

function StarRow({ filledCount, isEn }) {
  return (
    <div
      className="quote-stars"
      dir="ltr"
      aria-label={isEn ? `${filledCount} out of 5 stars` : `${filledCount} من 5 نجوم`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={i <= filledCount ? 'star-on' : 'star-off'}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" />
        </svg>
      ))}
    </div>
  );
}

export default function TrustSection() {
  const { isEn } = useLanguage();
  const testimonials = isEn ? TESTIMONIALS_EN : TESTIMONIALS_AR;
  const marqueeTestimonials = [...testimonials, ...testimonials];

  return (
    <>
      {/* Unified Glass Metrics Bar */}
      <div className="stats-bar" data-reveal data-depth="14" style={{ '--rd': '40ms' }}>
        {STATS_BASE.map((item) => {
          const unit = isEn ? item.unitEn ?? item.unit : item.unitAr ?? item.unit;
          const title = isEn ? item.titleEn : item.titleAr;
          const sub = isEn ? item.subEn : item.subAr;
          return (
            <div key={item.titleEn} className="stat-cell">
              <div className="stat-icon" aria-hidden="true">
                {item.icon}
              </div>
              <div className="stat-value" dir="ltr">
                <span>{item.value}</span>
                {unit && <em>{unit}</em>}
              </div>
              <div className="stat-title">{title}</div>
              <div className="stat-sub">{sub}</div>
            </div>
          );
        })}
      </div>

      {/* Testimonials */}
      <div className="trust-block" id="trust">
        <div className="trust-head" data-reveal style={{ '--rd': '40ms' }}>
          <div className="trust-head-copy">
            <span className="eyebrow">{isEn ? 'Client Feedback' : 'آراء عملائنا'}</span>
            <h3>{isEn ? 'Success Partners Who Trust Us' : 'شركاء نجاح وثقوا فينا'}</h3>
            <p>
              {isEn
                ? 'Real stories from educators and academies that launched their platforms with GMC Technology.'
                : 'تجارب حقيقية لمدرسين وأكاديميات أطلقوا منصاتهم وتطبيقاتهم معنا.'}
            </p>
          </div>
          <div className="trust-badge">
            <div className="trust-badge-stars" dir="ltr" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} viewBox="0 0 24 24" fill="currentColor">
                  <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" />
                </svg>
              ))}
            </div>
            <strong dir="ltr">4.9 / 5</strong>
            <span className="trust-badge-sep" aria-hidden="true" />
            <span>
              {isEn ? 'Verified academy & educator ratings' : 'من تقييمات أصحاب المنصات والسناتر'}
            </span>
          </div>
        </div>

        <div className="trust-marquee" dir="ltr" aria-label={isEn ? 'Client testimonials' : 'آراء العملاء'}>
          <div className="trust-track">
            {marqueeTestimonials.map((t, idx) => (
              <article
                key={`${t.author}-${idx}`}
                className="quote-card"
                dir={isEn ? 'ltr' : 'rtl'}
                aria-hidden={idx >= testimonials.length ? true : undefined}
              >
                <div className="quote-top">
                  <div className="quote-rating">
                    <StarRow filledCount={t.stars} isEn={isEn} />
                    <span className="quote-score" dir="ltr">
                      {t.score}
                    </span>
                  </div>
                  <span className="quote-mark" aria-hidden="true">
                    “
                  </span>
                </div>

                <p className="quote-text">&ldquo;{t.quote}&rdquo;</p>

                <div className="quote-author">
                  <div className="quote-author-main">
                    <div className="quote-avatar">{t.initial}</div>
                    <div>
                      <strong>{t.author}</strong>
                      <span>{t.org}</span>
                    </div>
                  </div>
                  <Link href="/works" className="quote-verified" tabIndex={idx >= testimonials.length ? -1 : undefined}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {isEn ? 'View Project' : 'عرض المشروع'}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
