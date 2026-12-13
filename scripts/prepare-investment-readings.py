"""Extract unchanged publisher pages with the original title and license pages."""

import argparse
import json
from pathlib import Path

import fitz


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "packages/db/prisma/learning-content/financial-investment/offline-readings.json"
OUTPUT = ROOT / "apps/web/public/course-materials/further-reading"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("book", type=Path, help="Publisher's downloaded full PDF")
    args = parser.parse_args()
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    with fitz.open(args.book) as book:
        labels = {page.get_label(): page.number for page in book}
        assert "Creative Commons" in book[3].get_text()
        assert "Elkamhi" in book[2].get_text()
        for key, (first, last, title, _) in manifest["readings"].items():
            start, end = labels[str(first)], labels[str(last)]
            assert end - start == last - first, (key, first, last)
            with fitz.open() as file:
                file.insert_pdf(book, from_page=2, to_page=3)
                file.insert_pdf(book, from_page=start, to_page=end)
                file.set_metadata({
                    "title": f"{manifest['title']} — {title}",
                    "author": manifest["author"],
                    "subject": f"Unmodified publisher pages {first}–{last}; {manifest['source']}; {manifest['license']}",
                })
                file.set_page_labels([
                    {"startpage": 0, "style": "r", "firstpagenum": 3},
                    {"startpage": 2, "style": "D", "firstpagenum": first},
                ])
                path = OUTPUT / f"investment-elkamhi-{key}.pdf"
                file.save(path, garbage=4, deflate=True)
            with fitz.open(path) as copy:
                assert len(copy) == end - start + 3
                for j, i in enumerate([2, 3, *range(start, end + 1)]):
                    original = book[i]
                    page = copy[j]
                    assert bool(page.get_text().strip()) == bool(original.get_text().strip())
                    assert page.get_pixmap().samples == original.get_pixmap().samples
            print(f"{path.name}: {first}–{last} ({path.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
