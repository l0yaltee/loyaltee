// The site's languages. English keeps the unprefixed URLs (/, /ilvol, ...) so
// existing links stay valid; Uzbek and Russian live under /uz/... and /ru/...
import { en, type Dict } from './en';
import { uz } from './uz';
import { ru } from './ru';

export const locales = ['en', 'uz', 'ru'] as const;
export type Locale = (typeof locales)[number];
/** Also the fallback: a page with no translation yet is shown in English. */
export const defaultLocale: Locale = 'en';

export const localeInfo: Record<Locale, { short: string; name: string; og: string; intl: string }> = {
  en: { short: 'EN', name: 'English', og: 'en_US', intl: 'en' },
  uz: { short: 'UZ', name: 'O‘zbekcha', og: 'uz_UZ', intl: 'uz' },
  ru: { short: 'RU', name: 'Русский', og: 'ru_RU', intl: 'ru' },
};

/** localStorage key holding the language the visitor picked. Read in Base.astro. */
export const langStorageKey = 'site-lang';

const dicts: Record<Locale, Dict> = { en, uz, ru };
export const t = (locale: Locale): Dict => dicts[locale];

const isLocale = (s: string | undefined): s is Locale => (locales as readonly string[]).includes(s ?? '');

/** The language of a URL: its first path segment, or English. */
export function localeFromUrl(url: URL): Locale {
  const first = url.pathname.split('/')[1];
  return isLocale(first) && first !== defaultLocale ? first : defaultLocale;
}

/** A path without its language prefix: /uz/ilvol/guides -> /ilvol/guides. */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  if (!isLocale(first) || first === defaultLocale) return pathname;
  return '/' + rest.join('/');
}

/** An internal link in the given language: ('/ilvol#plans', 'uz') -> '/uz/ilvol#plans'. */
export function localizePath(path: string, locale: Locale): string {
  if (locale === defaultLocale || !path.startsWith('/')) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/** The [...locale] route param: none for English, so its pages stay at the root. */
export const localeParam = (locale: Locale) => (locale === defaultLocale ? undefined : locale);

/** getStaticPaths for a page that exists once per language. */
export const localeStaticPaths = () => locales.map((locale) => ({ params: { locale: localeParam(locale) }, props: { locale } }));

export const formatNumber = (n: number, locale: Locale) => new Intl.NumberFormat(localeInfo[locale].intl).format(n);

/**
 * Collection entries for one language. Translations sit in a subfolder named
 * after the language (guides/uz/ringcentral.md); the English file is at the top
 * (guides/ringcentral.md). A missing translation falls back to English, marked
 * `fallback` so the page can say so and keep the text's own lang attribute.
 */
export function entriesFor<E extends { id: string }>(entries: E[], locale: Locale) {
  const base = entries.filter((e) => !e.id.includes('/'));
  return base.map((entry) => {
    const local = locale === defaultLocale ? undefined : entries.find((e) => e.id === `${locale}/${entry.id}`);
    return { slug: entry.id, entry: local ?? entry, fallback: locale !== defaultLocale && !local };
  });
}

export type { Dict };
