declare module 'virtual:starlight/user-config' {
	import type { StarlightIcon } from '@astrojs/starlight/types';

	const config: {
		social?: ReadonlyArray<{ icon: StarlightIcon; label: string; href: string }>;
	};
	export default config;
}
