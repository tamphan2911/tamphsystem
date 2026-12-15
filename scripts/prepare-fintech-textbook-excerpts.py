"""Extract assigned pages from the 2020 Library of Congress copy of Entrepreneurship."""
from argparse import ArgumentParser
from pathlib import Path

import fitz


BOOK = "https://www.loc.gov/item/2021387739/"
LICENSE = "https://creativecommons.org/licenses/by/4.0/"
OUTPUT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
PAGES = {
    "ecosystem": (184, 189, "5.1", "Entrepreneurial opportunity"),
    "competition": (204, 208, "5.3", "Competitive comparison"),
    "discovery": (311, 316, "8.2", "Finding and testing customer evidence"),
    "canvas": (453, 456, "11.2", "Business Model Canvas and Lean Canvas"),
    "economics": (382, 385, "9.4", "Cash flows and financial projections"),
    "funding": (356, 361, "9.1", "Debt, equity and financing choices"),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 705 and "International License (CC BY 4.0)" in source[3].get_text()
        for key, (first, last, section, title) in PAGES.items():
            assert section in source[(377 if key == "economics" else first) + 9].get_text()
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 110), "LEARN / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_textbox(fitz.Rect(54, 139, 558, 201), title, fontname="hebo", fontsize=21)
                cover.insert_textbox(
                    fitz.Rect(54, 215, 558, 360),
                    "Michael Laverty and Chris Littel, Entrepreneurship\n"
                    f"OpenStax, Rice University, 2020 | Section {section}, printed pp. {first}-{last}\n\n"
                    "English. Selected pages from the CC BY 4.0 edition held by the Library of Congress. "
                    "This excerpt accompanies Running Lean. U.S. examples are for comparison, not guidance on Vietnamese law.\n\n"
                    "Access for free at openstax.org.", fontsize=12,
                )
                for y, label, url in [(382, "Original edition at the Library of Congress", BOOK), (406, "Creative Commons license", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.09, 0.37, 0.55))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 320, y + 3), "uri": url})
                excerpt.insert_pdf(source, from_page=first + 9, to_page=last + 9)
                for page in list(excerpt)[1:]:
                    y = page.rect.height - 12
                    page.insert_text((44, y), "Access for free at openstax.org. | CC BY 4.0", fontsize=7.5)
                excerpt.set_metadata({"title": title, "author": "Michael Laverty and Chris Littel / OpenStax", "subject": LICENSE})
                excerpt.save(OUTPUT / f"fintech-openstax-{key}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
