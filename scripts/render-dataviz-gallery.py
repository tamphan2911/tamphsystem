"""Build localized previews and verify gallery recipes without a network connection."""
import argparse
from pathlib import Path
import warnings

import matplotlib
import nbformat

matplotlib.use("Agg")
import matplotlib.pyplot as plt
warnings.filterwarnings("ignore", message="FigureCanvasAgg is non-interactive")

ROOT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/practice/data-visualization"


def render(path, check_only):
    book = nbformat.read(path, as_version=4)
    nbformat.validate(book)
    code = [cell.source for cell in book.cells if cell.cell_type == "code"]
    env = {}
    with warnings.catch_warnings():
        warnings.filterwarnings("error", message=r"Glyph .* missing from font")
        for i, source in enumerate(code):
            exec(compile(source, path.name, "exec"), env)
            if i == 1:
                image = ROOT / path.name.replace("-solution-", "-").replace(".ipynb", ".webp")
                if check_only:
                    assert image.stat().st_size > 1_000, image
                else:
                    env["fig"].savefig(image, dpi=126, pil_kwargs={"quality": 88, "method": 6})
            plt.close("all")
    starter = path.with_name(path.name.replace("-solution-", "-starter-"))
    raw = nbformat.read(starter, as_version=4)
    nbformat.validate(raw)
    starter_code = [cell.source for cell in raw.cells if cell.cell_type == "code"]
    assert starter_code[:2] == code[:2], starter
    # The untouched starter must render both charts. Its final assertions
    # intentionally require an edited exercise input rather than one-click success.
    env = {}
    for source in starter_code[:-1]:
        exec(compile(source, starter.name, "exec"), env)
    try:
        exec(compile(starter_code[-1], starter.name, "exec"), env)
    except AssertionError:
        pass
    else:
        raise AssertionError(f"Starter passes without its requested edit: {starter.name}")
    finally:
        plt.close("all")


def main():
    cli = argparse.ArgumentParser()
    cli.add_argument("--check", action="store_true", help="Verify notebook code and confirm previews exist.")
    opts = cli.parse_args()
    books = sorted(ROOT.glob("gallery-*-solution-*.ipynb"))
    if not books:
        raise SystemExit("Generate the gallery notebooks first.")
    for book in books:
        render(book, opts.check)
    print(f"Verified {len(books)} localized solutions, {len(books)} starters, and {len(books)} chart previews.")


if __name__ == "__main__":
    main()
