from pathlib import Path


ROOT = Path(__file__).parents[1]


def test_index_page_has_a_global_copy_notification_target() -> None:
    index = (ROOT / "docs/index.md").read_text()

    assert '<p id="copy-status" class="copy-status" role="status" aria-live="polite" hidden></p>' in index
