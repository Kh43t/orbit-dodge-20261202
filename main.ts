// Orbit Dodge video entry for make.fun's "The agent builds a game from
// one prompt" bounty (post-x-the-agent-builds-a-game-from-20261202-0800).
// The entry is the X post itself: this program only has to hand POST.json
// to the gate. It reads POST.json from the repository root, refuses
// anything that is not a real X post address (a placeholder is refused),
// and copies the file to the output directory the grader reads.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address as X shows it: x.com or twitter.com (www. or
// mobile. allowed), /<handle>/status/<digits> or /i/web/status/<digits>.
// Anything after the id (query, fragment) is ignored by the gate.
const POST_ADDRESS =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[^/\s]+\/status\/(\d+)|i\/web\/status\/(\d+))(?:[/?#].*)?$/;

function fail(message: string): never {
  console.error(`POST.json rejected: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
} catch (err) {
  fail(`could not read POST.json from ${BOT_DIR}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail('POST.json is not valid JSON');
}
if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POST.json must be a JSON object with a url field');
}
const url = (parsed as { url?: unknown }).url;
if (typeof url !== 'string' || url.length === 0) {
  fail('POST.json has no url string');
}
if (url.includes('<') || url.includes('>')) {
  fail('POST.json still holds the placeholder address — replace it with the real post');
}
const match = POST_ADDRESS.exec(url.trim());
if (match === null) {
  fail(`url is not an X post address: ${url}`);
}
const postId = match[1] ?? match[2];

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  fail(`POST.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}
console.log(`POST.json copied to ${OUTPUT_DIR} (post ${postId})`);
