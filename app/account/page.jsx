'use client';

import { useEffect, useState } from 'react';
import Link from '../../components/LocalizedLink';
import Navbar from '../../components/Navbar';
import AuthShell from '../../components/AuthShell';
import { useLanguage } from '../../components/LanguageProvider';
import { useRevealAndLenis } from '../../lib/useRevealAndLenis';
import { signOut, useSession } from 'next-auth/react';
import { isValidPhone, scrollAndFocusField, validateFullName } from '../../lib/validation';

const AUTH_STORAGE_KEY = 'gmct_auth_user';

export default function AccountPage() {
  useRevealAndLenis();
  const { isEn, lang } = useLanguage();
  const { data: session } = useSession();
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (session?.user) {
      const nextUser = {
        name: session.user.name || session.user.email || 'GMC User',
        email: session.user.email || '',
        phone: '',
        provider: 'social',
      };
      setUser(nextUser);
      setEditName(nextUser.name);
      setLoaded(true);
      return;
    }

    try {
      const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setUser(parsed);
        setEditName(parsed?.name || '');
        setEditPhone(parsed?.phone || '');
      }
    } catch (_) {}
    setLoaded(true);
  }, [session]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const errors = {};
    let firstInvalidId = '';

    const nameErr = validateFullName(editName, isEn);
    if (nameErr) {
      errors.name = nameErr;
      firstInvalidId ||= 'acc-name';
    }
    if (editPhone.trim() && !isValidPhone(editPhone)) {
      errors.phone = isEn
        ? 'Enter a valid phone number (8–15 digits).'
        : 'أدخل رقم هاتف صحيحًا (من 8 إلى 15 رقمًا).';
      firstInvalidId ||= 'acc-phone';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      requestAnimationFrame(() => scrollAndFocusField(firstInvalidId));
      return;
    }

    const updated = {
      ...user,
      name: editName.trim(),
      phone: editPhone.trim(),
    };

    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event('gmct-auth-change'));
    } catch (_) {}

    setUser(updated);
    setFieldErrors({});
    setEditing(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleLogout = () => {
    if (session?.user) {
      signOut({ callbackUrl: `/${lang}/login` });
      return;
    }
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      window.dispatchEvent(new Event('gmct-auth-change'));
    } catch (_) {}
    setUser(null);
  };

  if (!loaded) {
    return (
      <AuthShell mode="login">
        <div className="au-signed-box">
          <p className="au-signed-desc">{isEn ? 'Loading account…' : 'جاري تحميل بيانات الحساب…'}</p>
        </div>
      </AuthShell>
    );
  }

  if (!user) {
    return (
      <AuthShell mode="login">
        <div className="au-signed-box">
          <h2>{isEn ? 'You Are Not Signed In' : 'لست مسجل الدخول حاليًا'}</h2>
          <p className="au-signed-desc">
            {isEn
              ? 'Sign in or create a new account to view and manage your profile.'
              : 'سجّل دخولك أو أنشئ حسابًا جديدًا لعرض وإدارة بيانات حسابك.'}
          </p>
          <div className="au-signed-actions">
            <Link href="/login" className="btn btn-primary">
              {isEn ? 'Sign In' : 'تسجيل الدخول'}
            </Link>
            <Link href="/register" className="btn btn-outline">
              {isEn ? 'Create Account' : 'إنشاء حساب جديد'}
            </Link>
          </div>
        </div>
      </AuthShell>
    );
  }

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
        <main className="page-main acc-main">
          <section className="acc-header-card">
            <div className="acc-user-row">
              <div className="acc-avatar" aria-hidden="true">
                {(user.name || 'G').slice(0, 1).toUpperCase()}
              </div>
              <div className="acc-user-meta">
                <span className="acc-badge">
                  {user.provider === 'social'
                    ? isEn
                      ? 'Social Account'
                      : 'حساب متصل'
                    : isEn
                      ? 'Client Account'
                      : 'حساب العميل'}
                </span>
                <h1>{user.name}</h1>
                <p dir="ltr">{user.email || user.phone}</p>
              </div>
            </div>

            <button type="button" className="au-logout-btn acc-logout" onClick={handleLogout}>
              {isEn ? 'Sign Out' : 'تسجيل الخروج'}
            </button>
          </section>

          {savedNotice && (
            <div className="au-alert au-alert--info acc-notice" role="status">
              {isEn ? 'Profile updated successfully.' : 'تم تحديث بيانات الحساب بنجاح.'}
            </div>
          )}

          <div className="acc-grid">
            <section className="acc-panel">
              <div className="acc-panel-head">
                <h2>{isEn ? 'Account Details' : 'بيانات الحساب'}</h2>
                {user.provider !== 'social' && !editing && (
                  <button
                    type="button"
                    className="acc-edit-btn"
                    onClick={() => setEditing(true)}
                  >
                    {isEn ? 'Edit' : 'تعديل'}
                  </button>
                )}
              </div>

              {editing ? (
                <form className="au-form" onSubmit={handleSaveProfile} noValidate>
                  <div className="au-field">
                    <label htmlFor="acc-name" className="ct-label">
                      {isEn ? 'Full Name' : 'الاسم الكامل'}
                    </label>
                    <input
                      id="acc-name"
                      type="text"
                      className="ct-input"
                      minLength={2}
                      maxLength={18}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'acc-name-error' : undefined}
                      value={editName}
                      onChange={(e) => {
                        setEditName(e.target.value);
                        if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
                      }}
                      required
                    />
                    {fieldErrors.name && (
                      <span id="acc-name-error" className="ct-field-error" role="alert">
                        {fieldErrors.name}
                      </span>
                    )}
                  </div>

                  <div className="au-field">
                    <label htmlFor="acc-phone" className="ct-label">
                      {isEn ? 'WhatsApp / Phone' : 'رقم الواتساب / الهاتف'}
                    </label>
                    <input
                      id="acc-phone"
                      type="tel"
                      className="ct-input"
                      dir="ltr"
                      maxLength={20}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'acc-phone-error' : undefined}
                      placeholder="+2010..."
                      value={editPhone}
                      onChange={(e) => {
                        setEditPhone(e.target.value);
                        if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                      }}
                    />
                    {fieldErrors.phone && (
                      <span id="acc-phone-error" className="ct-field-error" role="alert">
                        {fieldErrors.phone}
                      </span>
                    )}
                  </div>

                  <div className="acc-form-actions">
                    <button type="submit" className="btn btn-primary">
                      {isEn ? 'Save Changes' : 'حفظ التعديلات'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setEditing(false);
                        setFieldErrors({});
                      }}
                    >
                      {isEn ? 'Cancel' : 'إلغاء'}
                    </button>
                  </div>
                </form>
              ) : (
                <dl className="acc-info-list">
                  <div className="acc-info-row">
                    <dt>{isEn ? 'Name' : 'الاسم'}</dt>
                    <dd>{user.name}</dd>
                  </div>
                  <div className="acc-info-row">
                    <dt>{isEn ? 'Email' : 'البريد الإلكتروني'}</dt>
                    <dd dir="ltr">{user.email || (isEn ? 'Not set' : 'غير مضاف')}</dd>
                  </div>
                  <div className="acc-info-row">
                    <dt>{isEn ? 'WhatsApp / Phone' : 'رقم الواتساب'}</dt>
                    <dd dir="ltr">{user.phone || (isEn ? 'Not set' : 'غير مضاف')}</dd>
                  </div>
                </dl>
              )}
            </section>

            <section className="acc-panel">
              <div className="acc-panel-head">
                <h2>{isEn ? 'Quick Actions' : 'روابط سريعة'}</h2>
              </div>

              <div className="acc-actions-list">
                <Link href="/contact?type=consult#contact-form" className="acc-action-item">
                  <div>
                    <strong>{isEn ? 'Book a Free Demo' : 'احجز معاينة Demo مجانية'}</strong>
                    <span>{isEn ? 'Start a new platform or app project' : 'ابدأ مشروع منصة أو تطبيق جديد'}</span>
                  </div>
                  <span className="acc-action-arrow" aria-hidden="true">→</span>
                </Link>

                <Link href="/works" className="acc-action-item">
                  <div>
                    <strong>{isEn ? 'Our Portfolio' : 'تصفح سابقة الأعمال'}</strong>
                    <span>{isEn ? 'Explore live apps & platforms' : 'شاهد التطبيقات والمنصات المنفذة'}</span>
                  </div>
                  <span className="acc-action-arrow" aria-hidden="true">→</span>
                </Link>

                <Link href="/faq" className="acc-action-item">
                  <div>
                    <strong>{isEn ? 'Help & FAQ' : 'الأسئلة الشائعة'}</strong>
                    <span>{isEn ? 'Pricing, timeline & support details' : 'تفاصيل الباقات ومدة التنفيذ والدعم'}</span>
                  </div>
                  <span className="acc-action-arrow" aria-hidden="true">→</span>
                </Link>

                <a
                  href="https://wa.me/201501468877"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="acc-action-item"
                >
                  <div>
                    <strong>{isEn ? 'Direct WhatsApp' : 'تواصل مباشر عبر واتساب'}</strong>
                    <span dir="ltr">+201501468877</span>
                  </div>
                  <span className="acc-action-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
