// Records each demos/<slug>.html to media/<slug>.webm + a poster frame.
// Usage: node scripts/record.mjs [slug ...]   (needs `playwright` installed)
import { chromium } from "playwright";
import { readdirSync, renameSync, rmSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const all = readdirSync(join(root, "demos")).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5));
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : all;
const tmp = join(root, "media", ".tmp");
mkdirSync(tmp, { recursive: true });
const browser = await chromium.launch();
for (const slug of slugs) {
  const size = { width: 1280, height: 800 };
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1, recordVideo: { dir: tmp, size } });
  const page = await ctx.newPage();
  await page.goto("file://" + join(root, "demos", slug + ".html"));
  await page.waitForFunction(() => window.DEMO_DONE === true, null, { timeout: 90000, polling: 200 });
  await page.screenshot({ path: join(root, "media", slug + ".jpg"), type: "jpeg", quality: 85 });
  const video = page.video();
  await ctx.close();
  renameSync(await video.path(), join(root, "media", slug + ".webm"));
  console.log("recorded", slug);
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });
