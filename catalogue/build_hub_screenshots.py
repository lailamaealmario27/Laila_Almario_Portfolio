# -*- coding: utf-8 -*-
"""Turn the supplied Hub screenshots into portfolio images.

Every redaction below exists because of a rule she set herself:

  * her brief for this update - "Hide customer information, private reports,
    financial details, account identifiers, credentials, and tokens"
  * PORTFOLIO_CONTENT_REVIEW.md section 3 - colleague names stay off the public site
  * the standing note that attendance and time-tracker data never ship

A redaction is pixelate-then-blur, not a blur alone. A blur of small text can be
partially recovered; reducing the region to 10px blocks first throws the information
away before the blur is applied, so what ships cannot be read back.

RECAPTURED 2026-12-01. The previous set was taken on 2026-10-28, before the November
rebuild -- lighter page ground, the opening screen cut back, a collapsible icon rail,
two rows taken off the menu. Those nine images and their box coordinates are gone;
these eleven replace them and the boxes below were measured against these captures.

THREE SCREENS WERE SUPPLIED AND ARE DELIBERATELY NOT HERE. They are listed at the
bottom of this file with the reason, because "we chose not to ship it" is a decision
worth keeping next to the ones we did ship.
"""
import os
import sys
from PIL import Image, ImageFilter

# Raw, unredacted captures. Keep them OUT of this repo -- `catalogue/` is in
# .vercelignore so it is never deployed, but it IS in git, and a raw capture of
# the lead register must not be committed anywhere. Point this at a local folder.
SRC = (sys.argv[1] if len(sys.argv) > 1
       else os.environ.get("HUB_SHOTS_SRC",
                           os.path.join(os.path.expanduser("~"), "Pictures", "hub-screenshots")))
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                   "assets", "images")
WIDTH = 1600          # 2x the widest the spotlight is ever displayed at
QUALITY = 80


def redact(im, boxes):
    """Destroy the pixels in each box, then soften the edge so it reads as deliberate."""
    for box in boxes:
        x0, y0, x1, y1 = box
        region = im.crop(box)
        w, h = region.size
        if w < 2 or h < 2:
            continue
        # throw the detail away: down to ~10px blocks and back up
        region = region.resize((max(1, w // 10), max(1, h // 10)), Image.BILINEAR)
        region = region.resize((w, h), Image.NEAREST)
        region = region.filter(ImageFilter.GaussianBlur(7))
        im.paste(region, box)
    return im


# name, source, redaction boxes, why
JOBS = [
    ("hub-01-overview.webp", "3.png", [
        (1585, 328, 1818, 370),   # top-creator handle + peso figure: account id + money
    ]),

    ("hub-02-ecommerce.webp", "5.png", []),
    # Campaign ideas: our own product names, stock counts and cover days off the ERP
    # feed. No price, no customer, no colleague. Nothing to take out.

    ("hub-03-calendar.webp", "11.png", []),
    # The month's planned posts. Every title is content we wrote to publish ourselves.

    ("hub-04-studio.webp", "12.png", [
        (218, 458, 430, 480),     # approval card byline: a colleague's name
        (218, 684, 1838, 702),    # card bylines, row 1: the same name on every card
        (218, 860, 1838, 878),    # card bylines, row 2
    ]),

    ("hub-05-analytics.webp", "8.png", []),
    # Post performance for our own published posts. The figures are the point of the
    # screen and none of them is commercial.

    ("hub-06-seo.webp", "10.png", [
        (1236, 366, 1434, 406),   # SALES figure: company revenue. Wide enough to take
                                  # the currency glyph with it -- a lone peso sign beside
                                  # a blur still says "this was money".
    ]),

    ("hub-07-social.webp", "6.png", [
        (250, 230, 420, 250),     # Page handle
        (203, 272, 360, 292),     # "read the Page live" line: handle + follower count
        (203, 670, 360, 690),     # the same, second Page
        (300, 742, 470, 762),     # Instagram account handle
        (203, 783, 372, 803),     # "read the account live" line: handle + followers
    ]),

    ("hub-08-queue.webp", "7.png", []),
    # The publishing queue and posting calendar. Brand Page names only.

    ("hub-09-showroom.webp", "13.png", []),
    # Fifteen smart door locks as 3D products. Manufacturer and model names, which
    # are on the public catalogue anyway. Nothing to redact on this one at all.

    ("hub-10-clinics.webp", "16.png", [
        (428, 166, 578, 194),     # "by <username>": an account identifier
    ]),

    ("hub-11-leads.webp", "14.png", [
        (1660, 140, 1852, 195),   # owners tile: three colleague names and their counts
        (212, 262, 1848, 372),    # direct-leads card: company names, emails, enquiries
        (238, 432, 1645, 798),    # follow-up list: named clinicians and their companies
        (1792, 432, 1835, 798),   # the owner chip on every follow-up row: a colleague
        (186, 918, 1858, 946),    # the half-row the viewport cut off at the bottom --
                                  # a clinician, their company, the brand and an owner
                                  # name, all readable. Caught on review, not on the
                                  # first pass: a redaction plan drawn from the visible
                                  # layout misses whatever the fold happens to clip.
    ]),
]

# ---------------------------------------------------------------- not shipped
# Supplied, read, and held back. Each of these is a screen the case study happily
# describes in words -- describing a thing and publishing a picture of it are not
# the same disclosure.
#
#   4.png   The briefing page. Carries a per-person "work done" list for two named
#           colleagues and a panel of named sellers with their reply dates. Redacting
#           it would leave the layout and little else, and a per-person work log is
#           the exact category the standing note keeps off this site.
#   9.png   The customer inbox. Fourteen real customers by full name, their messages,
#           and a contact number. There is no redaction of this screen that is both
#           honest and safe.
#   15.png  Peptide seller leads. Named shops, their locations and their order state.
#   17.png  Multimedia tasks. Assignee dropdowns naming colleagues on every row.
#   18.png  Requests and notes. The board is empty, so it shows nothing anyway.
#   19.png  Team access. Every account, username, role and permission in one table.

os.makedirs(OUT, exist_ok=True)
missing = []
for name, src, boxes in JOBS:
    path = os.path.join(SRC, src)
    if not os.path.exists(path):
        missing.append(src)
        continue

    im = Image.open(path)
    if im.mode == "RGBA":                      # flatten onto white, not onto black
        flat = Image.new("RGB", im.size, (255, 255, 255))
        flat.paste(im, mask=im.split()[3])
        im = flat
    else:
        im = im.convert("RGB")

    im = redact(im, boxes)

    w, h = im.size
    im = im.resize((WIDTH, round(h * WIDTH / w)), Image.LANCZOS)
    path_out = os.path.join(OUT, name)
    im.save(path_out, "WEBP", quality=QUALITY, method=6)
    print("%-26s %4dx%-4d  %6.1f KB  %d redaction(s)"
          % (name, im.size[0], im.size[1], os.path.getsize(path_out) / 1024, len(boxes)))

if missing:
    print("\nMISSING (nothing written for these):")
    for src in missing:
        print("  " + src)
