from pathlib import Path

ROOT = Path(__file__).parents[1]


def test_index_page_has_a_global_copy_notification_target() -> None:
    index = (ROOT / "docs/index.md").read_text()

    assert '<p id="copy-status" class="copy-status" role="status" aria-live="polite" hidden></p>' in index


def test_palette_dialog_closes_when_its_backdrop_is_clicked() -> None:
    app = (ROOT / "docs/assets/app.js").read_text()

    assert 'if (event.target === $("#palette-dialog")) $("#palette-dialog").close();' in app


def test_swatches_shrink_to_the_available_width() -> None:
    styles = (ROOT / "docs/assets/styles.css").read_text()

    assert ".swatches{min-width:0;overflow:hidden}" in styles
    assert ".swatch{flex:1 1 0}" in styles
