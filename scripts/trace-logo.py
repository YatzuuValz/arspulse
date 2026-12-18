"""Trace the white mark (heartbeat + fox) out of the 900px YouTube avatar into SVG paths.

Usage: python -I scripts/trace-logo.py <logo.jpg> <out.svg>   (needs potracer + numpy + Pillow on PYTHONPATH)
Writes one <path> per connected shape; the heartbeat line is the left-most shape.
"""
import sys
import numpy as np
from PIL import Image
import potrace

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("L")
w, h = im.size
a = np.asarray(im, dtype=np.float32)
mask = a <= 170  # potracer fills the False pixels, so pass the navy as True to trace the white mark

bmp = potrace.Bitmap(mask)
plist = bmp.trace(turdsize=20, alphamax=1.0, opticurve=True, opttolerance=0.2)

paths = []
for curve in plist:
    d = [f"M{curve.start_point.x:.1f} {curve.start_point.y:.1f}"]
    xs = [curve.start_point.x]
    for seg in curve.segments:
        if seg.is_corner:
            d.append(f"L{seg.c.x:.1f} {seg.c.y:.1f}L{seg.end_point.x:.1f} {seg.end_point.y:.1f}")
            xs += [seg.c.x, seg.end_point.x]
        else:
            d.append(f"C{seg.c1.x:.1f} {seg.c1.y:.1f} {seg.c2.x:.1f} {seg.c2.y:.1f} {seg.end_point.x:.1f} {seg.end_point.y:.1f}")
            xs += [seg.end_point.x]
    d.append("Z")
    paths.append((min(xs), max(xs), "".join(d)))

# potrace returns holes as separate curves; group everything into one path per x-cluster later in CSS.
paths.sort(key=lambda p: p[0])
body = "\n".join(f'  <path data-x0="{p[0]:.0f}" data-x1="{p[1]:.0f}" d="{p[2]}"/>' for p in paths)
with open(out, "w", encoding="utf-8") as f:
    f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" fill="#fff" fill-rule="evenodd">\n{body}\n</svg>\n')
print(len(paths), "paths", [(round(p[0]), round(p[1])) for p in paths])
