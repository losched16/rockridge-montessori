#!/usr/bin/env python3
"""Build web logos from the client-supplied originals in src/logos/.

  rockridge-logo-source.jpg   (black on white JPEG)  -> transparent WebP/PNG lockups
  oak-grove-logo-source.webp  (transparent RGBA)     -> cropped WebP/PNG lockups
Also derives favicons from the quail mark.  Never recolors: logos stay black as supplied;
the footer inverts them to white with CSS.

Usage: python3 scripts/build-logos.py     (needs Pillow)
"""
import json, pathlib
from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src/logos"
OUT = ROOT / "public/assets/img/logos"
IMG = ROOT / "public/assets/img"
OUT.mkdir(parents=True, exist_ok=True)

def ink_to_alpha(path):
    """Black-on-white artwork -> black RGBA whose alpha is the ink density.
    A small curve removes JPEG haze near white so edges stay crisp with no halo."""
    g = Image.open(path).convert("L")
    lo, hi = 14, 232
    a = g.point(lambda v: 0 if v >= hi else 255 if v <= lo else round((hi - v) * 255 / (hi - lo)))
    im = Image.new("RGBA", g.size, (0, 0, 0, 0)); im.putalpha(a)
    return im

def crop_pad(im, pad=0.025):
    bb = im.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox()
    l, t, r, b = bb; p = round(max(r - l, b - t) * pad)
    return im.crop((max(0, l - p), max(0, t - p), min(im.width, r + p), min(im.height, b + p)))

def save_sizes(im, name, widths):
    sizes = []
    if im.width < max(widths): widths = sorted(set([w for w in widths if w < im.width] + [im.width]))  # offer native size too
    for w in widths:
        if w > im.width and sizes: continue
        w = min(w, im.width); h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(OUT / f"{name}-{w}.webp", "WEBP", quality=92, method=6, lossless=False)
        sizes.append(w)
    big = min(900, im.width)
    im.resize((big, round(im.height * big / im.width)), Image.LANCZOS).save(OUT / f"{name}.png", optimize=True)
    return {"w": im.width, "h": im.height, "sizes": sizes}

meta = {}
rock = crop_pad(ink_to_alpha(SRC / "rockridge-logo-source.jpg"))
meta["rockridge-logo"] = save_sizes(rock, "rockridge-logo", [240, 480, 960])

og = Image.open(SRC / "oak-grove-logo-source.webp").convert("RGBA")
_r, _g, _b, _a = og.split(); _k = Image.new("L", og.size, 0)
og = Image.merge("RGBA", (_k, _k, _k, _a))  # force pure black, keep the supplied alpha
# Oak Grove uses the bird-and-oak-leaves mark only (no lettering): cut at the emptiest row below the leaves
_al = og.getchannel("A"); _rows = [sum(_al.crop((0, y, og.width, y + 1)).getdata()) for y in range(round(og.height * 0.55), round(og.height * 0.68))]
_cut = round(og.height * 0.55) + _rows.index(min(_rows))
og = crop_pad(og.crop((0, 0, og.width, _cut)))
meta["oak-grove-logo"] = save_sizes(og, "oak-grove-logo", [240, 480])

# Favicons: the quail + oak leaves (top of the Rockridge lockup) on ivory
W, H = rock.size
# cut at the emptiest row between the bird's feet and the wordmark (so no lettering leaks into the icon)
alpha = rock.getchannel("A"); rows = [sum(alpha.crop((0, y, W, y + 1)).getdata()) for y in range(round(H * 0.56), round(H * 0.72))]
cut = round(H * 0.56) + rows.index(min(rows))
mark = crop_pad(rock.crop((0, 0, W, cut)), 0.04)
def icon(size, bg=(250, 248, 243, 255), inset=0.14):
    canvas = Image.new("RGBA", (size, size), bg)
    s = round(size * (1 - 2 * inset)); m = ImageOps.contain(mark, (s, s), Image.LANCZOS)
    canvas.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    return canvas.convert("RGB")
icon(64).save(IMG / "favicon-64.png", optimize=True)
icon(32).save(IMG / "favicon-32.png", optimize=True)
icon(180, inset=0.12).save(IMG / "apple-touch-icon.png", optimize=True)
icon(512, inset=0.12).save(IMG / "icon-512.png", optimize=True)

(ROOT / "src/content/logos.generated.json").write_text(json.dumps(meta, indent=1))
for k, v in meta.items(): print(k, v)
