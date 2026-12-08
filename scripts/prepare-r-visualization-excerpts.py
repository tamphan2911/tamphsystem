"""Make attributed recipe excerpts from the licensed second-edition PDF.

Usage: python scripts/prepare-r-visualization-excerpts.py /path/to/book.pdf
Requires PyMuPDF. Never commit the full source PDF.
"""

import argparse
from pathlib import Path

import pymupdf as pdf

RECIPES = (
    ("2.1", "scatter", "Creating a Scatter Plot", 21, 24, "2.2 Creating a Line Graph"),
    ("2.2", "line", "Creating a Line Graph", 24, 26, "2.3 Creating a Bar Graph"),
    ("2.3", "bar", "Creating a Bar Graph", 26, 29, "2.4 Creating a Histogram"),
    ("2.4", "histogram", "Creating a Histogram", 29, 31, "2.5 Creating a Box Plot"),
)
LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/"
DEST = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"


def excerpt(source, number, slug, title, first, last, next_title):
    url = f"https://r-graphics.org/RECIPE-QUICK-{slug.upper()}.html"
    with pdf.open() as selection, pdf.open() as output:
        selection.insert_pdf(source, from_page=first, to_page=last)
        for i, page in enumerate(selection):
            bounds = page.rect
            start = 0
            end = bounds.height
            if i == 0:
                (heading,) = page.search_for(f"{number} {title}")
                start = heading.y0 - 12
                page.add_redact_annot(pdf.Rect(0, 0, bounds.width, start))
            if i == len(selection) - 1:
                (heading,) = page.search_for(next_title)
                end = heading.y0 - 8
                page.add_redact_annot(pdf.Rect(0, end, bounds.width, bounds.height))
            if i in (0, len(selection) - 1):
                page.apply_redactions(images=0, graphics=0)

            header = 90 if i == 0 else 24
            clip = pdf.Rect(0, start, bounds.width, end)
            sheet = output.new_page(width=bounds.width, height=header + clip.height + 36)
            sheet.show_pdf_page(
                pdf.Rect(0, header, bounds.width, header + clip.height), selection, i,
                clip=clip,
            )
            if i == 0:
                lines = (
                    (24, "R Graphics Cookbook, 2nd edition | Assigned reading", 15),
                    (43, "Winston Chang. Copyright 2019. Published by O'Reilly Media.", 10),
                    (58, "CC BY 4.0 International. Selected recipe; page margins trimmed and attribution added.", 9),
                    (74, "Source (author's online recipe)     |     CC BY 4.0 license", 10),
                )
                for y, text, size in lines:
                    sheet.insert_text((48, y), text, fontsize=size)
                for label, target in (
                    ("Source (author's online recipe)", url),
                    ("CC BY 4.0 license", LICENSE_URL),
                ):
                    (rect,) = sheet.search_for(label)
                    sheet.insert_link({"kind": pdf.LINK_URI, "from": rect, "uri": target})
            sheet.insert_text(
                (48, sheet.rect.height - 16),
                f"Recipe {number} | Excerpt page {i + 1} of {len(selection)}",
                fontsize=9,
            )
        output.set_metadata({
            "title": f"R Graphics Cookbook, 2nd edition -- {number} {title}",
            "author": "Winston Chang",
            "subject": "Assigned CC BY 4.0 excerpt for Learning Hub",
        })
        output.save(DEST / f"r-graphics-{slug}.pdf", garbage=4, deflate=True, clean=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source_pdf", type=Path)
    args = parser.parse_args()
    with pdf.open(args.source_pdf) as source:
        rights = " ".join(source[3].get_text().split())
        if "Creative Commons Attribution 4.0 International Public License" not in rights:
            parser.error("source does not match the licensed edition")
        if "978-1-491-97860-3" not in rights or "Second Edition" not in source[2].get_text():
            parser.error("source ISBN or edition does not match the recipe locations")
        for recipe in RECIPES:
            excerpt(source, *recipe)


if __name__ == "__main__":
    main()
