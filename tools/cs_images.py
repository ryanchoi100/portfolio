#!/usr/bin/env python3
"""Export a case-study image the way the case-study system expects it.

Writes assets/<id>/<name>-1200.webp (and <name>-2400.webp when the source is wider than 1200px), records the source,
crop and sizes in assets/<id>/manifest.json, and prints the line to paste into content.js.

  python3 tools/cs_images.py <id> <name> <source image> [--crop X0 Y0 X1 Y1] [--pad N] [--bg "#rrggbb"]

  --crop   the part of the source to keep, in the source's pixels (left, top, right, bottom)
  --pad    add N pixels of even padding all round (filled with --bg, or the source's top-left pixel)
  --bg     also the color transparent areas are flattened onto (default white)

Examples
  python3 -I tools/cs_images.py bcan grants-main ~/Downloads/Grants.png --crop 100 100 1828 1217
  python3 -I tools/cs_images.py bcan thumbnail   ~/Downloads/Thumbnail.png

Needs Pillow (pip install pillow). See docs/case-study-system.md, "Images".
"""
import argparse, json, os, sys
from PIL import Image

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('id'); ap.add_argument('name'); ap.add_argument('source')
ap.add_argument('--crop', nargs=4, type=int, metavar=('X0', 'Y0', 'X1', 'Y1'))
ap.add_argument('--pad', type=int, default=0)
ap.add_argument('--bg')
ap.add_argument('--quality', type=int, default=82)
a = ap.parse_args()

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', a.id)
os.makedirs(root, exist_ok=True)
im = Image.open(a.source)
if im.mode in ('RGBA', 'LA', 'P'):   # flatten transparency onto --bg (white by default), never onto black
    im = im.convert('RGBA'); flat = Image.new('RGBA', im.size, a.bg or '#ffffff'); flat.alpha_composite(im); im = flat
im = im.convert('RGB')
if a.crop: im = im.crop(tuple(a.crop))
if a.pad:
    bg = a.bg or '#%02x%02x%02x' % im.getpixel((0, 0))
    board = Image.new('RGB', (im.width + 2 * a.pad, im.height + 2 * a.pad), bg); board.paste(im, (a.pad, a.pad)); im = board
W, H = im.size
files = []
for w in (1200, 2400):
    if w == 2400 and W <= 1200: break   # no point in a 2400 file for a small source
    t = im.resize((w, round(H * w / W)), Image.LANCZOS) if W > w else im.copy()
    fn = f'{a.name}-{w}.webp'
    t.save(os.path.join(root, fn), 'WEBP', quality=a.quality, method=6)
    files.append({'file': fn, 'w': t.size[0], 'h': t.size[1]})

mp = os.path.join(root, 'manifest.json')
man = json.load(open(mp)) if os.path.exists(mp) else {}
man[a.name] = {'source': os.path.basename(a.source), 'crop': a.crop, 'pad': a.pad or None, 'size': [W, H], 'files': files}
json.dump(man, open(mp, 'w'), indent=2)

print(f'{a.name}: {W} x {H}  ->  ' + ', '.join(f["file"] for f in files))
print(f"content.js:  img: '{a.name}', imgW: {W}, imgH: {H}" + ("   (also add it to hires: [...])" if len(files) > 1 else ''))
