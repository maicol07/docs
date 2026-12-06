// @ts-check
import { readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import { LOCALES } from './src/locales.mjs';
import { cssModuleScripts } from './src/vite-css-module-scripts.mjs';
import { legalSections } from './src/legal-sections.mjs';
import { m3CopyButton } from './src/ec-copy-button.mjs';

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
	redirects: {
		...legacyRedirects,
		// Legacy v2 docs removed: v3 is the only maintained version.
		'/en/flarum-oidc-client-v2': '/en/flarum-oidc-client',
		'/flarum-oidc-client-v2': '/en/flarum-oidc-client',
	},
	markdown: { processor: satteri({ hastPlugins: [legalSections] }) },
	vite: {
		plugins: [cssModuleScripts()],
		// Pre-bundling bypasses plugin transforms, leaving gb's CSS module imports broken in dev.
		optimizeDeps: { exclude: ['@material/web'] },
		// Its ESM build has extensionless relative imports that Node can't load; always bundle it.
		resolve: { noExternal: ['@material/material-color-utilities'] },
	},
	integrations: [
		starlight({
			title: 'Maicol07 Docs',
			favicon: '/favicon.svg',
			head: [
				{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
			],
			defaultLocale: 'en',
			locales: LOCALES,
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/maicol07' }],
			editLink: { baseUrl: 'https://github.com/maicol07/docs/edit/main/' },
			lastUpdated: true,
			// The mockup shows code on a dark surface in both themes.
			expressiveCode: {
				themes: ['github-dark-default'],
				styleOverrides: { borderRadius: '24px', codeFontFamily: "'Roboto Mono', ui-monospace, monospace" },
				plugins: [m3CopyButton],
			},
			customCss: [
				'@fontsource-variable/google-sans-flex/full.css',
				'@fontsource/roboto-mono/400.css',
				'@fontsource/anta/400.css',
				'@material/web/labs/gb/styles/m3.css',
				'@material/web/labs/gb/components/ripple/ripple.css',
				'@material/web/labs/gb/components/focus/focus-ring.css',
				'@material/web/labs/gb/components/list/list.css',
				'./src/styles/m3-starlight.css',
				'./src/styles/motion.css',
				'./src/styles/custom.css',
			],
			components: {
				Head: './src/components/starlight/Head.astro',
				Header: './src/components/starlight/Header.astro',
				SiteTitle: './src/components/starlight/SiteTitle.astro',
				Search: './src/components/starlight/Search.astro',
				ThemeSelect: './src/components/starlight/ThemeSelect.astro',
				LanguageSelect: './src/components/starlight/LanguageSelect.astro',
				SocialIcons: './src/components/starlight/SocialIcons.astro',
				MobileMenuToggle: './src/components/starlight/MobileMenuToggle.astro',
				Sidebar: './src/components/starlight/Sidebar.astro',
				PageTitle: './src/components/starlight/PageTitle.astro',
				Hero: './src/components/starlight/Hero.astro',
				MarkdownContent: './src/components/starlight/MarkdownContent.astro',
				TableOfContents: './src/components/starlight/TableOfContents.astro',
				MobileTableOfContents: './src/components/starlight/MobileTableOfContents.astro',
				Pagination: './src/components/starlight/Pagination.astro',
				Footer: './src/components/starlight/Footer.astro',
			},
			plugins: [
				starlightLinksValidator({
					// Untranslated pages are served by Starlight's locale fallback.
					errorOnFallbackPages: false,
					// Rendered by Changelog.astro outside the Markdown, so the validator can't see it.
					exclude: ['#changelog'],
				}),
				starlightSidebarTopics(
					[
						{
							label: 'Flarum SSO',
							link: 'flarum-sso/ext/',
							icon: 'puzzle',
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
						{ label: 'Flarum OIDC', link: 'flarum-oidc-client/', icon: 'padlock', items: ['flarum-oidc-client'] },
						{ label: 'Flarum API Client', link: 'flarum-api-client/', icon: 'seti:php', items: ['flarum-api-client'] },
						{
							label: 'Modpack Sphaxifier',
							link: 'modpack-sphaxifier/',
							icon: 'random',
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
					],
					// The home page is a splash page without a topic.
					{ exclude: ['/en', '/it'] },
				),
			],
		}),
	],
});
