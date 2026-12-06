/** @import { Element } from 'hast' */

/** @param {string} name @param {string} d @returns {Element} 24px Material Symbols glyph. */
const icon = (name, d) => ({
	type: 'element',
	tagName: 'svg',
	properties: { className: [`m3-copy-${name}`], viewBox: '0 0 24 24', width: 24, height: 24, fill: 'currentColor', ariaHidden: 'true' },
	children: [{ type: 'element', tagName: 'path', properties: { d }, children: [] }],
});

/**
 * Expressive Code plugin: swaps the frames plugin's native copy `<button>` for an `<md-gb-icon-button>`
 * (data attributes kept). EC's own copy script targets `.copy button`, so `material.ts` handles the click.
 * @type {import('@astrojs/starlight/expressive-code').ExpressiveCodePlugin}
 */
export const m3CopyButton = {
	name: 'm3-copy-button',
	hooks: {
		postprocessRenderedBlock({ renderData }) {
			const copy = renderData.blockAst.children.find(
				(node) => node.type === 'element' && /** @type {string[]} */ (node.properties.className ?? []).includes('copy'),
			);
			if (copy?.type !== 'element') return;
			const button = copy.children.find((node) => node.type === 'element' && node.tagName === 'button');
			if (button?.type !== 'element') return;
			const { title, ...data } = button.properties;
			button.tagName = 'md-gb-icon-button';
			button.properties = { ...data, size: 'sm', ariaLabel: String(title) };
			button.children = [
				icon('idle', 'M9 18q-.825 0-1.412-.587T7 16V4q0-.825.588-1.412T9 2h9q.825 0 1.413.588T20 4v12q0 .825-.587 1.413T18 18zm0-2h9V4H9zm-4 6q-.825 0-1.412-.587T3 20V6h2v14h11v2zm4-6V4z'),
				icon('done', 'm9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z'),
			];
		},
	},
};
