"""Build assigned excerpts from Lorig v3.58 and the original OpenStax 2022 PDF."""
from argparse import ArgumentParser
from pathlib import Path

import fitz

PUBLIC = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
LORIG = "https://github.com/mattlorig/intro-financial-derivatives/releases/tag/v3.58"
OPENSTAX = "https://www.loc.gov/item/2021387744/"
PASSAGES = {
    "contract-mechanics": ((21, 23), (29, 31)),
    "hedge-sizing": ((22, 22), (29, 30)),
    "forward-pricing": ((24, 24), (26, 29)),
    "swaps": ((616, 617),),
    "option-rights": ((23, 24), (31, 36)),
    "binomial": ((43, 58),),
    "continuous-valuation": ((101, 109), (115, 121)),
    "hedge-controls": ((115, 121),),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("lorig", type=Path)
    parser.add_argument("openstax", type=Path)
    args = parser.parse_args()
    with fitz.open(args.lorig) as lorig, fitz.open(args.openstax) as openstax:
        assert len(lorig) == 226 and "CC BY-SA 4.0" in lorig[1].get_text()
        assert len(openstax) == 643 and "CC BY 4.0" in openstax[3].get_text()
        for unit, spans in PASSAGES.items():
            swaps = unit == "swaps"
            source, offset = (openstax, 13) if swaps else (lorig, 7)
            url = OPENSTAX if swaps else LORIG
            license_id = "CC BY 4.0" if swaps else "CC BY-SA 4.0"
            license_url = "https://creativecommons.org/licenses/" + ("by/4.0/" if swaps else "by-sa/4.0/")
            author = "Julie Dahlquist and Rainford Knight" if swaps else "Matthew Lorig"
            title = "Principles of Finance" if swaps else "An Introduction to Financial Derivatives"
            edition = "OpenStax / Rice University, 2022 (Library of Congress copy)" if swaps else "University of Washington open lecture notes, v3.58, 2026"
            pages = ", ".join(str(first) if first == last else f"{first}-{last}" for first, last in spans)
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.08, 0.39, 0.35))
                cover.insert_text((54, 110), "LEARN / OPEN COMPANION EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_textbox(fitz.Rect(54, 140, 558, 200), title, fontname="hebo", fontsize=24)
                cover.insert_textbox(fitz.Rect(54, 225, 558, 385),
                    f"{author}\n{edition}\nPrinted pages: {pages}. English.\n\n"
                    f"Selected pages with a new cover; the original pages are not edited. {license_id}. "
                    "This open companion supplements Hull's textbook."
                    + (" The LIBOR example is historical; use the course's dated convention for current applications." if swaps else ""),
                    fontsize=12)
                for y, label, href in [(410, "Original source", url), (435, license_id, license_url)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.08, 0.39, 0.35))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 300, y + 5), "uri": href})
                if not swaps:
                    excerpt.insert_pdf(lorig, from_page=1, to_page=1, links=False)
                for first, last in spans:
                    excerpt.insert_pdf(source, from_page=first + offset, to_page=last + offset, links=False)
                excerpt.set_metadata({"title": title + " (excerpt)", "author": author, "subject": license_url})
                excerpt.save(PUBLIC / f"derivatives-open-{unit}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
