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

# Collaboration pictures: two "ft" highlight covers, the thumbnail of the creator video, the shared Reel's cover
for name in ["ft-icp", "ft-ocx"]:
    save(Image.open(SRC / f"highlights/{name}.jpg"), OUT / "covers" / f"{name}.jpg", q=92)
for vid in ["Uw0kuOn_SKc"]:  # with Falkro
    save(Image.open(SRC / f"youtube/thumbs/{vid}.jpg"), OUT / "youtube" / f"{vid}.jpg", q=86)

save(Image.open(SRC / "instagram/raissa-reel.jpg"), OUT / "covers/raissa-reel.jpg", q=88)

# Home-screen icon (the vector mark is traced separately by trace-logo.py)
logo = Image.open(SRC / "brand/logo-youtube-900.jpg")
logo.resize((180, 180), Image.LANCZOS).convert("RGB").save("public/apple-touch-icon.png")
print("wrote public/apple-touch-icon.png")

# The world behind the page: the YouTube banner's perspective grid, sky (top) and floor (bottom) bands
ban = Image.open(SRC / "brand/youtube-banner-full.jpg")  # 2560x1440
save(ban.crop((0, 0, 2560, 500)), OUT / "world/grid-sky.jpg", q=82)
save(ban.crop((0, 940, 2560, 1440)), OUT / "world/grid-floor.jpg", q=82)
