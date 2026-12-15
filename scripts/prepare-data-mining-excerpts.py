"""Prepare attributed companion excerpts from North's CC BY 3.0 2012 edition."""

from argparse import ArgumentParser
from pathlib import Path

import fitz

PUBLIC = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
SOURCE = "https://docs.rapidminer.com/2026.0/resources/pdf/DataMiningForTheMasses.pdf"
LICENSE = "https://creativecommons.org/licenses/by/3.0/"
PASSAGES = {
    "workflow": (5, 10, "The CRISP-DM project cycle"),
    "preparation": (26, 28, "Collation and data cleaning"),
    "visualization": (63, 65, "Visual interpretation of correlation"),
    "features": (52, 54, "Reducing the attribute set"),
    "similarity": (94, 97, "Reading a k-means clustering result"),
    "generalization": (219, 221, "Evaluation before deployment"),
    "evaluation": (224, 227, "Reading cross-validated classification results"),
    "web": (231, 232, "Ethical judgment about data use"),
    "text": (198, 202, "Tokens, filtering and n-grams"),
    "tree": (164, 165, "Reading branches and leaves of a decision tree"),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--unit", choices=PASSAGES)
    args = parser.parse_args()
    with fitz.open(args.source) as source:
        assert len(source) == 264 and "Creative Commons Attribution 3.0" in source[1].get_text()
        for unit, (first, last, title) in PASSAGES.items():
            if args.unit and unit != args.unit:
                continue
            with fitz.open() as output:
                cover = output.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 108), "LEARN / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                assert cover.insert_textbox(fitz.Rect(54, 137, 558, 205), title, fontname="hebo", fontsize=22) >= 0
                assert cover.insert_textbox(
                    fitz.Rect(54, 218, 558, 370),
                    "Matthew A. North\nData Mining for the Masses, Global Text Project (2012)\n"
                    f"Printed pages {first}-{last}. English.\n\n"
                    "Selected pages, plus this attribution cover. The source uses an older RapidMiner interface. "
                    "Read for the stated concept and use the Learn lesson for the current task and tools. "
                    "This open companion is separate from the Witten et al. main textbook.",
                    fontsize=12,
                ) >= 0
                for y, label, url in [(382, "Open the complete textbook at this passage", SOURCE + f"#page={first + 12}"), (408, "CC BY 3.0 license", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.09, 0.37, 0.55))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 12, 305, y + 3), "uri": url})
                assert str(first) in source[first + 11].get_text().split()
                output.insert_pdf(source, from_page=first + 11, to_page=last + 11)
                output.set_metadata({"title": title + " (open textbook excerpt)", "author": "Matthew A. North", "subject": LICENSE})
                output.save(PUBLIC / f"data-mining-north-{unit}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
