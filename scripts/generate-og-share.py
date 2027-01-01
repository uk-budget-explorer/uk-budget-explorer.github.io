#!/usr/bin/env python3
"""Create the 1200x630 UK Budget Explorer share image."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT = 1200, 630
OUT = Path(__file__).resolve().parents[1] / "public" / "og-share.png"

NAVY = (2, 6, 23)
CARD = (15, 23, 42)
BLUE = (37, 99, 235)
INDIGO = (79, 70, 229)
AMBER = (245, 158, 11)
WHITE = (248, 250, 252)
MUTED = (148, 163, 184)
LINE = (30, 41, 59)


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(name, size)


def main() -> None:
    image = Image.new("RGB", (WIDTH, HEIGHT), NAVY)
    draw = ImageDraw.Draw(image)

    draw.rectangle((0, 0, WIDTH, 12), fill=BLUE)
    draw.rectangle((0, 12, WIDTH, 18), fill=INDIGO)
    draw.rectangle((0, 18, WIDTH, 24), fill=AMBER)

    draw.rounded_rectangle((64, 88, WIDTH - 64, HEIGHT - 72), radius=28, fill=CARD, outline=LINE, width=2)

    title_font = font("/usr/share/fonts/truetype/macos/Inter-Bold.ttf", 72)
    subtitle_font = font("/usr/share/fonts/truetype/macos/Inter-Medium.ttf", 36)
    small_font = font("/usr/share/fonts/truetype/macos/Inter-Regular.ttf", 24)

    draw.text((112, 180), "UK Budget Explorer", font=title_font, fill=WHITE)
    draw.text((112, 290), "Where your taxes go, in real numbers", font=subtitle_font, fill=MUTED)

    # Simple bar motif using the site palette; no figures or other brands.
    baseline = 500
    bars = [
        (112, 78, BLUE),
        (268, 118, INDIGO),
        (424, 62, (14, 165, 233)),
        (580, 132, AMBER),
        (736, 96, (16, 185, 129)),
    ]
    for x, height, colour in bars:
        draw.rounded_rectangle((x, baseline - height, x + 120, baseline), radius=10, fill=colour)

    draw.text((112, 530), "Independent UK public-finance explorer", font=small_font, fill=MUTED)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    image.save(OUT, "PNG", optimize=True)
    print(f"Wrote {OUT} ({WIDTH}x{HEIGHT})")


if __name__ == "__main__":
    main()
