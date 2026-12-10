import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname, searchParams } = request.nextUrl;
  const localeMatch = pathname.match(/^\/(ar|en)(?=\/|$)/);

  if (!localeMatch) {
    const queryLang = searchParams.get('lang');
    const cookieLang = request.cookies.get('gmct_lang')?.value;
    const lang =
      queryLang === 'en' || queryLang === 'ar'
        ? queryLang
        : cookieLang === 'en'
          ? 'en'
          : 'ar';
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = `/${lang}${pathname === '/' ? '' : pathname}`;
    redirectUrl.searchParams.delete('lang');
    return NextResponse.redirect(redirectUrl);
  }

  const lang = localeMatch[1];
  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = pathname.slice(localeMatch[0].length) || '/';
  rewriteUrl.searchParams.delete('lang');

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-gmct-language', lang);

  const response = NextResponse.rewrite(rewriteUrl, {
    request: { headers: requestHeaders },
  });
  response.cookies.set('gmct_lang', lang, {
    path: '/',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365,
  });
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
