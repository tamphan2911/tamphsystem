"""Build the four prediction panels. Reuse the FDIC cache from bank_panels.py."""
from pathlib import Path
import json
import re
import sys
import numpy as np
import pandas as pd
import requests
from bank_panels import federal

HERE=Path(__file__).parent


def save(i,x):
    print(i,x.shape,flush=True)
    x=x.replace([np.inf,-np.inf],np.nan).round(5)
    a=[x.columns.tolist(),*x.astype(object).where(x.notna(),"NA").values.tolist()]
    (HERE/f"{i}.json").write_text(json.dumps(a,separators=(",",":"),allow_nan=False))


def get(cache,key,url):
    p=cache/key
    if not p.exists():
        r=requests.get(url,timeout=120)
        r.raise_for_status()
        p.write_bytes(r.content)
    return p


def failures(cache):
    f=get(cache,"failures.json","https://api.fdic.gov/banks/failures?limit=10000&format=json")
    records=json.loads(f.read_bytes())
    assert len(records["data"])==records["meta"]["total"]
    fail={str(d["CERT"]):pd.Timestamp(d["FAILDATE"]) for r in records["data"]
          if (d:=r["data"])["RESTYPE"]=="FAILURE" and int(d["FAILYR"])>=2008}
    data=[]
    for t in range(2008,2025):
        risk={r[0]:r for r in federal(cache,t,risk=True)}
        start,end=pd.Timestamp(t+1,4,1),pd.Timestamp(t+2,4,1)
        for b,a,_,_,d,p,*_ in federal(cache,t):
            if b not in risk or not all((a,d,p)):continue
            _,_,_,n,l,_,_,e,*_=risk[b]
            if not all((n,l,e)):continue
            a,d,p,n,l,e=map(float,[a,d,p,n,l,e])
            when=fail.get(b,pd.Timestamp(2100,1,1))
            if a<=0 or l<=0 or when<start:continue
            data.append([b,t,np.log(a),100*e/a,100*n/l,100*p/a,100*d/a,int(when<end)])
    x=pd.DataFrame(data,columns=["cert","year","size","capital","bad","earn","fund","failure"])
    print(x.groupby("year").failure.sum().to_dict())
    save(323,x)


def prices(path):
    x=pd.read_parquet(path)
    x=x[(x.asset_type=="stock") & x.exchange_reference.isin(["HOSE","HNX"])].copy()
    x=x.rename(columns={"exchange_reference":"venue","close_adj_thousand_vnd":"close","open_adj_thousand_vnd":"open"})
    x=x.sort_values(["ticker","time"])
    assert not x.duplicated(["ticker","time"]).any()
    x["q"]=x.time.dt.to_period("Q")
    x["first"]=x.groupby("q").time.transform("min").eq(x.time)
    x["last"]=x.groupby("q").time.transform("max").eq(x.time)
    x["live"]=(x.volume>0)&(x.open>0)&(x.close>0)
    x["r"]=x.groupby(["ticker","q"]).close.pct_change(fill_method=None)
    x["cash"]=x.volume*x.close
    z=x.groupby(["ticker","q"]).agg(venue=("venue","last"),start=("open","first"),end=("close","last"),
        first=("first","max"),last=("last","max"),liquid=("live","first"),exit=("live","last"),
        traded=("live","sum"),vol=("r","std"),volume=("cash","median")).reset_index()
    z["momentum"]=100*(z.end/z.start-1)
    z["vol"]*=100
    z["volume"]=np.log1p(z.volume)
    z["entry"]=(z["first"] & z.liquid).astype(int)
    z["ret"]=(100*(z.end/z.start-1)).where(z.entry.eq(1)&z["last"]&z.exit)
    y=z[["ticker","q","entry","ret"]].copy()
    y["q"]-=1
    x=z[z["last"] & z.exit & z.traded.ge(20)&z.q.lt(z.q.max())].dropna(subset=["momentum","vol","volume"])
    a=x.merge(y,on=["ticker","q"],how="left",suffixes=("_prior",""),validate="1:1")
    a["q"]=a.q.astype(str)
    a["entry"]=a.entry.fillna(0).astype(int)
    print(a.ticker.nunique(),a.q.nunique(),a.entry.sum(),a.ret.count())
    save(324,a[["ticker","q","venue","momentum","vol","volume","traded","entry","ret"]])


def passages(cache):
    ds=["climate_commitments_actions","climate_specificity"]
    keys=[["2044cce9e261c6b3","77f76c0960abb9c6"],["298fad749f8929f7","2588e03729a1bfe7"]]
    frames=[]
    for j,split in enumerate(["train","test"]):
        x,y=[pd.read_parquet(get(cache,d+split[:4]+".parquet",
              f"https://huggingface.co/datasets/climatebert/{d}/resolve/main/data/{split}-00000-of-00001-{keys[k][j]}.parquet"))
              for k,d in enumerate(ds)]
        assert x.text.equals(y.text)
        frames.append(pd.DataFrame(dict(split=split,idx=range(len(x)),action=x.label,specific=y.label,text=x.text)))
    a=pd.concat(frames,ignore_index=True)
    txt=a.pop("text").str.lower()
    assert txt.nunique()==len(a)
    for key,pattern in dict(words=r"\b\w+\b",dates=r"\b(?:19|20)\d\d\b",quantity=r"\d\s*(?:%|percent|tonne|ton|tco|mwh|kwh)",
        intent=r"\b(?:aim|target|commit|pledge|goal|plan|intend|will|ambition)\w*",scope=r"\bscope\s*[123]",
        change=r"\b(?:reduc|cut|decreas|increas|improv|achiev|lower)\w*",past=r"\b(?:has|have|had|was|were|did)\b",
        future=r"\b(?:by|until|toward|future|next)\b").items():
        a[key]=txt.str.count(pattern)
    save(325,a)


def sba(cache):
    src=get(cache,"sba26.csv","https://data.sba.gov/sites/default/files/uploaded_resources/FOIA_7a_FY2010_FY2019_asof_260930.csv")
    x=pd.read_csv(src,encoding="latin1",usecols=["GrossApproval","ApprovalFY","FirstDisbursementDate",
        "ProjectState","TermInMonths","ChargeOffDate","LoanStatus","JobsSupported"],low_memory=False)
    x=x[~x.LoanStatus.isin(["CANCLD","COMMIT"]) & (x.LoanStatus.ne("CHGOFF")|x.ChargeOffDate.notna())].copy()
    t=pd.to_datetime(x.FirstDisbursementDate)
    c=pd.to_datetime(x.ChargeOffDate)
    x["event"]=((c>=t)&(c<t+pd.DateOffset(years=3))).astype(int)
    x["size"]=pd.cut(x.GrossApproval,[0,50000,150000,350000,1e8],labels=False)
    x["term"]=pd.cut(x.TermInMonths,[0,84,120,999],labels=False)
    x["jobs"]=pd.cut(x.JobsSupported,[-1,1,5,1e7],labels=False)
    x=x[t.notna() & (t<=pd.Timestamp("2023-09-30")) & (c.isna()|(c>=t))]
    x["year"]=t.dt.year
    x=x[x.year.between(2010,2019)].rename(columns={"ProjectState":"state"})
    a=x.groupby(["state","year","size","term","jobs"]).event.agg(["size","sum"])
    a.columns=["n","charged"]
    a=a.reset_index().astype({k:int for k in ["size","term","jobs","year"]})
    print(a.n.sum(),a.charged.sum(),a.state.nunique())
    save(326,a)


if __name__=="__main__":
    cache=Path(sys.argv[1])
    failures(cache)
    prices(sys.argv[2])
    passages(cache)
    sba(cache)
