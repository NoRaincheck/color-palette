"""Download the public Wada archive and write the static palette dataset."""

from __future__ import annotations

import json
import re
from html import unescape
from pathlib import Path
from urllib.request import Request, urlopen

from coloraide import Color

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "docs" / "assets" / "palettes.json"
SOURCE = "https://colorcombinations.org/browse/"
ITEM = re.compile(r'<div role="listitem" data-palette-item(?P<attrs>[^>]*)>(?P<body>.*?)</article>', re.DOTALL)
ATTR = re.compile(r'(?P<key>[\w-]+)="(?P<value>[^"]*)"')
TITLE = re.compile(r'<h3[^>]*>(.*?)</h3>', re.DOTALL)
NAMES = re.compile(r'title="(.*?) — #', re.DOTALL)


def transform(hex_value: str, hue_delta: float = 0, lightness: float = 0, chroma: float = 1) -> str:
    color = Color(hex_value).convert("oklch")
    color["h"] = (float(color["h"] or 0) + hue_delta) % 360
    color["l"] = max(0.14, min(0.9, float(color["l"]) + lightness))
    color["c"] = max(0, float(color["c"]) * chroma)
    return color.fit("srgb", method="lch-chroma").convert("srgb").to_string(hex=True).upper()


def read_source() -> str:
    request = Request(SOURCE, headers={"User-Agent": "wada-foreground/0.1 (static build)"})
    with urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8")


def make_palette(match: re.Match[str]) -> dict[str, object]:
    attrs = dict(ATTR.findall(match.group("attrs")))
    body = match.group("body")
    title_match = TITLE.search(body)
    title = unescape(re.sub(r"<[^>]+>", "", title_match.group(1))) if title_match else f"Plate {attrs['data-plate']}"
    colors = [f"#{value.upper()}" for value in attrs["data-hex"].split(",")]
    names = [unescape(value) for value in NAMES.findall(body)]
    if len(names) != len(colors):
        names = [f"Color {index + 1}" for index in range(len(colors))]
    return {
        "id": int(attrs["data-plate"]),
        "title": title,
        "names": names,
        "colors": colors,
        "count": len(colors),
        "hue": attrs.get("data-hue", "mixed"),
        "moods": attrs.get("data-moods", "").split(","),
        "source": f"{SOURCE}#plate-{attrs['data-plate']}",
        "relationships": {
            "complementary": [transform(color, 180, 0.1, 0.88) for color in colors],
            "tonal": [transform(color, 0, 0.22 if index % 2 == 0 else -0.2, 0.8) for index, color in enumerate(colors)],
            "analogous": [transform(color, 28, 0.1, 0.9) for color in colors],
            "chromatic": [transform(color, 0, 0.08, 1.35) for color in colors],
        },
    }


def main() -> None:
    html = read_source()
    palettes = [
        make_palette(match)
        for match in ITEM.finditer(html)
        if 'data-plate="' in match.group("attrs")
    ]
    if len(palettes) != 348:
        raise RuntimeError(f"Expected 348 Wada plates, found {len(palettes)}")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps({"source": SOURCE, "count": len(palettes), "palettes": palettes}, indent=2) + "\n")
    print(f"Wrote {len(palettes)} palettes to {OUTPUT}")


if __name__ == "__main__":
    main()
