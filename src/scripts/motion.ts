const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** Runs a DOM update inside a View Transition when supported and motion is allowed. */
export function withViewTransition(update: () => void): ViewTransition | null {
	if (reducedMotion.matches || !document.startViewTransition) {
		update();
		return null;
	}
	return document.startViewTransition(update);
}

/**
 * Single-select behavior for a connected button group of toggle `md-gb-button`s:
 * the pressed button stays selected, the others are released.
 */
export function singleSelect(group: HTMLElement, onSelect: (button: HTMLElement) => void): void {
	const buttons = [...group.querySelectorAll<HTMLElement & { selected: boolean }>('md-gb-button')];
	for (const button of buttons) {
		// Toggle buttons flip themselves on click; `change` fires after that, so we settle state here.
		button.addEventListener('change', () => {
			for (const other of buttons) {
				other.selected = other === button;
				other.toggleAttribute('selected', other === button);
			}
			onSelect(button);
		});
	}
}
