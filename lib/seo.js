import { headers } from 'next/headers';

export async function getRequestLang() {
  return (await headers()).get('x-gmct-language') === 'en' ? 'en' : 'ar';
}

export async function buildPageMetadata(routePath, copy) {
  const lang = await getRequestLang();
  const suffix = routePath === '/' ? '' : routePath;

  return {
    title: lang === 'en' ? copy.titleEn : copy.titleAr,
    description: lang === 'en' ? copy.descriptionEn : copy.descriptionAr,
    alternates: {
      canonical: `/${lang}${suffix}`,
      languages: {
        ar: `/ar${suffix}`,
        en: `/en${suffix}`,
        'x-default': `/ar${suffix}`,
      },
    },
    openGraph: {
      title: lang === 'en' ? copy.titleEn : copy.titleAr,
      description: lang === 'en' ? copy.descriptionEn : copy.descriptionAr,
      locale: lang === 'en' ? 'en_US' : 'ar_EG',
      type: 'website',
    },
  };
}
