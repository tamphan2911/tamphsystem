"""Build assigned pages from the authors' 2024-02-13 Introduction to Econometrics with R PDF."""
from argparse import ArgumentParser
from pathlib import Path

import fitz

BOOK = "https://www.econometrics-with-r.org/ITER.pdf"
LICENSE = "https://creativecommons.org/licenses/by-nc-sa/4.0/"
OUTPUT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
START = dict(review=46, ols=77, multiple=128, inference=147, forms=160, diagnostics=111, time=310, panel=234, binary=247)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 408 and "2024-02-13" in source[0].get_text()
        for unit, first in START.items():
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 110), "LEARN / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_text((54, 156), "Introduction to Econometrics with R", fontname="hebo", fontsize=21)
                cover.insert_textbox(fitz.Rect(54, 198, 558, 345),
                    "Christoph Hanck, Martin Arnold, Alexander Gerber and Martin Schmelzer\n"
                    f"13 February 2024 PDF edition, printed pages {first}-{first+3}. English.\n\n"
                    "Unmodified selected pages; companion reading to Wooldridge, not a replacement for the Learn lab. "
                    "Licensed CC BY-NC-SA 4.0 for noncommercial use.", fontsize=12)
                for y, label, url in [(366, "Full author-hosted textbook", BOOK), (391, "Creative Commons license", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.09, 0.37, 0.55))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 330, y + 2), "uri": url})
                excerpt.insert_pdf(source, from_page=first, to_page=first+3)
                for page in list(excerpt)[1:]:
                    page.insert_text((38, page.rect.height - 13), "Hanck et al. | econometrics-with-r.org | CC BY-NC-SA 4.0", fontsize=7)
                excerpt.set_metadata({"title": "Introduction to Econometrics with R (assigned excerpt)", "author": "Hanck, Arnold, Gerber and Schmelzer", "subject": LICENSE})
                excerpt.save(OUTPUT / f"econometrics-hanck-{unit}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
