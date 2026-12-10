import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/works', {
    titleAr: 'GMCT — أعمالنا | سابقة الأعمال والمشاريع',
    titleEn: 'Our Work & Portfolio | GMC Technology',
    descriptionAr:
      'مشاريع نفذناها لمؤسسات ومحاضرين، من تطبيقات الهواتف الذكية (Android و iOS) إلى المنصات التعليمية والمواقع الإلكترونية المتكاملة.',
    descriptionEn:
      'Explore educational platforms, Android & iOS mobile apps, and custom websites built by GMC Technology.',
  });
}

export default function WorksLayout({ children }) {
  return children;
}
