"""Print selected text from the CC BY 4.0 edition preserved by Open Book Project."""
from argparse import ArgumentParser
from html import escape
from pathlib import Path
from runpy import run_path
from urllib.request import urlopen

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

BASE = "https://open-book-project.github.io/textbooks/science-textbooks/introductory_statistics_2e/"
ASSETS = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
STYLE = run_path(str(Path(__file__).with_name("prepare-web-mdn-excerpts.py")))["STYLE"]
PASSAGES = {
    "overview": ("sampling-and-data", "key-terms_1", 4, "Population, sample, parameter and statistic", "1.1"),
    "probability": ("probability-topics", "independent-events", 6, "Independent and dependent events", "3.2"),
    "inference": ("confidence-intervals", "81-a-single-population-mean-using-the-normal-distribution", 5, "Confidence intervals for a mean", "8.1"),
    "regression": ("linear-regression-and-correlation", "123-the-regression-equation", 2, "The regression equation", "12.3"),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    args = parser.parse_args()
    with urlopen(BASE + "index.html", timeout=25) as response:
        assert b"50ec917490" in response.read()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium)
        page = browser.new_page()
        for unit, (chapter, anchor, count, title, section) in PASSAGES.items():
            url = BASE + chapter + ".html"
            with urlopen(url, timeout=25) as response:
                document = BeautifulSoup(response.read(), "html.parser")
            heading = document.find(id=anchor)
            elements = [node for node in heading.next_siblings if getattr(node, "name", None)][:count]
            assert len(elements) == count and all(node.name in ("p", "ul") for node in elements)
            # Keep the source prose and replace delimiters and common display-only notation for offline use.
            for node in elements:
                for text in list(node.find_all(string=True)):
                    text.replace_with(str(text).replace("\\(EBM=z\\frac{\\sigma}{\\sqrt{n}}\\)", "EBM = z × σ / √n")
                        .replace("\\bar{x}", "x̄").replace("\\hat{y}", "ŷ").replace("\\sigma", "σ")
                        .replace("\\(", "").replace("\\)", ""))
            body = "".join(str(node) for node in elements)
            page.set_content(f'''<!doctype html><html lang="en"><meta charset="utf-8"><title>{escape(title)}</title>
              <style>{STYLE}</style>
              <header><small>LEARN / FOUNDATIONS OF DATA ANALYSIS / TEXTBOOK EXCERPT</small><h1>{escape(title)}</h1>
              <p>Barbara Illowsky and Susan Dean. <em>Introductory Statistics 2e</em>, §{section}. OpenStax, Rice University, 2023.</p>
              <p>From the <a href="{url}#{anchor}">Open Book Project’s preserved CC BY edition</a>. Selected text reformatted for print. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p></header>
              <main>{body}</main></html>''')
            page.pdf(path=ASSETS / f"data-foundations-openstax-{unit}.pdf", prefer_css_page_size=True, print_background=True)
        browser.close()


if __name__ == "__main__":
    main()
