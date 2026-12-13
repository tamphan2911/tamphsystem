"""Print equivalents of Learn's light-theme design tokens."""

import os
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

INK = HexColor("#221d2b")
ACCENT = HexColor("#9e3c28")
MUTED = HexColor("#645b6d")
PANEL = HexColor("#f5f5f8")
RULE = HexColor("#d8d4df")


def fonts():
    folder = Path(os.environ.get("SECTION_NOTES_FONT_DIR", Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"))
    for name, file in (("Learn", "arial.ttf"), ("LearnBold", "arialbd.ttf"), ("LearnItalic", "ariali.ttf")):
        pdfmetrics.registerFont(TTFont(name, str(folder / file)))
    pdfmetrics.registerFontFamily("Learn", normal="Learn", bold="LearnBold", italic="LearnItalic", boldItalic="LearnBold")


def styles():
    return {
        "eyebrow": ParagraphStyle("LearnKicker", fontName="LearnBold", textColor=ACCENT, fontSize=9, leading=13, spaceAfter=7),
        "title": ParagraphStyle("LearnTitle", fontName="LearnBold", textColor=INK, fontSize=24, leading=28, spaceAfter=12, keepWithNext=True),
        "heading": ParagraphStyle("LearnHead", fontName="LearnBold", textColor=ACCENT, fontSize=14, leading=18, spaceBefore=14, spaceAfter=5, keepWithNext=True),
        "sub": ParagraphStyle("LearnSub", fontName="LearnBold", textColor=INK, fontSize=11, leading=15, spaceBefore=8, spaceAfter=4, keepWithNext=True),
        "body": ParagraphStyle("LearnBody", fontName="Learn", textColor=INK, fontSize=10.7, leading=15.6, spaceAfter=7, allowWidows=0, allowOrphans=0),
        "small": ParagraphStyle("LearnSmall", fontName="Learn", textColor=MUTED, fontSize=9.3, leading=13.5, spaceAfter=6),
        "callout": ParagraphStyle("LearnCallout", fontName="Learn", textColor=INK, backColor=PANEL, borderColor=RULE, borderWidth=.6,
                                  borderPadding=9, fontSize=10.2, leading=15, leftIndent=9, rightIndent=9, spaceBefore=7, spaceAfter=11),
    }


def page_chrome(course, vi):
    def draw(canvas, doc):
        canvas.setStrokeColor(RULE)
        canvas.line(doc.leftMargin, A4[1] - 40, A4[0] - doc.rightMargin, A4[1] - 40)
        canvas.line(doc.leftMargin, 43, A4[0] - doc.rightMargin, 43)
        canvas.setFillColor(ACCENT)
        canvas.setFont("LearnBold", 9)
        canvas.drawString(doc.leftMargin, A4[1] - 31, "TamphSystem Learn")
        canvas.setFillColor(MUTED)
        canvas.setFont("Learn", 8.5)
        canvas.drawString(doc.leftMargin, 30, "Bài đọc của khóa học" if vi else "Course reading")
        canvas.drawRightString(A4[0] - doc.rightMargin, 30, str(doc.page))
        canvas.setTitle(doc.title)
        canvas.setSubject(course)
    return draw
