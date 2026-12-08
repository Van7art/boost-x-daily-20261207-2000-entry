// boost-x-daily-20261207-2000 entry.
//
// Reads POSTS.json from the repository root and hands the very same bytes
// back in the output directory, after checking the list is well formed.
// The entry itself is the X posts: up to 4 quote posts from one account,
// each quoting or replying to a different @makefunai pool post, each
// carrying @makefunai and the play code in its own words. The house reads
// POSTS.json from the repository and the posts from X; nothing this
// program writes is scored, so all it has to do is copy the file and
// refuse loudly when the file is missing or malformed.
//
// Node 22, standard library only. No network, no clock, no timestamps,
// no randomness, no files outside the repository. The bytes written out
// are the bytes read in, so repeated runs always produce the same output.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_POSTS = 4;

const GOOD_HOSTS = new Set([
  "x.com",
  "twitter.com",
  "www.x.com",
  "mobile.x.com",
  "www.twitter.com",
  "mobile.twitter.com",
]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function isDigits(text: string): boolean {
  return text.length > 0 && [...text].every((ch) => ch >= "0" && ch <= "9");
}

function isHandle(text: string): boolean {
  return /^[A-Za-z0-9_]{1,15}$/.test(text);
}

// A post address as X's Share button gives it:
//   https://x.com/<handle>/status/<digits>
// or the same on twitter.com, with an optional www./mobile. prefix,
// the /i/web/status/<digits> form, and anything after a ? or # ignored.
function isPostUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;
  if (!GOOD_HOSTS.has(url.hostname.toLowerCase())) return false;
  const parts = url.pathname.split("/").filter((part) => part !== "");
  // https://x.com/i/web/status/<digits> (no handle in this form)
  if (parts.length === 4 && parts[0] === "i" && parts[1] === "web") {
    return parts[2] === "status" && isDigits(parts[3]);
  }
  if (parts.length === 3) {
    return isHandle(parts[0]) && parts[1] === "status" && isDigits(parts[2]);
  }
  return false;
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputPath = join(botDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch {
  fail(`cannot read ${inputPath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("POSTS.json must be a JSON object with a posts array");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must contain a posts array");
}
if (posts.length > MAX_POSTS) {
  fail(`POSTS.json lists ${posts.length} posts, at most ${MAX_POSTS} allowed`);
}
for (const post of posts) {
  if (!isPostUrl(post)) {
    fail(`invalid post URL: ${JSON.stringify(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
