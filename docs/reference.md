# Reference

The explorer includes all 348 numbered plates from Sanzo Wada's 1933 dictionary. Plate numbers 1–120 are pairs, 121–240 are trios, and 241–348 are groups of four, following the archive's published description.

The generated JSON is intentionally plain and inspectable at [`assets/palettes.json`](../assets/palettes.json). Each entry includes the original colors and names plus four deterministic foreground relationships:

```json
{
  "id": 1,
  "title": "Crimson & Navy",
  "colors": ["#9A2A2A", "#1B2A4E", "#F4EEE0"],
  "relationships": {
    "complementary": ["#..."],
    "tonal": ["#..."],
    "analogous": ["#..."],
    "chromatic": ["#..."]
  }
}
```

This is a static site: there is no API call or runtime dependency after the build. The browser only filters the generated JSON and renders a detail dialog.
