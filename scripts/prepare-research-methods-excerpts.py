"""Extract selected chapters of Bhattacherjee's 2012 USF edition without altering source pages."""

from argparse import ArgumentParser
from pathlib import Path
from urllib.request import urlopen

import fitz


SOURCE = "https://digitalcommons.usf.edu/oa_textbooks/3/"
MIRROR = (
    "https://faculty.ksu.edu.sa/sites/default/files/"
    "social_science_research_principles_methods_and_practices_1.pdf"
)
LICENSE = "https://creativecommons.org/licenses/by-nc-sa/3.0/"
SECTIONS = {
    "process": (3, "The Research Process", 17, 24),
    "design": (5, "Research Design", 35, 42),
    "measurement": (6, "Measurement of Constructs", 43, 54),
    "sampling": (8, "Sampling", 65, 72),
    "experimental": (10, "Experimental Research", 83, 92),
    "descriptive": (14, "Descriptive Statistics", 119, 128),
    "ethics": (16, "Research Ethics", 137, 140),
}
OUT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--source-pdf", type=Path, help="Local copy of the verified USF edition")
    parser.add_argument("--section", choices=SECTIONS, action="append")
    args = parser.parse_args()
    if args.source_pdf:
        data = args.source_pdf.read_bytes()
    else:
        with urlopen(MIRROR, timeout=45) as response:
            data = response.read()

    with fitz.open(stream=data, filetype="pdf") as source:
        assert "Anol Bhattacherjee" in source[0].get_text()
        assert len(source) == 159
        assert "NON-COMMERCIAL" in source[4].get_text()
        for key, (chapter, title, first, last) in SECTIONS.items():
            if args.section and key not in args.section:
                continue
            # Printed page 1 is the 10th page in this copy.
            start, end = first + 8, last + 8
            first_text = " ".join(source[start].get_text().split())
            assert f"Chapter {chapter} " in first_text and title.lower() in first_text.lower()
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 63, 558, 67), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 112), "LEARNING HUB / TEXTBOOK EXCERPT", fontsize=11, fontname="hebo")
                cover.insert_text((54, 155), f"Chapter {chapter}: {title}", fontsize=20, fontname="hebo")
                cover.insert_textbox(
                    fitz.Rect(54, 184, 558, 370),
                    "Anol Bhattacherjee\nSocial Science Research: Principles, Methods, and Practices\n"
                    f"Second edition, 2012. Printed pages {first}-{last}. English.\n\n"
                    "Only the assigned pages are included. The source pages are reproduced unchanged.\n"
                    "The attribution leaf is the only added page.\n\n"
                    "CC BY-NC-SA 3.0. For noncommercial use; retain attribution and license.",
                    fontsize=12,
                )
                for y, label, url in [(391, "USF repository and full book", SOURCE), (418, "License terms", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.09, 0.37, 0.55))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 285, y + 4), "uri": url})
                excerpt.insert_pdf(source, from_page=start, to_page=end)
                excerpt.set_metadata({
                    "title": f"{title} - textbook excerpt",
                    "author": "Anol Bhattacherjee",
                    "subject": "CC BY-NC-SA 3.0; source: " + SOURCE,
                })
                excerpt.save(OUT / f"research-bhattacherjee-{key}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
