import { buildPageMetadata } from '../../lib/seo';

export async function generateMetadata() {
  return buildPageMetadata('/account', {
    titleAr: 'حسابي | GMC Technology',
    titleEn: 'My Account | GMC Technology',
    descriptionAr: 'إدارة بيانات حسابك ومتابعة خدماتك في بوابة عملاء GMC Technology.',
    descriptionEn: 'Manage your GMC Technology client account details and quick actions.',
  });
}

export default function AccountLayout({ children }) {
  return children;
}
