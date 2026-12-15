"""Build the assigned pages from the OpenStax 2019 financial accounting PDF."""
from argparse import ArgumentParser
from pathlib import Path

import fitz


BOOK = "https://openstax.org/details/books/principles-financial-accounting"
LICENSE = "https://creativecommons.org/licenses/by-nc-sa/4.0/"
PUBLIC = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
PAGES = {
    "foundations": (62, 64, "2.1", "Financial statement relationships"),
    "transactions": (140, 142, "3.5", "Journal entries and T-accounts"),
    "adjustments": (215, 219, "4.2", "The adjustment process"),
    "closing": (286, 289, "5.1", "Closing entries"),
    "inventory": (657, 660, "10.2", "Periodic inventory costing"),
    "cash-receivables": (552, 554, "8.6", "Bank reconciliation"),
    "capital": (704, 707, "11.2", "Capitalized costs and period expenses"),
    "cash-flow": (957, 958, "16.2", "Operating, investing, and financing activities"),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Path to OpenStax Financial Accounting (2019 PDF)")
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 1055
        assert "CC BY-NC-SA 4.0" in source[3].get_text()
        for key, (first, last, section, title) in PAGES.items():
            # PDF page 11 is printed page 1 in this edition.
            assert section in source[first + 9].get_text()
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 110), "LEARN / OPENSTAX TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_textbox(fitz.Rect(54, 137, 558, 203), title, fontname="hebo", fontsize=22)
                cover.insert_textbox(
                    fitz.Rect(54, 214, 558, 365),
                    "Mitchell Franklin, Patty Graybeal, and Dixon Cooper\n"
                    "Principles of Accounting, Volume 1: Financial Accounting\n"
                    f"OpenStax, Rice University, 2019. Section {section}; printed pp. {first}-{last}. English.\n\n"
                    "Selected pages only. The lesson links the full section for any continued example. "
                    "Study the method; U.S. examples are not instructions for filing in Vietnam.\n\n"
                    "CC BY-NC-SA 4.0, for noncommercial use.",
                    fontsize=12,
                )
                for y, text, url in [(385, "Download the full textbook free", BOOK), (409, "Creative Commons license", LICENSE)]:
                    cover.insert_text((54, y), text, fontsize=12, color=(0.09, 0.37, 0.55))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 285, y + 4), "uri": url})
                excerpt.insert_pdf(source, from_page=first + 9, to_page=last + 9)
                for page in list(excerpt)[1:]:
                    attribution = "Download for free at " + BOOK
                    y = page.rect.height - 12
                    page.insert_text((44, y), attribution, fontsize=7.5, color=(0.12, 0.25, 0.34))
                    page.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(44, y - 9, 360, y + 2), "uri": BOOK})
                excerpt.set_metadata({
                    "title": title + " (OpenStax textbook excerpt)",
                    "author": "Mitchell Franklin, Patty Graybeal, Dixon Cooper / OpenStax",
                    "subject": LICENSE,
                })
                excerpt.save(PUBLIC / f"accounting-openstax-{key}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
