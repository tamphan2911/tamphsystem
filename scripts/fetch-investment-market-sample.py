"""Freeze matched CafeF daily closes for the offline Financial Investment workshops."""

import csv
import json
from datetime import datetime
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "apps/web/public/course-materials/practice/financial-investment/vietnam-market-2025.csv"
SNAPSHOT = ROOT / "packages/db/prisma/learning-content/financial-investment/vietnam-market-2025.json"
SYMBOLS = ("FPT", "VCB", "HPG", "VNINDEX")


def series(symbol):
    url = "https://cafef.vn/du-lieu/Ajax/PageNew/DataHistory/PriceHistory.ashx?"
    result = {}
    for index in range(1, 6):
        params = urlencode(dict(Symbol=symbol, StartDate="02/04/2025", EndDate="06/13/2025", PageIndex=index, PageSize=30))
        with urlopen(Request(url + params, headers={"User-Agent": "Mozilla/5.0"}), timeout=30) as response:
            result_page = json.load(response)["Data"]
        for row in result_page["Data"]:
            day = datetime.strptime(row["Ngay"], "%d/%m/%Y").date().isoformat()
            price = row["GiaDongCua"] if symbol == "VNINDEX" else row["GiaDieuChinh"]
            assert price > 0
            assert day not in result, (symbol, day)
            result[day] = price
        if len(result) >= result_page["TotalCount"]:
            break
    assert len(result) == 90, (symbol, len(result))
    return result


def main():
    columns = [series(symbol) for symbol in SYMBOLS]
    days = sorted(columns[0])
    assert all(set(days) == set(col) for col in columns)
    assert (days[0], days[-1]) == ("2025-02-04", "2025-06-13")
    rows = [[day, *(col[day] for col in columns)] for day in days]
    with DATA.open("w", encoding="utf-8", newline="") as file:
        csv.writer(file).writerows([["date", "FPT_adj", "VCB_adj", "HPG_adj", "VNINDEX_close"], *rows])
    SNAPSHOT.write_text("[\n" + ",\n".join("  " + json.dumps(row) for row in rows) + "\n]\n", encoding="utf-8")


if __name__ == "__main__":
    main()
