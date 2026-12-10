'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const LanguageContext = createContext({
  lang: 'ar',
  isEn: false,
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children, initialLang = 'ar' }) {
  const [lang, setLangState] = useState(initialLang);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
  }, [lang]);

  useEffect(() => {
    const urlLang = window.location.pathname.match(/^\/(ar|en)(?=\/|$)/)?.[1];
    if (urlLang) setLangState(urlLang);
  }, [pathname]);

  const setLang = useCallback((nextLang) => {
    if (nextLang !== 'en' && nextLang !== 'ar') return;
    setLangState(nextLang);

    const url = new URL(window.location.href);
    const currentPath = url.pathname.replace(/^\/(ar|en)(?=\/|$)/, '') || '/';
    url.pathname = currentPath === '/' ? `/${nextLang}` : `/${nextLang}${currentPath}`;
    url.searchParams.delete('lang');
    router.replace(`${url.pathname}${url.search}${url.hash}`, { scroll: false });
  }, [router]);

  const toggleLang = useCallback(() => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  }, [lang, setLang]);

  const value = useMemo(
    () => ({
      lang,
      isEn: lang === 'en',
      setLang,
      toggleLang,
    }),
    [lang, setLang, toggleLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
