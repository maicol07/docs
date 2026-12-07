import { Hct, hexFromArgb, MaterialDynamicColors, SchemeTonalSpot } from '@material/material-color-utilities';

/** Brand seed color: the single source of the M3 palette. */
export const SEED_COLOR = 0xff1976d2;

/**
 * Builds the `--md-sys-color-*` tokens from the seed as `light-dark()` pairs,
 * so the active theme follows `color-scheme` (set from Starlight's `data-theme`).
 */
function buildThemeCss(): string {
	const seed = Hct.fromInt(SEED_COLOR);
	const light = new SchemeTonalSpot(seed, false, 0, '2025');
	const dark = new SchemeTonalSpot(seed, true, 0, '2025');
	// The 2025 spec keeps tertiary containers light in dark mode; use the classic dark tones instead.
	const darkOverrides: Record<string, number> = {
		tertiary_container: dark.tertiaryPalette.tone(30),
		on_tertiary_container: dark.tertiaryPalette.tone(90),
	};
	const tokens = new MaterialDynamicColors().allColors.map((color) => {
		const name = color.name.replaceAll('_', '-');
		const darkArgb = darkOverrides[color.name] ?? color.getArgb(dark);
		return `--md-sys-color-${name}: light-dark(${hexFromArgb(color.getArgb(light))}, ${hexFromArgb(darkArgb)});`;
	});
	return `:root{${tokens.join('')}}`;
}

export const THEME_CSS = buildThemeCss();
