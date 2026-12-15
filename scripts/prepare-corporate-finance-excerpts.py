"""Create subject excerpts from the original CC BY 4.0 OpenStax finance PDF."""

from argparse import ArgumentParser
from pathlib import Path

import fitz

CATALOG = "https://www.loc.gov/item/2021387744/"
BOOK = "https://openstax.org/details/books/principles-finance"
LICENSE = "https://creativecommons.org/licenses/by/4.0/"
PUBLIC = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
PASSAGES = {
    "foundations": (148, 149, "5.6", "Operating cash flow and free cash flow"),
    "time-value": (193, 195, "7.2", "Time value of money basics"),
    "capital-budgeting": (482, 484, "16.2", "Net present value"),
    "project-risk": (458, 460, "15.2", "Risk and return across assets"),
    "valuation": (512, 514, "17.3", "Weighted average cost of capital"),
    "financing-structure": (520, 522, "17.5", "Capital structure trade-offs"),
    "liquidity": (575, 577, "19.2", "Trade credit and short-term cash"),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Library of Congress copy, item 2021387744")
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 643 and "CC BY 4.0" in source[3].get_text()
        for unit, (first, last, section, title) in PASSAGES.items():
            start = first + 13
            assert section in source[start].get_text()
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 108), "LEARN / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_textbox(fitz.Rect(54, 137, 558, 203), title, fontname="hebo", fontsize=22)
                cover.insert_textbox(
                    fitz.Rect(54, 213, 558, 349),
                    "Julie Dahlquist and Rainford Knight\nPrinciples of Finance, OpenStax (2022)\n"
                    f"Section {section}; printed pp. {first}-{last}. English.\n\n"
                    "Selected pages from the original CC BY 4.0 PDF. "
                    "This is the open companion, not a copy of the Ross textbook. "
                    "Some pages begin with the previous section or continue in the full reading.",
                    fontsize=12,
                )
                for y, label, url in [(365, "Library of Congress edition", CATALOG), (390, "OpenStax book page", BOOK), (415, "CC BY 4.0 license", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.09, 0.37, 0.55))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 285, y + 4), "uri": url})
                excerpt.insert_pdf(source, from_page=start, to_page=last + 13)
                for page in list(excerpt)[1:]:
                    if "Access for free at openstax.org" not in page.get_text():
                        y = page.rect.height - 12
                        page.insert_text((48, y), "Access for free at openstax.org.", fontsize=7.5, color=(0.12, 0.25, 0.34))
                        page.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(48, y - 10, 170, y + 2), "uri": BOOK})
                excerpt.set_metadata({
                    "title": title + " (OpenStax textbook excerpt)",
                    "author": "Julie Dahlquist and Rainford Knight / OpenStax",
                    "subject": LICENSE,
                })
                excerpt.save(PUBLIC / f"corporate-finance-openstax-{unit}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
