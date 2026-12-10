import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/faq', {
    titleAr: 'الأسئلة الشائعة | GMC Technology',
    titleEn: 'FAQ | GMC Technology',
    descriptionAr: 'إجابات تفصيلية عن المنصات التعليمية (LMS)، التطبيقات، الباقات، والدعم الفني في GMC Technology.',
    descriptionEn: 'Frequently asked questions about GMC Technology LMS platforms, mobile apps, pricing, and support.',
  });
}

export default function FaqLayout({ children }) {
  return children;
}
