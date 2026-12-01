import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const rawPosts = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(rawPosts) as { posts?: unknown };

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must contain between 1 and 4 post URLs");
}

for (const url of parsed.posts) {
  if (typeof url !== "string" || !/^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[^/]+\/status\/\d+/.test(url)) {
    throw new Error(`Invalid X post URL in POSTS.json: ${String(url)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify({ posts: parsed.posts }, null, 2) + "\n", "utf8");
