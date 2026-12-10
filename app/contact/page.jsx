'use client';

import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Link from '../../components/LocalizedLink';
import PlanetBackground from '../../components/PlanetBackground';
import Navbar from '../../components/Navbar';
import FooterSection from '../../components/Footer';
import { useRevealAndLenis } from '../../lib/useRevealAndLenis';
import { useLanguage } from '../../components/LanguageProvider';
import {
  isValidEmailOrPhone,
  scrollAndFocusField,
  validateFullName,
} from '../../lib/validation';

const PROJECT_TYPES = [
  { id: 'lms', labelAr: 'منصة تعليمية وتطبيق طلاب (LMS)', labelEn: 'LMS Platform & Student App' },
  { id: 'mobile', labelAr: 'تطبيق موبايل (Android و iOS)', labelEn: 'Mobile App (Android & iOS)' },
  { id: 'web', labelAr: 'موقع تعريفي أو متجر إلكتروني', labelEn: 'Website or E-Commerce Store' },
  { id: 'system', labelAr: 'لوحة تحكم أو نظام إدارة مخصص (CRM/ERP)', labelEn: 'Custom Dashboard / CRM & ERP' },
  { id: 'consult', labelAr: 'استشارة تقنية / فكرة قيد التخطيط', labelEn: 'Technical Consultation / Discovery' },
];

const NEXT_STEPS_AR = [
  {
    num: '01',
    title: 'استكشاف الفكرة والهدف',
    desc: 'نراجع تفاصيل مشروعك سريعًا ونتواصل معك عبر الواتساب أو مكالمة قصيرة لفهم متطلباتك والجمهور المستهدف.',
  },
  {
    num: '02',
    title: 'خطة واضحة وعرض سعر شفاف',
    desc: 'نرسل لك تقسيم المراحل، المدة الزمنية المتوقعة، والتكلفة الإجمالية بوضوح تام دون أي رسوم خفية.',
  },
  {
    num: '03',
    title: 'تصميم ومعاينة حية قبل الإطلاق',
    desc: 'تتابع معنا كل مرحلة بنسخ تجريبية حتى تسليم المشروع متكاملًا على المتاجر والويب مع دعم فني مستمر.',
  },
];

const NEXT_STEPS_EN = [
  {
    num: '01',
    title: 'Discovery & Goal Alignment',
    desc: 'We review your inquiry quickly and connect on WhatsApp or a brief call to map out requirements and target audience.',
  },
  {
    num: '02',
    title: 'Clear Roadmap & Transparent Quote',
    desc: 'You receive a detailed breakdown of milestones, timeline estimates, and pricing with zero hidden fees.',
  },
  {
    num: '03',
    title: 'UI Design & Live Staging Previews',
    desc: 'Review designs and staging builds at every milestone through launch and ongoing technical support.',
  },
];

export default function ContactPage() {
  useRevealAndLenis();
  const { isEn } = useLanguage();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0].id);
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [details, setDetails] = useState('');
  const [nameError, setNameError] = useState('');
  const [contactError, setContactError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedMail, setCopiedMail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    const typeParam = searchParams.get('type');
    const hasValidType = Boolean(typeParam && PROJECT_TYPES.some((t) => t.id === typeParam));
    if (hasValidType) {
      setSelectedType(typeParam);
    }
    if (window.location.hash === '#contact-form' || hasValidType) {
      const target = document.getElementById('contact-form');
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' }));
      }
    }
  }, [pathname, searchParams]);

  const currentTypeObj = PROJECT_TYPES.find((t) => t.id === selectedType) || PROJECT_TYPES[0];
  const selectedLabel = isEn ? currentTypeObj.labelEn : currentTypeObj.labelAr;

  const buildInquiryText = () => {
    const lines = isEn
      ? [
          'Hello GMC Technology Team,',
          `I would like to inquire about: ${selectedLabel}`,
          name.trim() ? `Name: ${name.trim()}` : null,
          contactInfo.trim() ? `Contact: ${contactInfo.trim()}` : null,
          details.trim() ? `Project Details:\n${details.trim()}` : null,
        ]
      : [
          'مرحبًا فريق GMC Technology،',
          `أرغب في الاستفسار عن: ${selectedLabel}`,
          name.trim() ? `الاسم: ${name.trim()}` : null,
          contactInfo.trim() ? `بيانات التواصل: ${contactInfo.trim()}` : null,
          details.trim() ? `تفاصيل المشروع:\n${details.trim()}` : null,
        ];
    return lines.filter(Boolean).join('\n');
  };

  const whatsappHref = `https://wa.me/201501468877?text=${encodeURIComponent(buildInquiryText())}`;
  const mailHref = `mailto:contact@gmct.dev?subject=${encodeURIComponent(
    `${isEn ? 'New Project Inquiry' : 'استفسار مشروع جديد'} — ${selectedLabel}`,
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  const validateForm = () => {
    let firstInvalidId = '';
    const nextNameErr = validateFullName(name, isEn);
    if (nextNameErr) {
      setNameError(nextNameErr);
      firstInvalidId ||= 'ct-name';
    } else {
      setNameError('');
    }

    if (!isValidEmailOrPhone(contactInfo)) {
      setContactError(
        isEn
          ? 'Enter a valid phone number (8–15 digits) or email address.'
          : 'أدخل رقم هاتف صحيحًا (من 8 إلى 15 رقمًا) أو بريدًا إلكترونيًا صحيحًا.',
      );
      firstInvalidId ||= 'ct-contact';
    } else {
      setContactError('');
    }

    if (firstInvalidId) {
      requestAnimationFrame(() => scrollAndFocusField(firstInvalidId));
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitted(true);
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = () => {
    if (!validateForm()) return;
    window.location.href = mailHref;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('contact@gmct.dev');
      setCopiedMail(true);
      setTimeout(() => setCopiedMail(false), 2200);
    } catch (_) {}
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryText());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch (_) {}
  };

  const nextSteps = isEn ? NEXT_STEPS_EN : NEXT_STEPS_AR;

  return (
    <>
      <PlanetBackground />
      <Navbar />

      <div className="page" id="top">
        <header className="hero ct-hero">
          <div className="hero-inner ct-hero-inner">
            <h1 className="hero-title" data-reveal style={{ '--rd': '80ms' }}>
              {isEn ? (
                <>
                  Contact Us
                  <br />
                  <em>Let&apos;s Build Together</em>
                </>
              ) : (
                <>
                  تواصل معنا
                  <br />
                  <em>لنبدأ مشروعك معًا</em>
                </>
              )}
            </h1>

            <p className="hero-sub" data-reveal style={{ '--rd': '160ms' }}>
              {isEn
                ? 'Tell us briefly about your idea — an educational platform, mobile app, or custom website — and we will reply with a clear roadmap and quote.'
                : 'احكِ لنا فكرتك باختصار — سواء منصة تعليمية، تطبيق موبايل، أو موقع إلكتروني — وسنرد عليك بخطة واضحة وعرض سعر شفاف.'}
            </p>

            <div className="hero-actions" data-reveal style={{ '--rd': '240ms' }}>
              <a href="https://wa.me/201501468877" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {isEn ? 'Chat on WhatsApp Now' : 'تواصل عبر واتساب الآن'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a href="#contact-form" className="btn btn-outline">
                {isEn ? 'Send Project Brief' : 'أرسل تفاصيل مشروعك'}
              </a>
            </div>
          </div>
        </header>

        <section className="section ct-workspace" id="contact-form">
          <div className="section-head ct-head" data-reveal style={{ '--rd': '0ms' }}>
            <span className="eyebrow">{isEn ? 'Direct Channels' : 'قنوات التواصل السريع'}</span>
            <h2>{isEn ? 'Choose Your Preferred Way' : 'اختر الطريقة الأنسب لك'}</h2>
            <p>
              {isEn
                ? 'Send your project brief to start a prefilled WhatsApp chat, or reach us directly via email and phone.'
                : 'يمكنك إرسال تفاصيل مشروعك عبر النموذج لفتح محادثة واتساب جاهزة، أو مراسلتنا مباشرة عبر البريد والهاتف.'}
            </p>
          </div>

          <div className="ct-grid">
            <form className="ct-form-card" onSubmit={handleSubmit} noValidate data-reveal data-depth="20" style={{ '--rd': '40ms' }}>
              <div className="ct-form-head">
                <h3>{isEn ? 'Tell Us About Your Project' : 'أخبرنا عن مشروعك'}</h3>
                <span className="ct-sla-pill">{isEn ? 'Free Consultation' : 'استشارة مجانية'}</span>
              </div>

              <div className="ct-field">
                <span className="ct-label">{isEn ? 'Project Type' : 'نوع المشروع'}</span>
                <div className="ct-type-grid" role="radiogroup" aria-label={isEn ? 'Project Type' : 'نوع المشروع'}>
                  {PROJECT_TYPES.map((type) => {
                    const active = selectedType === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`ct-type-chip${active ? ' active' : ''}`}
                        onClick={() => setSelectedType(type.id)}
                      >
                        {isEn ? type.labelEn : type.labelAr}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="ct-name" className="ct-label">
                    {isEn ? 'Full Name' : 'الاسم الكامل'}
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    className="ct-input"
                    minLength={2}
                    maxLength={60}
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? 'ct-name-error' : undefined}
                    placeholder={isEn ? 'e.g. Ahmed Mohamed' : 'مثال: أحمد محمد'}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    required
                  />
                  {nameError && (
                    <span id="ct-name-error" className="ct-field-error" role="alert">
                      {nameError}
                    </span>
                  )}
                </div>

                <div className="ct-field">
                  <label htmlFor="ct-contact" className="ct-label">
                    {isEn ? 'WhatsApp or Email' : 'رقم الواتساب أو البريد الإلكتروني'}
                  </label>
                  <input
                    id="ct-contact"
                    type="text"
                    className="ct-input"
                    dir="auto"
                    maxLength={254}
                    aria-invalid={Boolean(contactError)}
                    aria-describedby={contactError ? 'ct-contact-error' : undefined}
                    placeholder="+2010... / name@domain.com"
                    value={contactInfo}
                    onChange={(e) => {
                      setContactInfo(e.target.value);
                      if (contactError) setContactError('');
                    }}
                    required
                  />
                  {contactError && (
                    <span id="ct-contact-error" className="ct-field-error" role="alert">
                      {contactError}
                    </span>
                  )}
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="ct-details" className="ct-label">
                  {isEn ? 'Brief Description / Key Requirements' : 'وصف مختصر للفكرة أو المميزات المطلوبة'}
                </label>
                <textarea
                  id="ct-details"
                  rows={4}
                  maxLength={1500}
                  className="ct-textarea"
                  placeholder={
                    isEn
                      ? 'Share what you want to build and your target timeline if any…'
                      : 'احكِ لنا باختصار ما الذي تريد بناءه، والمدة المفضلة إن وجدت…'
                  }
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              <div className="ct-form-actions">
                <button type="submit" className="btn btn-primary ct-submit-btn">
                  {isEn ? 'Send via WhatsApp' : 'إرسال عبر واتساب'}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
                <button type="button" className="btn btn-outline" onClick={handleSendEmail}>
                  {isEn ? 'Send via Email' : 'إرسال عبر البريد'}
                </button>
                <button type="button" className="ct-copy-btn" onClick={handleCopySummary}>
                  {copiedSummary ? (isEn ? 'Copied!' : 'تم نسخ الملخص') : isEn ? 'Copy Brief' : 'نسخ الملخص'}
                </button>
              </div>

              {submitted && (
                <p className="ct-submitted-note" role="status">
                  {isEn
                    ? 'Your brief is ready and WhatsApp has opened — you can also email or copy the summary anytime.'
                    : 'تم تجهيز رسالتك وفتح واتساب مباشرة — يمكنك أيضًا استخدام زر البريد أو نسخ الملخص في أي وقت.'}
                </p>
              )}
            </form>

            <div className="ct-channels">
              <a
                href="https://wa.me/201501468877"
                target="_blank"
                rel="noopener noreferrer"
                className="ct-channel-card ct-channel-card--primary"
                data-reveal
                data-depth="32"
                style={{ '--rd': '80ms' }}
              >
                <div className="ct-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="ct-channel-body">
                  <span className="ct-channel-tag">{isEn ? 'Fastest Response' : 'الأسرع ردًا'}</span>
                  <h4>{isEn ? 'Direct WhatsApp' : 'واتساب مباشر'}</h4>
                  <p className="ct-channel-val" dir="ltr">
                    +201501468877
                  </p>
                  <span className="ct-channel-sub">
                    {isEn
                      ? 'Chat directly with our team to book a demo or request pricing'
                      : 'تحدث مع فريقنا مباشرة لحجز معاينة أو طلب عرض سعر'}
                  </span>
                </div>
              </a>

              <div className="ct-channel-card" data-reveal data-depth="24" style={{ '--rd': '140ms' }}>
                <div className="ct-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div className="ct-channel-body">
                  <h4>{isEn ? 'Official Email' : 'البريد الإلكتروني الرسمي'}</h4>
                  <a href="mailto:contact@gmct.dev" className="ct-channel-val ct-channel-link" dir="ltr">
                    contact@gmct.dev
                  </a>
                  <div className="ct-channel-actions">
                    <button type="button" className="ct-mini-btn" onClick={handleCopyEmail}>
                      {copiedMail ? (isEn ? 'Copied ✓' : 'تم النسخ ✓') : isEn ? 'Copy Email' : 'نسخ البريد'}
                    </button>
                    <a href="mailto:contact@gmct.dev" className="ct-mini-btn">
                      {isEn ? 'Send Email' : 'إرسال رسالة'}
                    </a>
                  </div>
                </div>
              </div>

              <div className="ct-channel-card" data-reveal data-depth="18" style={{ '--rd': '200ms' }}>
                <div className="ct-channel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="ct-channel-body">
                  <h4>{isEn ? 'Working Hours & Coverage' : 'مواعيد العمل والتغطية'}</h4>
                  <p className="ct-channel-sub">
                    {isEn
                      ? 'Saturday – Thursday, 10 AM – 11 PM (Cairo Time)'
                      : 'السبت – الخميس، 10 صباحًا – 11 مساءً بتوقيت القاهرة'}
                  </p>
                  <span className="ct-channel-sub">
                    {isEn
                      ? 'Serving clients across Egypt, Saudi Arabia, Gulf & worldwide remotely'
                      : 'نخدم عملاءنا في مصر والسعودية والخليج عن بُعد'}
                  </span>
                </div>
              </div>

              <div className="ct-channel-card" data-reveal data-depth="14" style={{ '--rd': '260ms' }}>
                <div className="ct-channel-body">
                  <h4>{isEn ? 'Helpful Links' : 'روابط قد تهمك قبل التواصل'}</h4>
                  <div className="ct-quick-nav">
                    <Link href="/works" className="ct-mini-btn">
                      {isEn ? 'Our Work' : 'سابقة أعمالنا'}
                    </Link>
                    <Link href="/faq" className="ct-mini-btn">
                      {isEn ? 'FAQ' : 'الأسئلة الشائعة'}
                    </Link>
                    <Link href="/about" className="ct-mini-btn">
                      {isEn ? 'About Us' : 'من نحن'}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section ct-next">
          <div className="section-head" data-reveal style={{ '--rd': '0ms' }}>
            <span className="eyebrow">{isEn ? 'Our Process' : 'كيف تبدأ معنا'}</span>
            <h2>{isEn ? 'What Happens Next?' : 'ماذا يحدث بعد رسالتك؟'}</h2>
            <p>
              {isEn
                ? 'Clear, organized steps from your first message through a successful launch.'
                : 'خطوات واضحة ومنظمة من لحظة تواصلك وحتى إطلاق مشروعك بنجاح.'}
            </p>
          </div>

          <div className="ct-steps-grid">
            {nextSteps.map((step, i) => (
              <article
                key={step.num}
                className="card ct-step-card"
                data-reveal
                data-depth={24 + i * 10}
                style={{ '--rd': `${i * 80}ms` }}
              >
                <span className="card-num" dir="ltr">
                  {step.num}
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <FooterSection
          eyebrow={isEn ? 'Launch With Confidence' : 'نحو انطلاقة رقمية أقوى'}
          title={isEn ? 'Ready for a Live Demo?' : 'جاهز لمعاينة Demo حية لمشروعك؟'}
          subtitle={
            isEn
              ? 'Book a free demo today and preview your educational platform or app before signing.'
              : 'احجز معاينتك المجانية الآن وشاهد كيف تبدو منصتك أو تطبيقك قبل التعاقد.'
          }
        />
      </div>
    </>
  );
}
