The best approach is to treat **Sanzo Wada's historical color combinations as the environmental palette**, then derive a separate but related **character palette** using cinematic color theory, figure-ground separation and visual hierarchy.

You don't necessarily want the characters to wear the same colors as the background. Nor do you always want complementary colors. The relationship should depend on the character's narrative role and how prominently they should stand out.

## 1. Establish three interconnected palettes

| Palette | Application | Color treatment |
|---|---|---|
| Environmental palette | Walls, furniture, architecture, landscape | Original Sanzo Wada combination |
| Character palette | Clothing, accessories, hair | Related or contrasting hues, with controlled saturation and lightness |
| Accent palette | Jewellery, significant objects, props | Selective, visually distinctive colors |

Lighting and color grading should subsequently unify all three palettes.

## 2. Five approaches to deriving character colors

### A. Complementary contrast



Best for protagonists, important characters and strong visual separation.

| Environmental colors | Character colors |
|---|---|
| Deep navy | Burnt orange, copper |
| Muted teal | Terracotta, dusty coral |
| Olive green | Burgundy, muted rose |
| Mustard | Slate blue, aubergine |
| Dusty pink | Sage green, forest green |
| Warm brown | Petrol blue, muted turquoise |

The complementary color should generally be adjusted in saturation and lightness rather than used at full intensity.

### B. Tonal contrast



Best for sophisticated, understated cinematography.

The character belongs to the same general color family but occupies a different tonal range.

| Environmental colors | Character colors |
|---|---|
| Dark chocolate | Champagne, ivory |
| Deep navy | Powder blue, pearl grey |
| Forest green | Pale sage, cream |
| Warm beige | Espresso, charcoal |
| Dusty mauve | Deep plum, aubergine |

This is particularly effective for period dramas, luxurious interiors and painterly compositions.

### C. Analogous colors



Best for characters who emotionally or socially belong within their surroundings.

| Environmental colors | Character colors |
|---|---|
| Olive green | Ochre, moss |
| Burgundy | Dusty rose, plum |
| Navy | Teal, slate blue |
| Terracotta | Rust, warm ochre |
| Lavender | Mauve, muted indigo |

Here, separation is achieved primarily through lightness, lighting, texture and saturation rather than hue.

### D. Chromatic isolation



Best for establishing a focal character or an emotionally significant moment.

The environment is relatively desaturated, while the character wears a more chromatic color.

| Environmental colors | Character colors |
|---|---|
| Charcoal, taupe, grey | Crimson |
| Muted brown, beige | Emerald |
| Desaturated blue, grey | Saffron |
| Cream, stone, ivory | Cobalt |
| Muted olive, brown | Vermilion |

This is particularly useful when there are multiple characters but only one should immediately attract attention.

### E. Palette inversion

The character uses the existing Sanzo Wada palette, but the proportions are reversed.

For example:

| Color | Environment | Character |
|---|---:|---:|
| Navy | 60% | 10% |
| Muted teal | 30% | 20% |
| Ochre | 10% | 70% |

This produces strong aesthetic cohesion without making the character disappear into the surroundings.

**Palette inversion would be an excellent default approach when working with Sanzo Wada's combinations**, because it preserves the relationships that make his palettes distinctive.

## 3. Example cinematic palettes

The following are illustrative palettes inspired by historical color relationships, not verified reproductions of numbered Sanzo Wada combinations.

| Scene | Environmental palette | Character palette | Accent |
|---|---|---|---|
| Victorian study | `#293C35` `#735544` `#B6A17B` | `#803D49` `#E1D4BB` | `#C4A05A` |
| Art Deco bar | `#121C33` `#654535` `#B18A52` | `#528EA3` `#D9C9AF` | `#A83D38` |
| Country manor | `#A6A58B` `#D5C6AC` `#716052` | `#633E50` `#EEE2CF` | `#B38B52` |
| Japanese tea house | `#827B59` `#B7A28A` `#493E35` | `#394D64` `#D8D1C2` | `#A94F39` |
| Gothic library | `#252B32` `#49362F` `#575B43` | `#B9A6BD` `#DED4C4` | `#913C43` |
| Parisian apartment | `#C6ABA1` `#D9CDBB` `#71666B` | `#344E46` `#E5D9C4` | `#B28C58` |
| Mediterranean villa | `#B87658` `#DFCCAC` `#827C55` | `#355B73` `#EEE3CF` | `#D4A03C` |
| Winter cabin | `#403B36` `#696C70` `#B4B8B5` | `#8B4141` `#D5C4AA` | `#B18C57` |

## 4. Assign palettes according to narrative roles

Color can communicate a character's relationship to the world without dialogue.

| Character role | Palette relationship |
|---|---|
| Protagonist | Controlled complementary contrast |
| Antagonist | Distinct hue or extreme tonal contrast |
| Supporting character | Analogous colors |
| Background character | Environmental colors with reduced saturation |
| Outsider | Hue absent from the environmental palette |
| Resident or owner | Colors derived directly from the environment |
| Mysterious character | Low lightness, restrained chroma |
| Romantic interest | Softer tonal contrast or a complementary accent |
| Authority figure | Strong, controlled tonal contrast |
| Vulnerable character | Softer lightness and reduced chroma |

A character could even gradually adopt the environmental palette as they become more integrated into a community.

## 5. A systematic method for generating foreground palettes

If you want to implement this programmatically, I would use **OKLCH** rather than RGB, HSL or HSV.

OKLCH allows you to manipulate perceived lightness, chroma and hue relatively independently.

| Operation | Hue adjustment | Lightness adjustment | Chroma adjustment |
|---|---:|---:|---:|
| Palette inversion | 0° | Optional | Optional |
| Tonal contrast | 0° | ±0.20–0.35 | Variable |
| Analogous | ±15–45° | ±0.15–0.25 | Variable |
| Complementary | 180° | As required | Variable |
| Split complementary | 150° or 210° | As required | Variable |
| Triadic | 120° or 240° | As required | Variable |
| Chromatic isolation | Variable | As required | Increase |
| Background integration | 0–15° | Minimal | Decrease |

These are suggested starting ranges, not established cinematographic standards. Generated colors should also be checked for gamut clipping.

## 6. The most important rule: lightness before hue

A complementary foreground color does not automatically guarantee good visual separation.

A dark red coat against a dark green wall may still blend into the background, particularly under dim lighting.

A useful workflow is:

1. Select a Sanzo Wada environmental palette.
2. Identify its dominant hue, lightness and chroma.
3. Determine the character's narrative importance.
4. Choose the appropriate palette relationship.
5. Establish sufficient lightness contrast against the character's immediate backdrop.
6. Adjust chroma to control visual prominence.
7. Check the composition in grayscale.
8. Apply unified lighting and color grading.

## 7. Recommended palette architecture

For a complete cinematic visual system, I would use the following hierarchy:

```text
WORLD PALETTE
    Sanzo Wada historical color combinations

    LOCATION PALETTE
        Dominant architectural color
        Secondary environmental color
        Material color
        Environmental accent

    CHARACTER PALETTE
        Signature color
        Secondary clothing color
        Neutral color
        Personal accent

    SCENE PALETTE
        Location palette
        Character palette
        Lighting color
        Shadow color
        Highlight color

    COLOR GRADE
        Unified cinematic treatment
```

Crucially, **a character's signature palette should persist across locations**. Rather than redesigning their clothing colors every time they enter a different room, adjust the scene's lighting, staging and environmental colors to accommodate them.

That gives you both the aesthetic sophistication of Sanzo Wada's historical combinations and the visual storytelling capabilities of cinematic production design.
