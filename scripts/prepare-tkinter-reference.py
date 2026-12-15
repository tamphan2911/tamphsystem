"""Print the Tkinter introductory example with its Python documentation license."""
from argparse import ArgumentParser
from pathlib import Path
from runpy import run_path
from urllib.request import Request, urlopen

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

BASE = "https://docs.python.org/3.12/"
TOPIC = "library/tkinter.html#a-hello-world-program"
LICENSE = "license.html#python-software-foundation-license-version-2"
STYLE = run_path(str(Path(__file__).with_name("prepare-web-mdn-excerpts.py")))["STYLE"]
DESTINATION = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading/python-reference-tkinter.pdf"


def section(path):
    page, anchor = path.split("#")
    with urlopen(Request(BASE + page, headers={"User-Agent": "Mozilla/5.0"}), timeout=20) as response:
        body = BeautifulSoup(response.read(), "html.parser")
    result = body.find("section", id=anchor)
    assert result
    for link in result.find_all("a"):
        link.unwrap()
    return result


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    args = parser.parse_args()
    lesson = section(TOPIC)
    lesson.find("h3").decompose()
    notice = section(LICENSE)
    assert "All Rights" in notice.get_text()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium)
        page = browser.new_page()
        page.set_content(f'''<!doctype html><html lang="en"><meta charset="utf-8">
          <title>A first Tkinter interface</title><style>{STYLE}ol{{font-size:9pt}}</style>
          <header><small>LEARN / INTRODUCTION TO PYTHON / REFERENCE</small><h1>A first Tkinter interface</h1>
          <p>Python Software Foundation. <a href="{BASE + TOPIC}">Python 3.12 documentation: A Hello World Program</a>.
          One section, reformatted for print with navigation removed. This is not from <i>Python for Everybody</i>.</p></header>
          <main>{lesson}{notice}</main></html>''')
        page.pdf(path=DESTINATION, prefer_css_page_size=True, print_background=True)
        browser.close()


if __name__ == "__main__":
    main()
