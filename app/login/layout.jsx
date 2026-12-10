import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/login', {
    titleAr: 'تسجيل الدخول | GMC Technology',
    titleEn: 'Sign In | GMC Technology',
    descriptionAr: 'سجّل دخولك إلى بوابة عملاء GMC Technology لمتابعة مشروعك أو التواصل مع فريق الدعم.',
    descriptionEn: 'Sign in to the GMC Technology client portal to track your project and reach our support team.',
  });
}

export default function LoginLayout({ children }) {
  return children;
}
