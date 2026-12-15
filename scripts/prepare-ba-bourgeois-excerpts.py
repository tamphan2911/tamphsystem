"""Extract assigned Business Analysis readings from Bourgeois's 2014 Saylor text."""
from argparse import ArgumentParser
from pathlib import Path
from runpy import run_path

import fitz


SHARED = run_path(str(Path(__file__).with_name("prepare-bis-open-excerpts.py")))
READINGS = {
    "profession": ("The systems analyst and stakeholder evidence", "Ch. 9, pp. 94-95", [(98, "Systems Analyst", None), (99, None, "Programmer")]),
    "enterprise": ("Documenting a current process", "Ch. 8, pp. 85-86", [(89, "What Is a Business Process?", None), (90, None, "Managing Business Process Documentation")]),
    "feasibility": ("Preliminary analysis and feasibility", "Ch. 10, p. 105", [(109, None, "2. System Analysis")]),
    "planning": ("Lifecycle stages and adaptive delivery", "Ch. 10, pp. 106-107", [(110, None, "Rapid Application Development"), (111, "Agile Methodologies", None)]),
    "change-control": ("Document approval and implementing change", "Chs. 8 and 10, pp. 86-87, 117", [(90, "Managing Business Process Documentation", None), (91, None, "ERP Systems"), (121, "Change Management", "Maintenance")]),
    "elicitation": ("Analyst evidence and joint design", "Ch. 9, p. 95; Ch. 10, pp. 106-107", [(99, None, "Programmer"), (110, "2. User Design", None), (111, None, "3. Construction")]),
    "prototyping": ("Working models, feedback and iteration", "Ch. 10, pp. 106-107", [(110, "Rapid Application Development", None), (111, None, "Agile Methodologies")]),
    "validation": ("Requirements, design and levels of testing", "Ch. 10, p. 105", [(109, "2. System Analysis", None)]),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 167 and "CC BY 3.0" in source[2].get_text()
        for unit, (title, loc, selections) in READINGS.items():
            with fitz.open() as excerpt:
                cover = excerpt.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.08, 0.39, 0.35))
                cover.insert_text((54, 108), "LEARN / BUSINESS ANALYSIS / COMPANION READING", fontsize=11, fontname="hebo")
                cover.insert_textbox(fitz.Rect(54, 145, 558, 216), title, fontsize=22, fontname="hebo")
                cover.insert_textbox(
                    fitz.Rect(54, 230, 558, 390),
                    f"David T. Bourgeois, Information Systems for Business and Beyond.\nSaylor, 2014. {loc}. English.\n\n"
                    "Selected passages, cropped to the assigned text and illustrations. The source predates current tooling; use it for the general concepts. This companion is not an excerpt from the BCS textbook or IIBA standard.\n\n"
                    "Creative Commons Attribution 3.0 Unported.",
                    fontsize=12,
                )
                for y, label, href in [(416, "Source textbook PDF", SHARED["SOURCE"]), (444, "CC BY 3.0 license", SHARED["LICENSE"])]:
                    cover.insert_text((54, y), label, fontsize=12, color=(0.08, 0.39, 0.35))
                    cover.insert_link({"kind": fitz.LINK_URI, "from": fitz.Rect(54, y - 13, 250, y + 5), "uri": href})
                for index, first, last in selections:
                    # A short paragraph may continue on a following page.
                    SHARED["append_selection"](excerpt, source, index, first, last, min_chars=150)
                excerpt.set_metadata({"title": title, "author": "David T. Bourgeois", "subject": SHARED["LICENSE"]})
                excerpt.save(SHARED["OUTPUT"] / f"ba-bourgeois-{unit}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
