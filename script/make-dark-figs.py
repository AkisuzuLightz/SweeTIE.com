"""Generate dark-mode variants of the curtain figures by inverting brightness.

Usage (from project root):
    python script/make-dark-figs.py

Reads public/reclarify/fig1.png & fig2.png, writes fig1-dark.png & fig2-dark.png
(RGB inverted 255-v, alpha preserved). This is a one-off asset tool — run it only
when the light figures change.
"""
from pathlib import Path
from PIL import Image

SRC_DIR = Path(__file__).resolve().parent.parent / "public" / "reclarify"

for name in ("fig1.png", "fig2.png"):
    src = SRC_DIR / name
    dst = SRC_DIR / name.replace(".png", "-dark.png")
    img = Image.open(src).convert("RGBA")
    # Invert brightness: RGB channels -> 255 - v, keep alpha untouched.
    r, g, b, a = img.split()
    dark = Image.merge(
        "RGBA",
        (r.point(lambda v: 255 - v), g.point(lambda v: 255 - v), b.point(lambda v: 255 - v), a),
    )
    dark.save(dst, optimize=True)
    print(f"written: {dst}  size={dark.size}")
