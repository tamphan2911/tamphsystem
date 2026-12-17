"""Rebuild the three-statement research panel from VCI annual exports and CafeF archives.

Usage: python corporate_panel.py PATH_TO_VCI
Inputs are not bundled. Keep the original files private; export dimensionless ratios only.
No missing entries are interpreted as zero. A quote records trading, not legal listing.
"""
import io
import json
import sys
import zipfile
from pathlib import Path
from tempfile import gettempdir

import pandas as pd
import requests

DATES = ("20221230", "20231229", "20241231")


def observations(day):
    dest = Path(gettempdir()) / f"learn-cafe-{day}.zip"
    if not dest.exists():
        stamp = day[6:] + day[4:6] + day[:4]
        url = f"https://cafef1.mediacdn.vn/data/ami_data/{day}/CafeF.SolieuGD.Upto{stamp}.zip"
        response = requests.get(url, timeout=90)
        response.raise_for_status()
        with zipfile.ZipFile(io.BytesIO(response.content)) as source:
            assert source.testzip() is None
        dest.write_bytes(response.content)
    with zipfile.ZipFile(dest) as source:
        for name in source.namelist():
            market = name.upper().split(".")[1]
            if market not in ("HSX", "HNX"):
                continue
            prices = pd.read_csv(source.open(name), usecols=[0, 1], encoding="latin1")
            prices.columns = ["firm", "year"]
            prices["year"] //= 10000
            traded = prices[prices.firm.str.fullmatch(r"[A-Z][A-Z0-9]{2}") & prices.year.between(2013, 2024)]
            yield traded.drop_duplicates().assign(venue="HOSE" if market == "HSX" else "HNX")


def annual(base, file, cols):
    df = pd.read_excel(base / f"{file}_all_stocks_VCI.xlsx")
    assert list(df.columns[1:3]) == ["CP", "Năm"]
    df = df.iloc[:, [1, 2, *cols]].copy()
    df.columns = ["firm", "year", *cols.values()]
    return df[~df.duplicated(["firm", "year"], keep=False)]


def panel(base):
    frame = pd.concat(part for day in DATES for part in observations(day)).drop_duplicates()
    frame = frame.groupby(["firm", "year"], as_index=False).venue.agg(lambda x: "+".join(sorted(x)))
    types = pd.read_excel(base / "stock_list.xlsx")[["symbol", "com_type_code", "icb_code3"]]
    df = frame.merge(types.rename(columns={"symbol": "firm"}), how="left", validate="m:1")
    for file, cols in (
        ("balance_sheet", {4:"cash",5:"recv",6:"inventory",11:"assets",18:"funds",23:"long",25:"short"}),
        ("income_statement", {10:"sales"}),
        ("cashflow_statement", {12:"payFlow",16:"ocf",17:"capex",21:"borrow",22:"repay",27:"ending"}),
    ):
        df = df.merge(annual(base, file, cols), how="left", validate="1:1")
    # Reconcile both sides of the balance sheet and the cash statement independently.
    valid = df.com_type_code.eq("CT") & df.assets.gt(0) & (df.assets - df.funds).abs().le(df.assets * .0001)
    df["status"] = "missing"
    df.loc[df.com_type_code.notna() & df.com_type_code.ne("CT"), "status"] = "other"
    df.loc[valid, "status"] = "matched"
    df["sector"] = df.icb_code3.astype("Int64")
    flow = (df.ending - df.cash).abs().le(df.assets * .001)
    for col in ["payFlow","ocf","capex","borrow","repay"]:
        df.loc[~flow, col] = None
    df["netDebtFlow"] = df.borrow + df.repay
    df["capex"] = -df.capex.where(df.capex <= 0)
    df["days"] = (365 * df.recv / df.sales).where(df.sales.gt(0) & df.recv.ge(0))
    df["share"] = (100 * df.short / (df.short + df.long)).where(df.short.ge(0) & df.long.ge(0))
    cols = ["cash","inventory","sales","short","payFlow","ocf","capex","netDebtFlow"]
    for col in cols:
        df[col] = 100 * df[col] / df.assets
    df.loc[~valid, cols + ["days","share"]] = None
    return df[["firm","year","venue","status","sector", *cols, "days","share"]].round(5)


if __name__ == "__main__":
    table = panel(Path(sys.argv[1]))
    print(table.groupby(["year","venue"]).status.value_counts().unstack(fill_value=0))
    print(table.describe().T)
    print(len(table), table.firm.nunique(), table.status.value_counts())
    records = [list(table.columns)] + table.astype(object).fillna("NA").values.tolist()
    Path(__file__).with_name("311.json").write_text(json.dumps(records, allow_nan=False, separators=(",", ":")))
