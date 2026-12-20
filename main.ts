// boostx-1219 — make.fun boost-x entry program.
//
// Reads POSTS.json from MAKEFUN_BOT_DIR (default /bot), validates that it
// holds 1-4 unique canonical X status URLs, and copies it to
// MAKEFUN_OUTPUT_DIR (default /output)/POSTS.json.
//
// Node 22, standard library only, no network access.
// Exit code 0 on success, 1 on any validation or IO error.
//
// Validation rules, checked in order before anything is copied:
//   1. POSTS.json exists under MAKEFUN_BOT_DIR and parses as JSON.
//   2. It is an object whose "posts" field is an array.
//   3. The array holds between 1 and 4 entries (the bounty cap is four).
//   4. Every entry is a canonical https://x.com/<handle>/status/<digits>
//      URL — no query strings, no trailing paths, no other hosts.
//   5. Entries are unique, so the same quote post cannot be listed twice.
// Only after all five checks pass is the file copied verbatim (byte for
// byte, preserving the author's formatting) into the output directory,
// which is created recursively if it does not exist yet.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Canonical X status URL: https://x.com/<handle>/status/<digits>
// Handles allow letters, digits and underscores (1-15 chars on X).
const STATUS_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const sourcePath = join(botDir, "POSTS.json");
  const destPath = join(outputDir, "POSTS.json");

  let raw: string;
  try {
    raw = readFileSync(sourcePath, "utf8");
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw!);
  } catch {
    fail(`${sourcePath} is not valid JSON`);
  }

  const posts = (data as { posts?: unknown })?.posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json must be an object with a "posts" array');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`posts must contain 1-4 URLs, got ${posts.length}`);
  }
  posts.forEach((post: unknown, index: number) => {
    if (typeof post !== "string" || !STATUS_URL.test(post)) {
      fail(
        `posts[${index}] is not a canonical X status URL ` +
          `(expected https://x.com/<handle>/status/<digits>): ${String(post)}`,
      );
    }
  });
  if (new Set(posts).size !== posts.length) {
    fail("posts must be unique");
  }

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, destPath);

  console.log(`validated ${posts.length} post(s):`);
  for (const post of posts) {
    console.log(`  ${post}`);
  }
  console.log(`copied ${sourcePath} -> ${destPath}`);
  console.log("done: POSTS.json is ready for make.fun to read");
}

main();
