"""Reproduce the 2024 Vietnam payments table from the World Bank Global Findex.

Usage: python vietnam-findex-payments.py /path/to/GlobalFindexDatabase2025.csv
Source: https://www.worldbank.org/en/publication/globalfindex/download-data
The country aggregates already incorporate survey weights. This is descriptive,
and does not estimate standard errors, policy impacts, or individual behavior.
"""

import argparse
import csv
from decimal import Decimal
from pathlib import Path

GROUPS = (
    ("all", "all"),
    ("urbanicity", "urban"),
    ("urbanicity", "rural"),
    ("income", "richest 60%"),
    ("income", "poorest 40%"),
)
INDICATORS = ("account_t_d", "g20_any", "merchant_pay")


def summarize(path: Path) -> dict:
    rows = {}
    with path.open(encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source)
        required = {"codewb", "year", "group", "group2", *INDICATORS}
        if not required.issubset(reader.fieldnames or []):
            raise ValueError("Use the Global Findex 2025 country-level CSV.")
        for row in reader:
            key = (row["group"], row["group2"])
            if row["codewb"] != "VNM" or row["year"] != "2024" or key not in GROUPS:
                continue
            if key in rows:
                raise ValueError(f"Duplicate key: {key}")
            values = tuple(Decimal(row[indicator]) for indicator in INDICATORS)
            if not all(value.is_finite() and 0 <= value <= 1 for value in values):
                raise ValueError(f"Invalid proportion for {key}")
            rows[key] = tuple(100 * value for value in values)
    if set(rows) != set(GROUPS):
        raise ValueError(f"Missing requested groups: {set(GROUPS) - rows.keys()}")
    return rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", type=Path)
    rows = summarize(parser.parse_args().csv)
    print("Group | Account (%) | Digital payment (%) | Digital merchant payment (%)")
    for group in GROUPS:
        print(f"{group[1]} | " + " | ".join(f"{value:.2f}" for value in rows[group]))
    urban_gap = rows[GROUPS[1]][1] - rows[GROUPS[2]][1]
    income_gap = rows[GROUPS[3]][1] - rows[GROUPS[4]][1]
    print(f"Urban minus rural digital payment: {urban_gap:.2f} pp")
    print(f"Higher minus lower income digital payment: {income_gap:.2f} pp")


if __name__ == "__main__":
    main()
