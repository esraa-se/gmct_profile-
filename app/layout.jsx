import './globals.css';
import { IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import RouteLoader from '../components/RouteLoader';
import { LanguageProvider } from '../components/LanguageProvider';
import { SessionProvider } from '../components/SessionProvider';
import { buildPageMetadata, getRequestLang } from '../lib/seo';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-arabic',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-inter',
});

export async function generateMetadata() {
  const base = await buildPageMetadata('/', {
    titleAr: 'GMC Technology | منصات تعليمية وحلول برمجية',
    titleEn: 'GMC Technology | Educational Platforms & Software',
    descriptionAr:
      'متخصصون في بناء المنصات التعليمية (LMS) وتطبيقات المدرسين والمواقع الاحترافية — من التصميم للإطلاق والدعم المستمر.',
    descriptionEn:
      'We build educational platforms, mobile apps, and professional websites — from design through launch and ongoing support.',
  });
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gmct.dev'),
    ...base,
  };
}

const FAVICON_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%2304060f'/%3E%3Cpath d='M12 9L6 16l6 7M20 9l6 7-6 7' stroke='%2343C6F7' stroke-width='3' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

export default async function RootLayout({ children }) {
  const lang = await getRequestLang();

  return (
    <html lang={lang} dir={lang === 'en' ? 'ltr' : 'rtl'} className={`${ibmPlexArabic.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href={FAVICON_URI} />
      </head>
      <body>
        <SessionProvider>
          <LanguageProvider initialLang={lang}>
          <RouteLoader />
          {children}
          </LanguageProvider>
        </SessionProvider>
      </body>
    </html>
  );
}

