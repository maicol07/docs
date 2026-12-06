// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.maicol07.it',
	integrations: [
		starlight({
			title: 'Maicol07 Docs',
			favicon: '/android-chrome-512x512.png',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				it: { label: 'Italiano', lang: 'it' },
			},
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
