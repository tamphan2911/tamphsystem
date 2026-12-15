"""Extract assigned CC BY 4.0 pages from the 2020 Springer book."""
from argparse import ArgumentParser
from pathlib import Path

import fitz

PUBLIC = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
BOOK = "https://link.springer.com/book/10.1007/978-3-030-46309-0"
CHAPTER = "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_"
LICENSE = "https://creativecommons.org/licenses/by/4.0/"
PASSAGES = {
    "crowd-financing-models": (2, (49, 50, 51), "Crowdfunding models and release rules", "Rotem Shneor", "26-28"),
    "platforms-and-matching": (11, (275, 276, 277), "FinTech functions and intermediation", "Paul Griffiths", "257-259"),
    "lending-and-investment": (4, (90, 93, 94), "Matching, funding and lending models", "Tania Ziegler and Rotem Shneor", "68, 71-72"),
    "governance-and-controls": (8, (190, 191, 192, 193), "Ethical pitfalls, disclosure and conflicts", "Rotem Shneor and Stina Torjesen", "169-172"),
    "outcomes-and-network-evidence": (3, (67, 69, 71), "Historic market volume and measurement", "Tania Ziegler, Rotem Shneor and Bryan Zheng Zhang", "44, 46 and 48"),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 543 and "Creative Commons Attribution 4.0" in source[3].get_text()
        for unit, (chapter, indices, title, author, pages) in PASSAGES.items():
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.08, 0.39, 0.35))
                cover.insert_text((54, 110), "LEARN / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_textbox(fitz.Rect(54, 140, 558, 218), title, fontname="hebo", fontsize=24)
                cover.insert_textbox(fitz.Rect(54, 233, 558, 381),
                    author + "\nAdvances in Crowdfunding: Research and Practice\n"
                    f"Palgrave Macmillan, 2020. Chapter {chapter}; printed pp. {pages}. English.\n\n"
                    "Selected pages with a new cover; original pages were not rewritten. CC BY 4.0. "
                    "Market data and institutional arrangements in this book describe historical periods, not current rules.", fontsize=12)
                for y, label, href in [(410, "Full chapter", CHAPTER + str(chapter)), (435, "Textbook", BOOK), (460, "CC BY 4.0 license", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.08, 0.39, 0.35))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 300, y + 5), "uri": href})
                for page in indices:
                    assert not source[page - 1].get_images()
                    excerpt.insert_pdf(source, from_page=page - 1, to_page=page - 1, links=False)
                excerpt.set_metadata({"title": title + " (excerpt)", "author": author, "subject": LICENSE})
                excerpt.save(PUBLIC / f"crowdfunding-book-{unit}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
