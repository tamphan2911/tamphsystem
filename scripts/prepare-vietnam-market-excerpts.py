"""Export licensed OECD readings. Printed page n is physical page n + 2."""
import json
import subprocess
import sys
from pathlib import Path

import fitz

root = Path(__file__).resolve().parents[1]
dest = root / "apps/web/public/course-materials/further-reading"
# Do not redistribute chart panels credited to outside sources alone.
omitted_figures = {46: (109, 378), 66: (64, 335), 90: (200, 409)}
readings = json.loads(subprocess.check_output([
    "node", "--import", "tsx", "--input-type=module", "-e",
    "import {marketReadings} from './packages/db/prisma/learning-content/vietnam-securities-markets/reference.ts'; console.log(JSON.stringify(marketReadings));",
], cwd=root))
with fitz.open(sys.argv[1]) as book:
    assert "Attribution 4.0 International" in book[3].get_text()
    for key, record in readings.items():
        first, last = record["pages"]
        with fitz.open() as excerpt:
            excerpt.insert_pdf(book, from_page=first + 1, to_page=last + 1)
            excerpt.set_metadata({
                "title": "OECD Capital Market Review of Viet Nam 2026: " + record["label"][0],
                "author": "OECD",
                "subject": f"Original printed pages {first}-{last}. https://doi.org/10.1787/7a3aeb01-en. CC BY 4.0.",
            })
            for index, page in enumerate(excerpt, first):
                if index in omitted_figures:
                    y1, y2 = omitted_figures[index]
                    page.add_redact_annot(fitz.Rect(49, y1, page.rect.width - 48, y2), fill=(1, 1, 1))
                    page.apply_redactions()
                    page.insert_text((62, y1 + 26), "Third-party figure omitted. See the original OECD publication.", fontsize=10)
                x = 55
                for label, url in [
                    ("OECD (2026) | Excerpt | ", None),
                    ("DOI: 10.1787/7a3aeb01-en", "https://doi.org/10.1787/7a3aeb01-en"),
                    (" | ", None),
                    ("CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"),
                ]:
                    next_x = x + fitz.get_text_length(label, fontsize=7)
                    page.insert_text((x, page.rect.height - 19), label, fontsize=7)
                    if url:
                        page.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(x, page.rect.height - 28, next_x, page.rect.height - 15), "uri": url})
                    x = next_x
            excerpt.set_page_labels([{"startpage": 0, "style": "D", "firstpagenum": first}])
            out = dest / f"vietnam-market-oecd-{key}.pdf"
            excerpt.save(out, garbage=4, deflate=True)
        with fitz.open(out) as pdf:
            assert len(pdf) == last - first + 1
            assert all("OECD" in p.get_text() and len(p.get_text().split()) > 70 for p in pdf)
        print(out.name)
