'use client';

import { useEffect, useState } from 'react';
import PlanetBackground from '../components/PlanetBackground';
import Navbar from '../components/Navbar';
import WorksMarquee from '../components/WorksMarquee';
import PackagesSection from '../components/PackagesSection';
import TrustSection from '../components/TrustSection';
import FooterSection from '../components/Footer';
import { useRevealAndLenis } from '../lib/useRevealAndLenis';
import { useLanguage } from '../components/LanguageProvider';

const HERO_PHRASES_AR = [
  'منصات تعليمية',
  'تطبيقات موبايل',
  'مواقع إلكترونية',
  'أنظمة متكاملة',
];

const HERO_PHRASES_EN = [
  'LMS Platforms',
  'Mobile Apps',
  'Websites & Stores',
  'Custom Systems',
];

export default function HomePage() {
  useRevealAndLenis();
  const { isEn } = useLanguage();
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % HERO_PHRASES_AR.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const rotatingWord = (isEn ? HERO_PHRASES_EN : HERO_PHRASES_AR)[phraseIdx];

  const features = isEn
    ? [
        {
          num: '01',
          depth: 24,
          delay: '0ms',
          title: 'Video Protection & Anti-Piracy',
          desc: 'Dynamic student ID watermarks, encrypted streaming, and screen-capture & unauthorized download blocking.',
        },
        {
          num: '02',
          depth: 56,
          delay: '90ms',
          title: 'Smart Exams & Question Banks',
          desc: 'Timed exams, instant automated grading, student analytics reports, and high-concurrency peak scaling.',
        },
        {
          num: '03',
          depth: 36,
          delay: '180ms',
          title: 'Student & Parent Portals',
          desc: 'Live attendance, progress, and grade tracking with automated parent updates to build family trust.',
        },
        {
          num: '04',
          depth: 24,
          delay: '270ms',
          title: 'Prepaid Codes & Online Payments',
          desc: 'Instant course activation via printed scratch codes, Vodafone Cash, online gateways, and student wallets.',
        },
        {
          num: '05',
          depth: 56,
          delay: '360ms',
          title: 'White-Label Store Apps',
          desc: 'Custom-branded Android & iOS apps published to Google Play and the App Store under your name.',
        },
        {
          num: '06',
          depth: 36,
          delay: '450ms',
          title: 'Live Demo & Support Contract',
          desc: 'Preview a working live demo before signing, backed by clear milestones and ongoing technical support.',
        },
      ]
    : [
        {
          num: '01',
          depth: 24,
          delay: '0ms',
          title: 'حماية الفيديو ومنع التسريب',
          desc: 'علامة مائية متحركة برقم الطالب، تشفير للبث، ومنع تصوير الشاشة والتحميل غير المصرح لحفظ حقوق شرحك.',
        },
        {
          num: '02',
          depth: 56,
          delay: '90ms',
          title: 'امتحانات وبنوك أسئلة ذكية',
          desc: 'اختبارات مؤقتة وتصحيح تلقائي فوري للواجبات، مع تقارير تفصيلية لمستوى كل طالب وتحمل آلاف الطلاب وقت الذروة.',
        },
        {
          num: '03',
          depth: 36,
          delay: '180ms',
          title: 'بوابة الطالب وولي الأمر',
          desc: 'متابعة لحظية للحضور والغياب والدرجات، مع إشعارات تلقائية لولي الأمر ترفع ثقة الأهل في منصتك ونتائجها.',
        },
        {
          num: '04',
          depth: 24,
          delay: '270ms',
          title: 'أكواد شحن وبوابات دفع',
          desc: 'تفعيل فوري للمواد والكورسات عبر أكواد مطبوعة، فودافون كاش، أو الدفع الإلكتروني ومحفظة الطالب بمرونة تامة.',
        },
        {
          num: '05',
          depth: 56,
          delay: '360ms',
          title: 'تطبيق باسمك على المتاجر',
          desc: 'تطبيق احترافي لهويتك على Android و iOS يُنشر على Google Play و App Store لتجربة سلسة ومستقرة لطلابك.',
        },
        {
          num: '06',
          depth: 36,
          delay: '450ms',
          title: 'نموذج حي وعقد دعم فني',
          desc: 'معاينة حية (Demo) للمنصة قبل التعاقد، مع خطة تنفيذ واضحة وضمان صيانة ودعم فني مستمر بعد التسليم.',
        },
      ];

  const segments = isEn
    ? [
        { title: 'Independent Tutors', sub: 'Personal platform + student app', depth: 16, delay: '0ms' },
        { title: 'Tuition Centers', sub: 'QR attendance & group management', depth: 24, delay: '70ms' },
        { title: 'Academies & Courses', sub: 'Certificates, tracks & checkout', depth: 18, delay: '140ms' },
        { title: 'Multi-Teacher Portals', sub: 'Role-based admin dashboards', depth: 28, delay: '210ms' },
      ]
    : [
        { title: 'للمدرسين الأفراد', sub: 'منصة خاصة + تطبيق طلاب', depth: 16, delay: '0ms' },
        { title: 'للسناتر التعليمية', sub: 'حضور QR وإدارة مجموعات', depth: 24, delay: '70ms' },
        { title: 'للأكاديميات والكورسات', sub: 'شهادات ومناهج وبوابات دفع', depth: 18, delay: '140ms' },
        { title: 'تعدد المدرسين والمواد', sub: 'لوحات تحكم وصلاحيات كاملة', depth: 28, delay: '210ms' },
      ];

  const featureIcons = [
    <svg key="01" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="14" rx="2.5" />
      <polygon points="10 8.5 16 11 10 13.5 10 8.5" />
      <path d="M8 21h8" />
    </svg>,
    <svg key="02" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 3v2h6V3" />
      <path d="m9 11 2 2 4-4" />
      <path d="M9 16h6" />
    </svg>,
    <svg key="03" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>,
    <svg key="04" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M13 5v2M13 17v2M13 11v2" />
    </svg>,
    <svg key="05" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <polygon points="10.5 9.5 14.5 12 10.5 14.5 10.5 9.5" />
      <path d="M11 18.5h2" />
    </svg>,
    <svg key="06" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>,
  ];

  const segIcons = [
    <svg key="s1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>,
    <svg key="s2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 8h10M7 12h6M7 16h4" />
    </svg>,
    <svg key="s3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>,
    <svg key="s4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z" />
    </svg>,
  ];

  return (
    <>
      <PlanetBackground />
      <Navbar />

      <div className="page" id="top">
        <header className="hero">
          <div className="hero-inner">
            <h1 className="hero-title" data-reveal style={{ '--rd': '60ms' }}>
              {isEn ? 'We Design & Build' : 'نصمم ونطوّر'}
              <br />
              <em key={`${isEn ? 'en' : 'ar'}-${phraseIdx}`} className="hero-rotate-word">
                {rotatingWord}
              </em>
            </h1>
            <p className="hero-sub" data-reveal style={{ '--rd': '180ms' }}>
              {isEn
                ? 'We turn your vision into a complete educational platform, mobile app, or custom website — from UI design to launch and ongoing support.'
                : 'نحوّل فكرتك إلى منصة تعليمية متكاملة، تطبيق موبايل، أو موقع احترافي — من التصميم للإطلاق والدعم المستمر.'}
            </p>
            <div className="hero-actions" data-reveal style={{ '--rd': '300ms' }}>
              <a href="#solutions" className="btn btn-primary">
                {isEn ? 'Explore LMS Solutions' : 'استكشف الحلول التعليمية'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a href="#features" className="btn btn-outline">
                {isEn ? 'View Key Features' : 'تعرّف على المميزات'}
              </a>
            </div>
          </div>

          <WorksMarquee />
        </header>

        <section className="section features" id="features">
          <div className="section-head">
            <span className="eyebrow" data-reveal style={{ '--rd': '0ms' }}>
              {isEn ? 'Complete EdTech & Software Suite' : 'منظومة تعليمية وتقنية متكاملة'}
            </span>
            <h2 data-reveal style={{ '--rd': '80ms' }}>
              {isEn ? 'Everything You Need to Launch Your Platform' : 'كل الأدوات لإطلاق وتطوير منصتك التعليمية'}
            </h2>
            <p data-reveal style={{ '--rd': '160ms' }}>
              {isEn
                ? 'From protected video lessons and live classes to automated exams and mobile apps — tailored for your students.'
                : 'من الحصص المسجلة والبث المباشر، إلى الامتحانات والتطبيقات — نبني لك بيئة تعلم ذكية ومخصصة لطلابك.'}
            </p>
          </div>

          <div className="feature-grid">
            {features.map((f, idx) => (
              <article key={f.num} className="card" data-reveal data-depth={f.depth} style={{ '--rd': f.delay }}>
                <div className="card-top">
                  <div className="card-icon" aria-hidden="true">
                    {featureIcons[idx]}
                  </div>
                  <span className="card-num" dir="ltr">
                    {f.num}
                  </span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </article>
            ))}
          </div>

          <div className="edu-segments">
            {segments.map((seg, idx) => (
              <div key={seg.title} className="edu-seg" data-reveal data-depth={seg.depth} style={{ '--rd': seg.delay }}>
                <div className="edu-seg-icon" aria-hidden="true">
                  {segIcons[idx]}
                </div>
                <div>
                  <strong>{seg.title}</strong>
                  <span>{seg.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section showcase" id="solutions">
          <PackagesSection />
          <TrustSection />
        </section>

        <FooterSection />
      </div>
    </>
  );
}
