"""Build the two public-data extensions to the bank risk studies.

python -B outreach_panels.py --cache PATH
Dependencies and source snapshots: see bank_panels.py. MIX data (CC BY 4.0)
are from the World Bank Data Catalog, dataset 0038647, version 2.
"""
import argparse
import json
from collections import Counter
from pathlib import Path

import openpyxl
import requests

from bank_panels import YEARS, federal, vietnam, positive

MIX="https://datacatalogfiles.worldbank.org/ddh-published/0038647/2/DR0047776/mix-market-financial-performance-dataset-in-usd.xlsx"
METADATA="https://datacatalogfiles.worldbank.org/ddh-published/0038647/2/DR0047777/mix-market-mfi-company-metadata.xlsx"


def sheet(cache, url):
    path = cache / url.split("/")[-1]
    if not path.exists():
        response = requests.get(url, timeout=120)
        response.raise_for_status()
        path.write_bytes(response.content)
    book = openpyxl.load_workbook(path, read_only=True, data_only=True)
    try:
        yield from book["Sheet1"].values
    finally:
        book.close()


def microfinance(cache):
    countries = {r[0]:r[3] for r in sheet(cache,METADATA)}
    records = sheet(cache,MIX)
    header = next(records)
    assert header[230]=="Portfolio at risk > 30 days" and header[45]=="Number of new borrowers"
    annual = [(r[0],r[2],r[5],r[37],r[45],r[230]) for r in records if r[4]=="ANN"]
    counts = Counter((b,t) for b,t,*_ in annual)
    yield ["mfi","year","country","endMonth","active","newClients","par30"]
    for b,t,date,active,new,par in sorted(annual,key=lambda r:r[:2]):
        if counts[b,t]!=1 or not countries.get(b) or not date or not positive(active):
            continue
        if par is None or not 0<=par<=1 or int(active)!=active:
            continue
        newcomers = int(new) if new is not None and new>=0 and int(new)==new else "NA"
        yield [b,t,countries[b],date.month,int(active),newcomers,par]


def deposits(cache):
    yield ["bank","year","assets","loan","npl","dep","fundingExpense","domDep","domInterest","market"]
    for r in vietnam(cache):
        if positive(r[16],r[11],r[9],r[20]) and r[13] is not None and 0<=r[13]<r[11] and r[13]!=r[12]:
            yield [r[0],r[1],r[16],r[11],r[13],r[9],r[20],"NA","NA","VN"]
    eligible = {r[0] for r in federal(cache,2008) if r[1] and float(r[1])>=1000000}
    for y in YEARS:
        risk = {r[0]:r for r in federal(cache,y,risk=True)}
        for b,assets,_,_,dep,*rest in federal(cache,y):
            if b not in eligible or b not in risk:
                continue
            _,_,_,bad,loans,_,_,_,_,interest,domestic,_ = risk[b]
            # EINTEXP is field 12 of FIN; EDEPDOM is domestic deposit expense.
            values = [assets,loans,bad,dep,rest[7],domestic,interest]
            if not all(values):
                continue
            a,l,n,d,c,dd,dc = map(float,values)
            if positive(a,l,d,c,dd) and 0<=n<l and dc>=0:
                yield [b,y,a,l,n,d,c,dd,dc,"US"]


def save(key, rows):
    table = list(rows)
    assert len({tuple(r[:2]) for r in table[1:]}) == len(table)-1
    with Path(__file__).with_name(f"{key}.json").open("w",encoding="utf8",newline="\n") as out:
        out.write("[\n"+",\n".join(json.dumps(r,separators=(",",":"),allow_nan=False) for r in table)+"\n]\n")
    print(key,len(table)-1)


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--cache",type=Path,required=True)
    cache=parser.parse_args().cache
    cache.mkdir(parents=True,exist_ok=True)
    save(305,deposits(cache))
    save(306,microfinance(cache))
