import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/contact', {
    titleAr: 'تواصل معنا | GMC Technology',
    titleEn: 'Contact Us | GMC Technology',
    descriptionAr:
      'تواصل مع فريق GMC Technology لبدء مشروعك — مواقع إلكترونية، تطبيقات Android و iOS، منصات تعليمية، ولوحات تحكم مخصصة.',
    descriptionEn:
      'Contact GMC Technology to launch your LMS platform, Android & iOS mobile app, or custom website.',
  });
}

export default function ContactLayout({ children }) {
  return children;
}
