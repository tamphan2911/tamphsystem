"""Extract course readings from the PostgreSQL 16.16 US manual, preserving its legal notice."""

from argparse import ArgumentParser
from pathlib import Path

import fitz

PUBLIC = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials/further-reading"
PASSAGES = {
    "query-foundations": (52, 53, "Querying a Table"),
    "types-and-import": (1792, 1796, "COPY: text, CSV and NULLs"),
    "keys-and-joins": (54, 55, "Joins Between Tables"),
    "aggregation-and-quality": (56, 57, "Aggregate Functions"),
    "reporting-periods": (209, 212, "Date/Time Input and Time Zones"),
    "subqueries-and-windows": (63, 66, "Window Functions"),
    "views-and-query-plans": (572, 575, "Using EXPLAIN"),
    "reconciliation": (182, 183, "Combining Queries"),
}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    with fitz.open(parser.parse_args().source) as source:
        assert len(source) == 3237 and "16.16 Documentation" in source[0].get_text()
        assert "The Regents of the University of California" in source[1].get_text()
        for unit, (first, last, title) in PASSAGES.items():
            with fitz.open() as output:
                cover = output.new_page(width=612, height=792)
                cover.draw_rect(fitz.Rect(54, 64, 558, 69), color=None, fill=(0.09, 0.37, 0.55))
                cover.insert_text((54, 108), "LEARN / POSTGRESQL REFERENCE EXCERPT", fontname="hebo", fontsize=11)
                assert cover.insert_textbox(fitz.Rect(54, 137, 558, 200), title, fontname="hebo", fontsize=22) >= 0
                assert cover.insert_textbox(
                    fitz.Rect(54, 215, 558, 372),
                    "The PostgreSQL Global Development Group\nPostgreSQL 16.16 Documentation, US PDF\n"
                    f"Source PDF pages {first}-{last}. English.\n\n"
                    "The next page preserves the full notice from the manual. "
                    "This download supplements the Practical SQL textbook.",
                    fontsize=12,
                ) >= 0
                label = "View this passage in the complete manual"
                cover.insert_text((54, 390), label, fontsize=12, color=(0.09, 0.37, 0.55))
                cover.insert_link({
                    "kind": fitz.LINK_URI,
                    "from": fitz.Rect(54, 379, 285, 394),
                    "uri": f"https://www.postgresql.org/files/documentation/pdf/16/postgresql-16-US.pdf#page={first}",
                })
                output.insert_pdf(source, from_page=1, to_page=1)
                output.insert_pdf(source, from_page=first - 1, to_page=last - 1)
                output.set_metadata({"title": title + " (PostgreSQL 16.16 excerpt)", "author": "The PostgreSQL Global Development Group"})
                output.save(PUBLIC / f"sql-postgresql16-{unit}.pdf", garbage=4, deflate=True)


if __name__ == "__main__":
    main()
