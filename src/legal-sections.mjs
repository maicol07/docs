/** @import { Element, ElementContent } from 'hast' */
/** @import { HastPluginEntry } from 'satteri' */

/**
 * Sätteri hast plugin for legal pages (`/legal/` content): wraps each top-level `h2` and its content in a
 * numbered `<section class="legal-section">` card; content before the first `h2` becomes an unnumbered intro card.
 * Runs before Starlight's heading-link plugins (they're appended after user plugins), so `h2`s are still bare.
 * @type {HastPluginEntry}
 */
export const legalSections = ({ fileURL }) =>
	fileURL?.pathname.includes('/legal/') && {
		name: 'legal-sections',
		after(root, ctx) {
			/** @type {Element[]} */
			const sections = [];
			let number = 0;
			for (const node of root.children) {
				if (sections.length === 0 && node.type === 'text' && !node.value.trim()) continue;
				if (node.type === 'element' && node.tagName === 'h2') {
					number++;
					sections.push({
						type: 'element',
						tagName: 'section',
						properties: { className: ['legal-section'] },
						children: [
							{
								type: 'element',
								tagName: 'span',
								properties: { className: ['legal-badge'], ariaHidden: 'true' },
								children: [{ type: 'text', value: String(number) }],
							},
						],
					});
				} else if (sections.length === 0) {
					sections.push({ type: 'element', tagName: 'section', properties: { className: ['legal-section', 'legal-intro'] }, children: [] });
				}
				sections[sections.length - 1].children.push(/** @type {ElementContent} */ (node));
			}
			ctx.setField(root, 'children', sections);
		},
	};
