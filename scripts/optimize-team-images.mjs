/**
 * Batch-optimizes student portraits placed inside `public/images/team/`
 * to crisp portrait WebP (`max 720x900`, quality 82, ~40-75 KB each) so 100+
 * cards render sharply in both the 3D spiral and fullscreen modal without
 * 4K memory spikes or blurriness.
 *
 * Usage: npm run optimize:team
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const TEAM_DIR = path.join(process.cwd(), "public", "images", "team");
const INPUT_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".avif"]);

async function run() {
  if (!fs.existsSync(TEAM_DIR)) {
    fs.mkdirSync(TEAM_DIR, { recursive: true });
    console.log("Created public/images/team/. Drop raw member photos there and re-run `npm run optimize:team`.");
    return;
  }

  const entries = fs.readdirSync(TEAM_DIR, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && INPUT_EXTS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name);

  if (files.length === 0) {
    console.log("No images found in public/images/team/.");
    return;
  }

  let processed = 0;
  for (const file of files) {
    const srcPath = path.join(TEAM_DIR, file);
    const base = path.basename(file, path.extname(file));
    const destPath = path.join(TEAM_DIR, `${base}.webp`);
    const tmpPath = path.join(TEAM_DIR, `${base}.tmp.webp`);

    await sharp(srcPath)
      .rotate()
      .resize({ width: 720, height: 900, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(tmpPath);

    fs.renameSync(tmpPath, destPath);
    if (srcPath !== destPath) {
      fs.unlinkSync(srcPath);
    }

    const kb = (fs.statSync(destPath).size / 1024).toFixed(1);
    console.log(`Optimized ${base}.webp (${kb} KB)`);
    processed++;
  }

  console.log(`Done: ${processed} team portrait(s) normalized to crisp <=720x900 WebP.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
