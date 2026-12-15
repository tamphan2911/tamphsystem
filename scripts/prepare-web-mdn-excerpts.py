"""Print assigned CC BY-SA documentation selections as offline reference PDFs."""
from argparse import ArgumentParser
from html import escape
from pathlib import Path
from urllib.parse import urljoin
from urllib.request import urlopen

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

PUBLIC = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
MDN = "https://developer.mozilla.org/en-US/docs/"
LICENSE = "https://creativecommons.org/licenses/by-sa/4.0/"
PASSAGES = {
    "internet": ("Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work", "domain_names", "Domain names and addresses", "How does the Internet work?"),
    "design": ("Learn_web_development/Getting_started/Your_first_website/Publishing_your_website", "what_are_the_options", "Publishing options", "Publishing your website"),
    "html": ("Learn_web_development/Core/Structuring_content/Structuring_documents", "html_for_structuring_content", "Semantic HTML structures", "Structuring documents"),
    "css": ("Learn_web_development/Core/CSS_layout/Responsive_Design", "introducing_responsive_web_design", "Responsive web design", "Responsive web design"),
    "javascript": ("Learn_web_development/Core/Scripting/Functions", "function_arguments_and_parameters", "Function parameters and arguments", "Functions: reusable blocks of code"),
    "dom-async": ("Web/API/Fetch_API/Using_Fetch", "checking_response_status", "Checking an HTTP response", "Using the Fetch API"),
    "json-migration": ("Learn_web_development/Core/Scripting/JSON", "json_syntax_restrictions", "JSON syntax and restrictions", "Working with JSON"),
    "defense": ("Web/HTTP/Guides/CSP", "csp_overview", "Content Security Policy overview", "Content Security Policy (CSP)"),
}
STYLE = """
@page{size:A4;margin:17mm 18mm}body{font:11pt/1.42 Arial,sans-serif;color:#223037}
header{border-top:4px solid #18756d;padding:10pt 0;border-bottom:1px solid #bfcdce;margin-bottom:14pt}
header p,small{color:#435762}h1{font-size:22pt;color:#1a2f3a}h2,h3,dt{color:#155c58;break-after:avoid}
a{color:#155c58}pre{white-space:pre-wrap;overflow-wrap:anywhere;padding:6pt;background:#eef4f4;font:8.5pt/1.38 Consolas,monospace}
code{font-family:Consolas,monospace}p,li{orphans:3;widows:3}dt{font-weight:bold}dd{margin:0 0 8pt 15pt}
"""


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--chromium")
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium)
        page = browser.new_page()
        for key, (path, anchor, title, article) in PASSAGES.items():
            url = MDN + path
            with urlopen(url, timeout=25) as response:
                source = BeautifulSoup(response.read().decode("utf-8"), "html.parser")
            start = source.select_one(f"[id='{anchor}']")
            if not start or start.name not in ("h2", "h3"):
                raise ValueError(f"No heading for {anchor}")
            wrapper = start.parent
            parts = []
            for sibling in start.next_siblings:
                if not getattr(sibling, "name", None):
                    continue
                if sibling.name in ("h2", "h3", "section"):
                    break
                if sibling.name in ("figure", "iframe") or sibling.find(["img", "iframe", "video"]):
                    continue
                parts.append(sibling)
            if not parts and wrapper.name == "section":
                parts = [part for part in wrapper.find_all(["p", "ul", "dl", "pre"], recursive=False) if not part.find(["img", "iframe", "video"])]
            if not parts:
                raise ValueError(f"No reference text for {anchor}")
            for part in parts:
                for item in part.select("button, script, iframe, style"):
                    item.decompose()
                for link in part.find_all("a", href=True):
                    link["href"] = urljoin(url, link["href"])
            body = "".join(str(item) for item in parts)
            page.set_content(f'''<!doctype html><html lang="en"><meta charset="utf-8"><title>{escape(title)}</title><style>{STYLE}</style>
              <header><small>LEARN / WEB DESIGN / OPEN REFERENCE</small><h1>{escape(title)}</h1>
              <p>From <a href="{escape(url + '#' + anchor)}">{escape(article)}</a> by Mozilla Contributors. Licensed <a href="{LICENSE}">CC BY-SA 4.0</a>.</p>
              <p>Selected section, reformatted for print; media and site controls omitted. This is the MDN companion, not an excerpt from Learning Web Design.</p></header>
              <main>{body}</main></html>''')
            page.pdf(path=PUBLIC / f"web-mdn-reference-{key}.pdf", prefer_css_page_size=True, print_background=True)
        browser.close()


if __name__ == "__main__":
    main()
