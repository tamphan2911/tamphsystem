"""Extract assigned pages from the original CC BY 4.0 OpenStax finance PDF."""
from argparse import ArgumentParser
from pathlib import Path

import fitz

PUBLIC = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
SOURCE = "https://www.loc.gov/item/2021387744/"
LICENSE = "https://creativecommons.org/licenses/by/4.0/"
PASSAGES = {
    "claims": (284, 286, "Bond claims and contractual terms"),
    "issuer": (143, 146, "Reconcile accounting earnings and cash"),
    "valuation-foundations": (450, 452, "Holding-period return and its components"),
    "dividends": (325, 331, "Dividend valuation: constant and multistage growth"),
    "cash-flows": (148, 151, "Operating cash flow and free cash flow to the firm"),
    "comparative-valuation": (320, 325, "Equity and enterprise value multiples"),
    "bond-pricing": (289, 293, "Bond cash-flow valuation and yield"),
    "bond-risk": (614, 616, "Bond rate sensitivity and the duration intuition"),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Library of Congress copy, item 2021387744")
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 643 and "CC BY 4.0" in source[3].get_text()
        for key, (first, last, title) in PASSAGES.items():
            with fitz.open() as out:
                cover = out.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.08, 0.39, 0.35))
                cover.insert_text((54, 110), "LEARN / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_textbox(fitz.Rect(54, 140, 558, 210), title, fontname="hebo", fontsize=23)
                cover.insert_textbox(fitz.Rect(54, 225, 558, 365),
                    f"Julie Dahlquist and Rainford Knight, Principles of Finance.\nOpenStax, Rice University (2022). Printed pp. {first}-{last}. English.\n\n"
                    "Access for free at openstax.org. CC BY 4.0. Original pages with a new course cover. "
                    "This is a companion to Pinto and Fixed Income Analysis, not a copy of either. Treat the US market examples as historical.",
                    fontsize=12)
                for y, label, href in [(395, "Library of Congress edition", SOURCE), (420, "CC BY 4.0 license", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.08, 0.39, 0.35))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 300, y + 5), "uri": href})
                out.insert_pdf(source, from_page=first + 13, to_page=last + 13, links=False)
                for page in list(out)[1:]:
                    if "Access for free at openstax.org" not in page.get_text():
                        page.insert_text((54, page.rect.height - 13), "Access for free at openstax.org | CC BY 4.0", fontsize=7.5)
                out.set_metadata({"title": title + " (OpenStax excerpt)", "author": "Julie Dahlquist and Rainford Knight", "subject": LICENSE})
                out.save(PUBLIC / f"securities-open-{key}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
