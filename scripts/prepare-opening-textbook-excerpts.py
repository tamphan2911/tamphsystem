"""Prepare publisher excerpts; the source PDF must already be downloaded."""

import os
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "apps/web/public/course-materials/further-reading"
TEMP = Path(os.environ["TEMP"])

SELECTIONS = {
    "stats": (
        "OpenIntro Statistics, 4e by Diez, Cetinkaya-Rundel and Barr. Excerpt, CC BY-SA 3.0.",
        "https://creativecommons.org/licenses/by-sa/3.0/",
        {
            "data-and-study-design": (14, 18, "1.2 Data basics"),
            "summarizing-data": (45, 49, "2.1 Examining numerical data"),
            "probability": (91, 95, "3.1 De"),
            "probability-distributions": (149, 153, "4.1 Normal distribution"),
            "foundations-for-inference": (190, 194, "5.1 Point estimates and sampling variability"),
            "inference-for-categorical-data": (233, 237, "6.1 Inference for a single proportion"),
            "inference-for-numerical-data": (282, 286, "7.1 One-sample means"),
            "simple-linear-regression": (342, 346, "8.1 Fitting a line, residuals, and correlation"),
        },
    ),
}

for source, (credit, license_url, selections) in SELECTIONS.items():
    with fitz.open(TEMP / f"tamph-openings-{source}.pdf") as original:
        for key, (start, end, heading) in selections.items():
            assert heading in " ".join(original[start - 1].get_text().split()), (source, key)
            with fitz.open() as pdf:
                pdf.insert_pdf(original, from_page=start - 1, to_page=end - 1)
                for page in pdf:
                    x, y = 48, page.rect.height - 13
                    page.insert_text((x, y), credit, fontsize=7, color=(0.15, 0.25, 0.3))
                    page.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(x, y - 9, min(page.rect.width - 30, x + 350), y + 2), "uri": license_url})
                pdf.set_metadata({"title": f"Reading excerpt: {key}", "subject": f"{credit} {license_url}"})
                pdf.save(TARGET / f"opening-{source}-{key}.pdf", garbage=4, deflate=True)
