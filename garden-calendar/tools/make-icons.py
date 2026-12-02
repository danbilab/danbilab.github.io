# -*- coding: utf-8 -*-
"""
단비 농촌·텃밭 만능 도우미 — 앱 아이콘(180/192/512/maskable) 생성.
실행: cd work_github/danbilab.github.io/garden-calendar && python3 tools/make-icons.py
"""
import math
import os

from PIL import Image, ImageDraw, ImageFilter

GREEN_LIGHT = (86, 138, 98)
GREEN = (58, 107, 72)
GREEN_DARK = (30, 60, 40)
CREAM = (250, 249, 245)
CREAM_WARM = (245, 238, 222)
AMBER = (214, 176, 108)


def lerp(a, b, t):
    t = 0.0 if t < 0 else (1.0 if t > 1 else t)
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def vertical_gradient(size, top, bottom):
    w, h = size
    col = Image.new("RGB", (1, h))
    px = col.load()
    for y in range(h):
        px[0, y] = lerp(top, bottom, y / max(1, h - 1))
    return col.resize((w, h), Image.BILINEAR)


def radial_glow(size, cx, cy, radius, color, alpha, soft=1.8):
    w, h = size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    steps = 40
    for i in range(steps, 0, -1):
        r = radius * i / steps
        a = int(alpha * 255 * (1 - i / steps) ** soft)
        if a > 0:
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=tuple(color) + (a,))
    return layer.filter(ImageFilter.GaussianBlur(radius * 0.06 + 1))


def bez2(p0, p1, p2, t):
    u = 1 - t
    return (u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
            u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1])


def leaf_points(base, tip, width, n=56, skew=0.42):
    """base→tip 을 잇는 잎 모양. width = 가운데 반폭, skew = 가장 넓은 지점 위치."""
    bx, by = base
    tx, ty = tip
    dx, dy = tx - bx, ty - by
    L = math.hypot(dx, dy) or 1.0
    nx, ny = -dy / L, dx / L
    c_pos = (bx + dx * skew + nx * width, by + dy * skew + ny * width)
    c_neg = (bx + dx * skew - nx * width, by + dy * skew - ny * width)
    pts = [bez2(base, c_pos, tip, i / n) for i in range(n + 1)]
    pts += [bez2(tip, c_neg, base, i / n) for i in range(n + 1)]
    return pts


def stem_points(start, end, bend, n=32):
    dx, dy = end[0] - start[0], end[1] - start[1]
    c = (start[0] + dx * 0.5 - dy * bend, start[1] + dy * 0.5 + dx * bend)
    return [bez2(start, c, end, i / n) for i in range(n + 1)]


def sprout_layer(W, k=1.0, color_l=CREAM, color_r=CREAM_WARM):
    """텃밭 새싹 — 줄기 하나에 잎 두 장. (W 크기 RGBA 레이어)"""
    layer = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    cx = W / 2.0
    cy = W / 2.0 - W * 0.040 * k          # 전체를 살짝 위로

    # 줄기 — 점을 촘촘히 찍어 이음매 없이
    stem_w = max(2, int(round(W * 0.042 * k)))
    stem = stem_points((cx, cy + W * 0.300 * k), (cx, cy + W * 0.060 * k), 0.05, n=160)
    r = stem_w / 2.0
    for p in stem:
        d.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=CREAM)

    # 잎 두 장
    d.polygon(leaf_points((cx - W * 0.008 * k, cy + W * 0.083 * k),
                          (cx - W * 0.235 * k, cy - W * 0.200 * k),
                          W * 0.088 * k), fill=color_l)
    d.polygon(leaf_points((cx + W * 0.008 * k, cy + W * 0.083 * k),
                          (cx + W * 0.235 * k, cy - W * 0.200 * k),
                          W * 0.088 * k), fill=color_r)

    return layer


def make_icon(size, maskable=False, bg_only=False):
    S = size
    ss = 4
    W = S * ss

    base = vertical_gradient((W, W), GREEN_LIGHT, GREEN_DARK).convert("RGBA")
    base.alpha_composite(radial_glow((W, W), W * 0.22, W * 0.12, W * 0.60, AMBER, 0.16))
    base.alpha_composite(radial_glow((W, W), W * 0.84, W * 0.94, W * 0.62, GREEN_DARK, 0.45))
    base.alpha_composite(radial_glow((W, W), W * 0.50, W * 0.40, W * 0.36, CREAM, 0.09, soft=1.1))

    if bg_only:
        return base.convert("RGB")

    k = 0.68 if maskable else 1.0
    cx, cy = W / 2.0, W / 2.0

    # 흙 — 아주 옅은 바닥 그림자
    soil = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    sd = ImageDraw.Draw(soil)
    rx, ry = W * 0.315 * k, W * 0.070 * k
    sd.ellipse([cx - rx, cy + W * 0.315 * k - ry, cx + rx, cy + W * 0.315 * k + ry],
               fill=GREEN_DARK + (70,))
    base.alpha_composite(soil.filter(ImageFilter.GaussianBlur(W * 0.012)))

    art = sprout_layer(W, k)
    # 그림자
    sh = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    alpha = art.split()[3].point(lambda a: int(a * 0.34))
    sh.paste(GREEN_DARK + (255,), (0, int(W * 0.006)), alpha)
    base.alpha_composite(sh.filter(ImageFilter.GaussianBlur(W * 0.010)))
    base.alpha_composite(art)

    return base.convert("RGB").resize((S, S), Image.LANCZOS)


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    icons = os.path.join(root, "icons")
    os.makedirs(icons, exist_ok=True)
    make_icon(180).save(os.path.join(icons, "apple-touch-icon.png"), "PNG", optimize=True)
    make_icon(192).save(os.path.join(icons, "icon-192.png"), "PNG", optimize=True)
    make_icon(512).save(os.path.join(icons, "icon-512.png"), "PNG", optimize=True)
    make_icon(512, maskable=True).save(os.path.join(icons, "icon-maskable-512.png"), "PNG", optimize=True)

    prev = os.path.join(root, "tools", "_preview")
    os.makedirs(prev, exist_ok=True)
    ic = make_icon(512)
    ic.save(os.path.join(prev, "final-512.png"))
    ic.resize((180, 180), Image.LANCZOS).save(os.path.join(prev, "final-180.png"))
    ic.resize((96, 96), Image.LANCZOS).save(os.path.join(prev, "final-96.png"))
    ic.resize((48, 48), Image.LANCZOS).save(os.path.join(prev, "final-48.png"))
    make_icon(512, maskable=True).save(os.path.join(prev, "final-maskable.png"))
    print("icons ok")


if __name__ == "__main__":
    main()
