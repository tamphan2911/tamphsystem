"""Extract selected methods pages from Cunningham's Apache-2.0 Mixtape v1.7 PDF."""
from argparse import ArgumentParser
from pathlib import Path

import fitz

SOURCE = "https://jwmason.org/wp-content/uploads/2021/08/Cunningham-Cuasal-Inference-the-Mixtape.pdf"
LICENSE = "https://www.apache.org/licenses/LICENSE-2.0"
OUTPUT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
RANGES = {
    "potential-outcomes-and-randomization": (86, 88), "causal-graphs": (68, 71),
    "unconfoundedness-and-overlap": (110, 112), "regression-discontinuity": (154, 156),
    "instrumental-variables": (212, 214), "causal-panel-data": (247, 249),
    "difference-in-differences": (268, 269), "synthetic-control": (288, 291),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("license_text", type=Path, help="Official Apache License 2.0 plain text")
    options = parser.parse_args()
    terms = options.license_text.read_text(encoding="utf8").splitlines()
    assert any(line.strip() == "Apache License" for line in terms[:4]) and any("END OF TERMS AND CONDITIONS" in line for line in terms)
    with fitz.open(options.source) as source:
        assert len(source) == 328 and "Apache License, Version 2.0" in source[1].get_text()
        for key, (first, last) in RANGES.items():
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 110), "LEARN / OPEN TEXTBOOK EXCERPT", fontname="hebo", fontsize=11)
                cover.insert_text((54, 156), "Causal Inference: The Mixtape", fontname="hebo", fontsize=22)
                cover.insert_textbox(fitz.Rect(54, 199, 558, 350),
                    "Copyright 2018 Scott Cunningham. Version 1.7, April 2018.\n"
                    f"Selected pages {first}-{last}. English.\n\n"
                    "These pages are from an early edition, not the assigned 2026 Remix. "
                    "Cross-check definitions against the current chapter and run the course's own R lab.\n\n"
                    "Licensed under the Apache License, Version 2.0.", fontsize=12)
                for y, label, url in [(374, "Original v1.7 PDF", SOURCE), (400, "Apache License, Version 2.0", LICENSE)]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.09, 0.37, 0.55))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 340, y + 2), "uri": url})
                excerpt.insert_pdf(source, from_page=1, to_page=1)
                excerpt.insert_pdf(source, from_page=first-1, to_page=last-1)
                for start in range(0, len(terms), 53):
                    legal = excerpt.new_page(width=612, height=792)
                    assert legal.insert_textbox(fitz.Rect(54, 60, 558, 730), "\n".join(terms[start:start+53]), fontname="cour", fontsize=9) >= 0
                excerpt.set_metadata({"title": "Causal Inference: The Mixtape v1.7 (excerpt)", "author": "Scott Cunningham", "subject": LICENSE})
                excerpt.save(OUTPUT / f"econometrics-ii-mixtape-{key}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
