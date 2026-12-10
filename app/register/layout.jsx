import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/register', {
    titleAr: 'إنشاء حساب جديد | GMC Technology',
    titleEn: 'Create Account | GMC Technology',
    descriptionAr: 'أنشئ حسابك في بوابة عملاء GMC Technology لبدء مشروعك أو حجز معاينة حية.',
    descriptionEn: 'Create your GMC Technology client account to start your project or book a live demo.',
  });
}

export default function RegisterLayout({ children }) {
  return children;
}
