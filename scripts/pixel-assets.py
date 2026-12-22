"""Make the pixel-look material from assets-src/ (Drive folder + the brand's own posts).

Run from the project root:  python -I scripts/pixel-assets.py
Writes:
  src/assets/jazpy/*.png     full-size Jazpy art, green screens keyed out, trimmed
  public/img/jazpy/*.png     the small pixel Jazpy that follows the page (one pixel = one cell)
  public/img/wall*.png       a wall of Arspulse posts and thumbnails, one pixel per cell (colour, and navy at rest)
  public/img/dither.png      the pixel edge between two section grounds
  src/assets/metrics/*.png   analytics screenshots, trimmed to the card
  src/assets/logo.png        the official lockup
"""
from pathlib import Path
from PIL import Image, ImageFilter
import numpy as np

SRC = Path("assets-src")
ART = SRC / "drive/jazpy"
WHITE, YELLOW, BLUE, NAVY = (242, 247, 255), (253, 190, 52), (11, 64, 156), (16, 49, 107)

def save(im, path):
    path = Path(path); path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, optimize=True); print("wrote", path, im.size)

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

# The follower: averaged down to 56 cells tall, hard alpha, one fixed palette, one-cell dark outline
PALETTE = np.array([(6, 18, 43), (38, 40, 48), (92, 100, 118), (176, 184, 198), WHITE, YELLOW, (222, 148, 28),
                    (244, 92, 84), BLUE, (74, 144, 226), (70, 170, 90)])
def sprite(im, cells=56):
    w = round(im.width * cells / im.height)
    a = np.asarray(im).astype(float); al = a[..., 3:] / 255
    pre = Image.fromarray(np.clip(a[..., :3] * al, 0, 255).astype("uint8"))
    small = np.asarray(pre.resize((w, cells), Image.BOX)).astype(float)
    sal = np.asarray(im.getchannel("A").resize((w, cells), Image.BOX)).astype(float) / 255
    rgb = np.clip(small / np.maximum(sal[..., None], 1e-3), 0, 255).astype("uint8")
    d = ((rgb[:, :, None, :].astype(int) - PALETTE[None, None]) ** 2).sum(-1)
    q = PALETTE[d.argmin(-1)].astype("uint8")
    out = np.dstack([q, np.where(sal > 0.5, 255, 0).astype("uint8")])
    pad = np.pad(out, ((1, 1), (1, 1), (0, 0)))
    solid = pad[..., 3] > 0
    ring = np.zeros_like(solid)
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ring |= np.roll(solid, (dy, dx), (0, 1))
    pad[ring & ~solid] = (6, 18, 43, 255)
    return Image.fromarray(pad, "RGBA")

for name in ["gamepad", "news-mic", "boxes", "camera", "keyboard"]:
    save(sprite(poses[name]), f"public/img/jazpy/{name}.png")

# The wall: posts and thumbnails side by side, then averaged to one colour per pixel. Fine enough to
# recognise each post; only the dissolve at the bottom works in big cells of FINE x FINE pixels.
CW, CH, FINE = 96, 60, 3
big = Image.new("RGB", (CW * 16, CH * 16), NAVY)
# headlines are readable, so these are picked for a brand reading them: review, film, game first
wide = [SRC / f"youtube/thumbs/{v}.jpg" for v in ("0BOr11UV8-s", "mdA-qPfBW_I", "O0kRHOlYFb0", "pz6FbvsAl4A", "Uw0kuOn_SKc", "xk4p-ETLtzE")]
tall = [SRC / p for p in ("tiktok/joe-taslim-530k.jpg", "instagram/gta6-35-kejahatan.jpg", "instagram/window-between-us.jpg",
                          "instagram/metroid-direct.jpg", "instagram/squadron-42.jpg", "tiktok/avengers-trailer-193k.jpg")]
def fill(im, w, h):
    s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    return im.crop((0, 0, w, h))
y, i, j = 0, 0, 0
for row_h, kind in ((18, "wide"), (24, "tall"), (18, "wide")):
    x = 0
    while x < CW:
        if kind == "wide":
            t, w = wide[i % len(wide)], 32; i += 1
        else:
            t, w = tall[j % len(tall)], 19; j += 1
        big.paste(fill(Image.open(t).convert("RGB"), w * 16, row_h * 16), (x * 16, y * 16)); x += w
    y += row_h
wall = big.resize((CW * FINE, CH * FINE), Image.BOX)
hsv = np.asarray(wall.convert("HSV")).astype(float)
hsv[..., 1] = np.clip(hsv[..., 1] * 1.35, 0, 255); hsv[..., 2] = np.clip(hsv[..., 2] * 1.25 + 14, 0, 255)
rgb = np.asarray(Image.fromarray(hsv.astype("uint8"), "HSV").convert("RGB")).astype(float)
rng = np.random.default_rng(6)
fall = np.clip((np.arange(CH)[:, None] - 24) / 26, 0, 1)      # solid on top, gone where the headline sits
alpha = np.kron((rng.random((CH, CW)) >= fall ** 0.8) * 255, np.ones((FINE, FINE)))
save(Image.fromarray(np.dstack([rgb, alpha]).astype("uint8"), "RGBA"), "public/img/wall.png")
lum = rgb @ np.array([.3, .59, .11]) / 255
step = np.round(np.clip((lum - 0.06) * 1.2, 0, 1) * 7)[..., None] / 7      # eight flat navies, close together, so it stays calm
low, high = np.array([7, 21, 52]), np.array([30, 75, 148])
save(Image.fromarray(np.dstack([low + (high - low) * step, alpha]).astype("uint8"), "RGBA"), "public/img/wall-navy.png")

# The section edge: solid at the bottom, breaking into single cells at the top (fixed seed, so it never changes)
H, W = 8, 96
density = (np.arange(H)[:, None] + 0.6) / H
edge = (rng.random((H, W)) < density ** 1.6)
edge[-1] = True
edge = Image.fromarray(np.dstack([np.full((H, W, 3), 255), edge * 255]).astype("uint8"), "RGBA")
save(edge.resize((W * 8, H * 8), Image.NEAREST), "public/img/dither.png")

# Screenshots: only the outer black margin goes, never any of the numbers
for f in sorted((SRC / "drive/metrics").glob("*.jpg")):
    im = Image.open(f).convert("RGB")
    a = np.asarray(im).astype(int).mean(-1)
    card = (np.abs(a - 30) < 6)
    xs = np.where(card.mean(0) > 0.25)[0]; ys = np.where(card.mean(1) > 0.25)[0]
    save(im.crop((xs.min() + 6, ys.min() + 2, xs.max() - 5, ys.max() + 1)), f"src/assets/metrics/{f.stem}.png")

logo = trim(Image.open(SRC / "drive/brand-logo.png").convert("RGBA"))
logo.thumbnail((720, 720), Image.LANCZOS); save(logo, "src/assets/logo.png")
