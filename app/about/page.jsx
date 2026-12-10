'use client';

import { useEffect, useRef, useState } from 'react';
import Link from '../../components/LocalizedLink';
import Navbar from '../../components/Navbar';
import FooterSection from '../../components/Footer';
import { useRevealAndLenis } from '../../lib/useRevealAndLenis';
import { useLanguage } from '../../components/LanguageProvider';

const WHAT_WE_BUILD = [
  {
    titleAr: 'المواقع والمتاجر',
    titleEn: 'Websites & E-Commerce',
    descAr: 'مواقع ومتاجر تعمل على كل الشاشات ومجهزة لمحركات البحث (SEO).',
    descEn: 'Responsive storefronts and web platforms optimized for performance and SEO.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="14" rx="2.5" />
        <path d="M8 21h8M12 18v3" />
      </svg>
    ),
  },
  {
    titleAr: 'تطبيقات الهواتف الذكية',
    titleEn: 'Mobile Applications',
    descAr: 'تطبيقات Android و iOS مخصصة وسريعة، تعمل بسلاسة وتتصل بقواعد البيانات والخدمات السحابية.',
    descEn: 'Fast custom Android and iOS apps seamlessly connected to cloud APIs and databases.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <path d="M11 18.5h2" />
      </svg>
    ),
  },
  {
    titleAr: 'أنظمة ولوحات تحكم مخصصة',
    titleEn: 'Custom Systems & Dashboards',
    descAr: 'لوحات CRM و ERP سهلة، تدير بها عملك وتتابع أرقامك بدقة ومن أي مكان.',
    descEn: 'Clean CRM and ERP dashboards to manage operations and track KPIs anywhere.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="M18 17V9M13 17V5M8 17v-3" />
      </svg>
    ),
  },
  {
    titleAr: 'المنصات التعليمية',
    titleEn: 'Educational Platforms (LMS)',
    descAr: 'حماية المحتوى، واختبارات إلكترونية، واستخراج الشهادات للمؤسسات والمحاضرين.',
    descEn: 'DRM video protection, automated exams, and certificate generation for educators.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
];

const PRINCIPLES = [
  {
    titleAr: 'وضوح في كل مرحلة',
    titleEn: 'Clarity at Every Step',
    descAr: 'تعرف ما تم وما سيأتي بعده دون مصطلحات معقدة أو مفاجآت في المواعيد.',
    descEn: 'Always know what was shipped and what comes next — no jargon, no deadline surprises.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    titleAr: 'جودة قبل التسليم',
    titleEn: 'Quality Before Delivery',
    descAr: 'نختبر المنتج على أجهزة وشاشات مختلفة لنكتشف المشاكل قبل عملائك.',
    descEn: 'Every release is tested across real devices and screen sizes before launch.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    titleAr: 'أمان وخصوصية',
    titleEn: 'Security & Privacy First',
    descAr: 'نتعامل مع بياناتك وبيانات مستخدميك بمسؤولية، ونطبق معايير الحماية القياسية.',
    descEn: 'We safeguard your data and student records using industry-standard encryption.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    titleAr: 'شراكة بعد التسليم',
    titleEn: 'Post-Launch Partnership',
    descAr: 'نتابع المشروع بعد الإطلاق بالصيانة والتحديثات وحل المشاكل.',
    descEn: 'Long-term maintenance, security updates, and fast technical support after release.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const JOURNEY_STEPS = [
  {
    num: '01',
    titleAr: 'الفهم والتخطيط',
    titleEn: 'Discovery & Planning',
    descAr: 'نسمع فكرتك ونحدد الهدف والجمهور والمميزات الأساسية.',
    descEn: 'We listen to your vision and define goals, audience, and core features.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    num: '02',
    titleAr: 'التصميم',
    titleEn: 'UI/UX Design',
    descAr: 'نرسم الشاشات ونعرضها عليك قبل بدء البرمجة.',
    descEn: 'We craft interactive screens for your review before writing production code.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      </svg>
    ),
  },
  {
    num: '03',
    titleAr: 'التطوير والاختبار',
    titleEn: 'Build & QA Testing',
    descAr: 'نبني المنتج على مراحل ونختبره على أجهزة حقيقية.',
    descEn: 'We engineer in milestones and verify performance across real devices.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    ),
  },
  {
    num: '04',
    titleAr: 'الإطلاق والدعم',
    titleEn: 'Launch & Support',
    descAr: 'ننشر المنتج ونتابعه معك بالصيانة والتحديثات.',
    descEn: 'We deploy to stores and web, backed by ongoing maintenance and updates.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
    ),
  },
];

const TEAM_ROLES = [
  {
    titleAr: 'مطورو التطبيقات',
    titleEn: 'Mobile Engineers',
    descAr: 'يبنون تطبيقات Android و iOS مستقرة ويربطونها بالخدمات السحابية.',
    descEn: 'Build reliable native/cross-platform Android & iOS apps connected to cloud APIs.',
  },
  {
    titleAr: 'مطورو الويب والمنصات',
    titleEn: 'Web & LMS Developers',
    descAr: 'يطورون المواقع والمتاجر والمنصات التعليمية وأنظمة الحماية.',
    descEn: 'Craft fast websites, e-commerce stores, LMS platforms, and video security.',
  },
  {
    titleAr: 'مصممو UI/UX',
    titleEn: 'UI/UX Designers',
    descAr: 'يرسمون الواجهات ويختبرون رحلة المستخدم لتكون كل شاشة واضحة.',
    descEn: 'Design intuitive flows and modern dark/light interfaces tested for clarity.',
  },
  {
    titleAr: 'الجودة والاختبار',
    titleEn: 'QA & Testing',
    descAr: 'يختبرون المنتج على أجهزة مختلفة قبل التسليم.',
    descEn: 'Verify stability, responsiveness, and security across multiple devices.',
  },
  {
    titleAr: 'الدعم الفني والصيانة',
    titleEn: 'Technical Support',
    descAr: 'يتابعون المشروع بعد الإطلاق ويضيفون التحديثات المطلوبة.',
    descEn: 'Monitor production uptime and ship feature & security updates post-launch.',
  },
  {
    titleAr: 'إدارة المشاريع',
    titleEn: 'Project Management',
    descAr: 'نقطة تواصل واحدة معك تنسق العمل والمواعيد.',
    descEn: 'Single point of contact keeping milestones, deliverables, and timelines aligned.',
  },
];

const FAQS = [
  {
    qAr: 'كيف أبدأ مشروعي معكم؟',
    qEn: 'How do I start my project with GMCT?',
    aAr: 'تواصل معنا واحكِ لنا فكرتك، نحدد معك الهدف والمميزات الأساسية، ثم نرسل لك خطة واضحة بالمراحل والمواعيد.',
    aEn: 'Reach out with your idea; we map your goals and core features, then share a clear milestone plan and timeline.',
  },
  {
    qAr: 'هل تقدمون دعمًا بعد تسليم المشروع؟',
    qEn: 'Do you provide post-launch support?',
    aAr: 'نعم، نتابع كل مشروع بعد الإطلاق بصيانة وتحديثات دورية واستجابة سريعة لفريقك.',
    aEn: 'Yes, we provide ongoing maintenance, security updates, and fast technical assistance after launch.',
  },
  {
    qAr: 'هل تطوّرون التطبيقات لنظامي Android و iOS؟',
    qEn: 'Do you build apps for both Android and iOS?',
    aAr: 'نعم، نطور تطبيقات Android و iOS مخصصة وسريعة وننشرها على المتاجر باسم منصتك.',
    aEn: 'Yes, we develop dedicated Android & iOS apps and assist publishing them under your own brand accounts.',
  },
  {
    qAr: 'هل بيانات مستخدمي مشروعي في أمان؟',
    qEn: 'Is my users’ data secure?',
    aAr: 'نتعامل مع بياناتك وبيانات مستخدميك بمسؤولية ونطبق معايير الحماية القياسية وتشفير المحتوى.',
    aEn: 'We apply SSL/TLS encryption, access controls, and industry-standard server security best practices.',
  },
];

export default function AboutPage() {
  useRevealAndLenis();
  const { isEn } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);
  const [activeValue, setActiveValue] = useState(0);
  const [litJourneyStep, setLitJourneyStep] = useState(0);
  const journeyRef = useRef(null);

  useEffect(() => {
    const updateJourney = () => {
      const container = journeyRef.current;
      if (!container) return;
      const steps = Array.from(container.querySelectorAll('.st-journey-step'));
      const triggerY = window.innerHeight * 0.72;
      let highestLit = 0;
      steps.forEach((stepEl, i) => {
        const rect = stepEl.getBoundingClientRect();
        if (rect.top <= triggerY) {
          highestLit = i;
        }
      });
      setLitJourneyStep(highestLit);
    };

    updateJourney();
    window.addEventListener('scroll', updateJourney, { passive: true });
    window.addEventListener('resize', updateJourney, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateJourney);
      window.removeEventListener('resize', updateJourney);
    };
  }, []);

  const moveValues = (direction) => {
    setActiveValue((current) => (current + direction + PRINCIPLES.length) % PRINCIPLES.length);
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
        <div className="page-main">
          <section id="about" className="st-hero">
            <span className="st-badge" data-reveal style={{ '--rd': '20ms' }}>
              {isEn ? 'About GMCT Technology' : 'عن GMCT Technology'}
            </span>

            <h1 className="st-hero-title" data-reveal style={{ '--rd': '70ms' }}>
              {isEn
                ? 'An Egyptian Software Team Building the Infrastructure of Modern Education'
                : 'شركة برمجيات مصرية نبني البنية التحتية للتعليم الحديث'}
            </h1>

            <p className="st-hero-sub" data-reveal style={{ '--rd': '140ms' }}>
              {isEn
                ? 'We believe great software combines clean architecture, modern UI design, and effortless usability — working with every client as a true technology partner.'
                : 'نؤمن أن المنتج الناجح يجمع برمجة قوية وتصميمًا حديثًا وتجربة استخدام بسيطة، ونعمل مع كل عميل كشريك تقني يفهم مشروعه قبل أن يكتب أول سطر كود.'}
            </p>

            <div className="hero-actions" data-reveal style={{ '--rd': '210ms' }}>
              <Link href="/#solutions" className="btn btn-primary">
                {isEn ? 'Explore LMS Packages' : 'استكشف الباقات التعليمية'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link href="/contact" className="btn btn-outline">
                {isEn ? 'Contact Us' : 'تواصل معنا'}
              </Link>
            </div>
          </section>

          <section className="st-story-split">
            <div className="st-story-copy" data-reveal style={{ '--rd': '40ms' }}>
              <span className="eyebrow">{isEn ? 'Mission & Vision' : 'رسالتنا ورؤيتنا'}</span>
              <h2>{isEn ? 'Why We Built the GMCT Ecosystem' : 'لماذا أنشأنا منظومة GMCT التقنية؟'}</h2>
              <p className="st-story-lead">
                <strong>{isEn ? 'Our Mission:' : 'رسالتنا:'}</strong>{' '}
                {isEn
                  ? 'Empowering educators, startups, and enterprises to achieve their digital goals with reliable, user-friendly software.'
                  : 'تمكين الأفراد والشركات والمؤسسات التعليمية من تحقيق أهدافهم الرقمية بمنتجات موثوقة وسهلة الاستخدام.'}
              </p>
              <p className="st-story-body">
                <strong>{isEn ? 'Our Vision:' : 'رؤيتنا:'}</strong>{' '}
                {isEn
                  ? 'To be the go-to engineering partner for educational platforms and digital ventures across Egypt and the MENA region — combining strong architecture, modern design, and content protection.'
                  : 'أن نكون الشريك التقني الأول لأصحاب المشاريع والمنصات التعليمية في مصر والعالم العربي — نجمع بين البرمجة القوية، التصميم الحديث، وحماية المحتوى العربي لنبني لك منتجاً يخرج بمستوى واحد من الإتقان.'}
              </p>
            </div>

            <div className="st-pillar-wrap" data-reveal style={{ '--rd': '120ms' }}>
              <article className="st-pillar-card">
                <header className="st-pillar-head">
                  <h3>{isEn ? 'What We Build' : 'ماذا نبني لك'}</h3>
                  <span className="st-pillar-tag">
                    <span className="st-dot" aria-hidden="true" />
                    {isEn ? '4 Core Pillars' : '4 مجالات أساسية'}
                  </span>
                </header>
                <ul className="st-pillar-list">
                  {WHAT_WE_BUILD.map((item, idx) => (
                    <li
                      key={item.titleEn}
                      className="st-pillar-item"
                      style={{ '--item-delay': `${140 + idx * 80}ms` }}
                    >
                      <div className="st-pillar-icon" aria-hidden="true">
                        {item.icon}
                      </div>
                      <div>
                        <strong>{isEn ? item.titleEn : item.titleAr}</strong>
                        <span>{isEn ? item.descEn : item.descAr}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          <section className="st-section-block">
            <div className="st-head-center" data-reveal style={{ '--rd': '20ms' }}>
              <span className="eyebrow">{isEn ? 'Our Core Values' : 'قيمنا ومبادئنا'}</span>
              <h2>{isEn ? 'Principles We Never Compromise' : 'مبادئ لا نتنازل عنها'}</h2>
              <p className="st-head-sub">
                {isEn
                  ? 'Four standards we uphold across every single project, big or small.'
                  : 'أربع قواعد نلتزم بها في كل مشروع، صغيرًا كان أو كبيرًا.'}
              </p>
            </div>

            <div className="st-values-carousel" data-reveal>
              <button
                type="button"
                className="st-values-arrow st-values-arrow--prev"
                aria-label={isEn ? 'Previous principle' : 'المبدأ السابق'}
                onClick={() => moveValues(-1)}
              >
                <span aria-hidden="true">‹</span>
              </button>

              <div className="st-values-stage">
                {PRINCIPLES.map((item, idx) => {
                  const relative = (idx - activeValue + PRINCIPLES.length) % PRINCIPLES.length;
                  const position =
                    relative === 0
                      ? 'center'
                      : relative === 1
                        ? 'right'
                        : relative === PRINCIPLES.length - 1
                          ? 'left'
                          : 'back';

                  return (
                    <article
                      key={item.titleEn}
                      className={`st-value-card st-value-card--${position}`}
                      aria-hidden={position === 'back'}
                      onClick={() => setActiveValue(idx)}
                    >
                      <header className="st-value-head">
                        <div className="st-pillar-icon" aria-hidden="true">
                          {item.icon}
                        </div>
                        <h3>{isEn ? item.titleEn : item.titleAr}</h3>
                      </header>
                      <p>{isEn ? item.descEn : item.descAr}</p>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                className="st-values-arrow st-values-arrow--next"
                aria-label={isEn ? 'Next principle' : 'المبدأ التالي'}
                onClick={() => moveValues(1)}
              >
                <span aria-hidden="true">›</span>
              </button>

              <div className="st-values-dots" aria-label={isEn ? 'Select principle' : 'اختيار المبدأ'}>
                {PRINCIPLES.map((item, idx) => (
                  <button
                    key={item.titleEn}
                    type="button"
                    className={idx === activeValue ? 'active' : ''}
                    aria-label={isEn ? item.titleEn : `عرض: ${item.titleAr}`}
                    aria-current={idx === activeValue ? 'true' : undefined}
                    onClick={() => setActiveValue(idx)}
                  />
                ))}
              </div>
            </div>
          </section>

          <section className="st-journey-split">
            <div className="st-journey-intro" data-reveal style={{ '--rd': '20ms' }}>
              <h2>{isEn ? 'Your Project Journey With Us' : 'رحلة مشروعك معنا'}</h2>
              <p>
                {isEn
                  ? 'Clear milestones from initial discovery through launch — keeping you informed at every stage.'
                  : 'مراحل واضحة من الفكرة إلى الإطلاق، وأنت على علم بكل خطوة.'}
              </p>
            </div>

            <ol ref={journeyRef} className="st-journey-timeline">
              {JOURNEY_STEPS.map((st, idx) => {
                const isLit = idx <= litJourneyStep;
                const isLineLit = idx < litJourneyStep;
                return (
                  <li
                    key={st.num}
                    className={`st-journey-step${isLit ? ' is-lit' : ''}${isLineLit ? ' is-line-lit' : ''}`}
                    data-reveal
                    style={{ '--rd': `${idx * 85}ms` }}
                  >
                    <div className="st-journey-marker" aria-hidden="true">
                      <span className="st-journey-node" dir="ltr">
                        {idx + 1}
                      </span>
                      {idx < JOURNEY_STEPS.length - 1 && <span className="st-journey-line" />}
                    </div>
                    <div className="st-journey-copy">
                      <h3>{isEn ? st.titleEn : st.titleAr}</h3>
                      <p>{isEn ? st.descEn : st.descAr}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="st-section-block">
            <div className="st-head-center" data-reveal style={{ '--rd': '20ms' }}>
              <span className="eyebrow">{isEn ? 'Cross-Functional Team' : 'فريق متكامل'}</span>
              <h2>{isEn ? 'The Team Behind Every Product' : 'الفريق خلف كل منتج'}</h2>
              <p className="st-head-sub">
                {isEn
                  ? 'Specialists across mobile, web, UI/UX, and QA collaborating directly on your project.'
                  : 'كل تخصص له أصحابه، وكلهم يعملون على مشروعك معًا.'}
              </p>
            </div>

            <div className="st-team-grid">
              {TEAM_ROLES.map((role, idx) => (
                <article
                  key={role.titleEn}
                  className="st-team-card"
                  data-reveal
                  style={{ '--rd': `${idx * 80}ms` }}
                >
                  <h3>{isEn ? role.titleEn : role.titleAr}</h3>
                  <p>{isEn ? role.descEn : role.descAr}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="faq" className="st-faq-split">
            <div className="st-faq-copy" data-reveal style={{ '--rd': '20ms' }}>
              <span className="eyebrow">{isEn ? 'Quick Answers' : 'إجابات سريعة'}</span>
              <h2>{isEn ? 'Frequently Asked Questions' : 'أسئلة شائعة'}</h2>
              <p>
                {isEn
                  ? 'Still looking for an answer? Browse our complete FAQ library.'
                  : 'لم تجد إجابتك؟ تصفح كافة الأسئلة والإجابات التفصيلية.'}
              </p>
              <div className="st-faq-actions">
                <Link href="/faq" className="btn btn-outline st-faq-btn">
                  {isEn ? 'View All FAQs' : 'كل الأسئلة الشائعة'}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.qEn}
                    className={`faq-item${isOpen ? ' open' : ''}`}
                    data-reveal
                    style={{ '--rd': `${idx * 85}ms` }}
                  >
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{isEn ? item.qEn : item.qAr}</span>
                      <span className="faq-toggle" aria-hidden="true">
                        {isOpen ? '×' : '+'}
                      </span>
                    </button>
                    {isOpen && <div className="faq-answer">{isEn ? item.aEn : item.aAr}</div>}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <FooterSection
          eyebrow="GMC Technology"
          title={isEn ? 'Got an Idea? Let’s Build It.' : 'عندك فكرة؟ خلينا نحولها لمنتج.'}
          subtitle={
            isEn
              ? 'Tell us about your project and we will reply with a clear roadmap, milestones, and timeline.'
              : 'احكِ لنا عن مشروعك وسنرد عليك بخطة واضحة بالمراحل والمواعيد.'
          }
        />
      </div>
    </>
  );
}
