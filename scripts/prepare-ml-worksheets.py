"""Render original bilingual ML worksheets from the TypeScript content export."""

import argparse
import json
import re
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Flowable, PageBreak, Paragraph, SimpleDocTemplate, Spacer


INK = colors.HexColor("#12243a")
BLUE = colors.HexColor("#205b90")
RULE = colors.HexColor("#c7d7e5")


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
    styles = {
        "label": ParagraphStyle("label", fontName="WorksheetBold", fontSize=10,
                                leading=14, textColor=BLUE, spaceAfter=10),
        "title": ParagraphStyle("title", fontName="WorksheetBold", fontSize=24,
                                leading=31, textColor=INK, spaceAfter=17),
        "head": ParagraphStyle("head", fontName="WorksheetBold", fontSize=13,
                               leading=18, textColor=INK, spaceAfter=6),
        "body": ParagraphStyle("body", fontName="Worksheet", fontSize=11,
                               leading=17, textColor=INK, spaceAfter=10),
    }

    def para(value, style="body"):
        return Paragraph(escape(value), styles[style])

    def footer(canvas, _doc):
        page = canvas.getPageNumber()
        canvas.setStrokeColor(RULE)
        canvas.line(48, 40, A4[0] - 48, 40)
        canvas.setFillColor(BLUE)
        canvas.setFont("Worksheet", 9)
        canvas.drawString(48, 25, "TampH Learning Hub | " + (
            "Phiếu thực hành tự biên soạn" if vi else "Original practice material"
        ))
        canvas.drawRightString(A4[0] - 48, 25, str(page))

    story = [
        para("HỌC MÁY / THỰC HÀNH" if vi else "MACHINE LEARNING / PRACTICE", "label"),
        para(item["title"], "title"),
        para("Dữ liệu và giả định" if vi else "Inputs and assumptions", "head"),
        para(item["setup"]),
        para("Việc cần làm" if vi else "Your tasks", "head"),
    ]
    for n, task in enumerate(item["tasks"], 1):
        story.append(para(f"{n}. {task}"))
    story.extend([
        Spacer(1, 7),
        para("Ghi kết quả chạy và cách kiểm tra" if vi else "Record your output and how you checked it", "head"),
        WorkArea(),
        PageBreak(),
        para("HỌC MÁY / ĐÁP ÁN" if vi else "MACHINE LEARNING / ANSWER KEY", "label"),
        para(item["title"], "title"),
        para("Đối chiếu kết quả" if vi else "Check your results", "head"),
    ])
    story.extend(para(answer) for answer in item["checks"])
    story.extend([
        Spacer(1, 7),
        para("Rút kinh nghiệm từ kết quả" if vi else "Interpretation and limits", "head"),
        para(item["connections"]),
    ])
    doc.build(story, onFirstPage=footer, onLaterPages=footer)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("apps/web/public/course-materials/further-reading"))
    parser.add_argument("--font", default="C:/Windows/Fonts/arial.ttf")
    parser.add_argument("--bold-font", default="C:/Windows/Fonts/arialbd.ttf")
    args = parser.parse_args()
    pdfmetrics.registerFont(TTFont("Worksheet", args.font))
    pdfmetrics.registerFont(TTFont("WorksheetBold", args.bold_font))
    args.output.mkdir(parents=True, exist_ok=True)
    for item in json.load(sys.stdin):
        write_worksheet(item, args.output)


if __name__ == "__main__":
    main()
