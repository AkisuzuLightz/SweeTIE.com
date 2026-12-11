from PIL import Image
import os

SRC_DIR = r"D:\Develop\SweeTIE.com\public\reclarify"

for name in ("fig1.png", "fig2.png"):
    src = os.path.join(SRC_DIR, name)
    dst = os.path.join(SRC_DIR, name.replace(".png", "-dark.png"))
    img = Image.open(src).convert("RGBA")
    # Invert brightness: RGB channels -> 255 - v, keep alpha untouched.
    r, g, b, a = img.split()
    inv_r = r.point(lambda v: 255 - v)
    inv_g = g.point(lambda v: 255 - v)
    inv_b = b.point(lambda v: 255 - v)
    dark = Image.merge("RGBA", (inv_r, inv_g, inv_b, a))
    dark.save(dst, optimize=True)
    print(f"written: {dst}  size={dark.size}")
