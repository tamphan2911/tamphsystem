"""Print selected Apache Spark 3.5.10 documentation sections with attribution."""
from argparse import ArgumentParser
from html import escape
from pathlib import Path
from urllib.parse import urljoin
from urllib.request import urlopen

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

PUBLIC = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
DOCS = "https://spark.apache.org/docs/3.5.10/"
RELEASE = "https://raw.githubusercontent.com/apache/spark/v3.5.10/"
LICENSE = "https://www.apache.org/licenses/LICENSE-2.0"
PASSAGES = {
    "trustworthy-baseline": ("api/python/getting_started/quickstart_df.html", "DataFrame-Creation", "DataFrame creation and schemas"),
    "local-and-distributed": ("cluster-overview.html", "components", "Driver, executors and tasks"),
    "ingestion-and-storage": ("sql-data-sources-parquet.html", "partition-discovery", "Parquet partition discovery"),
    "dataframe-transforms": ("sql-ref-syntax-qry-select-join.html", "join-types", "Join types"),
    "sql-and-exploration": ("sql-ref-null-semantics.html", "aggregate-operator-group-by-distinct-", "Nulls, grouping and distinct"),
    "reproducible-report": ("api/python/getting_started/testing_pyspark.html", "Option-1:-Using-Only-PySpark-Built-in-Test-Utility-Functions", "Compare DataFrame results and schemas"),
}
STYLE = """
@page{size:A4;margin:17mm 18mm}body{font:11pt/1.42 Arial,sans-serif;color:#222b31}
header{border-top:4px solid #18756d;padding:12pt 0;border-bottom:1px solid #bfcdce}
header p,small{color:#435762}h1{font-size:22pt;color:#1a2f3a}h2,h3,h4{color:#155c58;break-after:avoid}
a{color:#155c58}pre{white-space:pre-wrap;overflow-wrap:anywhere;padding:6pt;background:#eef4f4;font:8.5pt/1.38 Consolas,monospace}
code{font-family:Consolas,monospace}table{border-collapse:collapse;margin:7pt 0}
td,th{border:1px solid #ccd8d8;padding:4pt}footer{break-before:page}li,p{orphans:3;widows:3}
"""


def download(url):
    with urlopen(url, timeout=35) as response:
        return response.read().decode("utf-8")


def excerpt(path, anchor):
    url = DOCS + path
    source = BeautifulSoup(download(url), "html.parser")
    start = source.find(id=anchor)
    if not start:
        raise ValueError(f"Could not locate {url}#{anchor}")
    if start.name in ("section", "div"):
        for permalink in start.select(".headerlink"):
            permalink.decompose()
        nodes = [start]
    else:
        nodes = []
        for element in start.next_siblings:
            if not getattr(element, "name", None):
                continue
            if element.name in ("h1", "h2", "h3"):
                break
            if element.find("img"):
                continue
            if anchor == "components" and element.name == "ol":
                break
            nodes.append(element)
    for node in nodes:
        for link in node.find_all("a", href=True):
            link["href"] = urljoin(url, link["href"])
    if not nodes:
        raise ValueError(f"Empty excerpt from {url}")
    return "".join(str(node) for node in nodes)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    args = parser.parse_args()
    license_body = download(LICENSE + ".txt")
    assert "TERMS AND CONDITIONS" in license_body
    notice = download(RELEASE + "NOTICE").split("This product includes", 1)[0].strip()
    assert "The Apache Software Foundation" in notice
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium)
        page = browser.new_page()
        for key, (path, anchor, title) in PASSAGES.items():
            permalink = escape(DOCS + path + "#" + anchor)
            page.set_content(f'''<!doctype html><html lang="en"><meta charset="utf-8"><title>{escape(title)}</title><style>{STYLE}</style>
              <header><small>LEARN / BIG DATA / REFERENCE EXCERPT</small><h1>{escape(title)}</h1>
              <p>Apache Spark documentation, version 3.5.10. English. <a href="{permalink}">Original section</a> · <a href="{LICENSE}">Apache License 2.0</a>.</p>
              <p>Selected reference content reformatted for print. Examples illustrate Spark APIs, not measured performance or pages from Perrin's textbook.</p></header>
              <main>{excerpt(path, anchor)}</main><footer><h2>Attribution and license</h2><pre>{escape(notice)}</pre><pre>{escape(license_body)}</pre></footer></html>''')
            page.pdf(path=PUBLIC / f"big-data-spark-reference-{key}.pdf", prefer_css_page_size=True, print_background=True)
        browser.close()


if __name__ == "__main__":
    main()
