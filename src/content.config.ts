import { readFile } from 'node:fs/promises';
import { defineCollection } from 'astro:content';
import type { Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { parseChangelog } from './changelogs/parse';

/** Changelog source per project: upstream CHANGELOG.md, or a local file when the repo has none public. */
const CHANGELOG_SOURCES = {
	'flarum-ext-sso': 'https://raw.githubusercontent.com/maicol07/flarum-ext-sso/HEAD/CHANGELOG.md',
	'flarum-sso-php-plugin': 'https://raw.githubusercontent.com/maicol07/flarum_sso_php_plugin/HEAD/CHANGELOG.md',
	'flarum-sso-wp-plugin': 'https://raw.githubusercontent.com/maicol07/flarum_sso_wp_plugin/HEAD/CHANGELOG.md',
	'flarum-oidc-client': 'src/changelogs/flarum-oidc-client.md',
	'modpack-sphaxifier': 'src/changelogs/modpack-sphaxifier.md',
} as const;
type ChangelogProject = keyof typeof CHANGELOG_SOURCES;
const PROJECTS = Object.keys(CHANGELOG_SOURCES) as [ChangelogProject, ...ChangelogProject[]];

class ChangelogFetchError extends Error {}

/** GET is idempotent: bounded retries with exponential backoff, final failure fails the build. */
async function fetchText(url: string, attempts = 3): Promise<string> {
	for (let attempt = 1; ; attempt++) {
		try {
			const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
			if (response.ok) return await response.text();
			const transient = response.status === 429 || response.status >= 500;
			if (!transient || attempt >= attempts) throw new ChangelogFetchError(`${url} responded ${response.status}`);
		} catch (error) {
			if (error instanceof ChangelogFetchError || attempt >= attempts) throw error;
		}
		await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt));
	}
}

const changelogLoader: Loader = {
	name: 'changelog-loader',
	async load({ store, parseData, renderMarkdown, logger }) {
		store.clear();
		const loaded = await Promise.all(
			PROJECTS.map(async (project) => {
				const source = CHANGELOG_SOURCES[project];
				const markdown = source.startsWith('https://') ? await fetchText(source) : await readFile(source, 'utf8');
				return { project, releases: parseChangelog(markdown) };
			}),
		);
		for (const { project, releases } of loaded) {
			for (const [order, release] of releases.entries()) {
				const id = `${project}/${release.version}`;
				const data = await parseData({ id, data: { project, version: release.version, date: release.date, order } });
				store.set({ id, data, rendered: await renderMarkdown(release.body) });
			}
			logger.info(`${project}: ${releases.length} releases`);
		}
	},
};

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				/** Category label shown above the page title. */
				badge: z.string().optional(),
				/** Hero container color role. */
				tone: z.enum(['primary', 'tertiary', 'neutral']).default('primary'),
				/** Project logo (public path) shown in the hero instead of the decorative shape. */
				logo: z.string().optional(),
				/** Packagist package name (vendor/package): shows its shields in the hero. */
				packagist: z.string().optional(),
				/** Appends the project's changelog to the page. */
				changelog: z.enum(PROJECTS).optional(),
			}),
		}),
	}),
	i18n: defineCollection({
		loader: i18nLoader(),
		schema: i18nSchema({
			extend: z.object({
				'packagist.stable': z.string(),
				'packagist.downloads': z.string(),
				'packagist.unstable': z.string(),
				'packagist.license': z.string(),
				'hero.badge': z.string(),
				'nav.sections': z.string(),
				'nav.breadcrumb': z.string(),
				'nav.docs': z.string(),
				'nav.projects': z.string(),
				'nav.language': z.string(),
				'projects.heading': z.string(),
				'projects.filterLabel': z.string(),
				'projects.filterAll': z.string(),
				'projects.readDocs': z.string(),
				'projects.morePages': z.string(),
				'footer.terms': z.string(),
				'footer.privacy': z.string(),
				'footer.billing': z.string(),
				'changelog.latest': z.string(),
				'changelog.showOlder': z.string(),
				'footer.builtWith': z.string(),
				'billing.subscriptionId': z.string(),
				'billing.subscriptionIdHint': z.string(),
				'billing.manage': z.string(),
				'payment.successTitle': z.string(),
				'payment.errorTitle': z.string(),
				'payment.error': z.string(),
				'payment.subscribed': z.string(),
				'payment.subscribedMonth': z.string(),
				'payment.subscribedYear': z.string(),
				'payment.approved': z.string(),
				'payment.instructions': z.string(),
				'payment.unavailable': z.string(),
			}),
		}),
	}),
	changelogs: defineCollection({
		loader: changelogLoader,
		schema: z.object({
			project: z.enum(PROJECTS),
			version: z.string(),
			date: z.string().nullable(),
			order: z.number().int(),
		}),
	}),
};
