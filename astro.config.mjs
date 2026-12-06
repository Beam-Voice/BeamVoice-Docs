// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://docs.beamvoice.net',
	integrations: [
		starlight({
			title: 'BeamVoice Docs',
			description: 'Proximity voice chat for BeamMP servers.',
			logo: {
				light: './src/assets/logo-light.png',
				dark: './src/assets/logo-dark.png',
				alt: 'BeamVoice',
			},
			favicon: '/favicon.svg',
			head: [
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
			],
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				fr: { label: 'Français', lang: 'fr' },
			},
			social: [
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/R2cKkmrVFA' },
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Beam-Voice' },
			],
			editLink: {
				baseUrl: 'https://github.com/Beam-Voice/BeamVoice-Docs/edit/main/',
			},
			customCss: [
				'@fontsource-variable/inter',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/brand.css',
			],
			expressiveCode: {
				themes: ['github-dark-default', 'github-light-default'],
				styleOverrides: { textMarkers: { markHue: '45' } },
			},
			sidebar: [
				{
					label: 'Players',
					translations: { fr: 'Joueurs' },
					items: ['players/join', 'players/settings', 'players/troubleshooting'],
				},
				{
					label: 'Server owners',
					translations: { fr: 'Propriétaires de serveur' },
					items: [
						'server/key',
						'server/install',
						'server/configuration',
						'server/commands',
						'server/updating',
					],
				},
				{
					label: 'Developers',
					translations: { fr: 'Développeurs' },
					items: ['api', 'api/functions', 'api/events', 'api/errors'],
				},
				{
					label: 'Help',
					translations: { fr: 'Aide' },
					items: [
						'faq',
						{
							label: 'Service status',
							translations: { fr: 'État du service' },
							link: 'https://status.beamvoice.net',
							attrs: { target: '_blank', rel: 'noopener' },
						},
						{
							label: 'Discord',
							link: 'https://discord.gg/R2cKkmrVFA',
							attrs: { target: '_blank', rel: 'noopener' },
						},
					],
				},
			],
		}),
	],
});
