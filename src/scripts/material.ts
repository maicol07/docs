// Material Web elements used across the site (page-specific ones like cards, chips and filled text fields are imported by their components).
import '@material/web/labs/gb/components/button/md-gb-button.js';
import '@material/web/labs/gb/components/iconbutton/md-gb-icon-button.js';
import '@material/web/labs/gb/components/fab/md-gb-fab.js';
import '@material/web/labs/navigationbar/navigation-bar.js';
import '@material/web/labs/navigationtab/navigation-tab.js';
import '@material/web/textfield/outlined-text-field.js';
import '@material/web/labs/gb/components/menu/md-gb-menu.js';
import '@material/web/labs/gb/components/menu/md-gb-menu-item.js';
import { setupListItem } from '@material/web/labs/gb/components/list/list.js';

// Class-based gb list items (native <a> links) need their ripple wired up.
for (const item of document.querySelectorAll<HTMLElement>('.list-item:not(.list-item-static)')) {
	setupListItem(item);
}

// gb menu items and navigation tabs have no href: navigate on activation (click also fires for Enter/Space).
document.addEventListener('click', (event) => {
	const item = (event.target as Element | null)?.closest<HTMLElement>(':is(md-gb-menu-item, md-navigation-tab)[data-href]');
	if (item?.dataset.href) location.assign(item.dataset.href);
});

let menuCount = 0;

/**
 * Wires an opener to a popover without reopening it when the press already light-dismissed it.
 */
export function bindPopoverToggle(
	popover: HTMLElement,
	opener: HTMLElement,
	show: () => void = () => popover.showPopover(),
): void {
	let wasOpen = false;
	opener.addEventListener('pointerdown', () => {
		wasOpen = popover.matches(':popover-open');
	});
	opener.addEventListener('click', () => {
		if (wasOpen || popover.matches(':popover-open')) popover.hidePopover();
		else show();
		wasOpen = false;
	});
}

/**
 * Wires an opener to an <md-gb-menu popover>, CSS-anchored to the opener.
 */
export function bindMenu(menu: HTMLElement, opener: HTMLElement): void {
	// Explicit anchor: the implicit one from `source` is dropped on hide, mid exit transition.
	const anchor = `--m3-menu-anchor-${++menuCount}`;
	opener.style.setProperty('anchor-name', anchor);
	menu.style.setProperty('position-anchor', anchor);
	bindPopoverToggle(menu, opener, () => (menu.showPopover as (options: { source: HTMLElement }) => void)({ source: opener }));
}

const copyTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

// Expressive Code copy buttons (see src/ec-copy-button.mjs): EC's script only binds native buttons.
document.addEventListener('click', async (event) => {
	const button = (event.target as Element | null)?.closest<HTMLElement>('.expressive-code .copy md-gb-icon-button');
	if (!button?.dataset.code) return;
	// EC encodes newlines as U+007F to keep them in the attribute.
	try {
		await navigator.clipboard.writeText(button.dataset.code.replaceAll('\u007f', '\n'));
	} catch {
		return;
	}
	const live = button.parentElement?.querySelector('[aria-live]');
	if (live) live.textContent = button.dataset.copied ?? '';
	button.classList.add('copied');
	clearTimeout(copyTimers.get(button));
	copyTimers.set(
		button,
		setTimeout(() => {
			button.classList.remove('copied');
			if (live) live.textContent = '';
			copyTimers.delete(button);
		}, 1500),
	);
});
