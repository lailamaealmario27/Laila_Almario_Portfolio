# -*- coding: utf-8 -*-
"""Turn the 3D viewers' Blender renders into portfolio images.

The source renders live with their viewers, outside this repo. They are Blender
output -- her own geometry, her own lighting -- and they carry no photography, no
packaging text, no price and no person, which is why they need no redaction pass
the way the dashboard screenshots do. The one thing they do need is reframing.

A render is framed for the viewer it was built for, not for a gallery card. The
syringe renders in particular put a 2 mm needle in the middle of a 1200px frame,
which reads as an empty rectangle at card size. So this crops each image to its
own content before resizing: find the bounding box of everything that differs from
the backdrop, pad it, and cut to that. The backdrop is sampled from the corners
rather than assumed to be white, because the lock renders sit on a dark grey wall
and the syringes on a light grey one.

Run it with the viewer folder as an argument, or set VIEWER_SRC:

    python catalogue/build_viewer_renders.py "C:/Users/User/LEILA CLAUDE"
"""
import os
import sys
from PIL import Image, ImageChops

SRC = (sys.argv[1] if len(sys.argv) > 1
       else os.environ.get("VIEWER_SRC",
                           os.path.join(os.path.expanduser("~"), "LEILA CLAUDE")))
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                   "assets", "images")
WIDTH = 1400          # 2x the widest a rail card is ever displayed at
QUALITY = 82
PAD = 0.04            # breathing room around the content, as a fraction of the crop
ASPECT = 4 / 5        # every card ships at one ratio -- see pad_to_aspect()


def backdrop(im):
    """The render's background colour, taken as the most common of the four corners.

    Sampling one corner is enough until a render has a vignette or a gradient wall,
    at which point the corners disagree and the majority is the safer read.
    """
    w, h = im.size
    corners = [im.getpixel(p) for p in
               ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1))]
    return max(set(corners), key=corners.count)


def trim(im, tol=14):
    """Crop to everything that is not the backdrop, with a margin.

    `tol` is in 0-255 per channel: a soft shadow falling on the wall is content and
    must survive the crop, while the sensor-noise-free flat of a Cycles background
    must not. Returns the image untouched if the difference is empty, which is what
    happens on a render that genuinely fills its frame.
    """
    flat = Image.new(im.mode, im.size, backdrop(im))
    diff = ImageChops.difference(im.convert("RGB"), flat.convert("RGB"))
    box = diff.convert("L").point(lambda v: 255 if v > tol else 0).getbbox()
    if not box:
        return im
    x0, y0, x1, y1 = box
    px, py = int((x1 - x0) * PAD), int((y1 - y0) * PAD)
    return im.crop((max(0, x0 - px), max(0, y0 - py),
                    min(im.size[0], x1 + px), min(im.size[1], y1 + py)))


def pad_to_aspect(im, aspect=ASPECT):
    """Grow the canvas to one fixed ratio by extending the render's own edges.

    The ten renders arrive at six different shapes -- a door is 4:5, a single-port
    access device is nearly 2:1. A rail of mixed shapes has to either crop (which
    cuts the ends off the long ones) or letterbox (which shows bars in a colour
    that matches no render, because these backdrops range from a dark grey wall to
    a pale blue-grey sweep). Neither is acceptable, so the canvas is padded instead
    and the padding is the edge pixels stretched outward: on a flat backdrop that
    is invisible, and on the lock renders -- dark wall above, light floor below --
    it continues the wall and the floor rather than cutting a line across them.

    Nothing is scaled or cropped here. The product keeps its proportions and its
    position; only the empty space around it changes.
    """
    w, h = im.size
    tw, th = (w, round(w / aspect)) if w / h > aspect else (round(h * aspect), h)
    if (tw, th) == (w, h):
        return im

    out = Image.new("RGB", (tw, th))
    ox, oy = (tw - w) // 2, (th - h) // 2

    if th > h:                                  # extend the top and bottom edges
        out.paste(im.crop((0, 0, w, 1)).resize((w, oy), Image.NEAREST), (ox, 0))
        out.paste(im.crop((0, h - 1, w, h)).resize((w, th - oy - h), Image.NEAREST),
                  (ox, oy + h))
    if tw > w:                                  # extend the left and right edges
        out.paste(im.crop((0, 0, 1, h)).resize((ox, h), Image.NEAREST), (0, oy))
        out.paste(im.crop((w - 1, 0, w, h)).resize((tw - ox - w, h), Image.NEAREST),
                  (ox + w, oy))

    out.paste(im, (ox, oy))
    return out


# name, source render, what it is
JOBS = [
    # Exterior and interior of the SAME lock, and that is the point of the pair: the
    # outside is what a catalogue shows and the inside is what decides the fitting.
    # This model is also the only one of the fifteen lit neutrally -- the rest carry a
    # warm cast that reads as a mismatched card next to the vaults.
    ("viewer-01-lock-exterior.webp",
     "KPICK_Lock_Vault_Showroom/renders/lock_wgt330_exterior.png"),
    ("viewer-02-lock-interior.webp",
     "KPICK_Lock_Vault_Showroom/renders/lock_wgt330_interior.png"),
    ("viewer-03-lock-on-door.webp",
     "KPICK_Lock_Vault_Showroom/renders/wts700_full_door.png"),
    ("viewer-04-vault-closed.webp",
     "KPICK_Lock_Vault_Showroom/renders/eagle63_front34.png"),
    ("viewer-05-vault-open.webp",
     "KPICK_Lock_Vault_Showroom/renders/dip120_open.png"),
    ("viewer-06-vault-shelved.webp",
     "KPICK_Lock_Vault_Showroom/renders/bc15_open.png"),
    ("viewer-07-access-device.webp",
     "DALIM_3D_Viewer/renders/karahoc_hero.png"),
    ("viewer-08-access-port.webp",
     "DALIM_3D_Viewer/renders/uniport_tr_hero.png"),
    # The two connector renders are deliberately a pair and deliberately adjacent:
    # slip and lock at the same scale is the whole distinction the syringe viewer
    # was built to make legible, and it is the one a photograph never shows.
    ("viewer-09-connector-slip.webp",
     "Sungshim_3D_Viewer/renders/syr_slip_3mL_23G_25mm_connector.png"),
    ("viewer-10-connector-lock.webp",
     "Sungshim_3D_Viewer/renders/syr_lock_3mL_23G_25mm_connector.png"),
]

os.makedirs(OUT, exist_ok=True)
missing = []
for name, rel in JOBS:
    path = os.path.join(SRC, rel.replace("/", os.sep))
    if not os.path.exists(path):
        missing.append(rel)
        continue

    im = Image.open(path)
    if im.mode == "RGBA":                      # flatten onto white, not onto black
        flat = Image.new("RGB", im.size, (255, 255, 255))
        flat.paste(im, mask=im.split()[3])
        im = flat
    else:
        im = im.convert("RGB")

    before = im.size
    im = trim(im)
    cropped = im.size
    im = pad_to_aspect(im)

    if im.size[0] > WIDTH:
        w, h = im.size
        im = im.resize((WIDTH, round(h * WIDTH / w)), Image.LANCZOS)

    dest = os.path.join(OUT, name)
    im.save(dest, "WEBP", quality=QUALITY, method=6)
    print("%-34s %dx%d -> crop %dx%d -> %dx%d  %6.1f KB"
          % (name, before[0], before[1], cropped[0], cropped[1],
             im.size[0], im.size[1], os.path.getsize(dest) / 1024))

if missing:
    print("\nMISSING (nothing written for these):")
    for rel in missing:
        print("  " + rel)
