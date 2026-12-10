import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/forgot-password', {
    titleAr: 'استعادة كلمة المرور | GMC Technology',
    titleEn: 'Forgot Password | GMC Technology',
    descriptionAr: 'استعد الوصول إلى حسابك في بوابة عملاء GMC Technology.',
    descriptionEn: 'Reset your password and recover access to your GMC Technology client account.',
  });
}

export default function ForgotPasswordLayout({ children }) {
  return children;
}
