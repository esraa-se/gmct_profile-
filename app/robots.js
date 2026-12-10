const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gmct.dev';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/ar/login',
          '/en/login',
          '/ar/register',
          '/en/register',
          '/ar/forgot-password',
          '/en/forgot-password',
          '/ar/account',
          '/en/account',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
