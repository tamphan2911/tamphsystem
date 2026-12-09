"""Build the licensed R manual selections for R for Finance, preserving text and figures.

Run: python scripts/prepare-r-finance-excerpts.py path/to/R-4.5.3/doc/manual/R-intro.pdf
Requires PyMuPDF. The complete input manual is not part of the site.
"""

import argparse
import json
from pathlib import Path

import pymupdf as pdf
from course_pdf_excerpts import append_excerpt

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = json.loads(
    (ROOT / "packages/db/prisma/learning-content/uel/r-finance-excerpts.json").read_text(encoding="utf-8")
)
DEST = ROOT / "apps/web/public/course-materials/further-reading"


def excerpt(source, plan):
    title = plan["label"][0].replace("–", "-", 1)
    authors = "W. N. Venables, D. M. Smith and the R Core Team"
    online = f"{MANIFEST['source']}#{plan['anchor']}"
    with pdf.open() as output:
        cover = output.new_page(width=612, height=792)
        cover.insert_text((50, 62), "An Introduction to R", fontsize=23)
        cover.insert_text((50, 92), title, fontsize=13)
        cover.insert_text((50, 118), authors, fontsize=11)
        cover.insert_text((50, 140), f"Version {MANIFEST['version']} (2026-03-11) | English", fontsize=10)
        cover.insert_text((50, 188), "Selected sections only. Boundary pages trimmed, original text retained.", fontsize=10)
        cover.insert_text((50, 207), "The original copyright and permission notice follows this page.", fontsize=10)
        cover.insert_text((50, 240), "Source (online manual)", fontsize=11, color=(0.06, 0.34, 0.42))
        cover.insert_link({"kind": pdf.LINK_URI, "from": cover.search_for("Source (online manual)")[0], "uri": online})
        output.insert_pdf(source, from_page=1, to_page=1, links=False, annots=False)

        append_excerpt(output, source, plan["start"], plan["end"], body_top=100)

        output.set_metadata({"title": f"An Introduction to R - {title}", "author": authors, "subject": "Selected reading. Original copyright and permission notice reproduced."})
        output.set_toc([[1, "Copyright and permission", 2], [1, title, 3]])
        output.save(DEST / f"r-manual-{plan['id']}.pdf", garbage=4, clean=True, deflate=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manual", type=Path)
    args = parser.parse_args()
    with pdf.open(args.manual) as source:
        notice = " ".join(source[1].get_text().split())
        if f"version {MANIFEST['version']}" not in notice or "under the terms of a permission notice identical to this one" not in notice:
            parser.error("expected the R 4.5.3 manual with its original permission notice")
        for plan in MANIFEST["excerpts"]:
            excerpt(source, plan)
            print(plan["id"])


if __name__ == "__main__":
    main()
