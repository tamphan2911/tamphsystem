"""Build normalized research snapshots from their public primary sources."""

import argparse
import csv
import io
import json
import re
import subprocess
from datetime import date, datetime
from pathlib import Path

import pandas as pd
from openpyxl import load_workbook

WB_TERMS = "https://data.worldbank.org/summary-terms-of-use"
WB_LICENSE = "CC BY 4.0 plus World Bank Open Data terms"
WDI_SOURCE = "https://datacatalog.worldbank.org/search/dataset/0037712/world-development-indicators"
WDI_CSV = "https://data360files.worldbank.org/data360-data/data/WB_WDI"
FED_SOURCE = "https://www.federalreserve.gov/releases/h10/hist/"
FED_TERMS = "https://www.federalreserve.gov/disclaimer.htm"
PINK_SOURCE = "https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/world-bank-commodities-price-data-the-pink-sheet"
PINK_DOWNLOAD = f"{PINK_SOURCE.rsplit('/', 1)[0]}/related/CMO-Historical-Data-Monthly.xlsx"

COUNTRIES = "BRN KHM IDN LAO MYS MMR PHL SGP THA TLS VNM CHN JPN KOR".split()
WDI = {
    "gdp_growth_pct": ("NY_GDP_MKTP_KD_ZG", "Annual real GDP growth (%)"),
    "cpi_inflation_pct": ("FP_CPI_TOTL_ZG", "Annual consumer price inflation (%)"),
    "trade_gdp_pct": ("NE_TRD_GNFS_ZS", "Exports plus imports (% of GDP)"),
    "exports_gdp_pct": ("NE_EXP_GNFS_ZS", "Exports of goods and services (% of GDP)"),
    "real_gdp_pc_usd": ("NY_GDP_PCAP_KD", "GDP per person (constant 2015 US$)"),
    "nominal_gdp_usd": ("NY_GDP_MKTP_CD", "GDP (current US$)"),
    "population": ("SP_POP_TOTL", "Population (persons)"),
    "capital_gdp_pct": ("NE_GDI_TOTL_ZS", "Gross capital formation (% of GDP)"),
}
FX = {"MYR": "ma", "SGD": "si", "THB": "th", "CNY": "ch", "JPY": "ja", "KRW": "ko", "INR": "in"}
PINK = {
    "vnm_rice_usd_t": ("Rice, Viet Namese 5%", "USD per metric ton"),
    "tha_rice_usd_t": ("Rice, Thai 5%", "USD per metric ton"),
    "brent_usd_bbl": ("Crude oil, Brent", "USD per barrel"),
    "robusta_usd_kg": ("Coffee, Robusta", "USD per kilogram"),
    "arabica_usd_kg": ("Coffee, Arabica", "USD per kilogram"),
    "maize_usd_t": ("Maize", "USD per metric ton"),
    "rubber_usd_kg": ("Rubber, RSS3", "USD per kilogram"),
}


def download(url, root, name):
    path = root / name
    if not path.exists() or not path.stat().st_size:
        blob = subprocess.check_output(
            ["curl", "-fsSL", "--retry", "2", "--connect-timeout", "12", "--max-time", "70", url]
        )
        if not blob:
            raise ValueError(f"Empty response: {url}")
        path.write_bytes(blob)
    return path


def macro(root, as_of):
    values, dictionary = [], []
    for field, (code, label) in WDI.items():
        href = f"{WDI_CSV}/WB_WDI_{code}.csv"
        data = download(href, root, f"{code}.csv")
        selected = {}
        repeats = 0
        with data.open(encoding="utf-8-sig", newline="") as handle:
            for row in csv.DictReader(handle):
                country, stamp = row["REF_AREA"], row["TIME_PERIOD"]
                if (
                    country not in COUNTRIES or not stamp.isdigit()
                    or not 2000 <= int(stamp) < as_of.year
                    or row["FREQ"] != "A" or not row["OBS_VALUE"]
                    or any(row[k] != "_T" for k in ("SEX", "AGE", "URBANISATION"))
                    or any(row[f"COMP_BREAKDOWN_{i}"] != "_Z" for i in (1, 2, 3))
                ):
                    continue
                key = (country, int(stamp))
                value = float(row["OBS_VALUE"]) * 10 ** int(row["UNIT_MULT"])
                if key in selected:
                    if value != selected[key]:
                        raise ValueError(f"Conflicting {field}/{key}")
                    repeats += 1
                    continue
                selected[key] = value
        if len(selected) < 210 or len({k[0] for k in selected}) < 11:
            raise ValueError(f"Insufficient data for {field}: {len(selected)}")
        values.append(selected)
        if repeats:
            print(f"{field}: consolidated {repeats} identical annual values", flush=True)
        dictionary.append([field, label, min(y for _, y in selected), max(y for _, y in selected), len(selected), href])
    keys = sorted(set().union(*values))
    return ["economy", "year", *WDI], [[*key, *(items.get(key) for items in values)] for key in keys], dictionary


def exchanges(root, as_of):
    values, dictionary = [], []
    for currency, key in FX.items():
        href = f"{FED_SOURCE}dat00_{key}.htm"
        data = download(href, root, f"{currency}.html")
        table, = pd.read_html(io.StringIO(data.read_text()), attrs={"class": "pubtables"})
        series = {}
        for raw, quote in table.itertuples(index=False, name=None):
            if not re.fullmatch(r"[0-9]{1,2}-[A-Z]{3}-[0-9]{2}", str(raw)):
                continue
            stamp = datetime.strptime(raw, "%d-%b-%y").date()
            if not date(2000, 1, 1) <= stamp <= as_of:
                continue
            if stamp.isoformat() in series:
                raise ValueError(f"Duplicate {currency}/{stamp}")
            series[stamp.isoformat()] = None if pd.isna(quote) or quote in ("ND", "NA") else float(quote)
        observed = [d for d, value in series.items() if value is not None]
        if len(observed) < 5000 or any(series[d] <= 0 for d in observed):
            raise ValueError(f"Insufficient or invalid {currency} series")
        values.append(series)
        dictionary.append([currency, f"{currency} per USD, noon New York", min(observed), max(observed), len(observed), href])
    return ["date", *FX], [[key, *(series.get(key) for series in values)] for key in sorted(set().union(*values))], dictionary


def commodities(root, as_of):
    p = download(PINK_DOWNLOAD, root, "world-bank-pink-sheet.xlsx")
    source = load_workbook(p, read_only=True, data_only=True)
    rows = source["Monthly Prices"].values
    _, _, _, updated, labels, _ = [next(rows) for _ in range(6)]
    titles = [str(item).strip() for item in labels]
    columns = [titles.index(name) for name, _ in PINK.values()]
    records = []
    for row in rows:
        if not re.fullmatch(r"[0-9]{4}M[0-9]{2}", str(row[0])):
            continue
        year, month = map(int, row[0].split("M"))
        stamp = date(year, month, 1)
        if year < 2000 or stamp >= as_of.replace(day=1):
            continue
        records.append([stamp.isoformat(), *(row[i] if isinstance(row[i], (int, float)) else None for i in columns)])
    source.close()
    assert len(records) >= 250 and len(records) == len({r[0] for r in records})
    dictionary = []
    for i, (field, (label, unit)) in enumerate(PINK.items(), 1):
        observed = [r[0][:7] for r in records if r[i] is not None]
        dictionary.append([field, f"{label}, nominal {unit}", min(observed), max(observed), len(observed), PINK_DOWNLOAD])
    return ["month", *PINK], records, dictionary, updated[0]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("staging", type=Path)
    parser.add_argument("--as-of", required=True, type=date.fromisoformat)
    args = parser.parse_args()
    args.staging.mkdir(parents=True, exist_ok=True)
    processed = {}
    for name, label, read, landing, license_name, terms in [
        ("asean-wdi", "World Bank development indicators: Southeast Asia and benchmarks", macro, WDI_SOURCE, WB_LICENSE, WB_TERMS),
        ("asia-fx", "Federal Reserve H.10 daily Asian exchange rates", exchanges, FED_SOURCE, "Federal Reserve Board public domain unless indicated otherwise", FED_TERMS),
        ("commodity-prices", "World Bank Pink Sheet benchmark commodity prices", commodities, PINK_SOURCE, WB_LICENSE, WB_TERMS),
    ]:
        headers, rows, fields, *update = read(args.staging, args.as_of)
        processed[name] = {
            "title": label, "asOf": args.as_of.isoformat(), "source": landing,
            "license": license_name, "terms": terms, "update": update[0] if update else None,
            "headers": headers, "data": rows, "fields": fields,
        }
        print(name, len(rows), [(row[0], row[2], row[3], row[4]) for row in fields], flush=True)
    (args.staging / "sources.json").write_text(json.dumps(processed, ensure_ascii=False, allow_nan=False))


if __name__ == "__main__":
    main()
