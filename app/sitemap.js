const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gmct.dev';

const ROUTES = [
  '',
  '/about',
  '/works',
  '/faq',
  '/contact',
  '/privacy-policy',
  '/terms-conditions',
];

export default function sitemap() {
  const now = new Date();
  const entries = [];

  for (const route of ROUTES) {
    for (const lang of ['ar', 'en']) {
      entries.push({
        url: `${SITE_URL}/${lang}${route}`,
        lastModified: now,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.8,
        alternates: {
          languages: {
            ar: `${SITE_URL}/ar${route}`,
            en: `${SITE_URL}/en${route}`,
          },
        },
      });
    }
  }

  return entries;
}
