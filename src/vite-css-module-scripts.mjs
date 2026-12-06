// @ts-check
import { readFile } from 'node:fs/promises';

const MARKER = '?css-module-script';
// Virtual ids must not end in `.css`, or Vite's CSS pipeline would claim them.
const VIRTUAL_PREFIX = '\0css-module-script:';
const VIRTUAL_SUFFIX = '.sheet.js';
const CSS_MODULE_IMPORT = /(from\s+['"][^'"]+\.css)(['"])\s+with\s*\{\s*type:\s*['"]css['"]\s*\}/g;

/**
 * Bundler support for CSS Module Scripts (`import sheet from './x.css' with { type: 'css' }`),
 * which @material/web's labs/gb elements ship natively and Vite doesn't handle.
 * Each such import resolves to a module exporting a constructed CSSStyleSheet, as in the browser.
 * @returns {import('vite').Plugin}
 */
export function cssModuleScripts() {
	return {
		name: 'css-module-scripts',
		enforce: 'pre',
		transform(code, id) {
			if (!id.includes('@material/web/') || !code.includes("type: 'css'")) return null;
			return { code: code.replace(CSS_MODULE_IMPORT, `$1${MARKER}$2`), map: null };
		},
		async resolveId(source, importer) {
			if (!source.endsWith(MARKER)) return null;
			const resolved = await this.resolve(source.slice(0, -MARKER.length), importer, { skipSelf: true });
			return resolved && `${VIRTUAL_PREFIX}${resolved.id}${VIRTUAL_SUFFIX}`;
		},
		async load(id) {
			if (!id.startsWith(VIRTUAL_PREFIX)) return null;
			const css = await readFile(id.slice(VIRTUAL_PREFIX.length, -VIRTUAL_SUFFIX.length), 'utf8');
			return `const sheet = new CSSStyleSheet();\nsheet.replaceSync(${JSON.stringify(css)});\nexport default sheet;`;
		},
	};
}
