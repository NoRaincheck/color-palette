# The method

Wada / Foreground treats Sanzo Wada's historical combinations as the environment, then derives a related foreground palette for a character, prop, or focal object.

## A practical hierarchy

| Layer | Use | Starting point |
| --- | --- | --- |
| World | Walls, furniture, landscape, architecture | The original Wada plate |
| Character | Clothing, hair, accessories | A derived relationship below |
| Grade | Shared light, shadow, and atmosphere | The whole scene, after blocking |

## Relationships

- **Complementary** rotates each colour 180° in OKLCH and lifts lightness slightly. Start here for protagonists and strong separation.
- **Tonal** keeps the hue family and shifts perceived lightness. It suits residents, period interiors, and understated cinematography.
- **Analogous** moves the hue by 28° while keeping a related, softened chroma. It makes a supporting character feel socially or emotionally embedded.
- **Chromatic isolation** preserves hue but increases chroma and lightness modestly. Use sparingly when one figure or object must pull focus.

The generator uses [`coloraide`](https://facelessuser.github.io/coloraide/) for OKLCH transforms and gamut fitting. These are design starting points, not guarantees: check the immediate backdrop, then check the frame in grayscale. Lightness comes before hue.

## Why OKLCH?

RGB values are useful for delivery, but they do not describe perceived lightness particularly well. OKLCH gives the generator independent-ish controls for lightness (`L`), chroma (`C`), and hue (`H`), so a complementary hue can still be made readable against a dark environment.

## Accessibility and Markdown

Every swatch is also printed as a hex value so the palette remains readable in source, GitHub, and a rendered documentation site. GitHub supports color models in Markdown for **HEX, RGB, HSL, and HWB**; this project displays HEX because it is the most portable representation for CSS, design tools, and plain text. See GitHub's [supported color models](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#supported-color-models).

The archive source is [colorcombinations.org](https://colorcombinations.org/browse/), which publishes all 348 Wada plates with names and hex values. `just generate` refreshes the checked-in static dataset from that public source.
