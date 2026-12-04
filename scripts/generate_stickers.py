"""Generate MOAI category stickers in the branding-exhibition sticker style.

Style rules taken from the Figma sticker set: dark body #1F2124 with a 0.7 black hairline,
gray details #4A4F57, orange accent #FA782D (light orange #FDA574 for highlights), and a thick
white die-cut outline. The outline is produced by an SVG filter (dilate + soft threshold)
so every shape gets a rounded white border, plus a faint shadow so it reads on white pages.
"""
import math
import os
import sys

DARK, GRAY, ACCENT, LACCENT = "#1F2124", "#4A4F57", "#FA782D", "#FDA574"
HAIR = 'stroke="#000" stroke-width="0.7"'

FILTER = """<defs><filter id="sticker" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
<feMorphology in="SourceAlpha" operator="dilate" radius="6.5" result="grow"/>
<feGaussianBlur in="grow" stdDeviation="1.6" result="soft"/>
<feComponentTransfer in="soft" result="edge"><feFuncA type="linear" slope="6" intercept="-2"/></feComponentTransfer>
<feFlood flood-color="#fff"/><feComposite in2="edge" operator="in" result="white"/>
<feGaussianBlur in="edge" stdDeviation="1.2" result="sb"/><feOffset in="sb" dy="1.2" result="so"/>
<feFlood flood-color="#000" flood-opacity="0.16"/><feComposite in2="so" operator="in" result="shadow"/>
<feMerge><feMergeNode in="shadow"/><feMergeNode in="white"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter></defs>"""


def rect(x, y, w, h, r, fill, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" {extra}/>'


def circle(cx, cy, r, fill):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"/>'


def line(x1, y1, x2, y2, color, w):
    return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{color}" stroke-width="{w}" stroke-linecap="round"/>'


def poly(points, color, w):
    d = "M" + "L".join(f"{x} {y}" for x, y in points)
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'


def shape(d, fill, extra=""):
    return f'<path d="{d}" fill="{fill}" stroke-linejoin="round" {extra}/>'


def sparkle(cx, cy, s, fill):
    d = (f"M{cx} {cy - s}Q{cx} {cy} {cx + s} {cy}Q{cx} {cy} {cx} {cy + s}"
         f"Q{cx} {cy} {cx - s} {cy}Q{cx} {cy} {cx} {cy - s}Z")
    return shape(d, fill)


def gear(cx, cy, r_out, r_in, teeth):
    pts = []
    step = 2 * math.pi / teeth
    for i in range(teeth):
        a = i * step
        for da, r in ((-0.30, r_in), (-0.17, r_out), (0.17, r_out), (0.30, r_in)):
            t = a + da * step * 1.6
            pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    return "M" + "L".join(f"{x:.2f} {y:.2f}" for x, y in pts) + "Z"


STICKERS = {
    # 전체 강의: stacked lesson cards with a play button
    "all": [
        rect(30, 16, 48, 38, 9, GRAY),
        rect(16, 32, 54, 44, 10, DARK, HAIR),
        shape("M38 45L38 63L54 54Z", ACCENT, f'stroke="{ACCENT}" stroke-width="4"'),
    ],
    # AI 개발: code editor window
    "ai-dev": [
        rect(14, 20, 68, 56, 11, DARK, HAIR),
        rect(14, 33, 68, 2.5, 0, GRAY),
        circle(24, 27, 2.8, ACCENT), circle(32, 27, 2.8, GRAY), circle(40, 27, 2.8, GRAY),
        poly([(36, 46), (28, 54), (36, 62)], ACCENT, 5),
        poly([(60, 46), (68, 54), (60, 62)], ACCENT, 5),
        line(52, 44, 44, 64, LACCENT, 4.5),
    ],
    # AI 활용: magic wand with sparkles
    "ai-use": [
        line(24, 72, 54, 42, DARK, 12),
        line(58, 38, 64, 32, ACCENT, 12),
        sparkle(34, 30, 12, ACCENT),
        sparkle(70, 62, 8, LACCENT),
        circle(74, 22, 3.6, ACCENT),
    ],
    # AI 개발 기본: building blocks
    "basics": [
        rect(14, 50, 32, 28, 6, DARK, HAIR),
        rect(50, 50, 32, 28, 6, DARK, HAIR),
        rect(32, 18, 32, 28, 6, ACCENT, HAIR),
        circle(30, 64, 4, GRAY), circle(66, 64, 4, GRAY),
        line(42, 32, 54, 32, DARK, 3.5),
    ],
    # Claude: assistant speech bubble with a sparkle (generic, no product logo)
    "claude": [
        shape("M28 18H68A14 14 0 0 1 82 32V54A14 14 0 0 1 68 68H44L26 80L28 68A14 14 0 0 1 14 54V32A14 14 0 0 1 28 18Z", DARK, HAIR),
        sparkle(46, 43, 15, ACCENT),
        sparkle(66, 30, 6, LACCENT),
    ],
    # Codex: terminal prompt
    "codex": [
        rect(12, 20, 72, 56, 11, DARK, HAIR),
        poly([(26, 40), (36, 48), (26, 56)], ACCENT, 5),
        line(43, 57, 62, 57, LACCENT, 5),
        line(26, 66, 34, 66, GRAY, 3),
    ],
    # ChatGPT 기초: two chat bubbles (generic)
    "chatgpt": [
        shape("M47 38H72A10 10 0 0 1 82 48V62A10 10 0 0 1 72 72H70L74 82L60 72H47A10 10 0 0 1 37 62V48A10 10 0 0 1 47 38Z", ACCENT, HAIR),
        shape("M25 14H54A10 10 0 0 1 64 24V40A10 10 0 0 1 54 50H34L22 60L24 50A10 10 0 0 1 15 40V24A10 10 0 0 1 25 14Z", DARK, HAIR),
        circle(29, 32, 3, ACCENT), circle(39.5, 32, 3, ACCENT), circle(50, 32, 3, ACCENT),
        line(50, 58, 70, 58, DARK, 3.5),
    ],
    # 문서, 글쓰기: fountain pen nib
    "writing": [
        shape("M36 22H60L70 54L48 84L26 54Z", DARK, HAIR),
        rect(33, 12, 30, 12, 4, ACCENT, HAIR),
        circle(48, 52, 5.5, ACCENT),
        line(48, 60, 48, 76, GRAY, 3),
    ],
    # 자료조사, 학습: graduation cap
    "research": [
        shape("M26 44V60Q48 74 70 60V44L48 54Z", DARK, HAIR),
        shape("M48 20L86 36L48 52L10 36Z", DARK, HAIR),
        circle(48, 36, 3.2, ACCENT),
        line(78, 40, 78, 58, ACCENT, 3.5),
        circle(78, 63, 5, ACCENT),
    ],
    # 데이터, 엑셀: bar chart card
    "data": [
        rect(14, 16, 68, 64, 12, DARK, HAIR),
        rect(26, 50, 11, 18, 3, GRAY),
        rect(42.5, 40, 11, 28, 3, GRAY),
        rect(59, 28, 11, 40, 3, ACCENT),
    ],
    # 이미지, 콘텐츠 제작: picture frame
    "content": [
        rect(12, 18, 72, 60, 12, DARK, HAIR),
        shape("M22 68L40 46L52 58L60 50L74 68Z", ACCENT, f'stroke="{ACCENT}" stroke-width="3"'),
        circle(64, 33, 6, LACCENT),
    ],
    # 업무 자동화: gear with a lightning bolt
    "automation": [
        shape(gear(48, 48, 36, 28, 8), DARK, HAIR),
        circle(48, 48, 19, GRAY),
        shape("M53 30L37 52H47L43 67L60 44H50Z", ACCENT, f'stroke="{ACCENT}" stroke-width="2"'),
    ],
}

out_dir = sys.argv[1]
os.makedirs(out_dir, exist_ok=True)
for name, parts in STICKERS.items():
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" fill="none">'
           f'{FILTER}<g filter="url(#sticker)">{"".join(parts)}</g></svg>\n')
    with open(os.path.join(out_dir, f"{name}.svg"), "w", encoding="utf-8") as f:
        f.write(svg)
    print("wrote", name)
