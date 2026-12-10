import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/privacy-policy', {
    titleAr: 'سياسة الخصوصية | GMC Technology',
    titleEn: 'Privacy Policy | GMC Technology',
    descriptionAr: 'سياسة الخصوصية وحماية البيانات الخاصة بخدمات ومنصات GMC Technology.',
    descriptionEn: 'Privacy policy and data protection practices for GMC Technology services and platforms.',
  });
}

export default function PrivacyLayout({ children }) {
  return children;
}
