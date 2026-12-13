"""Render original bilingual ML worksheets from the TypeScript content export."""

import argparse
import json
import re
import sys
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

from reportlab.lib.pagesizes import A4
from reportlab.platypus import Flowable, PageBreak, Paragraph, SimpleDocTemplate, Spacer
from learn_pdf_style import RULE, fonts, page_chrome, styles


class WorkArea(Flowable):
    def __init__(self, lines=6):
        super().__init__()
        self.lines = lines

    def wrap(self, available_width, available_height):
        self.width = available_width
        self.height = 21 * self.lines
        return self.width, self.height

    def draw(self):
        self.canv.setStrokeColor(RULE)
        self.canv.setLineWidth(0.4)
        for y in range(5, self.height, 21):
            self.canv.line(0, y, self.width, y)


def write_worksheet(item, output):
    if not re.fullmatch(r"machine-learning-[a-z0-9-]+-(en|vi)", item["file"]):
        raise ValueError("Invalid worksheet name")
    vi = item["language"] == "vi"
    path = output / (item["file"] + ".pdf")
    doc = SimpleDocTemplate(
        str(path), pagesize=A4, leftMargin=48, rightMargin=48,
        topMargin=49, bottomMargin=48, title=item["title"],
        author="TampH Learning Hub", invariant=True,
    )
    design = styles()

    def para(value, style="body"):
        return Paragraph(escape(value), design[style])

    story = [
        para(item["course"] + (" / Thực hành" if vi else " / Worksheet"), "eyebrow"),
        para(item["title"], "title"),
        para("1. Phương pháp cần nắm" if vi else "1. Method to review", "heading"),
        para(item["model"], "sub"),
        *[para(step) for step in item["method"]],
        para("2. Dữ liệu và giả định" if vi else "2. Inputs and assumptions", "heading"),
        para(item["setup"]),
        para("3. Việc cần làm" if vi else "3. Your tasks", "heading"),
    ]
    for n, task in enumerate(item["tasks"], 1):
        story.append(para(f"{n}. {task}"))
    story.extend([
        Spacer(1, 7),
        para("Ghi kết quả và cách kiểm tra" if vi else "Record your output and how you checked it", "sub"),
        WorkArea(3),
        PageBreak(),
        para(item["course"] + (" / Giải thích đáp án" if vi else " / Answer guide"), "eyebrow"),
        para(item["title"], "title"),
        para("4. Đối chiếu kết quả" if vi else "4. Check your results", "heading"),
    ])
    story.extend(para(answer) for answer in item["checks"])
    story.extend([
        Spacer(1, 7),
        para("5. Diễn giải và giới hạn" if vi else "5. Interpretation and limits", "heading"),
        para(item["connections"]),
    ])
    if item.get("source"):
        label, url = item["source"]
        story.append(Paragraph(f'{escape(label)}. <link href={quoteattr(url)} color="#9e3c28"><u>Source</u></link>', design["small"]))
    chrome = page_chrome(item["course"], vi)
    doc.build(story, onFirstPage=chrome, onLaterPages=chrome)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("apps/web/public/course-materials/further-reading"))
    args = parser.parse_args()
    fonts()
    args.output.mkdir(parents=True, exist_ok=True)
    for item in json.load(sys.stdin):
        write_worksheet(item, args.output)


if __name__ == "__main__":
    main()
