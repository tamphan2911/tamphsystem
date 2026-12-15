"""Extract licensed passages from the 2014 Saylor edition of Bourgeois."""
from argparse import ArgumentParser
from pathlib import Path
from urllib.request import Request, urlopen

import fitz


SOURCE = (
    "https://resources.saylor.org/wwwresources/archived/site/wp-content/uploads/"
    "2014/02/Information-Systems-for-Business-and-Beyond.pdf"
)
LICENSE = "https://creativecommons.org/licenses/by/3.0/"
OUTPUT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
SELECTIONS = {
    "processes": ("What is a business process?", "Chapter 8, printed p. 85", [(89, None, "Documenting a Process")]),
    "keys": ("Relational tables and keys", "Chapter 4, printed pp. 41-42", [(45, None, None), (46, None, None)]),
    "deployment": ("Implementation methods", "Chapter 10, printed pp. 116-117", [
        (120, "Implementation Methodologies", None), (121, None, "Change Management"),
    ]),
}


def append_selection(output, source, index, start, end, min_chars=500):
    original = source[index - 1]
    top = original.search_for(start)[0].y0 - 5 if start else 0
    bottom = original.search_for(end)[0].y0 - 5 if end else original.rect.height
    output.insert_pdf(source, from_page=index - 1, to_page=index - 1, links=False, annots=False)
    page = output[-1]
    if top > 0 or bottom < original.rect.height:
        for outside in (
            fitz.Rect(0, 0, page.rect.width, top),
            fitz.Rect(0, bottom, page.rect.width, page.rect.height),
        ):
            if not outside.is_empty:
                page.add_redact_annot(outside, fill=False, cross_out=False)
        page.apply_redactions()
        page.set_cropbox(fitz.Rect(0, max(0, top - 24), page.rect.width, min(bottom + 20, original.rect.height)))
    assert len(page.get_text().strip()) > min_chars


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--source-pdf", type=Path)
    file = parser.parse_args().source_pdf
    if file:
        data = file.read_bytes()
    else:
        with urlopen(Request(SOURCE, headers={"User-Agent": "Mozilla/5.0"}), timeout=30) as response:
            data = response.read()
    with fitz.open(stream=data, filetype="pdf") as original:
        assert len(original) == 167 and "CC BY 3.0" in original[2].get_text()
        for key, (title, location, pages) in SELECTIONS.items():
            with fitz.open() as excerpt:
                page = excerpt.new_page(width=612, height=792)
                page.draw_rect(fitz.Rect(54, 63, 558, 67), color=None, fill=(0.09, 0.37, 0.55))
                page.insert_text((54, 107), "LEARN / OPEN TEXTBOOK EXCERPT", fontsize=11, fontname="hebo")
                page.insert_text((54, 151), title, fontsize=22, fontname="hebo")
                page.insert_textbox(
                    fitz.Rect(54, 182, 558, 334),
                    "David T. Bourgeois, Ph.D.\nInformation Systems for Business and Beyond\n"
                    f"Saylor Academy, 2014. {location}. English.\n\n"
                    "Selected source pages; non-assigned material is omitted where noted by the cropped page. "
                    "An attribution page has been added. This is not an excerpt of the Magal and Word ERP textbook.\n\n"
                    "Creative Commons Attribution 3.0 Unported (CC BY 3.0).",
                    fontsize=12,
                )
                for y, label, url in [(353, "Original textbook PDF", SOURCE), (378, "License terms", LICENSE)]:
                    page.insert_text((54, y), label, fontsize=12, color=(0.09, 0.37, 0.55))
                    page.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 285, y + 4), "uri": url})
                for args in pages:
                    append_selection(excerpt, original, *args)
                excerpt.set_metadata({"title": title + " - textbook excerpt", "author": "David T. Bourgeois", "subject": LICENSE})
                excerpt.save(OUTPUT / f"bis-bourgeois-{key}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
