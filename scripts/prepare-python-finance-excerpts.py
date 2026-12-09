"""Build actual selections from the licensed Python and library documentation.

Run: python scripts/prepare-python-finance-excerpts.py path/to/docs-pdf
Use the official Python 3.12.11 documentation archive. Requires PyMuPDF,
BeautifulSoup, requests, Playwright, and Chromium (use --browser for an existing install).
"""

import argparse
import base64
from contextlib import ExitStack
from functools import cache
from html import escape
import json
from pathlib import Path
from urllib.parse import urldefrag, urljoin

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
import pymupdf as pdf
import requests

from course_pdf_excerpts import append_excerpt

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "apps/web/public/course-materials/further-reading"
MANIFEST = json.loads(
    (ROOT / "packages/db/prisma/learning-content/uel/python-finance-excerpts.json").read_text(encoding="utf-8")
)
MATHJAX = "https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg-full.js"
STYLE = """
@page { size: Letter; margin: 17mm; }
body { font: 11pt/1.48 Arial, sans-serif; color: #142332; }
header { padding-bottom: 9pt; margin-bottom: 18pt; border-bottom: 1px solid #b9c8d1; }
h1, h2, h3, h4 { line-height: 1.2; break-after: avoid; color: #142332; }
h1 { font-size: 19pt; } h2 { font-size: 16pt; } h3, h4 { font-size: 13pt; }
a { color: #115b78; } img, svg { max-width: 100%; height: auto; }
figure { margin-inline: 0; break-inside: avoid; }
pre, code, kbd { font: 9.5pt/1.4 Consolas, monospace; }
pre { background: #edf2f5; padding: 8pt; white-space: pre-wrap; overflow-wrap: anywhere; }
dl { margin: 0; } dd { margin-left: 1.3rem; }
table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
th, td { padding: 4pt 7pt; border: 1px solid #b9c8d1; vertical-align: top; }
td p, th p { margin: 0; }
.denotes-source { color: #405469; font-size: 10pt; }
.legal { break-before: page; } .legal pre { background: transparent; padding: 0; }
"""


@cache
def download(url):
    response = requests.get(url, timeout=30)
    response.raise_for_status()
    return response.content, response.headers.get("Content-Type", "").split(";")[0]


def psf_excerpt(plan, sources, path):
    tutorial = sources["tutorial.pdf"]
    with pdf.open() as output:
        cover = output.new_page(width=612, height=792)
        title = plan["label"][0]
        cover.insert_text((50, 63), title, fontsize=20)
        cover.insert_text((50, 101), f"Official Python documentation {MANIFEST['pythonVersion']} | English", fontsize=12)
        cover.insert_text((50, 125), "Python Software Foundation", fontsize=11)
        cover.insert_text((50, 169), "Selected reading: only the named section is reproduced.", fontsize=10)
        cover.insert_text((50, 187), "The source pages are trimmed at the section boundaries. License follows the reading.", fontsize=10)
        cover.insert_text((50, 219), "Source (online documentation)", fontsize=11, color=(0.06, 0.34, 0.42))
        cover.insert_link({
            "kind": pdf.LINK_URI,
            "from": cover.search_for("Source (online documentation)")[0],
            "uri": plan["source"],
        })
        append_excerpt(output, sources[plan["file"]], plan["start"], plan["end"], body_top=70)
        license_page = len(output) + 1
        append_excerpt(
            output, tutorial, [140, "C.2 Terms and conditions"],
            [143, "C.3 Licenses and Acknowledgements"], body_top=70
        )
        output.set_metadata({"title": title, "author": "Python Software Foundation"})
        output.set_toc([[1, title, 2], [1, "Original license and copyright", license_page]])
        output.save(path, garbage=4, clean=True, deflate=True)


def web_excerpt(plan, browser, path):
    source = plan["source"]
    url, fragment = urldefrag(source)
    collection = MANIFEST["collections"][plan["collection"]]
    soup = BeautifulSoup(download(url)[0], "html.parser")
    region = soup.find("section", id=fragment)
    if region is None:
        raise ValueError(f"Cannot find the selected section: {source}")
    for node in region.select(".headerlink, button, script, .sphx-glr-download-link-note"):
        node.decompose()
    for image in region.select("img[src]"):
        binary, mime = download(urljoin(url, image["src"]))
        if not mime.startswith("image/"):
            raise ValueError(f"Missing image in {source}")
        image["src"] = f"data:{mime};base64,{base64.b64encode(binary).decode('ascii')}"
        image.attrs.pop("srcset", None)
    for link in region.select("a[href]"):
        link["href"] = urljoin(url, link["href"])
    license_url = collection["license"]
    license_text = download(license_url)[0].decode("utf-8")
    if "copyright" not in license_text.lower():
        raise ValueError(f"Missing copyright notice: {license_url}")
    content = f"""<!doctype html><html lang="en"><meta charset="utf-8">
    <title>{escape(plan["label"][0])}</title><style>{STYLE}</style>
    <header><b>{escape(collection["name"])} | English</b>
    <div class="denotes-source">Selected documentation section, reformatted for print.
    <a href="{escape(source)}">Read the source online</a>.</div></header>
    {region}
    <section class="legal"><h2>Copyright and license</h2>
    <p><a href="{escape(license_url)}">Original license file</a></p>
    <pre>{escape(license_text)}</pre></section></html>"""
    page = browser.new_page()
    try:
        page.set_content(content, wait_until="load")
        if region.select_one(".math"):
            page.add_script_tag(content=download(MATHJAX)[0].decode("utf-8"))
            page.evaluate("() => MathJax.startup.promise")
            if not page.locator("mjx-container svg").count():
                raise ValueError(f"Equations did not render in {source}")
        page.pdf(path=path, prefer_css_page_size=True, print_background=True)
    finally:
        page.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf_docs", type=Path)
    parser.add_argument("--browser", help="Path to a Chromium-based browser executable")
    args = parser.parse_args()
    with ExitStack() as stack:
        files = {
            name: stack.enter_context(pdf.open(args.pdf_docs / name))
            for name in ("tutorial.pdf", "library.pdf")
        }
        if any(MANIFEST["pythonVersion"] not in doc[0].get_text() for doc in files.values()):
            parser.error("PDFs do not match the version pinned in the manifest")
        playwright = stack.enter_context(sync_playwright())
        browser = playwright.chromium.launch(executable_path=args.browser)
        stack.callback(browser.close)
        for plan in MANIFEST["excerpts"]:
            path = DEST / f"python-docs-{plan['id']}.pdf"
            if "file" in plan:
                psf_excerpt(plan, files, path)
            else:
                web_excerpt(plan, browser, path)
            print(plan["id"], flush=True)


if __name__ == "__main__":
    main()
