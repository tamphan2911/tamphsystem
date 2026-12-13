"""Generate course-authored study readings, not publisher excerpts."""

import argparse
import json
import subprocess
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

import fitz
from reportlab.lib.pagesizes import A4
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from learn_pdf_style import ACCENT, PANEL, RULE, fonts, page_chrome, styles


ROOT = Path(__file__).resolve().parents[1]


def render(item, output):
    lang = item["lang"]
    t = lambda en, vi: (en, vi)[lang]
    course = item["course"][lang]
    title = item["reading"][lang]
    unit = item["title"][lang]
    path = output / Path(item["path"]).name
    design = styles()
    story = []

    def add(text, kind="body"):
        story.append(Paragraph(escape(text), design[kind]))

    add(course + "  •  " + t("Section reading", "Tài liệu đọc theo phần"), "eyebrow")
    add(title, "title")
    if unit != title:
        add(t("Section: ", "Phần học: ") + unit, "small")
    if item.get("objective"):
        add(item["objective"][lang], "callout")
    add(t("1. Concepts and reasoning", "1. Khái niệm và cách lập luận"), "heading")
    for heading, content in item["theory"]:
        add(heading[lang], "sub")
        add(content[lang])
    if item.get("boundary"):
        add(t("Check the conditions: ", "Điều kiện cần kiểm tra: ") + item["boundary"][lang], "callout")

    comparison = item.get("comparison", [])
    concepts = item.get("concepts", [])
    if comparison or concepts:
        add(t("2. Distinctions and implications", "2. Phân biệt và diễn giải"), "heading")
        if comparison:
            columns = [[Paragraph(escape(text), design["small"]) for text in row] for row in
                       [(t("Concept", "Khái niệm"), t("Distinction to retain", "Điểm cần phân biệt")),
                        *((name[lang], description[lang]) for name, description in comparison)]]
            table = Table(columns, colWidths=[154, A4[0] - 104 - 154], repeatRows=1)
            table.setStyle(TableStyle([
                ("BACKGROUND", (0, 0), (-1, 0), PANEL),
                ("LINEBELOW", (0, 0), (-1, -1), .5, RULE),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("TOPPADDING", (0, 0), (-1, -1), 7),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
            ]))
            story.append(table)
        for concept in concepts:
            add(concept["title"][lang], "sub")
            add(concept["content"][lang])
            if concept.get("detail"):
                add(concept["detail"][lang])
            if concept.get("boundary"):
                add(concept["boundary"][lang], "small")

    add(t("3. Worked application", "3. Ví dụ vận dụng") if comparison or concepts else
        t("2. Worked application", "2. Ví dụ vận dụng"), "heading")
    add(item["example"][lang])
    practice_index = len(story) - 2  # Keep the worked application with its practice and source.
    add(t("4. Review and practice", "4. Ôn tập và tự kiểm tra") if comparison or concepts else
        t("3. Review and practice", "3. Ôn tập và tự kiểm tra"), "heading")
    add(item["practice"][0][lang], "callout")
    if len(item["practice"]) > 1:
        story.append(Spacer(1, 6))
        add(t("Answer and reasoning", "Đáp án và giải thích"), "sub")
        add(item["practice"][1][lang])
    if item.get("next"):
        add(t("Next in this section", "Bài học tiếp theo"), "sub")
        add(item["next"][lang])
    if item.get("reference"):
        ref = item["reference"]
        add(t("Further reference", "Tài liệu tham khảo"), "sub")
        story.append(Paragraph(
            f'{escape(ref["name"])}. <link href={quoteattr(ref["url"])} color="{ACCENT.hexval().replace("0x", "#")}"><u>Source</u></link>',
            design["small"],
        ))

    story[practice_index:] = [KeepTogether(story[practice_index:])]
    doc = SimpleDocTemplate(str(path), pagesize=A4, title=title, author="TamphSystem Learn",
                            topMargin=55, bottomMargin=56, leftMargin=52, rightMargin=52,
                            invariant=True, pageCompression=1)
    chrome = page_chrome(course, lang == 1)
    doc.build(story, onFirstPage=chrome, onLaterPages=chrome)
    with fitz.open(path) as pdf:
        contents = " ".join(page.get_text() for page in pdf)
        assert len(contents.split()) >= 240, (path, len(contents.split()))
        assert all("TamphSystem Learn" in page.get_text() for page in pdf), path
        assert unit in contents.replace("\n", " ") or title in contents.replace("\n", " "), path
        for page in pdf:
            assert all(block[1] > 12 and block[3] < A4[1] - 10 for block in page.get_text("blocks")), path
        return len(pdf), len(contents.split())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--contains", help="Generate only files whose name contains this string")
    parser.add_argument("--output", type=Path, default=ROOT / "apps/web/public/course-materials/further-reading")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    fonts()
    raw = subprocess.check_output(["node", "--import", "tsx", "scripts/export-learn-opening-readings.ts"], cwd=ROOT)
    readings = [item for item in json.loads(raw) if not args.contains or args.contains in item["path"]]
    if not readings:
        raise SystemExit("No matching course readings")
    sizes = [render(item, args.output) for item in readings]
    print(f"{len(sizes)} PDFs; {sum(pages for pages, _ in sizes)} pages; "
          f"{min(words for _, words in sizes)}–{max(words for _, words in sizes)} extracted words each")


if __name__ == "__main__":
    main()
