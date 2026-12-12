"""Render original, bilingual opening readings from the course source."""

import json
import os
import subprocess
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from pypdf import PdfReader
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parents[1]
FONT_DIR = Path(os.environ.get("SECTION_NOTES_FONT_DIR", Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"))
pdfmetrics.registerFont(TTFont("Reading", str(FONT_DIR / "arial.ttf")))
pdfmetrics.registerFont(TTFont("ReadingBold", str(FONT_DIR / "arialbd.ttf")))

code = """
import { sectionOpenings } from './packages/db/prisma/learning-content/section-openings/index.ts';
import { openingNotesPath } from './packages/db/prisma/learning-content/section-openings/model.ts';
console.log(JSON.stringify(Object.entries(sectionOpenings).flatMap(([course, units]) =>
  Object.entries(units).filter(([, topic]) => !topic.readings?.length).flatMap(([key, topic]) =>
    [0, 1].map(lang => ({ topic, lang, path: openingNotesPath(course, key, lang) }))))));
"""
if len(sys.argv) > 1:
    code = """
import { theoryTargets } from './packages/db/prisma/learning-content/theory-depth/index.ts';
import { depthReadingPath } from './packages/db/prisma/learning-content/theory-depth/model.ts';
const courseId = process.argv[1];
console.log(JSON.stringify(theoryTargets.filter(t => t.courseId === courseId && t.visual?.openingReading)
  .flatMap(t => [0, 1].map(lang => {
    const { title, example, check, reference } = t.visual.openingReading;
    const [heading, concept, boundary] = t.note;
    return { lang, path: depthReadingPath(t, lang), topic: {
      title, example, practice: [check],
      theory: [[heading, concept], [['Conditions and limits', 'Điều kiện và giới hạn'], boundary]],
      reference: { name: reference[0], url: reference[1] },
      original: true,
    } };
  }))));
"""
notes = json.loads(subprocess.check_output(["node", "--import", "tsx", "--input-type=module", "-e", code, *sys.argv[1:]], cwd=ROOT, encoding="utf-8"))
if not notes:
    raise SystemExit("No matching opening readings")

ink = HexColor("#182432")
accent = HexColor("#275975")
heading = ParagraphStyle("Heading", fontName="ReadingBold", fontSize=13, leading=17, spaceAfter=5, textColor=accent)
title = ParagraphStyle("Title", parent=heading, fontSize=23, leading=28, spaceAfter=14, textColor=ink)
body = ParagraphStyle("Body", fontName="Reading", fontSize=10.5, leading=15, spaceAfter=12, textColor=ink)


def footer(canvas, document):
    canvas.setFont("Reading", 9)
    canvas.setFillColor(accent)
    canvas.drawString(document.leftMargin, 30, "TamphSystem Learn")
    canvas.drawRightString(A4[0] - document.rightMargin, 30, str(document.page))


for item in notes:
    topic, lang = item["topic"], item["lang"]
    file = ROOT / "apps/web/public" / item["path"].lstrip("/")
    story = [Paragraph(escape(topic["title"][lang]), title)]

    def section(label, text):
        story.append(KeepTogether([Paragraph(escape(label), heading), Paragraph(escape(text), body)]))

    if topic.get("original"):
        story.append(Paragraph(("Original course reading. This is not a textbook excerpt.", "Bài đọc do khóa học biên soạn, không phải trích đoạn giáo trình.")[lang], body))
    if "objective" in topic:
        section(("Learning objective", "Mục tiêu học tập")[lang], topic["objective"][lang])
    for label, text in topic["theory"]:
        section(label[lang], text[lang])
    section(("Worked example", "Ví dụ có lời giải")[lang], topic["example"][lang])
    section(("Check your understanding", "Tự kiểm tra")[lang], topic["practice"][0][lang])
    if topic.get("reference"):
        label = escape(topic["reference"]["name"])
        url = escape(topic["reference"]["url"], {'"': '&quot;'})
        story.append(Paragraph(f'<link href="{url}" color="#275975">{label}</link>', body))
    doc = SimpleDocTemplate(str(file), pagesize=A4, title=topic["title"][lang], author="TamphSystem Learn", topMargin=52, bottomMargin=52, leftMargin=55, rightMargin=55, invariant=1)
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    pdf = PdfReader(file)
    assert 1 <= len(pdf.pages) <= 2 and topic["title"][lang].split(":")[0] in " ".join(pdf.pages[0].extract_text().split()), file
    print(item["path"])
