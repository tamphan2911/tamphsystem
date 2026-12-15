"""Print selected scikit-learn 1.7.2 user-guide paragraphs and the BSD notice."""
from argparse import ArgumentParser
from html import escape
from pathlib import Path
from runpy import run_path
from urllib.request import Request, urlopen

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright


BASE = "https://scikit-learn.org/1.7/modules/"
LICENSE = "https://raw.githubusercontent.com/scikit-learn/scikit-learn/1.7.2/COPYING"
ASSETS = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
STYLE = run_path(str(Path(__file__).with_name("prepare-web-mdn-excerpts.py")))["STYLE"]
PASSAGES = {
    "learning": ("cross_validation", "time-series-split", 2, "Time-ordered validation"),
    "linear": ("linear_model", "ordinary-least-squares", 3, "Ordinary least squares"),
    "logistic": ("linear_model", "logistic-regression", 2, "Logistic regression"),
    "neighbors": ("neighbors", "nearest-neighbors-classification", 5, "Nearest-neighbor classification"),
    "bayes": ("naive_bayes", "gaussian-naive-bayes", 2, "Gaussian naive Bayes"),
    "svm": ("svm", "classification", 3, "Support vector classification"),
    "trees": ("tree", "classification", 5, "Decision tree classification"),
    "ensembles": ("ensemble", "random-forests", 3, "Random forests"),
}


def fetch(url):
    with urlopen(Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=25) as response:
        return response.read().decode("utf-8")


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    args = parser.parse_args()
    notice = fetch(LICENSE)
    assert "Redistribution and use" in notice and "The scikit-learn developers" in notice
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium)
        page = browser.new_page()
        for unit, (path, anchor, count, title) in PASSAGES.items():
            url = BASE + path + ".html"
            html = fetch(url)
            assert "1.7.2 documentation" in html
            section = BeautifulSoup(html, "html.parser").select_one(f"section[id='{anchor}']")
            paragraphs = section.find_all("p", recursive=False)[:count] if section else []
            assert len(paragraphs) == count
            # Keep notation legible offline without the source site's MathJax.
            body = "".join("<p>" + escape(p.get_text(" ", strip=True).replace("\\(", "").replace("\\)", "")) + "</p>" for p in paragraphs)
            page.set_content(f'''<!doctype html><html lang="en"><meta charset="utf-8"><title>{escape(title)}</title>
              <style>{STYLE} pre{{font-size:8pt}}</style>
              <header><small>LEARN / MACHINE LEARNING / OPEN REFERENCE</small><h1>{escape(title)}</h1>
              <p>From the <a href="{url}#{anchor}">scikit-learn 1.7.2 User Guide</a>. Selected text, reformatted for offline reading. The original reference remains available online. This is not an excerpt from ISLP.</p></header>
              <main>{body}<h2>License and notices</h2><pre>{escape(notice)}</pre></main></html>''')
            page.pdf(path=ASSETS / f"ml-sklearn-reference-{unit}.pdf", prefer_css_page_size=True, print_background=True)
        browser.close()


if __name__ == "__main__":
    main()
