"""Build exact OpenStax subsection excerpts from the licensed 2018 distribution PDF."""

from argparse import ArgumentParser
from hashlib import sha256
from pathlib import Path

import fitz

BOOK = "https://openstax.org/details/books/business-ethics"
SOURCE = "https://d3bxy9euw4e147.cloudfront.net/oscms-qa/media/documents/BusinessEthics-OP.pdf"
LICENSE = "https://creativecommons.org/licenses/by/4.0/"
EXPECTED = "151ce0cf7154509b68932d1f822501ba275b5486a25cc2fe16be8eb6ca8c0f2e"
ROOT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
# Numbering here is the PDF's 1-based index, not the book's printed page number.
PASSAGES = {
    "integrity": ("Being a Professional of Integrity", "1.1", 18, 58, 23, 404),
    "judgment": ("Utilitarianism, duty and justice", "2.4-2.6", 54, 414, 69, 69),
    "privacy": ("Privacy in the Workplace", "6.4", 194, 455, 200, 69),
    "ai": ("Robotics, AI and the Workplace of the Future", "10.4", 324, 217, 329, 69),
    "conduct": ("The Influence of Advertising", "9.2", 281, 356, 286, 58),
    "markets": ("Financial Integrity", "7.4", 222, 388, 228, 126),
    "payments": ("Weighing Stakeholder Claims", "3.2", 82, 493, 88, 355),
    "response": ("Criticism of the Company and Whistleblowing", "7.5", 228, 126, 236, 69),
}


def write_excerpt(source, key, locator):
    title, sections, first, top, last, end = locator
    with fitz.open() as output:
        cover = output.new_page(width=612, height=792)
        cover.draw_rect(fitz.Rect(52, 65, 560, 71), color=None, fill=(.07, .35, .51))
        cover.insert_text((52, 111), "LEARN / BFFH066 / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
        assert cover.insert_textbox(fitz.Rect(52, 139, 560, 220), title, fontname="hebo", fontsize=22) >= 0
        assert cover.insert_textbox(fitz.Rect(52, 230, 560, 398),
            "Stephen M. Byars and Kurt Stanberry\nBusiness Ethics, OpenStax, Rice University (2018 original edition)\n"
            f"Section {sections}. English. CC BY 4.0.\n\n"
            "This excerpt preserves the original text and figures. The first and last pages are trimmed at subsection boundaries; "
            "the Learn attribution cover and running attribution are added. Individual image credits remain with the source material. "
            "Historical examples in the book are not Vietnamese law.", fontsize=12, lineheight=1.4) >= 0
        for y, label, url in [(424, "Open the original publisher PDF at this passage", SOURCE + f"#page={first}"),
                               (450, "Creative Commons Attribution 4.0", LICENSE)]:
            cover.insert_text((52, y), label, fontsize=12, color=(.07, .35, .51))
            cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(52, y - 13, 430, y + 3), "uri": url})
        cover.insert_text((52, 740), "Download for free at " + BOOK, fontsize=8)

        for index in range(first - 1, last):
            original = source[index]
            upper = top - 5 if index == first - 1 else 0
            lower = end - 3 if index == last - 1 else original.rect.height
            clip = fitz.Rect(0, upper, original.rect.width, lower)
            excerpt = original.get_text(clip=clip).strip()
            if not excerpt or (index == last - 1 and len(excerpt.split()) < 14):
                continue
            # PyMuPDF shows source text as vectors; trim outside the subsection before importing the page.
            with fitz.open() as clipped:
                clipped.insert_pdf(source, from_page=index, to_page=index, links=False)
                local = clipped[0]
                for y0, y1 in [(0, upper), (lower, local.rect.height)]:
                    if y1 > y0:
                        local.add_redact_annot(fitz.Rect(0, y0, local.rect.width, y1), fill=False, cross_out=False)
                if upper or lower < original.rect.height:
                    local.apply_redactions(images=2, graphics=1, text=0)
                page = output.new_page(width=original.rect.width, height=original.rect.height + 24)
                offset = 30 if upper else 0
                page.show_pdf_page(fitz.Rect(0, offset, page.rect.width, clip.height + offset), clipped, 0, clip=clip)
                page.insert_text((44, page.rect.height - 11), "Download for free at " + BOOK, fontsize=7.5)
        output.set_metadata({"title": f"Business Ethics: {title} (BFFH066 excerpt)", "author": "Stephen M. Byars; Kurt Stanberry", "subject": f"2018 Original / {sections} / CC BY 4.0"})
        output.save(ROOT / f"ethics-openstax-{key}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    args = parser.parse_args()
    assert sha256(args.source.read_bytes()).hexdigest() == EXPECTED, "Use the exact 2018 original linked in SOURCE."
    with fitz.open(args.source) as source:
        assert "Attribution 4.0 International License (CC BY 4.0)" in source[3].get_text()
        for key, locator in PASSAGES.items():
            write_excerpt(source, key, locator)
