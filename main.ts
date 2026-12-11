// Phone Dies at 1%: One-Line Joke Contest (make.fun).
//
// This program writes one funny line to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The line is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the line would fail the gate (empty, or over 140 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke: the phone dies mid-text, so the truncated "I love y" reads
// like a dying person's last words — and the narrator's mum takes it
// that way. The panic is the familiar one (a goodbye text typed as the
// battery gives out), the turn is the mum treating a typo'd fragment as
// a final message, and the punchline agrees with her.
const LINE =
    "My phone died at 1% mid-text, so now my mom thinks 'I love y' were my last words — and honestly, she's not wrong.";

const MAX_CHARS = 140;

// The bounty judges one line: a newline inside the line would split the
// joke in two, so refuse it the same way as an empty or over-long one.
if (LINE.includes('\n') || LINE.includes('\r')) {
    process.stderr.write(
        'phone-dies-1pct: the line must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (LINE.trim().length === 0 || LINE.length > MAX_CHARS) {
    process.stderr.write(
        'phone-dies-1pct: the line is ' + LINE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, LINE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// line above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== LINE) {
    process.stderr.write(
        'phone-dies-1pct: read-back mismatch: entry.txt does not match the line\n',
    );
    process.exit(1);
}
process.stdout.write(
    'phone-dies-1pct: wrote ' + LINE.length + ' characters to ' + entryPath + '\n',
);
