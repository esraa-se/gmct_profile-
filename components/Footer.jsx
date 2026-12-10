'use client';

import Link from './LocalizedLink';
import { useLanguage } from './LanguageProvider';

export default function FooterSection({ eyebrow, title, subtitle }) {
  const year = new Date().getFullYear();
  const { isEn } = useLanguage();

  const resolvedEyebrow = eyebrow || (isEn ? 'Smarter Digital Education' : 'نحو تعليم رقمي أذكى');
  const resolvedTitle = title || (isEn ? 'Launch Your Platform Now' : 'انطلق بمنصتك الآن');
  const resolvedSubtitle =
    subtitle ||
    (isEn
      ? 'A branded educational platform, website, or mobile app built for your business — contact us to get started today.'
      : 'منصة تعليمية متكاملة باسمك، أو موقع وتطبيق مخصص لعملك — تواصل معنا لنبدأ اليوم.');

  return (
    <section className="section cta" id="cta">
      <div className="cta-card" data-reveal style={{ '--rd': '40ms' }}>
        <span className="eyebrow" data-reveal style={{ '--rd': '60ms' }}>
          {resolvedEyebrow}
        </span>
        <h2 data-reveal style={{ '--rd': '140ms' }}>
          {resolvedTitle}
        </h2>
        <p data-reveal style={{ '--rd': '220ms' }}>
          {resolvedSubtitle}
        </p>
        <div className="hero-actions" data-reveal style={{ '--rd': '300ms' }}>
          <a href="https://wa.me/201501468877" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            {isEn ? 'Chat on WhatsApp' : 'تواصل عبر واتساب'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
          <Link href="/contact?type=consult#contact-form" className="btn btn-outline">
            {isEn ? 'Book a Free Live Demo' : 'احجز معاينة Demo مجانية'}
          </Link>
        </div>
        <div className="cta-guarantee" data-reveal style={{ '--rd': '360ms' }}>
          <span>{isEn ? 'Free technical consultation' : 'استشارة تقنية مجانية'}</span>
          <span>{isEn ? 'Live interactive Demo before contract' : 'نموذج حي للمنصة قبل التعاقد'}</span>
          <span>{isEn ? 'Continuous post-launch support' : 'دعم فني مستمر بعد الإطلاق'}</span>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-brand">
          <Link href="/" className="brand" aria-label="GMC Technology">
            <img src="/gmct-logo.png" alt="GMC Technology" />
          </Link>
          <p>
            {isEn
              ? 'We deliver modern digital solutions across websites, mobile apps, and educational platforms — focused on speed, reliability, and intuitive UX.'
              : 'نقدّم حلولًا رقمية للمواقع الإلكترونية والتطبيقات، مع التركيز على الجودة والأداء وتجربة المستخدم، بهدف دعم وتحقيق النمو الرقمي.'}
          </p>
          <div className="footer-contact">
            <span>
              {isEn
                ? 'Saturday – Thursday, 10 AM – 11 PM (Cairo Time)'
                : 'السبت – الخميس، 10 صباحاً – 11 مساءً بتوقيت القاهرة'}
            </span>
            <a href="mailto:contact@gmct.dev" dir="ltr">
              contact@gmct.dev
            </a>
            <a href="https://wa.me/201501468877" dir="ltr">
              +201501468877
            </a>
          </div>
          <div className="footer-social" aria-label={isEn ? 'Social media' : 'حساباتنا على التواصل الاجتماعي'}>
            <a href="https://www.instagram.com/gmc_technology" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://www.facebook.com/gmc.technology0" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://www.tiktok.com/@gmc_technology" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
            <a href="https://x.com/gmct_dev" target="_blank" rel="noopener noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4l11.7 16H20L8.3 4H4z" />
                <path d="M4 20l6.8-6.8m2.4-2.4L20 4" />
              </svg>
            </a>
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <h3>{isEn ? 'Pages' : 'الأقسام'}</h3>
            <ul>
              <li><Link href="/">{isEn ? 'Home' : 'الرئيسية'}</Link></li>
              <li><Link href="/about">{isEn ? 'About Us' : 'من نحن'}</Link></li>
              <li><Link href="/works">{isEn ? 'Our Work' : 'أعمالنا'}</Link></li>
              <li><Link href="/faq">{isEn ? 'FAQ' : 'الأسئلة الشائعة'}</Link></li>
              <li><Link href="/contact">{isEn ? 'Contact' : 'تواصل معنا'}</Link></li>
              <li><Link href="/privacy-policy">{isEn ? 'Privacy Policy' : 'سياسة الخصوصية'}</Link></li>
              <li><Link href="/terms-conditions">{isEn ? 'Terms & Conditions' : 'الشروط والأحكام'}</Link></li>
            </ul>
          </div>
          <div>
            <h3>{isEn ? 'Services' : 'الخدمات'}</h3>
            <ul>
              <li><Link href="/contact?type=mobile#contact-form">{isEn ? 'Mobile Apps' : 'تطبيقات الهاتف'}</Link></li>
              <li><Link href="/contact?type=lms#contact-form">{isEn ? 'Educational Platforms' : 'المنصات التعليمية'}</Link></li>
              <li><Link href="/contact?type=web#contact-form">{isEn ? 'Websites & Stores' : 'المواقع الإلكترونية'}</Link></li>
              <li><Link href="/contact?type=system#contact-form">{isEn ? 'Dashboards & CRM/ERP' : 'لوحات التحكم وأنظمة الإدارة'}</Link></li>
            </ul>
          </div>
          <div>
            <h3>{isEn ? 'Connect' : 'التواصل'}</h3>
            <ul>
              <li><Link href="/contact?type=consult#contact-form">{isEn ? 'Request a Demo' : 'احجز معاينة Demo'}</Link></li>
              <li><a href="https://wa.me/201501468877" target="_blank" rel="noopener noreferrer">{isEn ? 'Direct WhatsApp' : 'واتساب مباشر'}</a></li>
              <li><a href="mailto:contact@gmct.dev">{isEn ? 'Email Us' : 'البريد الإلكتروني'}</a></li>
            </ul>
          </div>
        </div>
      </footer>

      <p className="copyright">
        © <span id="year">{year}</span> GMC Technology — {isEn ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
      </p>
    </section>
  );
}
