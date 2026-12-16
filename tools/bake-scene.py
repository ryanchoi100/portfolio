#!/usr/bin/env python3
"""Packs the PNGs written by tools/bake-scene.js into the site's pre-painted scene files.

  seasons/<season>-boat.webp    top to bottom: boat, reflection, rope (387 x 132 each), inpainted background (205 x 70)
  seasons/<season>-garden.webp  640 x 400

Saved as high-quality WebP (quality 95, full alpha): visually identical to the painted canvases at a third of the size.
Needs Pillow (pip install pillow). Run from the repo root: python3 tools/bake-scene.py
"""
from PIL import Image

DIR = '/tmp/scene-bake'
WEBP = dict(quality=95, method=6, alpha_quality=100)

for season in ['spring', 'summer', 'autumn']:
    parts = [Image.open(f'{DIR}/{season}-boat-{k}.png').convert('RGBA') for k in ['boat', 'refl', 'rope', 'bg']]
    atlas = Image.new('RGBA', (387, 132 * 3 + 70), (0, 0, 0, 0))
    y = 0
    for im in parts:
        atlas.paste(im, (0, y))
        y += im.height
    atlas.save(f'seasons/{season}-boat.webp', 'WEBP', **WEBP)
    print(f'seasons/{season}-boat.webp')

for season in ['spring', 'summer', 'autumn', 'winter']:
    Image.open(f'{DIR}/{season}-garden.png').convert('RGBA').save(f'seasons/{season}-garden.webp', 'WEBP', **WEBP)
    print(f'seasons/{season}-garden.webp')
