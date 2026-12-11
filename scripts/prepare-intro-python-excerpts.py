"""Create the assigned PDFs from the pinned English textbook edition."""

import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen.canvas import Canvas


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "packages/db/prisma/learning-content/python-finance-lessons/textbook-excerpts.json"
OUTPUT = ROOT / "apps/web/public/course-materials/further-reading"


def attribution(page, source):
    layer = BytesIO()
    width, height = float(page.mediabox.width), float(page.mediabox.height)
    canvas = Canvas(
        layer,
        pagesize=(width, height),
        invariant=1,
    )
    canvas.setFont("Helvetica", 8)
    credit = "Python for Everybody - Charles R. Severance (2024)."
    license_text = "Excerpt: CC BY-NC-SA 3.0"
    canvas.drawString(32, 17, credit)
    canvas.linkURL(source["pdf"], (32, 14, 32 + canvas.stringWidth(credit), 25))
    right = width - 32
    canvas.drawRightString(right, 17, license_text)
    canvas.linkURL(source["licenseUrl"], (right - canvas.stringWidth(license_text), 14, right, 25))
    canvas.save()
    return PdfReader(layer).pages[0], f"{credit}\n{license_text}"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source_pdf", type=Path)
    args = parser.parse_args()
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    source = manifest["source"]
    if sha256(args.source_pdf.read_bytes()).hexdigest() != source["sha256"]:
        parser.error(f"The file does not match the verified revision from {source['pdf']}")
    original = PdfReader(args.source_pdf)
    assert source["licenseUrl"].removeprefix("https://") in original.pages[1].extract_text()
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for excerpt in manifest["excerpts"]:
        start, end = excerpt["pdfPages"]
        writer = PdfWriter()
        expected = []
        for index in range(start - 1, end):
            page = original.pages[index]
            copied = writer.add_page(page, excluded_keys=["/Annots"])
            footer, credit = attribution(page, source)
            copied.merge_page(footer)
            copied.compress_content_streams()
            expected.append(page.extract_text().strip() + "\n" + credit)
        writer.add_metadata({
            "/Title": excerpt["label"][0],
            "/Author": source["author"],
            "/Subject": f"Excerpt from {source['title']}, {source['edition']}",
            "/Keywords": f"{source['license']} {source['licenseUrl']} {source['pdf']}",
        })
        writer.compress_identical_objects()
        file = OUTPUT / (excerpt["slug"] + ".pdf")
        writer.write(file)
        result = PdfReader(file)
        assert [page.extract_text().strip() for page in result.pages] == expected, file.name
        print(f"{file.name}: {len(result.pages)} pages, {file.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
