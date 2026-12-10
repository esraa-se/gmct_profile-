'use client';

import { useLanguage } from './LanguageProvider';

const PACKAGES_AR = [
  {
    tier: 'START',
    badge: 'البداية المثالية',
    title: 'باقة Start',
    desc: 'كل الأدوات الأساسية لإطلاق منصتك التعليمية.',
    price: '3,500',
    currency: 'جنيه مصري',
    note: 'دفعة واحدة',
    featured: false,
    depth: 22,
    delay: '0ms',
    features: [
      'مدرس واحد',
      'حتى 3 مراحل تعليمية',
      'تطبيق Android',
      'فيديوهات تعليمية وامتحانات',
      'رفع ملفات PDF',
      'حسابات الطلاب ولوحة تحكم',
    ],
  },
  {
    tier: 'PLUS',
    badge: 'تطوير ونمو',
    popular: 'الأكثر اختيارًا',
    title: 'باقة Plus',
    desc: 'إمكانيات إضافية لتطوير تجربة التعليم وإدارة الطلاب.',
    price: '6,200',
    currency: 'جنيه مصري',
    note: 'يبدأ السعر من — Android',
    featured: true,
    depth: 36,
    delay: '90ms',
    features: [
      'حتى 3 مواد و 6 مراحل',
      'إمكانية إضافة تطبيق iOS',
      'حسابات أولياء الأمور',
      'إشعارات فورية للطلاب',
      'رفع الواجبات وتصحيحها',
      'شهادات إلكترونية وأكواد اشتراك',
    ],
  },
  {
    tier: 'PRO',
    badge: 'حل متكامل',
    title: 'باقة Pro',
    desc: 'نظام متكامل لإدارة المؤسسات والمنصات التعليمية.',
    price: '14,600',
    currency: 'جنيه مصري',
    note: 'دفعة واحدة',
    featured: false,
    depth: 22,
    delay: '180ms',
    features: [
      'مواد ومراحل غير محدودة',
      'تطبيق Android و iOS',
      'نظام متعدد المدرسين',
      'لوحات تحكم متقدمة',
      'بوابات دفع ومحفظة طالب',
      'بث مباشر وحضور وغياب',
    ],
  },
];

const PACKAGES_EN = [
  {
    tier: 'START',
    badge: 'Ideal Start',
    title: 'Start Package',
    desc: 'All core tools to launch your online teaching platform.',
    price: '3,500',
    currency: 'EGP',
    note: 'One-time setup',
    featured: false,
    depth: 22,
    delay: '0ms',
    features: [
      'Single instructor',
      'Up to 3 academic grades',
      'Android application',
      'Video lessons & exams',
      'PDF notes & handouts',
      'Student accounts & admin panel',
    ],
  },
  {
    tier: 'PLUS',
    badge: 'Scale & Grow',
    popular: 'Most Popular',
    title: 'Plus Package',
    desc: 'Expanded capabilities to elevate student learning & management.',
    price: '6,200',
    currency: 'EGP',
    note: 'Starting from — Android',
    featured: true,
    depth: 36,
    delay: '90ms',
    features: [
      'Up to 3 subjects & 6 grades',
      'Optional iOS app add-on',
      'Parent portal accounts',
      'Instant push notifications',
      'Homework upload & grading',
      'Digital certificates & access codes',
    ],
  },
  {
    tier: 'PRO',
    badge: 'Full Suite',
    title: 'Pro Package',
    desc: 'Complete enterprise-grade LMS for academies and large teams.',
    price: '14,600',
    currency: 'EGP',
    note: 'One-time setup',
    featured: false,
    depth: 22,
    delay: '180ms',
    features: [
      'Unlimited subjects & grades',
      'Android & iOS apps included',
      'Multi-instructor permissions',
      'Advanced analytics dashboards',
      'Online payments & student wallet',
      'Live streaming & attendance tracking',
    ],
  },
];

export default function PackagesSection() {
  const { isEn } = useLanguage();
  const packages = isEn ? PACKAGES_EN : PACKAGES_AR;

  return (
    <div className="packages-wrap">
      <div className="section-head">
        <span className="eyebrow" data-reveal style={{ '--rd': '0ms' }}>
          {isEn ? 'LMS Platform Packages' : 'باقات المنصات التعليمية'}
        </span>
        <h2 data-reveal style={{ '--rd': '80ms' }}>
          {isEn ? 'Choose the Right Plan for Your Academy' : 'اختر الباقة المناسبة لمنصتك'}
        </h2>
        <p data-reveal style={{ '--rd': '160ms' }}>
          {isEn
            ? 'Transparent plans scaled from solo educators to full multi-teacher academies — with complete ownership of your brand.'
            : 'باقات واضحة تبدأ من المدرس الفردي وحتى المؤسسات التعليمية المتكاملة — بملكية كاملة لهويتك.'}
        </p>
      </div>

      <div className="pricing-grid">
        {packages.map((pkg) => {
          const waText = isEn
            ? `Hello GMC Technology Team, I would like to inquire about the ${pkg.title} (${pkg.price} ${pkg.currency}).`
            : `مرحبًا فريق GMC Technology، أرغب في الاستفسار عن ${pkg.title} (${pkg.price} ${pkg.currency}).`;
          const waHref = `https://wa.me/201501468877?text=${encodeURIComponent(waText)}`;

          return (
            <article
              key={pkg.tier}
              className={`pricing-card${pkg.featured ? ' pricing-card--featured' : ''}`}
              data-reveal
              data-depth={pkg.depth}
              style={{ '--rd': pkg.delay }}
            >
              {pkg.popular && <span className="pricing-popular">{pkg.popular}</span>}

              <div className="pricing-head">
                <span className="pricing-tier" dir="ltr">
                  {pkg.tier}
                </span>
                <span className="pricing-badge">{pkg.badge}</span>
              </div>

              <h3>{pkg.title}</h3>
              <p className="pricing-desc">{pkg.desc}</p>

              <div className="pricing-price">
                <div className="pricing-amount">
                  <strong dir="ltr">{pkg.price}</strong>
                  <span>{pkg.currency}</span>
                </div>
                <small>{pkg.note}</small>
              </div>

              <ul className="pricing-list">
                {pkg.features.map((feat) => (
                  <li key={feat}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pricing-card-foot">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${pkg.featured ? 'btn-primary' : 'btn-outline'} pricing-card-cta`}
                >
                  {isEn ? `Choose ${pkg.title}` : `اطلب ${pkg.title} عبر واتساب`}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="pricing-actions" data-reveal style={{ '--rd': '180ms' }}>
        <a href="#cta" className="btn btn-primary">
          {isEn ? 'Contact Us to Pick Your Plan' : 'تواصل معنا لاختيار باقتك'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  );
}
