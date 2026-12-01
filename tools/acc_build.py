"""Assemble the accessory configurator bikes: body + seatpost + stem + handlebar, parts sit behind the frame.
Run from the project root: python tools/acc_build.py [--preview]"""
import sys
from PIL import Image

SRC = 'Images/acc/src/'
OUT = 'Images/acc/'
SIZE = 1080

# part file -> top-left offset on the 1440 canvas (pasted in this order, then the body goes on top)
PARTS = [
    ('stem.png', (888, 536)),
    ('seat.png', (450, 711)),
    ('bar.png', (863, 503)),
]
BODIES = {'default': 'default.webp', 'pet': 'pet.webp'}


def build(body):
    base = Image.open(SRC + body).convert('RGBA')
    canvas = Image.new('RGBA', base.size, (0, 0, 0, 0))
    for name, pos in PARTS:
        part = Image.open(SRC + name).convert('RGBA')
        layer = Image.new('RGBA', base.size, (0, 0, 0, 0))
        layer.paste(part, pos)
        canvas.alpha_composite(layer)
    canvas.alpha_composite(base)
    return canvas


def main():
    preview = '--preview' in sys.argv
    rider = Image.open(SRC + 'riders.webp').convert('RGBA')
    rider.resize((SIZE, SIZE), Image.LANCZOS).save(OUT + 'rider.webp', quality=88, method=6)
    for key, body in BODIES.items():
        img = build(body)
        img.resize((SIZE, SIZE), Image.LANCZOS).save(OUT + 'bike-%s.webp' % key, quality=88, method=6)
        if preview:
            view = Image.new('RGBA', img.size, (238, 239, 243, 255))
            view.alpha_composite(img)
            view.alpha_composite(rider)
            view.convert('RGB').save(OUT + '_preview-%s.png' % key)
            view.crop((380, 440, 1060, 960)).convert('RGB').save(OUT + '_zoom-%s.png' % key)


if __name__ == '__main__':
    main()
