// Single source for site locales: used by astro.config.mjs and by the language pickers.
export const LOCALES = {
	en: { label: 'English', lang: 'en' },
	it: { label: 'Italiano', lang: 'it' },
};

/**
 * Path of the same page in another locale (every locale is path-prefixed).
 * @param {string} pathname
 * @param {string} locale
 */
export const localizedPath = (pathname, locale) => pathname.replace(/^\/[^/]+/, `/${locale}`);

/**
 * URL of a docs page in a locale.
 * @param {string} locale
 * @param {string} slug Slug without locale, e.g. `legal/terms`.
 */
export const docPath = (locale, slug) => `/${locale}/${slug}/`;
