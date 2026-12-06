// @ts-check
import { readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { LOCALES } from './src/locales.mjs';

/** Old unprefixed English paths (pre-`/en/` builds) → their `/en/` equivalents. */
const legacyRedirects = Object.fromEntries(
	readdirSync('./src/content/docs/en', { recursive: true, encoding: 'utf8' })
		.filter((file) => /\.mdx?$/.test(file))
		.map((file) => file.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, ''))
		.map((slug) => [`/${slug}`, `/en/${slug}`]),
);

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.maicol07.it',
	redirects: legacyRedirects,
	integrations: [
		starlight({
			title: 'Maicol07 Docs',
			favicon: '/android-chrome-512x512.png',
			defaultLocale: 'en',
			locales: LOCALES,
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/maicol07' }],
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: 'Flarum SSO',
					items: [
						'flarum-sso/ext',
						{
							label: 'PHP Plugin',
							translations: { it: 'Plugin PHP' },
							items: ['flarum-sso/plugins/php', 'flarum-sso/plugins/php/addons-install', 'flarum-sso/plugins/php/upgrade'],
						},
						'flarum-sso/plugins/wordpress',
					],
				},
				{ label: 'Flarum OIDC Client', items: ['flarum-oidc-client-v2', 'flarum-oidc-client'] },
				'flarum-api-client',
				'modpack-sphaxifier',
				{ label: 'Account', items: ['account', 'account/login-signup'] },
				{ label: 'Legal', translations: { it: 'Note legali' }, items: [{ autogenerate: { directory: 'legal' } }] },
				'translators',
			],
		}),
	],
});
