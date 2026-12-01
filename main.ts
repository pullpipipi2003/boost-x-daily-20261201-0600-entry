const fs = process.getBuiltinModule("node:fs");

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const raw = fs.readFileSync(botDir + "/POSTS.json", "utf8");
const parsed = JSON.parse(raw);

if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must hold 1 to 4 X post URLs under posts");
}

const cleanPosts = parsed.posts.map((u) => {
  if (typeof u !== "string" || !u.includes("/status/")) {
    throw new Error("Invalid X status URL: " + String(u));
  }
  return u.trim();
});

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/POSTS.json", JSON.stringify({ posts: cleanPosts }, null, 2) + "\n", "utf8");
