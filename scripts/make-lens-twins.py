"""Render the lens underlayers: the portrait built out of this site's own
source code, and each screenshot as a line drawing. Usage: twins.py <repo>"""
import re, sys, pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps, ImageChops

root = pathlib.Path(sys.argv[1]); out = root / "public/under"
BG = (11, 12, 14); MID = (62, 108, 255); HI = (255, 255, 255); LINE = (150, 180, 255)

def ramp(v):
    # dark ground -> accent blue -> white
    if v < 0.4:
        t = v / 0.4; a, b = (20, 26, 44), MID
    else:
        t = (v - 0.4) / 0.6; a, b = MID, HI
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))

def code_portrait(src, dst, scale=2, size=9):
    im = Image.open(root / "public" / src).convert("L")
    W, H = im.width * scale, im.height * scale
    im = ImageOps.equalize(ImageOps.autocontrast(im, cutoff=1)).filter(ImageFilter.UnsharpMask(3, 120, 2))
    reg = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", size, index=0)
    bold = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", size, index=1)
    cw = reg.getlength("M"); ch = int(size * 1.18)
    cols, rows = int(W / cw), int(H / ch)
    small = im.resize((cols, rows), Image.LANCZOS)
    text = ""
    for f in ["components/motion/Lens.tsx", "components/motion/AgentScene.tsx", "components/ui/useTabs.ts", "lib/frames.ts"]:
        text += re.sub(r"\s+", " ", (root / f).read_text())
    text = re.sub(r"[^\x21-\x7e ]", "", text)
    canvas = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(canvas)
    k = 0
    for r in range(rows):
        for c in range(cols):
            chv = text[k % len(text)]; k += 1
            v = (small.getpixel((c, r)) / 255) ** 1.7
            if chv == " ": chv = "/"
            if v < 0.035: continue
            d.text((c * cw, r * ch), chv, font=bold if v > 0.5 else reg, fill=ramp(v))
    canvas.save(out / dst, "WEBP", quality=88)

def blueprint(src, dst):
    im = Image.open(root / "public" / src).convert("L")
    big = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    e = big.filter(ImageFilter.GaussianBlur(0.6)).filter(ImageFilter.FIND_EDGES)
    e = ImageOps.autocontrast(e, cutoff=0.5).point(lambda p: min(255, int(p * 2.2)))
    e = e.resize(im.size, Image.LANCZOS)
    # faint 24px drafting grid behind the lines
    grid = Image.new("L", im.size, 0); g = ImageDraw.Draw(grid)
    for x in range(0, im.width, 24): g.line([(x, 0), (x, im.height)], fill=26)
    for y in range(0, im.height, 24): g.line([(0, y), (im.width, y)], fill=26)
    a = ImageChops.lighter(e, grid)
    canvas = Image.composite(Image.new("RGB", im.size, LINE), Image.new("RGB", im.size, BG), a)
    canvas.save(out / dst, "WEBP", quality=88)

code_portrait("portrait-hero.webp", "portrait-hero.webp")
for s in ["devdiagrams", "screenshot"]: blueprint(f"{s}.webp", f"{s}.webp")
for s in ["wingline-screen", "mafia-night-screen", "liftspark-screen", "spark-studio-screen"]: blueprint(f"apps/{s}.webp", f"{s}.webp")
print("done")
