"""Rebuild the strategy panels with Python 3, numpy, openpyxl and requests.

python -B strategy_panels.py --cache PATH
Use the same cache as bank_panels.py. Annual aggregates use no future data.
"""
import argparse
from collections import Counter,defaultdict
from pathlib import Path
import csv
import io
import json
import time

import numpy as np
import requests

from bank_panels import YEARS,federal,positive,vietnam
from outreach_panels import save


def branch(year):
    file=cache/f"{year}_county.json"
    if file.exists():return json.loads(file.read_text())
    fields="CERT,STALPBR,STCNTYBR,UNINUMBR,DEPSUMBR"
    params=dict(filters=f"YEAR:{year}",fields=fields,limit=10000,format="csv",download="true",sort_by="UNINUMBR",sort_order="ASC")
    url="https://api.fdic.gov/banks/sod"
    expected=requests.get(url,params={"filters":params["filters"],"limit":1},timeout=45).json()["meta"]["total"]
    data=[]
    while len(data)<expected:
        for attempt in range(4):
            try:
                r=requests.get(url,params={**params,"offset":len(data)},timeout=55)
                r.raise_for_status()
                chunk=list(csv.DictReader(io.StringIO(r.content.decode("utf-8-sig"))))
                assert chunk and "CERT" in chunk[0]
                data.extend([[r[k] for k in fields.split(",")] for r in chunk])
                break
            except Exception:
                if attempt==3:raise
                time.sleep(2+attempt)
    assert len(data)==expected
    file.write_text(json.dumps(data))
    return data


def labor(cache):
    rates={}
    states="AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split()
    for i in range(0,len(states),8):
        file=cache/f"unemployment{i}.csv"
        if not file.exists():
            keys=",".join(s+"UR" for s in states[i:i+8])
            response=requests.get("https://fred.stlouisfed.org/graph/fredgraph.csv",params=dict(id=keys),timeout=45)
            response.raise_for_status()
            file.write_bytes(response.content)
        with file.open(encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                y=int(row["observation_date"][:4])
                if 1980<=y<=2024:
                    for s in states[i:i+8]:
                        v=row[s+"UR"]
                        if v not in ("","."):rates.setdefault((s,y),[]).append(float(v))
    return {(s,y):sum(v)/12 for (s,y),v in rates.items() if len(v)==12}


def extra(cache,y):
    path=cache/f"{y}_more.json"
    if not path.exists():
        fields="CERT,ESAL,ILNLS,NIMY,INTINCY"
        r=requests.get("https://api.fdic.gov/banks/financials",params=dict(
            filters=f"REPDTE:{y}1231",fields=fields,limit=10000,format="csv",download="true"),timeout=60)
        r.raise_for_status()
        rows=[[r[k] for k in fields.split(",")] for r in csv.DictReader(io.StringIO(r.content.decode("utf-8-sig")))]
        assert 0<len(rows)<10000
        path.write_text(json.dumps(rows))
    return {r[0]:r[1:] for r in json.loads(path.read_text())}


def local(cache,eligible):
    unemployment=labor(cache)
    states=sorted({s for s,y in unemployment})
    prior={}
    result={}
    # Pre-2011 SOD records include blank branch IDs. Start with 2011 as a baseline.
    for y in range(2011,2025):
        records=branch(y)
        assert len({r[3] for r in records if r[3]})==len(records)
        offices=Counter()
        state=defaultdict(Counter)
        county=defaultdict(Counter)
        market=defaultdict(Counter)
        for bank,s,c,_,value in records:
            if s not in states or not c or not value or float(value)<=0:
                continue
            v=float(value)
            offices[bank]+=1
            state[bank][s]+=v
            county[bank][c]+=v
            market[c][bank]+=v
        corr=np.corrcoef(np.diff([[unemployment[s,t] for t in range(y-11,y)] for s in states]))
        for b in eligible.intersection(state):
            total=sum(state[b].values())
            w=np.array([state[b][s]/total for s in states])
            rivals=0
            if b in prior:
                for c,v in prior[b].items():
                    previous=last[c]
                    rivals+=v/sum(prior[b].values())*len(set(market.get(c,{})).difference(previous)-{b})
            result[b,y]=[offices[b],len(state[b]),round(w@w,7),round(w@corr@w,7),
                         round(rivals,7) if b in prior else "NA"]
        prior,last=county,market
    return result


def strategy(cache):
    geography=[["bank","year","assets","loan","npl","offices","states","hhi","commonRisk","entry","yieldPct","market"]]
    revenue=[["bank","year","assets","interestNet","otherRevenue","depositFees","staff","payroll","netProfit","loan","npl","market"]]
    eligible={r[0] for r in federal(cache,2008) if r[1] and float(r[1])>=1000000}
    context=local(cache,eligible)
    vn=vietnam(cache)
    for r in vn:
        b,y,assets,loans,bad=r[0],r[1],r[16],r[11],r[13]
        if not positive(assets,loans) or bad is None or not 0<=bad<loans or bad==r[12]:
            continue
        if positive(r[4],r[30]) and r[20] is not None:
            geography.append([b,y,assets,loans,bad,r[4],"NA","NA","NA","NA",round(100*(r[30]-r[20])/assets,7),"VN"])
        if all(r[k] is not None for k in (20,30,31,48)):
            revenue.append([b,y,assets,r[30]-r[20],r[31],"NA",r[3] or "NA",r[22] or "NA",r[48],loans,bad,"VN"])
    for y in YEARS:
        risk={r[0]:r for r in federal(cache,y,risk=True)}
        details={r[0]:r for r in federal(cache,y,details=True)}
        more=extra(cache,y)
        for b,assets,_,_,_,profit,noninterest,net,_,staff,*_ in federal(cache,y):
            if b not in eligible or b not in risk or b not in more:
                continue
            bad,loans=risk[b][3:5]
            pay,income=more[b][:2]
            if not all([assets,bad,loans]):
                continue
            a,n,l=map(float,[assets,bad,loans])
            if not positive(a,l) or not 0<=n<l:
                continue
            if (b,y) in context and income:
                geography.append([b,y,a,l,n,*context[b,y],round(100*float(income)/l,7),"US"])
            fees=details.get(b,["",""])[1]
            if all([profit,noninterest,net,fees]):
                revenue.append([b,y,a,float(net),float(noninterest),float(fees),float(staff or 0) or "NA",
                                float(pay or 0) or "NA",float(profit),l,n,"US"])
    save(307,geography)
    save(308,revenue)


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--cache",type=Path,required=True)
    cache=parser.parse_args().cache
    cache.mkdir(parents=True,exist_ok=True)
    strategy(cache)
