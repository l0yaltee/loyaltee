// Number formatting, kept apart from index.ts so the dictionaries can use it
// without importing themselves. The locale codes are BCP 47 tags as they are.
import type { Locale } from './index';

/** 69000 -> "69,000" in English, "69 000" in Uzbek and Russian. */
export const formatNumber = (n: number, locale: Locale) => new Intl.NumberFormat(locale).format(n);
