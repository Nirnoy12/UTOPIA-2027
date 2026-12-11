#!/usr/bin/env python3
"""Convert gallery JPGs in public/gallery_real into lightweight 4:3 WebP-in-SVG files.

Matches the 4:3 frames used by `components/sections/GalleryArchive.tsx` and
`components/webgl/CurvedSpatialGallery.tsx`.
"""

from __future__ import annotations

import argparse
import base64
import io
import re
from pathlib import Path

from PIL import Image, ImageOps

SUPPORTED_EXTENSIONS = {".jpg", ".jpeg"}
SVG_TEMPLATE = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">'
    '<image width="800" height="600" href="data:image/webp;base64,{data}"/>'
    "</svg>"
)


def sort_key(path: Path) -> tuple[int, int, str]:
    """Order numbered files (e.g. 01-..., 02-...) first, then unnumbered files."""
    match = re.match(r"^(\d+)", path.stem)
    if match:
        return (0, int(match.group(1)), path.name.lower())
    return (1, 0, path.name.lower())


def find_jpgs(src_dir: Path, limit: int) -> list[Path]:
    """Recursively find JPG/JPEG images inside src_dir, preferring numbered files."""
    files = [
        p
        for p in src_dir.rglob("*")
        if p.is_file() and p.suffix.lower() in SUPPORTED_EXTENSIONS and not p.name.startswith(".")
    ]
    numbered = [p for p in files if re.match(r"^\d+", p.stem)]
    if len(numbered) >= limit:
        files = numbered
    return sorted(files, key=sort_key)


def encode_webp_within_budget(img: Image.Image, max_kb: int) -> tuple[bytes, int, int, int]:
    """Crop/resize image to 4:3 and compress as WebP under the base64 byte budget."""
    rgb = ImageOps.exif_transpose(img).convert("RGB")
    orig_w, orig_h = rgb.size
    # Favor upper-center framing for portrait shots so faces stay inside 4:3 tiles
    centering = (0.5, 0.25) if orig_h > orig_w else (0.5, 0.5)
    max_raw_bytes = int(max_kb * 1024 * 3 / 4)

    width = 800
    quality = 72
    best_bytes = b""

    while True:
        height = int(round(width * 0.75))
        fitted = ImageOps.fit(
            rgb,
            (width, height),
            method=Image.Resampling.LANCZOS,
            centering=centering,
        )
        buf = io.BytesIO()
        fitted.save(buf, format="WEBP", quality=quality, method=6)
        best_bytes = buf.getvalue()

        if len(best_bytes) <= max_raw_bytes or (width <= 480 and quality <= 40):
            return best_bytes, width, height, quality

        if quality > 42:
            quality = max(40, quality - 8)
        else:
            width = max(480, width - 80)


def convert_all(src_dir: Path, out_dir: Path, max_kb: int, limit: int) -> None:
    if not src_dir.exists():
        raise FileNotFoundError(f"Source directory not found: {src_dir}")

    files = find_jpgs(src_dir, limit=limit)
    if not files:
        raise RuntimeError(f"No JPG files found in {src_dir}")

    selected = files[:limit]
    out_dir.mkdir(parents=True, exist_ok=True)

    total_src_bytes = 0
    total_out_bytes = 0

    for idx, src_path in enumerate(selected, start=1):
        total_src_bytes += src_path.stat().st_size
        with Image.open(src_path) as img:
            webp_bytes, final_w, final_h, final_q = encode_webp_within_budget(img, max_kb=max_kb)

        b64 = base64.b64encode(webp_bytes).decode("ascii")
        svg_content = SVG_TEMPLATE.format(data=b64)

        out_path = out_dir / f"{idx}.svg"
        out_path.write_text(svg_content, encoding="utf-8")
        out_size = len(svg_content.encode("utf-8"))
        total_out_bytes += out_size

        print(
            f"[{idx:02d}/{len(selected):02d}] {src_path.name} "
            f"({src_path.stat().st_size / (1024 * 1024):.1f} MB) -> "
            f"{out_path.name} ({out_size / 1024:.1f} KB, {final_w}x{final_h}, q={final_q})"
        )

    print(
        f"\nConverted {len(selected)} images: "
        f"{total_src_bytes / (1024 * 1024):.1f} MB -> {total_out_bytes / (1024 * 1024):.2f} MB "
        f"({total_out_bytes / 1024:.1f} KB total)"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Convert gallery_real JPGs into optimized SVG files.")
    parser.add_argument("--src", type=Path, default=Path("public/gallery_real"), help="Source directory with JPGs")
    parser.add_argument("--out", type=Path, default=Path("public/gallery"), help="Output directory for 1.svg..30.svg")
    parser.add_argument("--max-kb", type=int, default=40, help="Target max size per SVG in KB (default: 40)")
    parser.add_argument("--limit", type=int, default=30, help="Maximum number of images to convert (default: 30)")
    args = parser.parse_args()

    convert_all(args.src, args.out, max_kb=args.max_kb, limit=args.limit)


if __name__ == "__main__":
    main()
