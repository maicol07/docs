export interface Release {
	version: string;
	/** Raw date text as written in the changelog ("2023-06-30", "October 10, 2026"). */
	date: string | null;
	body: string;
}

const LINKED_HEADING = /^\[([^\]]+)\]\([^)]*\)\s*(.*)$/;
const DATE_IN_HEADING = /\((\d{4}-\d{2}-\d{2})\)/;
const RELEASED_ON = /^> Released on (.+)$/m;

/**
 * Splits a changelog (git-cliff / keep-a-changelog style) into releases, one per `## ` heading.
 * Text before the first release heading is a preamble and is dropped.
 */
export function parseChangelog(markdown: string): Release[] {
	const chunks = markdown.replace(/^<a name="[^"]*"><\/a>\s*$/gm, '').split(/^## /m).slice(1);
	return chunks.map((chunk) => {
		const newline = chunk.indexOf('\n');
		const heading = (newline === -1 ? chunk : chunk.slice(0, newline)).trim();
		let body = newline === -1 ? '' : chunk.slice(newline + 1);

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
