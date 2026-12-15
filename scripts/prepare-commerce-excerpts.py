"""Build credited PDF passages for Learn, from exact licensed source editions."""

from argparse import ArgumentParser
from hashlib import sha256
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
OPENSTAX = "https://assets.openstax.org/oscms-prodcms/media/documents/IntroductionToBusiness-OP_8D04gAa.pdf"
BUSINESS = "https://openstax.org/details/books/Introduction-Business"
BOOKS = {
    "business": (
        "46e718b187bad53055f60c74cc919acc411840c8531ef6033d6f21a7f1ba56b5",
        "Lawrence J. Gitman et al. | Introduction to Business (2018)", BUSINESS,
        OPENSTAX, "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/",
        {
            "foundations-scope": ("Trends in E-Commerce", "12.11", 503, 260, 505, 74),
            "foundations-platforms": ("Distribution channels", "12.1", 473, 137, 478, 412),
            "foundations-pricing": ("Pricing Strategies and Future Trends", "11.9", 467, 66, 467, 286),
            "foundations-launch": ("The Business Environment", "1.2, first two pages", 29, 231, 30, 750),
            "storefront-records": ("Information and business decisions", "13.1 (opening)", 514, 394, 514, 637),
            "storefront-checkout": ("Management information systems", "13.3 (opening)", 526, 576, 528, 668),
            "storefront-payments": ("Technology management and planning", "13.4 (opening)", 531, 332, 532, 214),
            "storefront-reconciliation": ("Protecting computers and information", "13.5 (opening)", 533, 668, 534, 334),
            "operations-inventory": ("Inventory management", "10.4 (inventory subsection)", 395, 511, 396, 157),
            "operations-fulfillment": ("Production and operations control", "10.5 (routing and scheduling)", 401, 184, 402, 318),
            "operations-returns": ("Improving production and operations", "10.6 (opening)", 404, 264, 405, 310),
            "operations-cross-border": ("Barriers to trade", "3.3 (natural barriers and tariffs)", 107, 504, 108, 585),
        },
    ),
    "marketing": (
        "3564b8210228aa8edb5b2761cd1acec7ef837ecbd121f26ef2af2c262989106b",
        "Maria Gomez Albrecht, Mark Green and Linda Hoffman | Principles of Marketing (2023), OpenStax",
        "https://openstax.org/details/books/principles-marketing",
        "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/21/38/77/46/2021387746/2021387746.pdf",
        "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/",
        {
            "marketing-segments": ("Market segmentation and consumer markets", "5.1 (opening)", 170, 96, 172, 751),
            "marketing-acquisition": ("Social media and mobile marketing", "16.2 (opening)", 564, 397, 566, 751),
            "marketing-crm": ("Ethical issues in digital marketing", "16.4 (opening)", 580, 63, 582, 751),
            "marketing-incrementality": ("Metrics for online marketing", "16.3 (metrics and worked examples)", 574, 63, 578, 751),
        },
    ),
    "statistics": (
        "2dabf41f78a929bd09679722253716af8e1b6a536523f82448a9ec50be871260",
        "David Diez, Mine Cetinkaya-Rundel and Christopher Barr | OpenIntro Statistics (4th ed., 2019)",
        "https://www.openintro.org/book/os/",
        "https://www.openintro.org/go/?id=os4_tablet",
        "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/",
        {
            "analytics-grain": ("Data basics: observations and variables", "1.2 (opening)", 12, 0, 14, 740),
            "analytics-cohorts": ("Categorical data and conditional proportions", "2.2.1-2.2.2", 61, 0, 63, 740),
            "analytics-assignment": ("Experiments: design and randomization", "1.4", 32, 0, 33, 740),
            "analytics-inference": ("Estimating the difference of two proportions", "6.2.1-6.2.2", 217, 0, 219, 194),
        },
    ),
}


def excerpt(source, book, key, passage):
    _, credit, book_url, source_url, license_label, license_url, _ = book
    title, locator, first, top, last, bottom = passage
    running_credit = "Access for free at openstax.org" if key.startswith("marketing-") else "Download for free at " + book_url
    if license_label == "CC BY-SA 3.0":
        running_credit = "Original: OpenIntro Statistics, 4th ed. | Learn excerpt, CC BY-SA 3.0 | openintro.org/book/os"
    with fitz.open() as result:
        cover = result.new_page(width=612, height=792)
        cover.draw_rect(fitz.Rect(54, 67, 558, 73), color=None, fill=(.07, .35, .51))
        cover.insert_text((54, 111), "LEARN / E-COMMERCE / ASSIGNED TEXTBOOK READING", fontname="hebo", fontsize=11)
        assert cover.insert_textbox(fitz.Rect(54, 145, 558, 235), title, fontname="hebo", fontsize=24) >= 0
        assert cover.insert_textbox(fitz.Rect(54, 242, 558, 430),
            f"{credit}\nSection {locator}. English. {license_label}.\n\n"
            "Learn selected this passage and added this cover and the running credit. The source text is not translated; "
            "image credits are retained. Section boundaries are trimmed where indicated. "
            "Historical and foreign examples do not establish current Vietnamese law.", fontsize=12, lineheight=1.4) >= 0
        for y, label, url in ((436, "Read the publisher PDF", source_url + f"#page={first}"), (463, license_label, license_url)):
            cover.insert_text((54, y), label, fontsize=12, color=(.07, .35, .51))
            cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 14, 365, y + 3), "uri": url})
        cover.insert_text((54, 745), running_credit, fontsize=8)
        for n in range(first - 1, last):
            original = source[n]
            start = max(0, top - 5) if n == first - 1 else 0
            end = min(original.rect.height, bottom - 3) if n == last - 1 else original.rect.height
            clip = fitz.Rect(0, start, original.rect.width, end)
            if len(original.get_text(clip=clip).split()) < 12:
                continue
            with fitz.open() as clipped:
                clipped.insert_pdf(source, from_page=n, to_page=n, links=False)
                page = clipped[0]
                for upper, lower in [(0, start), (end, page.rect.height)]:
                    if lower > upper:
                        page.add_redact_annot(fitz.Rect(0, upper, page.rect.width, lower), fill=False, cross_out=False)
                if start or end < page.rect.height:
                    page.apply_redactions(images=2, graphics=1, text=0)
                target = result.new_page(width=page.rect.width, height=clip.height + 56)
                target.show_pdf_page(fitz.Rect(0, 21, target.rect.width, clip.height + 21), clipped, 0, clip=clip)
                target.insert_text((43, target.rect.height - 11), running_credit, fontsize=8)
        assert len(result) > 1
        result.set_metadata({"title": title, "author": credit, "subject": f"{locator} | {license_label}"})
        result.save(ROOT / f"commerce-{key}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("book", choices=BOOKS)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--prefix", default="", help="Generate only passages starting with this prefix.")
    args = parser.parse_args()
    book = BOOKS[args.book]
    assert sha256(args.pdf.read_bytes()).hexdigest() == book[0], "The file does not match the cited source edition."
    with fitz.open(args.pdf) as source:
        for key, passage in book[-1].items():
            if key.startswith(args.prefix):
                excerpt(source, book, key, passage)
