#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Kyrkospåret: grön ruta med ett ljust kors och en gul ljusglöd
bakom. Motiv ur spelet (korset och ljuset), ingen bokstav."""
from PIL import Image, ImageDraw

GREEN = (63, 122, 74, 255)
CREAM = (253, 248, 236, 255)
GOLD = (232, 181, 58, 255)


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=GREEN)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=GREEN)
    k = S * safe
    m = (S - k) / 2
    # ljusglöd bakom korset
    d.ellipse([m + k * 0.18, m + k * 0.16, m + k * 0.82, m + k * 0.80], fill=GOLD)
    # korset: två breda stavar, inga tunna linjer
    t = k * 0.17
    cx = m + k * 0.5
    top, bot = m + k * 0.16, m + k * 0.86
    left, right = m + k * 0.16, m + k * 0.84
    arm_y = m + k * 0.38
    d.rounded_rectangle([cx - t / 2, top, cx + t / 2, bot], radius=t * 0.28, fill=CREAM)
    d.rounded_rectangle([left, arm_y - t / 2, right, arm_y + t / 2], radius=t * 0.28, fill=CREAM)
    return im.resize((size, size), Image.LANCZOS)


if __name__ == "__main__":
    p = "public/"
    icon(512).save(p + "icon-512.png")
    icon(192).save(p + "icon-192.png")
    icon(48).save(p + "favicon-48.png")
    icon(180, full_bleed=True).save(p + "apple-touch-icon.png")
    icon(512, full_bleed=True, safe=0.8).save(p + "icon-maskable-512.png")
    icon(192, full_bleed=True, safe=0.8).save(p + "icon-maskable-192.png")
    print("ikoner skrivna")
