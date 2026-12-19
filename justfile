set shell := ["zsh", "-cu"]

default:
    just --list

generate:
    uv run python scripts/generate_palettes.py

build: generate
    uv run zensical build --clean

serve: generate
    uv run zensical serve

test:
    uv run pytest

check:
    uv run ruff check .
    uv run ty check src scripts
    uv run pytest

precommit:
    uv run prek run --all-files
