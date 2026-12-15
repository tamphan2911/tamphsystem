"""Extract assigned passages from the 2017 CC BY 4.0 OpenStax edition."""
from argparse import ArgumentParser
from pathlib import Path

import fitz

BOOK = "https://openstax.org/details/books/principles-macroeconomics-2e"
LICENSE = "https://creativecommons.org/licenses/by/4.0/"
OUTPUT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
RANGES = {
    "labor": [(190, 192)], "demand": [(542, 545)], "inflation": [(306, 309)], "fiscal": [(421, 423)],
    "banking": [(341, 344)], "open-economy": [(397, 400)], "crisis": [(360, 361)], "growth": [(174, 175), (178, 180)],
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 617 and "CC BY 4.0" in source[3].get_text()
        for key, spans in RANGES.items():
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 110), "LEARN / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_text((54, 156), "Principles of Macroeconomics 2e", fontname="hebo", fontsize=21)
                page_list = " and ".join(f"{first}-{last}" for first, last in spans)
                cover.insert_textbox(fitz.Rect(54, 205, 558, 355),
                    "Steven A. Greenlaw and David Shapiro, OpenStax, Rice University (2017).\n"
                    f"Assigned printed pages: {page_list}. English.\n\n"
                    "Selected pages accompany CORE Econ. Country examples in the excerpt are not current regulations or forecasts.\n\n"
                    "Download for free at " + BOOK + "\nLicensed CC BY 4.0.", fontsize=12)
                for y, label, url in [(378, "Original textbook", BOOK), (402, "Creative Commons license", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.09, 0.37, 0.55))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 315, y + 2), "uri": url})
                for first, last in spans:
                    excerpt.insert_pdf(source, from_page=first+9, to_page=last+9)
                for page in list(excerpt)[1:]:
                    page.insert_text((44, page.rect.height - 13), "Download for free at " + BOOK + " | CC BY 4.0", fontsize=7.5)
                excerpt.set_metadata({"title": "Principles of Macroeconomics 2e (excerpt)", "author": "Steven A. Greenlaw and David Shapiro / OpenStax", "subject": LICENSE})
                excerpt.save(OUTPUT / f"macro-ii-openstax-{key}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
