import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/terms-conditions', {
    titleAr: 'الشروط والأحكام | GMC Technology',
    titleEn: 'Terms & Conditions | GMC Technology',
    descriptionAr: 'الشروط والأحكام المنظمة لاستخدام موقع وخدمات GMC Technology.',
    descriptionEn: 'Terms and conditions governing the use of GMC Technology website and services.',
  });
}

export default function TermsLayout({ children }) {
  return children;
}
