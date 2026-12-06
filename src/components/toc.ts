import type { StarlightRouteData } from '@astrojs/starlight/route-data';

export interface TocLink {
	slug: string;
	text: string;
	depth: number;
}

/** Flattened TOC without the page-title entry. */
export function tocLinks(route: StarlightRouteData): TocLink[] {
	const flatten = (items: NonNullable<StarlightRouteData['toc']>['items']): TocLink[] =>
		items.flatMap(({ slug, text, depth, children }) => [{ slug, text, depth }, ...flatten(children)]);
	const links = route.toc ? flatten(route.toc.items).filter(({ slug }) => slug !== '_top') : [];
	return links;
}
