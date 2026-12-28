# Cuts what tools/pictures.mjs fetched into raw/ to size, into images/: faces 5 to 6 around the face (found with
# OpenCV; the top of the picture if there is none), crests 160 pixels at most. Run: python3 tools/crop.py [--all]
# Needs Pillow, cairosvg and opencv-python-headless (version 4). A crop that misses can be set by hand in tools/crops.json:
# { "slug": [centre x, top y, width] }, each a share of the picture's own width or height. null leaves the picture out.
import glob, io, json, os, sys
import cv2, numpy as np
from PIL import Image, ImageOps
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
hand = json.load(open(os.path.join(root, "tools/crops.json")))
finders = [cv2.CascadeClassifier(cv2.data.haarcascades + f) for f in ("haarcascade_frontalface_default.xml", "haarcascade_frontalface_alt2.xml", "haarcascade_profileface.xml")]
W, H = 280, 336
Image.MAX_IMAGE_PIXELS = None
def load(f):
    b = open(f, "rb").read()
    if b"<svg" in b[:3000]:
        import cairosvg
        b = cairosvg.svg2png(bytestring=b, output_height=480)
    return Image.open(io.BytesIO(b))
def face(im):
    g = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2GRAY); w, h = im.size; best = None
    for k, f in enumerate(finders):
        for x, y, a, b in f.detectMultiScale(g, 1.08, 6, minSize=(max(24, w // 12),) * 2):
            # Big and high up is more likely to be the person than a crowd or a badge.
            score = a * (1 - 0.6 * (y + b / 2) / h) * (1 - 0.5 * abs((x + a / 2) / w - 0.5)) * (1 if k < 2 else 0.6)
            if best is None or score > best[0]: best = (score, x + a / 2, y, a)
    return best and best[1:]
for f in sorted(glob.glob(os.path.join(root, "raw/*/*.img"))):
    kind, name = f.split(os.sep)[-2], os.path.basename(f)[:-4]; out = os.path.join(root, "images", kind, name + ".webp"); os.makedirs(os.path.dirname(out), exist_ok=True)
    if name in hand and hand[name] is None: continue
    if os.path.exists(out) and "--all" not in sys.argv: continue
    try: im = ImageOps.exif_transpose(load(f))
    except Exception: print("not a picture, removed so that it is fetched again:", name); os.remove(f); continue
    if kind == "crests":
        im = im.convert("RGBA"); im = im.crop(im.getbbox()); im.thumbnail((160, 160), Image.LANCZOS); im.save(out, quality=88, method=6); continue
    if kind == "events":   # kept whole, on white where it is see-through: the page crops the small one
        im = im.convert("RGBA"); im = im.crop(im.getbbox()); im.thumbnail((720, 720), Image.LANCZOS); flat = Image.new("RGB", im.size, "white"); flat.paste(im, mask=im.getchannel("A")); flat.save(out, quality=74, method=6); continue
    im = im.convert("RGB"); im.thumbnail((1800, 1800)); w, h = im.size
    if name in hand: cx, top, cw = hand[name][0] * w, hand[name][1] * h, hand[name][2] * w
    else:
        got = face(im)
        if got: cx, y, a = got; cw = a * 2.0; top = y - a * 0.5
        else: print("no face:", name); cx, top, cw = w / 2, 0, w
    cw = min(cw, w, h * W / H); ch = cw * H / W
    x = min(max(0, cx - cw / 2), w - cw); y = min(max(0, top), h - ch)
    im.crop((round(x), round(y), round(x + cw), round(y + ch))).resize((W, H), Image.LANCZOS).save(out, quality=78, method=6)
