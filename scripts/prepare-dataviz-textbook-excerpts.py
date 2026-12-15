"""Build the assigned CC BY 4.0 readings from Chen and Huang (2025), chapter 8."""
from argparse import ArgumentParser
from pathlib import Path

import fitz

SOURCE = "https://doi.org/10.1007/978-981-97-8788-3_8"
LICENSE = "https://creativecommons.org/licenses/by/4.0/"
OUTPUT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
PAGES = {
    "encodings-and-scales": ((242,), "Marks and visual encodings"),
    "comparing-amounts-and-proportions": ((262, 263, 264), "Charts for counts and composition"),
    "distributions": ((256, 257, 258), "Histograms, boxes and violins"),
    "relationships": ((293,), "Reading scatterplots and labels"),
    "time-series": ((250, 251), "Comparing curves across panels"),
    "readability": ((279, 280, 281), "Formatting and annotation"),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 71 and "Creative Commons Attribution 4.0" in source[-1].get_text()
        for unit, (pages, title) in PAGES.items():
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 110), "LEARN / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_textbox(fitz.Rect(54, 139, 558, 199), title, fontname="hebo", fontsize=22)
                cover.insert_textbox(fitz.Rect(54, 211, 558, 367),
                    "Yi Chen and Long Huang (2025)\n"
                    "Graphics and Data Visualisation, chapter 8 of MATLAB Roadmap to Applications\n"
                    "Springer, Singapore. Selected printed pages: " + ", ".join(map(str, pages)) + ". English.\n\n"
                    "Read these pages for the visual design principle, not as Python code. "
                    "Original selected pages are reproduced as a companion to Wilke. CC BY 4.0.", fontsize=12)
                for y, label, url in [(379, "Original chapter and full context", SOURCE), (404, "Creative Commons license", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.09, 0.37, 0.55))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 330, y + 2), "uri": url})
                for number in pages:
                    page = source[number - 241]
                    assert str(number) in page.get_text().splitlines()[:3]
                    excerpt.insert_pdf(source, from_page=page.number, to_page=page.number)
                excerpt.set_metadata({"title": title + " (chapter excerpt)", "author": "Yi Chen and Long Huang", "subject": LICENSE})
                excerpt.save(OUTPUT / f"dataviz-chen-huang-{unit}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
