from scripts.generate_palettes import transform


def test_transform_returns_hex_colour() -> None:
    result = transform("#1B2A4E", 180, 0.1)
    assert result.startswith("#")
    assert len(result) == 7


def test_transform_is_deterministic() -> None:
    assert transform("#9A2A2A", 180) == transform("#9A2A2A", 180)
