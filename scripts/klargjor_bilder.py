"""Engangsskript: lager web-klare bilder og logoer i public/.
Kjøres fra prosjektmappa: python3 scripts/klargjor_bilder.py <wp-bildemappe>
"""
import os, sys
from PIL import Image, ImageOps, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "_raw", "hf")
WP = sys.argv[1]
PUB = os.path.join(ROOT, "public")

def save(im, rel, maxside, q=82):
    im = ImageOps.exif_transpose(im).convert("RGB")
    im.thumbnail((maxside, maxside), Image.LANCZOS)
    out = os.path.join(PUB, rel)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, "JPEG", quality=q, optimize=True, progressive=True)
    print(rel, im.size, os.path.getsize(out) // 1024, "KB")

# Illustrasjoner fra Higgsfield
ill = {
    "01-hero-bad": ("hero-bad", 2560), "02-flis-hender": ("flislegging", 1800),
    "03-fiskebein": ("fiskebein", 1600), "04-mur-hender": ("murarbeid", 1800),
    "05-peis": ("peis", 1600), "06-terrasse": ("terrasse", 1800),
    "07-membran": ("membran", 1800), "08-avretting": ("avretting", 1800),
    "09-fasade": ("fasade", 1800), "10-fuging": ("fuging", 1400),
    "11-hyttebad": ("hyttebad", 1600), "12-trapp": ("trapp", 1800),
    "13-illu-vatrom": ("lag-vatrom", 1800), "14-illu-mur": ("lag-mur", 1800),
    "15-tekstur-lys": ("tekstur-lys", 1200), "16-tekstur-skifer": ("tekstur-skifer", 2000),
    "17-befaring": ("befaring", 1800), "18-team": ("team", 1800),
    "19-kjokken": ("kjokken", 1800), "20-gang": ("gang", 2560),
}
for src, (name, size) in ill.items():
    q = 72 if name.startswith("tekstur") else 82
    save(Image.open(os.path.join(RAW, src + ".png")), f"bilder/illustrasjon/{name}.jpg", size, q)

# Ekte jobbilder fra dagens nettside (lastet opp juni 2023)
ekte = {
    "348365356_3492032087783877_7952823577653696256_n-scaled.jpg": "membran-bad",
    "352440259_796031832039331_3824136466756243514_n-scaled.jpg": "grunnmur",
    "352667920_579432000988229_4706960969035362753_n-scaled.jpg": "membran-rom",
    "352818644_910926166673895_6102654168603322190_n-scaled.jpg": "fiskebeinsgulv",
    "352843130_628493442633540_8168174864142170724_n-scaled.jpg": "bad-marmor",
    "353012483_973096517207716_3511028991988840316_n.jpg": "avretting-varmekabler",
}
for src, name in ekte.items():
    save(Image.open(os.path.join(WP, src)), f"bilder/prosjekter/{name}.jpg", 1600, 84)

# Logo: farge-til-alfa (hvit bakgrunn for lys, svart bakgrunn for mørk variant)
def white_to_alpha(im):
    im = im.convert("RGB"); px = im.load(); w, h = im.size
    out = Image.new("RGBA", (w, h)); po = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            a = max(255 - r, 255 - g, 255 - b)
            if a < 12: po[x, y] = (0, 0, 0, 0); continue
            f = 255 / a
            po[x, y] = tuple(max(0, min(255, round(255 - (255 - c) * f))) for c in (r, g, b)) + (a,)
    return out

def black_to_alpha(im):
    im = im.convert("RGB"); px = im.load(); w, h = im.size
    out = Image.new("RGBA", (w, h)); po = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            a = max(r, g, b)
            if a < 14: po[x, y] = (0, 0, 0, 0); continue
            f = 255 / a
            po[x, y] = tuple(max(0, min(255, round(c * f))) for c in (r, g, b)) + (a,)
    return out

def trim(im):
    bbox = im.getbbox(); return im.crop(bbox) if bbox else im

lys = trim(white_to_alpha(Image.open(os.path.join(WP, "Larsen-PDF-images-1.jpg"))))
mork = trim(black_to_alpha(Image.open(os.path.join(WP, "Larsen-PDF-images-4.jpg"))))
ikon = trim(white_to_alpha(Image.open(os.path.join(WP, "Larsen-PDF-images-2.jpg"))))
os.makedirs(os.path.join(PUB, "logo"), exist_ok=True)
for im, name, width in ((lys, "logo-lys", 1200), (mork, "logo-mork", 1200), (ikon, "ikon", 512)):
    im = im.copy(); im.thumbnail((width, width), Image.LANCZOS)
    im.save(os.path.join(PUB, "logo", name + ".png"), optimize=True)
    print("logo/" + name, im.size)

# Favicon og app-ikon: ikonet på lys bakgrunn
def ikonflate(size, pad):
    bg = Image.new("RGBA", (size, size), (246, 243, 238, 255))
    i = ikon.copy(); i.thumbnail((size - 2 * pad, size - 2 * pad), Image.LANCZOS)
    bg.alpha_composite(i, ((size - i.width) // 2, (size - i.height) // 2)); return bg
ikonflate(512, 64).save(os.path.join(ROOT, "app", "icon.png"))
ikonflate(180, 22).convert("RGB").save(os.path.join(ROOT, "app", "apple-icon.png"))
print("app/icon.png, app/apple-icon.png")
