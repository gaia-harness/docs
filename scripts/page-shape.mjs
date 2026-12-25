// Runs before `astro build`. Fails when a page under src/content/docs has a
// paragraph, list item, table cell, or section over the word limits below, so
// a page cannot grow dense one edit at a time. Fix a failure by splitting or
// cutting the text (.claude/rules/docs-writing.md, "Page shape"). Never raise a
// limit to pass.
//
// Frontmatter, code blocks, link targets, file trees, and component markup do
// not count. Text inside an <Aside> does.
//
// Usage: node scripts/page-shape.mjs [folder]
import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const LIMITS = {paragraph: 60, 'list item': 45, 'table cell': 35, section: 250};

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docs = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, 'src/content/docs');

// Same length in, same length out, so line numbers stay true.
const blank = (text) => text.replace(/[^\n]/g, '');

const prose = (source) =>
	source
		.replace(/^---\n[\s\S]*?\n---\n/, blank)
		.replace(/^([ \t]*)(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\2[`~]*[ \t]*$/gm, blank)
		.replace(/^(?:import|export) [\s\S]*?(?=\n[ \t]*\n)/gm, blank)
		.replace(/\{\/\*[\s\S]*?\*\/\}/g, blank)
		.replace(/<FileTree>[\s\S]*?<\/FileTree>/g, blank)
		// A tag, unless it sits in inline code, where `<n>` is a placeholder.
		.replace(/(`+)[^`\n][\s\S]*?\1|<\/?[A-Za-z][^>]*>/g, (match) => (match.startsWith('`') ? match : blank(match)))
		.replace(/\]\([^)\s]*\)/g, ']')
		.replace(/^:::.*$/gm, '');

const countWords = (text) => text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

const HEADING = /^#{1,6} /;
const LIST_ITEM = /^\s*(?:[-*+]|\d+\.) /;

const measure = (source) => {
	const blocks = [];
	let section = {kind: 'section', line: 1, words: 0};
	let open;

	const close = () => {
		if (open) blocks.push(open);
		open = undefined;
	};
	const add = (kind, line, text) => {
		const words = countWords(text);
		section.words += words;
		if (kind === 'table cell') blocks.push({kind, line, words});
		else if (open) open.words += words;
		else open = {kind, line, words};
	};

	prose(source)
		.split('\n')
		.forEach((text, index) => {
			const line = index + 1;

			if (text.trim() === '') close();
			else if (HEADING.test(text)) {
				close();
				blocks.push(section);
				section = {kind: 'section', line, words: 0};
			} else if (text.trimStart().startsWith('|')) {
				close();
				for (const cell of text.split(/(?<!\\)\|/)) add('table cell', line, cell);
			} else if (LIST_ITEM.test(text)) {
				close();
				add('list item', line, text.replace(LIST_ITEM, ''));
			} else add('paragraph', line, text);
		});

	close();
	blocks.push(section);

	return blocks;
};

const entries = await readdir(docs, {recursive: true, withFileTypes: true});
const files = entries
	.filter((entry) => entry.isFile() && /\.mdx?$/.test(entry.name))
	.map((entry) => path.join(entry.parentPath, entry.name))
	.sort();

if (files.length === 0) {
	console.error(`page shape: no pages found under ${docs}`);
	process.exit(1);
}

const failures = [];
for (const file of files) {
	for (const {kind, line, words} of measure(await readFile(file, 'utf8'))) {
		if (words > LIMITS[kind]) {
			failures.push(`${path.relative(root, file)}:${line}: ${kind} of ${words} words, limit ${LIMITS[kind]}`);
		}
	}
}

if (failures.length > 0) {
	console.error(failures.join('\n'));
	console.error(`page shape: ${failures.length} over the limit. Split or cut the text.`);
	process.exit(1);
}

console.log(`page shape: ${files.length} pages within the limits`);
