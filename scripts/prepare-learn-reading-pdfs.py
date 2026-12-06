"""Extract verified open-licensed sources without rasterizing their pages."""

import json
import shutil
import sys
from io import BytesIO
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen.canvas import Canvas

root = Path(__file__).resolve().parents[1]
sources_dir = Path(sys.argv[1])
manifest = json.loads(
    (root / "packages/db/prisma/learning-content/reading-materials.json").read_text()
)
target = root / "apps/web/public/course-materials/further-reading"
target.mkdir(parents=True, exist_ok=True)
readers = {
    name: PdfReader(sources_dir / f"{name}.pdf") for name in manifest["sources"]
}
for name in ("macro", "micro"):
    assert "Attribution 4.0 International" in readers[name].pages[3].extract_text()
for name in ("prisma", "financial-inclusion"):
    assert "CreativeCommonsAttributionLicense" in "".join(
        readers[name].pages[0].extract_text().split()
    )

for slug, (name, title, *ranges) in manifest["files"].items():
    output = target / f"{slug}.pdf"
    reader = readers[name]
    source = manifest["sources"][name]
    if ranges == [0]:
        shutil.copyfile(sources_dir / f"{name}.pdf", output)
        continue
    selected = [
        page - 1
        for start, end in zip(ranges[::2], ranges[1::2], strict=True)
        for page in range(start, end + 1)
    ]
    writer = PdfWriter()
    footer = "Access for free at openstax.org."
    inserted = set()
    for index in selected:
        page = reader.pages[index]
        text = " ".join(page.extract_text().split())
        copied = writer.add_page(page, excluded_keys=["/Annots"])
        if footer.rstrip(".").lower() not in text.lower():
            layer = BytesIO()
            canvas = Canvas(layer, pagesize=(float(page.mediabox.width), float(page.mediabox.height)))
            canvas.setFont("Helvetica", 8)
            canvas.drawString(54, 18, footer)
            canvas.save()
            copied.merge_page(PdfReader(layer).pages[0])
            inserted.add(index)
        copied.compress_content_streams()
    writer.add_metadata({
        "/Title": title,
        "/Author": source["authors"],
        "/Subject": source["title"],
        "/Keywords": f'Excerpt. {source["page"]} {source["licenseUrl"]}',
    })
    writer.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
    with output.open("wb") as handle:
        writer.write(handle)
    extracted = PdfReader(output)
    assert len(extracted.pages) == len(selected), slug
    for page, index in zip(extracted.pages, selected, strict=True):
        actual = page.extract_text().strip()
        original = reader.pages[index].extract_text().strip()
        assert actual == (original + "\n" + footer if index in inserted else original)
    print(f"{slug}: {len(selected)} pages, {output.stat().st_size:,} bytes")
