"""Render original EN/VI tax handouts. Requires markdown-it-py and Playwright Chromium."""

import argparse
from html import escape
from json import loads
from pathlib import Path
from subprocess import check_output

from markdown_it import MarkdownIt
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "apps/web/public/course-materials/further-reading"
STYLE = """
@page { size: A4; margin: 16mm 17mm 18mm; }
* { box-sizing: border-box; }
body { margin: 0; font: 10.5pt/1.45 Arial, 'DejaVu Sans', sans-serif; color: #202833; }
header { border-bottom: 2px solid #18766c; margin-bottom: 16pt; padding-bottom: 11pt; }
header p { font-size: 9pt; color: #45596b; margin: 3pt 0; }
header .brand { color: #18766c; font-weight: bold; }
h1 { font-size: 23pt; line-height: 1.16; margin: 10pt 0 5pt; }
h2 { font-size: 12pt; margin: 13pt 0 5pt; color: #135d56; break-after: avoid; }
h3 { font-size: 11pt; margin: 10pt 0 4pt; color: #135d56; break-after: avoid; }
section > h2 { font-size: 16pt; padding-bottom: 5pt; border-bottom: 1px solid #c4d3d6; }
section + section { break-before: page; }
body.flow { line-height: 1.4; }
body.flow section + section { break-before: auto; margin-top: 14pt; }
body.compact { line-height: 1.33; }
body.compact th, body.compact td { padding: 4pt 7pt; }
body.compact p { margin-bottom: 6pt; }
body.compact section + section { margin-top: 12pt; }
body.compact h2, body.compact h3 { margin-top: 9pt; }
p { margin: 0 0 7pt; orphans: 3; widows: 3; }
ul { padding-left: 17pt; margin: 0 0 8pt; }
li { margin: 0 0 3pt; }
section ul:last-child { font-size: 9.2pt; margin-bottom: 0; }
section ul:last-child li { margin-bottom: 1pt; }
a { color: #0d635a; text-decoration: underline; }
table { width: 100%; border-collapse: collapse; margin: 6pt 0 9pt; }
th, td { text-align: left; vertical-align: top; padding: 5pt 7pt; border: 1px solid #bfced1; }
th { background: #e7f2ef; }
tr { break-inside: avoid; }
pre { background: #f0f4f5; border: 1px solid #c4d3d6; padding: 7pt 9pt;
      font: 9pt/1.35 Consolas, monospace; white-space: pre-wrap; overflow-wrap: anywhere; break-inside: avoid; }
"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--chromium", help="Path to a compatible Chromium executable")
    parser.add_argument("--course", choices=["taxation", "sql", "web", "big-data"], default="taxation")
    parser.add_argument("--section", action="append", help="Render only these section keys (repeatable)")
    args = parser.parse_args()
    export, prefix = {
        "taxation": ("scripts/export-vietnam-taxation-notes.ts", "vn-tax-"),
        "sql": ("scripts/export-sql-study-notes.ts", "sql-study-"),
        "web": ("scripts/export-web-study-notes.ts", "web-study-"),
        "big-data": ("scripts/export-big-data-study-notes.ts", "big-data-study-"),
    }[args.course]
    records = loads(check_output(["node", "--import", "tsx", export], cwd=ROOT))
    if args.section:
        records = [item for item in records if item["file"].rsplit("-", 1)[0].removeprefix(prefix) in args.section]
        if not records:
            parser.error("unknown section")
    markdown = MarkdownIt("commonmark").enable("table")
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=args.chromium)
        page = browser.new_page()
        for item in records:
            title = escape(item["title"])
            course = escape(item["course"])
            layout = "flow compact" if item["file"].startswith(("vn-tax-administration-", "vn-tax-excise-")) else "flow"
            parts = "".join(f'<section><h2>{escape(part["title"])}</h2>{markdown.render(part["body"])}</section>' for part in item["parts"])
            page.set_content(f'''<!doctype html><html lang="{item["lang"]}"><meta charset="utf-8">
            <title>{course} | {title}</title><style>{STYLE}</style>
            <body class="{layout}">
            <header><p class="brand">{escape(item["note"])}</p><h1>{item["number"]:02d}. {title}</h1>
            <p>{course} · {escape(item["reviewed"])}</p></header>{parts}</body></html>''')
            page.pdf(path=DEST / item["file"], prefer_css_page_size=True, print_background=True,
                     display_header_footer=True, header_template="<span></span>",
                     footer_template=f'<div style="width:100%;margin:0 17mm;font:8pt Arial;color:#45596b">{course}<span style="float:right" class="pageNumber"></span></div>')
        browser.close()
    print(f"Rendered {len(records)} localized course PDFs.")


if __name__ == "__main__":
    main()
