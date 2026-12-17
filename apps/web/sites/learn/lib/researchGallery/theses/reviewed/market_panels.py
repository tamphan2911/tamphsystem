"""Build dated market signals from the CafeF/KBS research export and public time series.

python market_panels.py PATH_TO_DATA
The export contains esg_news_candidates, market_daily_kbs and model_panel.
Only aggregates and returns are used. No article text or raw price tape is exported.
"""
import io
import json
import sys
import zipfile
from pathlib import Path

import numpy as np
import pandas as pd
import requests

HERE = Path(__file__).parent


def save(number, frame):
    print(number, frame.shape, frame.isna().sum().to_dict())
    table = [list(frame.columns)] + frame.round(7).astype(object).fillna("NA").values.tolist()
    (HERE / f"{number}.json").write_text(json.dumps(table, separators=(",", ":"), allow_nan=False))


def signals(base, prices):
    news = pd.read_csv(base / "esg_news_candidates/esg_candidates_metadata.csv",
                       usecols=["ticker","published_date_vietnam","canonical_url","candidate_esg_categories"])
    news["year"] = pd.to_datetime(news.published_date_vietnam).dt.year
    news = news.dropna().sort_values("published_date_vietnam").drop_duplicates(["ticker","canonical_url"])
    for k in "ESG":
        news[k] = news.candidate_esg_categories.str.contains(k).astype(int)
    keys = ["ticker","year"]
    counts = news.groupby(keys).agg(items=("ticker","size"),env=("E","sum"),social=("S","sum"),gov=("G","sum"))
    risk = pd.read_csv(base / "model_panel/model_panel_exposure_t_crash_t_plus_1.csv")
    assert (risk.outcome_year == risk.exposure_year + 1).all()
    risk = risk[["ticker","exposure_year","exchange_scope_exposure","valid_weeks","ncskew","duvol",
                 "crash_dummy_3_09sd","zero_return_share","firm_specific_weekly_volatility"]].copy()
    risk.columns = ["ticker","year","venue","weeks","skew","duvol","crash","stale","volatility"]
    # The market model uses two leads, so leave an extra year before forecast formation.
    history = risk[["ticker","year","skew","crash","stale","volatility"]].copy()
    history.year += 2
    history.columns = [*keys,"priorSkew","priorCrash","priorStale","priorVol"]
    data = risk.iloc[:,:7].merge(history, on=keys, how="left", validate="1:1")
    save(315,data.join(counts,on=keys))

    # No future participation filter. Record unresolved endpoints explicitly.
    stocks = prices[prices.asset_type=="stock"].copy()
    stocks["year"] = stocks.time.dt.year
    dec = stocks[stocks.time.dt.month.eq(12)].sort_values("time").drop_duplicates(keys,keep="last")
    end = dec[[*keys,"price"]].copy()
    end.year -= 1
    start = dec[dec.year.between(2015,2024)].merge(end,on=keys,how="left",suffixes=("","Next"))
    start["ret"] = 100*(start.priceNext/start.price-1)
    start = start.rename(columns={"exchange_reference":"venue"})
    assert not start.duplicated(keys).any()
    before = news[pd.to_datetime(news.published_date_vietnam).dt.month < 12]
    signals = before.groupby(keys).agg(items=("ticker","size"),env=("E","sum"),social=("S","sum"),gov=("G","sum"))
    save(317,start[[*keys,"venue","ret"]].join(signals,on=keys).sort_values(keys))


def clocks(prices):
    nas = pd.read_csv("https://fred.stlouisfed.org/graph/fredgraph.csv?id=NASDAQCOM",
                      index_col=0,parse_dates=True).NASDAQCOM.dropna().loc["2014":"2025"]
    local = prices[prices.ticker.isin(["VNINDEX","HNXINDEX"])].pivot(index="time",columns="ticker",values="price")
    local.index = local.index.normalize()
    # Keep both holiday calendars. Alignment is an explicit model choice.
    close = local.join(nas,how="outer")
    change = pd.DataFrame({k:100*np.log(close[k].dropna()).diff() for k in close})
    change.index.name="date"
    change.index = change.index.strftime("%Y-%m-%d")
    save(316,change.dropna(how="all").reset_index())


def storms():
    url = "https://www.jma.go.jp/jma/jma-eng/jma-center/rsmc-hp-pub-eg/Besttracks/bst_all.zip"
    response = requests.get(url,timeout=40)
    response.raise_for_status()
    paths = zipfile.ZipFile(io.BytesIO(response.content)).read("bst_all.txt").decode("ascii").splitlines()
    records = []
    for line in paths:
        if line.startswith("66666"):
            storm = line.split()[1]
            continue
        if len(line)<36 or not line[:2].isdigit():
            continue
        year = 2000+int(line[:2])
        if not 2002<=year<=2022:
            continue
        lat,lon,wind = int(line[15:18])/10,int(line[19:23])/10,int(line[33:36].strip() or 0)
        if 8<=lat<=22 and 104<=lon<=111 and wind>=34:
            records.append([year,storm,wind])
    tracks = pd.DataFrame(records,columns=["year","storm","knots"])
    byyear = tracks.groupby(["year","storm"]).knots.max().reset_index()
    annual = byyear.groupby("year").knots.agg(storms="size",severe=lambda a:(a>=64).sum())
    # PLOS ONE 0333759 table 2, CC BY 4.0. HDB was quarantined in bank_panels.
    # No reliable match to Vietnam Thuong Tin; TNB is Tin Nghia and BVB is Bao Viet.
    adopters = set("STB BIDV SHB ACB MB TPB CTG TCB VPB VIB OCB MSB NAB VCB".split())
    comparison = set("EIB ABB BAB VCPB KLB LVB NCB PGB SGB".split())
    table=json.loads((HERE/"302.json").read_text())
    b=pd.DataFrame(table[1:],columns=table[0])
    b=b[b.market.eq("VN") & b.bank.isin(adopters|comparison)].copy()
    assert set(b.bank)==adopters|comparison
    b["group"]=b.bank.isin(adopters).astype(int)
    b["bad"]=100*b.npl/b.loan
    b["capital"]=100*b.equity/b.assets
    b["size"]=np.log(b.assets.astype(float))
    b=b.join(annual,on="year").fillna({"storms":0,"severe":0})
    save(318,b[["bank","year","group","bad","capital","size","storms","severe"]])


if __name__=="__main__":
    folder=Path(sys.argv[1])
    frame=pd.read_parquet(folder/"market_daily_kbs/market_daily_adjusted_ohlcv.parquet")
    frame=frame.rename(columns={"close_adj_thousand_vnd":"price"})
    assert (frame.price>0).all()
    signals(folder,frame)
    clocks(frame)
    storms()
