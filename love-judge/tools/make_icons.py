#!/usr/bin/env python3
"""단비랩 · 카톡 답장 심리 해독기(연애 재판관) 아이콘 생성.

index.html 안의 drawIcon() 과 같은 그림을 정적 PNG 로 미리 만들어 둡니다.
(캔버스 런타임 생성 아이콘의 data: URI 는 iOS 홈 화면 추가에서 빈 아이콘이 됩니다)

사용: python3 make_icons.py   → ../icon-180.png / icon-192.png / icon-512.png / icon-512-maskable.png
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, '..'))
FONT_PATH = '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf'

WHITE = (247, 246, 241)
INK = (18, 16, 26)
MINT = (46, 230, 168)
PINK = (255, 46, 136)


def gradient_and_glow(size):
    """drawIcon(): 대각선 그라데이션 + 오른쪽 위 분홍 발광."""
    c0 = (0x19, 0x10, 0x24)
    c1 = (0x08, 0x06, 0x0f)
    gx, gy, gr = size * 0.80, size * 0.16, size * 0.62
    img = Image.new('RGB', (size, size))
    px = img.load()
    for y in range(size):
        for x in range(size):
            t = (x + y) / (2.0 * size)
            r = c0[0] + (c1[0] - c0[0]) * t
            g = c0[1] + (c1[1] - c0[1]) * t
            b = c0[2] + (c1[2] - c0[2]) * t
            d = math.hypot(x - gx, y - gy)
            if d < gr:
                a = 0.34 * (1.0 - d / gr) ** 1.25
                r = r * (1 - a) + PINK[0] * a
                g = g * (1 - a) + PINK[1] * a
                b = b * (1 - a) + PINK[2] * a
            px[x, y] = (int(r), int(g), int(b))
    return img


def foreground(size, scale=1.0):
    """말풍선 + '판' + 두 점. drawIcon() 좌표계(512 기준)를 그대로 씁니다."""
    layer = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    U = size / 512.0 * scale
    cx, cy = size / 2.0, size * 0.465

    # 말풍선 몸통 (roundRect r=58)
    x0, y0 = cx - 152 * U, cy - 118 * U
    x1, y1 = cx + 152 * U, cy + 96 * U
    d.rounded_rectangle([x0, y0, x1, y1], radius=58 * U, fill=WHITE)

    # 말풍선 꼬리
    d.polygon([
        (cx - 152 * U, cy + 58 * U),
        (cx - 152 * U, cy + 112 * U),
        (cx - 88 * U, cy + 64 * U),
    ], fill=WHITE)

    # '판' — 900 굵기를 흉내내기 위해 글자 테두리를 함께 채웁니다
    font = ImageFont.truetype(FONT_PATH, int(118 * U))
    stroke = max(1, int(4 * U))
    d.text((cx, cy + 4 * U), '판', font=font, fill=INK, anchor='mm',
           stroke_width=stroke, stroke_fill=INK)

    # 포인트 점
    r1 = 17 * U
    d.ellipse([cx + 390 * U - r1, cy + 122 * U - r1, cx + 390 * U + r1, cy + 122 * U + r1], fill=MINT)
    r2 = 11 * U
    d.ellipse([cx + 122 * U - r2, cy + 392 * U - r2, cx + 122 * U + r2, cy + 392 * U + r2], fill=PINK)
    return layer


def build_icon(px, scale=1.0, supersample=4):
    big = px * supersample
    base = gradient_and_glow(big).convert('RGBA')
    base.alpha_composite(foreground(big, scale))
    return base.resize((px, px), Image.LANCZOS)


def main():
    todo = [
        ('icon-512.png', 512, 1.0),
        ('icon-192.png', 192, 1.0),
        ('icon-180.png', 180, 1.0),
        # maskable: 안전 영역(가운데 80%) 안에 그림이 들어가도록 축소
        ('icon-512-maskable.png', 512, 0.74),
    ]
    for name, size, scale in todo:
        img = build_icon(size, scale)
        img.save(os.path.join(OUT, name), optimize=True)
        print('wrote', os.path.join(OUT, name), img.size, os.path.getsize(os.path.join(OUT, name)), 'bytes')
    # 파비콘용 32px
    build_icon(32, 1.0, supersample=8).save(os.path.join(OUT, 'favicon-32.png'), optimize=True)
    print('wrote favicon-32.png')


if __name__ == '__main__':
    main()
