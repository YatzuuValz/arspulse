"""Copy the downloaded brand material from assets-src/ into src/assets/ in the shape the site needs.

Run from the project root:  python -I scripts/prepare-assets.py
Astro (astro:assets + sharp) makes the responsive sizes and AVIF/WebP at build time,
so this script only crops, converts and names. Re-run it after replacing anything in assets-src/.
"""
from pathlib import Path
from PIL import Image

SRC = Path("assets-src")
OUT = Path("src/assets")

def save(im, path, q=90):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGB").save(path, quality=q, optimize=True, progressive=True)
    print("wrote", path, im.size)

# 1. Posts (4:5). TikTok originals are 2160x2700; 1440 wide is plenty for a 720px slot at 2x.
posts = {
    "tiktok/joe-taslim-530k.jpg": "joe-taslim.jpg",
    "tiktok/avengers-trailer-193k.jpg": "avengers-trailer.jpg",
    "instagram/window-between-us.jpg": "window-between-us.jpg",
    "instagram/doomsday-skor-jeblok.jpg": "doomsday-skor-jeblok.jpg",
    "instagram/squadron-42.jpg": "squadron-42.jpg",
    "instagram/metroid-direct.jpg": "metroid-direct.jpg",
    "instagram/demon-slayer-mobile.jpg": "demon-slayer-mobile.jpg",
    "instagram/avengers-rt-scores.jpg": "avengers-rt-scores.jpg",
    "instagram/gta6-35-kejahatan.jpg": "gta6-35-kejahatan.jpg",
    "tiktok/gta6-cinematic.avif": "gta6-cinematic.jpg",  # 9:16 video covers, 405x720
    "tiktok/jazpy-petit-planet.avif": "jazpy-petit-planet.jpg",
}
for src, name in posts.items():
    im = Image.open(SRC / src)
    if im.width > 1440:
        im = im.resize((1440, round(im.height * 1440 / im.width)), Image.LANCZOS)
    save(im, OUT / "posts" / name)

joe = Image.open(SRC / "tiktok/joe-taslim-530k.jpg")

# 3. YouTube thumbnails (1280x720), kept as they are.
for f in sorted((SRC / "youtube/thumbs").glob("*.jpg")):
    save(Image.open(f), OUT / "youtube" / f.name, q=86)

# 4. Jazpy poses and partner marks (150px highlight covers, circular art on navy).
for f in sorted((SRC / "highlights").glob("*.jpg")):
    save(Image.open(f), OUT / "covers" / f.name, q=92)

# 5. Logo raster for favicon/OG (the vector mark is traced separately by trace-logo.py).
logo = Image.open(SRC / "brand/logo-youtube-900.jpg")

logo.resize((180, 180), Image.LANCZOS).convert("RGB").save("public/apple-touch-icon.png")
print("wrote public/apple-touch-icon.png")

# 6. Jazpy cut-out from the same crop: the post's flat navy behind him is keyed out by a flood fill
#    from the borders (his dark outline stops the fill), then the edge is softened by 1px.
from PIL import ImageFilter, ImageDraw
import numpy as np
crop = joe.crop((1660, 1960, 2160, 2585)).convert("RGB")
a = np.asarray(crop).astype(int)
bg = np.median(np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]), axis=0)
near = (np.abs(a - bg).sum(axis=2) < 60)
h, w = near.shape
seen = np.zeros_like(near)
stack = [(y, x) for x in range(w) for y in (0, h - 1)] + [(y, x) for y in range(h) for x in (0, w - 1)]
while stack:
    y, x = stack.pop()
    if 0 <= y < h and 0 <= x < w and near[y, x] and not seen[y, x]:
        seen[y, x] = True
        stack += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
alpha = Image.fromarray(np.where(seen, 0, 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.7))
cut = crop.copy(); cut.putalpha(alpha)
cut = cut.crop(cut.getbbox())
(OUT / "jazpy").mkdir(parents=True, exist_ok=True)
cut.save(OUT / "jazpy/jazpy-clapper.png", optimize=True)
print("wrote", OUT / "jazpy/jazpy-clapper.png", cut.size, "bg", bg)

# 7. Link-preview card (1200x630) for DMs: the contact strip on ink, the 530.9K post lifted, the logo.
og = Image.new("RGB", (1200, 630), (6, 18, 43))
row = ["instagram/window-between-us.jpg", "instagram/doomsday-skor-jeblok.jpg", "tiktok/joe-taslim-530k.jpg",
       "instagram/metroid-direct.jpg", "instagram/squadron-42.jpg"]
small_w, big_w, gap = 176, 372, 16
x = (1200 - (4 * small_w + big_w + 4 * gap)) // 2
base = 560
for src in row:
    w = big_w if "530k" in src else small_w
    h = int(w * 1.25)
    tile = Image.open(SRC / src).convert("RGB").resize((w, h), Image.LANCZOS)
    m = Image.new("L", (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), 14 if w == big_w else 10, fill=255)
    og.paste(tile, (x, base - h), m)
    x += w + gap
d = ImageDraw.Draw(og)
d.rectangle((0, base + 22, 1200, base + 24), fill=(240, 248, 255))
og.save("public/og.jpg", quality=86, optimize=True, progressive=True)
print("wrote public/og.jpg")

# 8. The world behind the page: the YouTube banner's perspective grid, sky (top) and floor (bottom) bands.
ban = Image.open(SRC / "brand/youtube-banner-full.jpg")  # 2560x1440
save(ban.crop((0, 0, 2560, 500)), OUT / "world/grid-sky.jpg", q=82)
save(ban.crop((0, 940, 2560, 1440)), OUT / "world/grid-floor.jpg", q=82)
