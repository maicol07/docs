// @ts-check

/**
 * @typedef {'flarum' | 'minecraft'} ProjectFilter
 * @typedef {{ label: string, translations?: Record<string, string>, slug: string }} SidebarLink
 * @typedef {{ label: string, translations?: Record<string, string>, items: SidebarEntry[] }} SidebarGroup
 * @typedef {{ autogenerate: { directory: string } }} SidebarAutogenerate
 * @typedef {string | SidebarLink | SidebarGroup | SidebarAutogenerate} SidebarEntry
 * @typedef {{
 *   label: string,
 *   link: string,
 *   icon: import('@astrojs/starlight/types').StarlightIcon,
 *   badge?: { text: Record<string, string> },
 *   projectFilter?: ProjectFilter,
 *   items: SidebarEntry[],
 * }} TopicDef
 */

/**
 * Single source of truth for site topics (used by `starlightSidebarTopics` in astro.config.mjs
 * and by `ProjectGrid.astro` on the home page).
 * @type {TopicDef[]}
 */
export const TOPICS = [
	{
		label: 'Flarum SSO',
		link: 'flarum-sso/ext/',
		icon: 'puzzle',
		projectFilter: 'flarum',
		items: [
			{ label: 'Extension', translations: { it: 'Estensione' }, slug: 'flarum-sso/ext' },
			{
				label: 'PHP Plugin',
				translations: { it: 'Plugin PHP' },
				items: [
					{ label: 'Overview', translations: { it: 'Panoramica' }, slug: 'flarum-sso/plugins/php' },
					{ label: 'Premium addon install', translations: { it: 'Installazione addon Premium' }, slug: 'flarum-sso/plugins/php/addons-install' },
					{ label: 'Upgrade notes', translations: { it: 'Note di aggiornamento' }, slug: 'flarum-sso/plugins/php/upgrade' },
				],
			},
			{ label: 'WordPress Plugin', translations: { it: 'Plugin WordPress' }, slug: 'flarum-sso/plugins/wordpress' },
		],
	},
	{ label: 'Flarum OIDC', link: 'flarum-oidc-client/', icon: 'padlock', projectFilter: 'flarum', items: ['flarum-oidc-client'] },
	{ label: 'Flarum API Client', link: 'flarum-api-client/', icon: 'seti:php', projectFilter: 'flarum', items: ['flarum-api-client'] },
	{
		label: 'Modpack Sphaxifier',
		link: 'modpack-sphaxifier/',
		icon: 'random',
		projectFilter: 'minecraft',
		badge: { text: { en: 'Archived', it: 'Archiviato' } },
		items: ['modpack-sphaxifier'],
	},
	{
		label: 'Account',
		link: 'account/',
		icon: 'setting',
		items: [{ label: 'Overview', translations: { it: 'Panoramica' }, slug: 'account' }, 'account/login-signup'],
	},
	{
		label: 'Info',
		link: 'legal/terms/',
		icon: 'information',
		items: [
			{ label: 'Legal', translations: { it: 'Note legali' }, items: [{ autogenerate: { directory: 'legal' } }] },
			'translators',
		],
	},
];

/** Config passed directly to `starlightSidebarTopics` (without extra project metadata). */
export const SIDEBAR_TOPICS = TOPICS.map(({ projectFilter: _, ...topic }) => topic);

/**
 * Extracts localized `[label, slug]` pairs from a topic's sidebar items for project card links.
 * @param {SidebarEntry[]} entries
 * @param {string} locale
 * @param {SidebarGroup} [parent]
 * @returns {[label: string, slug: string][]}
 */
export function topicLinks(entries, locale, parent) {
	/** @type {[string, string][]} */
	const result = [];
	for (const entry of entries) {
		if (typeof entry === 'string') {
			result.push([entry, entry]);
		} else if ('slug' in entry) {
			const source = parent && entry.label === 'Overview' ? parent : entry;
			result.push([source.translations?.[locale] ?? source.label, entry.slug]);
		} else if ('items' in entry) {
			result.push(...topicLinks(entry.items, locale, entry));
		}
	}
	return result;
}
