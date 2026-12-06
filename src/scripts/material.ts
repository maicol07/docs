// Material Web elements used across the site (M3 Expressive "gb" set first, standard/labs where gb has none).
import '@material/web/labs/gb/components/button/md-gb-button.js';
import '@material/web/labs/gb/components/iconbutton/md-gb-icon-button.js';
import '@material/web/labs/gb/components/fab/md-gb-fab.js';
import '@material/web/labs/gb/components/card/md-gb-card.js';
import '@material/web/labs/navigationbar/navigation-bar.js';
import '@material/web/labs/navigationtab/navigation-tab.js';
import '@material/web/textfield/outlined-text-field.js';
import '@material/web/textfield/filled-text-field.js';
import '@material/web/labs/gb/components/menu/md-gb-menu.js';
import '@material/web/labs/gb/components/menu/md-gb-menu-item.js';
import '@material/web/chips/chip-set.js';
import '@material/web/chips/assist-chip.js';
import { setupListItem } from '@material/web/labs/gb/components/list/list.js';

// Class-based gb list items (native <a> links) need their ripple wired up.
for (const item of document.querySelectorAll<HTMLElement>('.list-item:not(.list-item-static)')) {
	setupListItem(item);
}

// gb menu items have no href: navigate on activation (click also fires for Enter/Space).
document.addEventListener('click', (event) => {
	const item = (event.target as Element | null)?.closest<HTMLElement>('md-gb-menu-item[data-href]');
	if (item?.dataset.href) location.assign(item.dataset.href);
});

let menuCount = 0;

/**
 * Wires an opener to an <md-gb-menu popover>. The menu is CSS-anchored to the opener via the
 * popover `source`. A press that light-dismissed the menu must not reopen it.
 */
export function bindMenu(menu: HTMLElement, opener: HTMLElement): void {
	// Explicit anchor: the implicit one from `source` is dropped on hide, mid exit transition.
	const anchor = `--m3-menu-anchor-${++menuCount}`;
	opener.style.setProperty('anchor-name', anchor);
	menu.style.setProperty('position-anchor', anchor);
	let wasOpen = false;
	opener.addEventListener('pointerdown', () => {
		wasOpen = menu.matches(':popover-open');
	});
	opener.addEventListener('click', () => {
		if (wasOpen || menu.matches(':popover-open')) menu.hidePopover();
		else (menu.showPopover as (options: { source: HTMLElement }) => void)({ source: opener });
		wasOpen = false;
	});
}

// Expressive Code copy buttons (see src/ec-copy-button.mjs): EC's script only binds native buttons.
document.addEventListener('click', async (event) => {
	const button = (event.target as Element | null)?.closest<HTMLElement>('.expressive-code .copy md-gb-icon-button');
	if (!button?.dataset.code) return;
	// EC encodes newlines as U+007F to keep them in the attribute.
	await navigator.clipboard.writeText(button.dataset.code.replaceAll('\u007f', '\n'));
	const live = button.parentElement!.querySelector('[aria-live]')!;
	live.textContent = button.dataset.copied ?? '';
	button.classList.add('copied');
	setTimeout(() => {
		button.classList.remove('copied');
		live.textContent = '';
	}, 1500);
});
