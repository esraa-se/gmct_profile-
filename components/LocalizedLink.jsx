'use client';

import NextLink from 'next/link';
import { useLanguage } from './LanguageProvider';

function localizePath(path, lang) {
  const localePrefix = /^\/(ar|en)(?=\/|[?#]|$)/;
  if (localePrefix.test(path)) {
    return path.replace(localePrefix, `/${lang}`);
  }
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

export default function LocalizedLink({ href, ...props }) {
  const { lang } = useLanguage();

  if (typeof href === 'string') {
    const [path, ...suffix] = href.split(/(?=[?#])/);
    const localizedHref = `${localizePath(path, lang)}${suffix.join('')}`;
    return <NextLink href={localizedHref} {...props} />;
  }

  if (href && typeof href === 'object' && typeof href.pathname === 'string') {
    return <NextLink href={{ ...href, pathname: localizePath(href.pathname, lang) }} {...props} />;
  }

  return <NextLink href={href} {...props} />;
}
