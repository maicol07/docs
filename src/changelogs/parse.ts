export interface Release {
	version: string;
	/** Raw date text as written in the changelog ("2023-06-30", "October 10, 2026"). */
	date: string | null;
	body: string;
}

const LINKED_HEADING = /^\[([^\]]+)\]\([^)]*\)\s*(.*)$/;
const DATE_IN_HEADING = /\((\d{4}-\d{2}-\d{2})\)/;
const RELEASED_ON = /^> Released on (.+)$/m;

const FENCE = /^ {0,3}(`{3,}|~{3,})/;

/**
 * Splits a changelog (git-cliff / keep-a-changelog style) into releases, one per `## ` heading.
 * Text before the first release heading is a preamble and is dropped. Headings inside fenced code blocks are ignored.
 */
export function parseChangelog(markdown: string): Release[] {
	const cleaned = markdown.replace(/^<a name="[^"]*"><\/a>\s*$/gm, '');
	const releases: { heading: string; lines: string[] }[] = [];
	let fence: string | null = null;

	for (const line of cleaned.split(/\r?\n/)) {
		const fenceMatch = FENCE.exec(line);
		if (fenceMatch) {
			const marker = fenceMatch[1];
			if (!fence) fence = marker;
			else if (marker[0] === fence[0] && marker.length >= fence.length) fence = null;
		}
		if (!fence && line.startsWith('## ')) {
			releases.push({ heading: line.slice(3).trim(), lines: [] });
		} else if (releases.length > 0) {
			releases[releases.length - 1].lines.push(line);
		}
	}

	return releases.map(({ heading, lines }) => {
		let body = lines.join('\n');
		const linked = LINKED_HEADING.exec(heading);
		let version = linked ? `${linked[1]} ${linked[2]}`.trim() : heading;
		let date = DATE_IN_HEADING.exec(version)?.[1] ?? null;
		version = version.replace(DATE_IN_HEADING, '').trim();

		const released = RELEASED_ON.exec(body);
		if (released) {
			date ??= released[1].trim();
			body = body.replace(RELEASED_ON, '');
		}
		return { version, date, body: body.trim() };
	});
}
