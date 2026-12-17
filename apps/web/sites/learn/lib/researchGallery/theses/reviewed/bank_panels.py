"""Build Learn's bank productivity replication files from public records.

python -m pip install requests openpyxl
python bank_panels.py --cache PATH
The cache is outside the repository. Delete it to fetch a fresh vintage.
"""
import argparse
import csv
import io
import json
import math
import statistics
from collections import Counter
from pathlib import Path

import openpyxl
import requests

HERE = Path(__file__).resolve().parent
YEARS = range(2008, 2025)
FIN = "CERT,ASSET,LNLSNET,NONIX,DEP,NETINC,NONII,NIM,TRADE,NUMEMP,EEFFR,INTINC,EINTEXP,IGLSEC"
DETAILS = "CERT,ISERCHG,IGLTRAD,NTLNLS,OFFDOM"
RISK = "CERT,ELNATR,DRLNLS,NCLNLS,LNLSGR,NTIRTA,EQCSTKRX,EQTOT,IDT1RWAJR,EDEPDOM,DEPDOM,EQCDIV"
VN_DEALS = [(2011,"SCB","FCB"), (2011,"SCB","TNB"), (2012,"SHB","HBB"),
            (2013,"HDB","GAB"), (2015,"BIDV","MHB"), (2015,"MSB","MDB"), (2015,"STB","PNB")]


def federal(cache, year, details=False, risk=False):
    dest = cache / (str(year) + ("_risk" if risk else "_details" if details else "") + ".json")
    if not dest.exists():
        fields = (RISK if risk else DETAILS if details else FIN) if year else "EFFDATE,OUT_CERT,SUR_CERT,CHANGECODE"
        params = dict(fields=fields, limit=10000, format="csv", download="true",
                      filters=f"REPDTE:{year}1231" if year else "CHANGECODE:223 AND EFFYEAR:[2008 TO 2024]")
        r = requests.get("https://api.fdic.gov/banks/" + ("financials" if year else "history"),
                         params=params, timeout=90)
        r.raise_for_status()
        rows = [[row[k] for k in fields.split(",")]
                for row in csv.DictReader(io.StringIO(r.content.decode("utf-8-sig")))]
        assert 0 < len(rows) < 10000, "Check FDIC pagination"
        dest.write_text(json.dumps(rows))
    return json.loads(dest.read_text())


def vietnam(cache):
    book = cache / "vn-banks-7677329.xlsx"
    if not book.exists():
        r = requests.get("https://dataverse.harvard.edu/api/access/datafile/7677329", timeout=90)
        r.raise_for_status()
        book.write_bytes(r.content)
    wb = openpyxl.load_workbook(book, read_only=True, data_only=True)
    def clean(v):
        if isinstance(v,str):
            assert v in {"443.605.638","448.598.622"}
            return int(v.replace(".",""))
        return v
    rows = [(*r[:3],*map(clean,r[3:])) for r in wb["Data"].iter_rows(min_row=2, values_only=True) if r[0] != "VBSP"]
    wb.close()
    assert len(set(r[:2] for r in rows)) == len(rows)
    # HDB: the balance labelled 2016 belongs to 2017 (annual report, note 11).
    # Quarantine both dates of a repeated balance instead of picking one.
    duplicates = Counter((r[0],r[16]) for r in rows)
    return [r for r in rows if r[0]!="HDB" and duplicates[r[0],r[16]]==1]


def positive(*values):
    return all(v is not None and v > 0 for v in values)


def frontiers(vn):
    sample = [[r[i] for i in [0,1,3,9,14,11,13]] for r in vn
              if positive(r[3],r[9],r[14],r[11]) and r[13] is not None and 0 <= r[13] < r[11]/1.5]
    counts = Counter(r[1] for r in sample)
    return [["bank","year","staff","dep","fixed","loan","npl"],
            *sorted((r for r in sample if counts[r[1]] >= 12), key=lambda r:(r[1],r[0]))]


def matches(market, deals, panel):
    # Match using only baseline values. Retain two possible donors for sensitivity.
    active = Counter((b,t) for t,buyer,target in deals for b in [buyer,target])
    def histories(t):
        return {b for b,y in panel if y == t-1 and all((b,t+h) in panel for h in [-2,1,2,3])}
    def score(row):
        assets, loans, cost = row
        return math.log(assets), 100*cost/assets, 100*loans/assets
    def apart(bank,t):
        return sum(active[bank,y] for y in range(t-2,t+4))
    for t in sorted({year for year,_,_ in deals}):
        if market == "US" and not 2010 <= t <= 2021:
            continue
        eligible = histories(t)
        pool = sorted(b for b in eligible if not apart(b,t))
        if len(pool)<3:
            continue
        candidates = {b:score(panel[b,t-1]) for b in pool}
        scale = [statistics.pstdev(col) for col in zip(*candidates.values())]
        for year,buyer,target in deals:
            if t!=year or buyer not in eligible or apart(buyer,t)!=1 or apart(target,t)!=1:
                continue
            if any((target,t+h) not in panel for h in [-2,-1]):
                continue
            def merged(h):
                return tuple(a+b for a,b in zip(panel[buyer,t+h],panel[target,t+h]))
            baseline = score(merged(-1))
            def distance(b):
                return math.dist([0]*3, [(x-y)/s for x,y,s in zip(baseline,candidates[b],scale)])
            for rank,peer in enumerate(sorted(pool,key=distance)[:2],1):
                for h in [-2,-1,1,2,3]:
                    yield [market,t,buyer,target,peer,rank,round(distance(peer),6),h,
                           *(merged(h) if h<0 else panel[buyer,t+h]),*panel[peer,t+h]]


def stability(cache, vn):
    yield ["bank","year","assets","loan","dep","equity","netProfit","npl","provision",
           "stockSales","retained","tierOne","writeOff","market"]
    for r in vn:
        # Equal NPL and provision balances in long runs may indicate copied columns.
        if (positive(r[16],r[11],r[9],r[10]) and r[48] is not None and r[12] is not None
                and r[13] is not None and 0<=r[13]<r[11] and r[12]!=r[13]):
            yield [r[i] for i in [0,1,16,11,9,10,48,13,12]]+["NA"]*4+["VN"]
    # Fix the external cohort before the first change. Do not require future survival.
    eligible = {r[0] for r in federal(cache,2008) if r[1] and float(r[1])>=1000000}
    for y in YEARS:
        risk = {r[0]:r for r in federal(cache,y,risk=True)}
        for b,assets,_,_,dep,profit,*_ in federal(cache,y):
            if b not in eligible or b not in risk:
                continue
            _,provision,charge,npl,loans,retained,sales,equity,tier,*_ = risk[b]
            values = [assets,loans,dep,equity,profit,npl,provision,sales,retained,tier,charge]
            if all(values) and all(float(v)>0 for v in values[:4]):
                yield [b,y,*map(float,values),"US"]


def panels(cache):
    vn = vietnam(cache)
    cost = {(r[0],r[1]):(r[16],r[11]-r[13],r[25]) for r in vn
            if positive(r[16],r[11],r[25]) and r[13] is not None and 0<=r[13]<r[11]}
    # VN fee and trading components are not identified; never use zero as a placeholder.
    income = [[r[0],r[1],r[16],r[30]-r[20],r[31],r[48],"NA","NA","VN"]
              for r in vn if positive(r[16]) and all(r[k] is not None for k in [30,20,31,48])]
    us, detailed = {}, []
    deals = [(int(date[:4]),buyer,target) for date,target,buyer,code in federal(cache,0)
             if buyer and target and code=="223"]
    for y in YEARS:
        detail = {r[0]:r[1:] for r in federal(cache,y,True)}
        for row in federal(cache,y):
            b = row[0]
            if all(row[i] for i in [1,2,3]):
                record = tuple(float(row[i]) for i in [1,2,3])
                if positive(*record):
                    us[b,y] = record
            fees, trading, *_ = detail.get(b,["",""])
            if fees and trading and all(row[i] for i in [1,5,6,7]) and float(row[1])>0:
                detailed.append([b,y,*[float(row[i]) for i in [1,7,6,5]],float(fees),float(trading),"US"])
    # Select a trading-exposed cohort using the first four years, before the first test.
    traders = {r[0] for r in detailed if r[1]<=2011 and r[7]!=0}
    income.extend(r for r in detailed if r[0] in traders)
    return {
        302:list(stability(cache,vn)),
        299:frontiers(vn),
        300:[["market","year","buyer","target","peer","match","distance","offset","assets",
              "credit","expense","peerAssets","peerCredit","peerExpense"],
             *matches("VN",VN_DEALS,cost),*matches("US",deals,us)],
        301:[["bank","year","assets","interestNet","otherRevenue","netProfit","depositFees","trading","market"],
             *sorted(income,key=lambda r:(r[-1],r[1],r[0]))]
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--cache",type=Path,required=True)
    args = parser.parse_args()
    args.cache.mkdir(exist_ok=True,parents=True)
    for study, rows in panels(args.cache).items():
        print(study,len(rows)-1)
        with (HERE / f"{study}.json").open("w",encoding="utf8",newline="\n") as out:
            out.write("[\n"+",\n".join(json.dumps(r,separators=(",",":"),allow_nan=False) for r in rows)+"\n]\n")
