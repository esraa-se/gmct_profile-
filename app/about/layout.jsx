import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/about', {
    titleAr: 'من نحن | GMC Technology',
    titleEn: 'About Us | GMC Technology',
    descriptionAr:
      'تعرف على فريق GMC Technology ورؤيتنا في بناء المنصات التعليمية (LMS) وتطبيقات الهواتف والمواقع الاحترافية.',
    descriptionEn:
      'Learn about GMC Technology and our mission to build custom LMS platforms, mobile apps, and high-performance websites.',
  });
}

export default function AboutLayout({ children }) {
  return children;
}
