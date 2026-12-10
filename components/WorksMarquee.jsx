'use client';

import Link from './LocalizedLink';
import { WORKS_LIST } from '../lib/worksData';
import { useLanguage } from './LanguageProvider';

const MARQUEE_WORKS = WORKS_LIST.filter((w) => w.img && w.slug !== 'rawnq');

export default function WorksMarquee() {
  const { isEn } = useLanguage();
  const allCards = [...MARQUEE_WORKS, ...MARQUEE_WORKS];

  return (
    <div className="logos" data-reveal style={{ '--rd': '420ms' }}>
      <div className="logos-label">
        {isEn
          ? 'Selected educational platforms & mobile apps · '
          : 'من أعمالنا في المنصات والتطبيقات التعليمية · '}
        <Link href="/works" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
          {isEn ? 'View All Projects' : 'عرض جميع الأعمال'}
        </Link>
      </div>
      <div className="work-marquee" dir="ltr" aria-label={isEn ? 'Featured Educational Projects' : 'أعمالنا التعليمية'}>
        <div className="work-track" id="workTrack">
          {allCards.map((w, idx) => {
            const title = isEn ? w.titleEn || w.title : w.title;
            const shortTag = isEn ? w.shortTagEn || w.shortTag : w.shortTag;
            return (
              <Link
                key={`${w.slug}-${idx}`}
                href={`/works?project=${w.slug}`}
                className="work-card"
                dir={isEn ? 'ltr' : 'rtl'}
                data-work-title={title}
              >
                <div className="work-card-inner">
                  <div className="work-face work-face--front">
                    <div className="work-thumb">
                      <img
                        src={w.img}
                        alt={title}
                        width={42}
                        height={42}
                        decoding="async"
                        loading={idx >= MARQUEE_WORKS.length ? 'lazy' : 'eager'}
                      />
                    </div>
                    <div className="work-meta">
                      <strong>{title}</strong>
                      <span>{shortTag}</span>
                    </div>
                  </div>
                  <div className="work-face work-face--back">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span>{isEn ? 'Click to view project' : 'اضغط لرؤية العمل كامل'}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
