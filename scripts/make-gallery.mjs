// Put photos in gallery-src/ then run: node scripts/make-gallery.mjs
import { existsSync } from "node:fs";
import { mkdir, readdir, writeFile } from "node:fs/promises";

const SRC = "gallery-src";
const OUT = "public/gallery";
const MAX_KB = 40; // lower = lighter, less sharp

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC).catch(() => []))
  .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
const sharp = files.length ? (await import("sharp")).default : null;

const wrap = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">${body}</svg>`;

for (let n = 1; n <= 30; n++) {
  const path = `${OUT}/${n}.svg`;
  const file = files[n - 1];
  let svg;

  if (file) {
    let width = 800;
    let quality = 60;
    let data;
    do {
      data = await sharp(`${SRC}/${file}`)
        .rotate()
        .resize(width, width * 1.25, { fit: "cover" })
        .webp({ quality })
        .toBuffer();
      if (quality > 35) quality -= 8;
      else width -= 100;
    } while ((data.length * 4) / 3 > MAX_KB * 1024 && width >= 400);
    svg = wrap(
      `<image width="800" height="1000" href="data:image/webp;base64,${data.toString("base64")}"/>`
    );
  } else if (!existsSync(path)) {
    const hue = (n * 37) % 360;
    svg = wrap(
      `<rect width="800" height="1000" fill="hsl(${hue},45%,38%)"/><circle cx="400" cy="420" r="210" fill="hsl(${hue},70%,62%)"/><text x="400" y="860" font-family="serif" font-size="140" text-anchor="middle" fill="#f6efe2">${n}</text>`
    );
  } else continue;

  await writeFile(path, svg);
  console.log(`${n}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}
