// Validator + copier for the boost-x-daily-20261212-2000 entry.
//
// Reads POSTS.json out of the bot directory, makes sure it holds a list of
// one to four distinct X post URLs, and then writes an exact copy of the
// file into the output directory, checking afterwards that the copy is
// byte-for-byte identical to the original.
//
// Environment:
//   MAKEFUN_BOT_DIR    where POSTS.json is read from (default: /bot)
//   MAKEFUN_OUTPUT_DIR where the copy is written (default: /output)
//
// Exits 0 when everything checks out, and non-zero with a message on
// stderr whenever something is wrong.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const FILE_NAME = "POSTS.json";

// A post URL looks like https://x.com/<handle>/status/<digits>.
// The handle is one or more letters, digits or underscores; the id is
// one or more digits.
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

async function main() {
  const sourcePath = join(BOT_DIR, FILE_NAME);
  const targetPath = join(OUTPUT_DIR, FILE_NAME);

  let raw;
  try {
    raw = await readFile(sourcePath);
  } catch (err) {
    fail(`cannot read ${sourcePath}: ${err.message}`);
  }

  let data;
  try {
    data = JSON.parse(raw.toString("utf8"));
  } catch (err) {
    fail(`${FILE_NAME} is not valid JSON: ${err.message}`);
  }

  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    fail(`${FILE_NAME} must be a JSON object with a "posts" array`);
  }

  const posts = data.posts;
  if (!Array.isArray(posts)) {
    fail(`"posts" must be an array`);
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`"posts" must contain between 1 and 4 URLs, found ${posts.length}`);
  }

  const seen = new Set();
  const handles = new Set();
  for (const [index, url] of posts.entries()) {
    if (typeof url !== "string") {
      fail(`posts[${index}] is not a string`);
    }
    if (!POST_URL.test(url)) {
      fail(`posts[${index}] is not a valid X post URL: ${url}`);
    }
    if (seen.has(url)) {
      fail(`duplicate URL in "posts": ${url}`);
    }
    seen.add(url);
    // The bounty requires all posts to come from one X account.
    handles.add(url.split("/")[3]);
  }
  if (handles.size !== 1) {
    fail(`all post URLs must come from the same X handle, found ${handles.size}`);
  }

  try {
    await mkdir(OUTPUT_DIR, { recursive: true });
  } catch (err) {
    fail(`cannot create output directory ${OUTPUT_DIR}: ${err.message}`);
  }

  try {
    await writeFile(targetPath, raw);
  } catch (err) {
    fail(`cannot write ${targetPath}: ${err.message}`);
  }

  let copied;
  try {
    copied = await readFile(targetPath);
  } catch (err) {
    fail(`cannot read back ${targetPath}: ${err.message}`);
  }
  if (!copied.equals(raw)) {
    fail(`copy at ${targetPath} does not match the source file`);
  }

  console.log(`wrote ${posts.length} post URL(s) to ${targetPath}`);
}

await main();
