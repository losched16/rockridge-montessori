#!/usr/bin/env python3
"""Download the stand-in photography listed in src/content/photos.json and write
responsive WebP sizes to public/assets/img/photos/. Also writes an Open Graph image
and src/content/photos.generated.json (intrinsic sizes used for width/height attrs).

Usage:  python3 scripts/build-images.py
Needs:  Pillow (pip install pillow). Source files are cached in .cache/photos (git-ignored).
"""
import json, pathlib, urllib.request, io, sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "src/content/photos.json"
OUT = ROOT / "public/assets/img/photos"
CACHE = ROOT / ".cache/photos"
WIDTHS = [480, 800, 1200, 1800]
OUT.mkdir(parents=True, exist_ok=True); CACHE.mkdir(parents=True, exist_ok=True)

photos = json.loads(MANIFEST.read_text())["photos"]
generated = {}
for name, p in photos.items():
    src = CACHE / f"{name}.jpg"
    if not src.exists():
        url = p.get("url") or f"https://images.unsplash.com/photo-{p['cdn']}?fm=jpg&q=85&w=2200&fit=max&auto=format"
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        src.write_bytes(urllib.request.urlopen(req, timeout=60).read())
    im = Image.open(src).convert("RGB")
    W, H = im.size
    sizes = []
    for w in WIDTHS:
        if w > W and sizes:   # never upscale; keep at least one size
            continue
        tw = min(w, W); th = round(H * tw / W)
        out = OUT / f"{name}-{tw}.webp"
        im.resize((tw, th), Image.LANCZOS).save(out, "WEBP", quality=76, method=6)
        sizes.append(tw)
    generated[name] = {"w": W, "h": H, "sizes": sizes}
    print(f"{name:16s} {W}x{H}  sizes={sizes}")

# Open Graph image: 1200x630 crop from a wide photo
og_src = Image.open(CACHE / "calm-table.jpg").convert("RGB")
W, H = og_src.size; target = 1200 / 630
cw = W; ch = round(W / target)
if ch > H: ch = H; cw = round(H * target)
left = round((W - cw) * 0.62); top = round((H - ch) * 0.45)
og = og_src.crop((left, top, left + cw, top + ch)).resize((1200, 630), Image.LANCZOS)
og.save(ROOT / "public/assets/img/og.jpg", "JPEG", quality=82, optimize=True, progressive=True)

(ROOT / "src/content/photos.generated.json").write_text(json.dumps(generated, indent=1))
print("done:", len(generated), "photos")
