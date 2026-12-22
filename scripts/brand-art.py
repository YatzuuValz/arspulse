"""Make the site's art from assets-src/ (Drive folder + the brand's own posts).

Run from the project root:  python -I scripts/brand-art.py
Writes:
  src/assets/jazpy/*.png     full-size Jazpy art, green screens keyed out, trimmed
  public/img/jazpy/*.webp    the Jazpy that follows the page, one picture per section
  src/assets/metrics/*.png   analytics screenshots, trimmed to the card
  src/assets/logo*.png       the official lockup, and the same with dark lettering for light grounds
"""
from pathlib import Path
from PIL import Image
import numpy as np

SRC = Path("assets-src")
ART = SRC / "drive/jazpy"
INK = (6, 18, 43)

def save(im, path):
    path = Path(path); path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, optimize=True) if path.suffix == ".png" else im.save(path, quality=84, method=6); print("wrote", path, im.size)

def key_green(im):
    """Green screen to alpha: how much green stands above red and blue, then take the spill out."""
    a = np.asarray(im.convert("RGB")).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    spill = g - np.maximum(r, b)
    alpha = np.clip(1 - (spill - 12) / 45, 0, 1)
    g2 = np.minimum(g, np.maximum(r, b))
    return Image.fromarray(np.dstack([r, g2, b, alpha * 255]).astype("uint8"), "RGBA")

def biggest_blob(im):
    """Drop loose sparkles and ground shadows: keep the largest connected shape."""
    from scipy import ndimage
    a = np.asarray(im).copy()
    lab, n = ndimage.label(a[..., 3] > 60)
    if n > 1:
        sizes = ndimage.sum(np.ones(lab.shape), lab, range(1, n + 1))
        keep = ndimage.binary_dilation(lab == int(np.argmax(sizes)) + 1, iterations=2)
        a[~keep] = 0
    return Image.fromarray(a, "RGBA")

def trim(im):
    a = np.asarray(im)[..., 3]
    ys, xs = np.where(a > 40)
    return im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))

poses = {}
for f in sorted(ART.glob("*.png")):
    im = Image.open(f)
    name = f.stem.replace("-green", "")
    im = key_green(im) if "green" in f.stem else im.convert("RGBA")
    if name == "news-mic":  # the grey floor shadow is a flat light grey, only in the last rows
        a = np.asarray(im).copy(); h = a.shape[0]
        rgb = a[..., :3].astype(int)
        grey = (rgb.max(-1) - rgb.min(-1) < 14) & (rgb.mean(-1) > 90) & (np.arange(h)[:, None] > h * 0.9)
        a[grey] = 0; im = Image.fromarray(a, "RGBA")
    poses[name] = trim(biggest_blob(im))

for name in ["gamepad", "clapper", "keyboard", "meme", "camera", "6am-japan", "6am-china"]:
    im = poses[name].copy(); im.thumbnail((900, 900), Image.LANCZOS)
    save(im, f"src/assets/jazpy/{name}.png")

# The one who follows the page: shown up to 174px tall, so 2x is enough
for name in ["gamepad", "news-mic", "boxes", "camera", "keyboard"]:
    im = poses[name].copy(); im.thumbnail((600, 380), Image.LANCZOS)
    save(im, f"public/img/jazpy/{name}.webp")

# Screenshots: only the outer black margin goes, never any of the numbers
for f in sorted((SRC / "drive/metrics").glob("*.jpg")):
    im = Image.open(f).convert("RGB")
    a = np.asarray(im).astype(int).mean(-1)
    card = (np.abs(a - 30) < 6)
    xs = np.where(card.mean(0) > 0.25)[0]; ys = np.where(card.mean(1) > 0.25)[0]
    save(im.crop((xs.min() + 6, ys.min() + 2, xs.max() - 5, ys.max() + 1)), f"src/assets/metrics/{f.stem}.png")

logo = trim(Image.open(SRC / "drive/brand-logo.png").convert("RGBA"))
logo.thumbnail((720, 720), Image.LANCZOS); save(logo, "src/assets/logo.png")
dark = np.asarray(logo).copy()
dark[:, dark.shape[0] + 2:, :3] = INK  # everything right of the round mark is the wordmark
save(Image.fromarray(dark, "RGBA"), "src/assets/logo-dark.png")
