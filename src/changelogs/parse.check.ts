// Run with: bun src/changelogs/parse.check.ts
import assert from 'node:assert/strict';
import { parseChangelog } from './parse.ts';

const releases = parseChangelog(`# Changelog
Preamble

<a name="2.0.1"></a>
## [2.0.1](https://github.com/x/y/compare/2.0...2.0.1)

> Released on October 10, 2026

### 🐛 Bug Fixes
- fix

## 3.1 (2023-06-30)
- fix: avatar

~~~md
## Not a release
~~~

## 1.0 - Unpublished
`);

assert.deepEqual(releases, [
	{ version: '2.0.1', date: 'October 10, 2026', body: '### 🐛 Bug Fixes\n- fix' },
	{ version: '3.1', date: '2023-06-30', body: '- fix: avatar\n\n~~~md\n## Not a release\n~~~' },
	{ version: '1.0 - Unpublished', date: null, body: '' },
]);
console.log('parseChangelog ok');
