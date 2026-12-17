export const corporatePrograms:Record<number,[string,string]>={
  311:[`def val(r,k):
    return float(r[k]) if r[k]!="NA" else np.nan
panel={(r["firm"],int(r["year"])):r for r in rows if r["status"]=="matched"}
def windows():
    for (firm,t),r in panel.items():
        p=panel.get((firm,t-1))
        f=panel.get((firm,t+1))
        if p and f and r["sector"]!="NA":yield t,p,r,f

def absorb(batch):
    cells=defaultdict(list)
    for industry,obs in batch:
        if np.isfinite(obs).all():cells[industry].append(obs)
    return np.array([a-np.mean(v,axis=0) for v in cells.values() if len(v)>=3 for a in v])

def annual(events,k):
    for venue in ("All","HOSE","HNX"):
        for t in sorted(events):
            a=absorb([(industry,row) for m,industry,row in events[t] if m==venue or venue=="All"])
            if len(a)<45:continue
            b,_,rank,_=np.linalg.lstsq(a[:,:k],a[:,k:],rcond=None)
            if rank==k:yield venue,t,len(a),b`,
`events=defaultdict(list)
for t,p,r,f in windows():
    # Fix the exposure at t-1. The t+1 response is a cumulative change.
    x=val(p,"short" if mode==1 else "share")/10
    inv=val(p,"capex")
    y1=val(r,"capex")-inv
    y2=val(f,"capex")-inv
    finance=val(r,"netDebtFlow")
    controls=[val(p,k) for k in ["cash","sales","ocf"]]+[inv]
    if mode==2:controls.append(val(r,"sales")-val(p,"sales"))
    events[t].append((r["venue"],r["sector"],[x,*controls,y1,y2,finance]))
results=[]
for m,t,n,b in annual(events,6 if mode==2 else 5):
    results.append([m,t,n,*b[0]])
    emit(f"{m} {t}",*b[0])`],
  312:[`def val(r,k):
    return float(r[k]) if r[k]!="NA" else np.nan
panel={(r["firm"],int(r["year"])):r for r in rows if r["status"]=="matched"}
def windows():
    for (firm,t),r in panel.items():
        p=panel.get((firm,t-1))
        f=panel.get((firm,t+1))
        if p and f and r["sector"]!="NA":yield t,p,r,f

def absorb(batch):
    cells=defaultdict(list)
    for industry,obs in batch:
        if np.isfinite(obs).all():cells[industry].append(obs)
    return np.array([a-np.mean(v,axis=0) for v in cells.values() if len(v)>=3 for a in v])

def annual(events,k):
    for venue in ("All","HOSE","HNX"):
        for t in sorted(events):
            a=absorb([(industry,row) for m,industry,row in events[t] if m==venue or venue=="All"])
            if len(a)<45:continue
            b,_,rank,_=np.linalg.lstsq(a[:,:k],a[:,k:],rcond=None)
            if rank==k:yield venue,t,len(a),b`,
`events=defaultdict(list)
for t,p,r,f in windows():
    d=val(r,"netDebtFlow")
    if not math.isfinite(d):continue
    if mode==1 and abs(d)>20:continue
    # Both arms are positive distances from zero net borrowing.
    controls=[val(p,k) for k in ["cash","ocf","sales","short"]]
    if mode==2:controls.extend([val(r,k)-val(p,k) for k in ["inventory","sales"]])
    y=[val(row,"payFlow") for row in [r,f,p]]
    events[t].append((r["venue"],r["sector"],[max(-d,0),max(d,0),*controls,*y]))
results=[]
for m,t,n,b in annual(events,8 if mode==2 else 6):
    results.append([m,t,n,*b[0],*b[1]])
    emit(f"{m} {t}",*b[0])`],
  313:[`def val(r,k):
    return float(r[k]) if r[k]!="NA" else np.nan
panel={(r["firm"],int(r["year"])):r for r in rows if r["status"]=="matched"}
def windows():
    for (firm,t),r in panel.items():
        p=panel.get((firm,t-1))
        f=panel.get((firm,t+1))
        if p and f and r["sector"]!="NA":yield t,p,r,f


def days(r):
    x=val(r,"days")
    return x if 0<=x<=(365 if mode==1 else 730) else np.nan
def universe():
    # Do not condition peer membership at t on a later filing.
    peers=defaultdict(dict)
    for (i,t),r in panel.items():
        if math.isfinite(days(r)) and r["sector"]!="NA":
            peers[t,r["sector"]][i]=days(r)
    return peers
def features():
    peers=universe()
    for t,p,r,f in windows():
        i=r["firm"]
        group=peers[t,r["sector"]]
        others=[x for j,x in group.items() if i!=j]
        if len(others)<(9 if mode==2 else 4):continue
        target=np.median(others)
        x=days(r)
        a=[t,days(f)-x,1,x/100,(x-days(p))/100,val(r,"sales")/100,
           val(r,"cash")/100,(target-x)/100]
        if np.isfinite(a).all():yield r["venue"],a
def error(train,test,end):
    beta=ridge(train[:,2:end],train[:,1],penalty=1)
    return np.mean(abs(test[:,1]-test[:,2:end]@beta))`,
`sample=list(features())
results=[]
for m in ("All","HOSE","HNX"):
    a=np.array([v for venue,v in sample if m=="All" or venue==m])
    for t in sorted(set(a[:,0])):
        train=a[a[:,0]+1<t]
        test=a[a[:,0]==t]
        if len(train)<160 or len(test)<35:continue
        full=error(train,test,None)
        base=error(train,test,-1)
        results.append([m,int(t),len(test),full,base,full-base])
        emit(f"{m} {int(t)}",full,base,full-base)`],
  314:[`def val(r,k):
    return float(r[k]) if r[k]!="NA" else np.nan
panel={(r["firm"],int(r["year"])):r for r in rows if r["status"]=="matched"}
def windows():
    for (firm,t),r in panel.items():
        p=panel.get((firm,t-1))
        f=panel.get((firm,t+1))
        if p and f and r["sector"]!="NA":yield t,p,r,f

def absorb(batch):
    cells=defaultdict(list)
    for industry,obs in batch:
        if np.isfinite(obs).all():cells[industry].append(obs)
    return np.array([a-np.mean(v,axis=0) for v in cells.values() if len(v)>=3 for a in v])

def annual(events,k):
    for venue in ("All","HOSE","HNX"):
        for t in sorted(events):
            a=absorb([(industry,row) for m,industry,row in events[t] if m==venue or venue=="All"])
            if len(a)<45:continue
            b,_,rank,_=np.linalg.lstsq(a[:,:k],a[:,k:],rcond=None)
            if rank==k:yield venue,t,len(a),b`,
`events=defaultdict(list)
for t,p,r,f in windows():
    cash=val(r,"cash")
    if mode==1 and val(r,"netDebtFlow")>0:continue
    if mode==1 and not math.isfinite(val(r,"netDebtFlow")):continue
    x=(cash-val(p,"cash"))/10
    inv=val(r,"capex")
    controls=[val(p,"cash"),val(r,"sales"),val(r,"inventory"),inv]
    if mode!=2:controls.append(val(r,"ocf"))
    y=[val(f,"capex")-inv,val(f,"cash")-cash,-val(f,"netDebtFlow")]
    events[t].append((r["venue"],r["sector"],[x,*controls,*y]))
results=[]
for m,t,n,b in annual(events,5 if mode==2 else 6):
    results.append([m,t,n,*b[0]])
    emit(f"{m} {t}",*b[0])`],
};

export const corporateChecks:Record<number,[string,string]>={
  311:[`assert not data.duplicated(["firm","year"]).any()
display(data.groupby(["year","venue","status"]).size().unstack(fill_value=0))
display(data.eq("NA").groupby(data.status).sum())
assert len(data)==7978 and data.firm.nunique()==847`,
`audit=pd.DataFrame(results,columns=["venue","year","n","capex_now","capex_next","borrowing"])
display(audit)
assert audit.n.min()>=45
display(audit.groupby("venue").median())`],
  312:[`assert not data.duplicated(["firm","year"]).any()
display(data.groupby(["year","venue","status"]).size().unstack(fill_value=0))
display(data.eq("NA").groupby(data.status).sum())
assert len(data)==7978 and data.firm.nunique()==847`,
`audit=pd.DataFrame(results,columns=["venue","year","n","current","later","earlier","plus_current","plus_later","plus_earlier"])
display(audit)
assert audit.n.min()>=45
display(audit.groupby("venue").median())`],
  313:[`assert not data.duplicated(["firm","year"]).any()
display(data.groupby(["year","venue","status"]).size().unstack(fill_value=0))
display(data.eq("NA").groupby(data.status).sum())
assert len(data)==7978 and data.firm.nunique()==847`,
`audit=pd.DataFrame(results,columns=["venue","year","n","peer_mae","own_mae","gap"])
display(audit)
assert audit.n.min()>=35
display(audit.groupby("venue").median())`],
  314:[`assert not data.duplicated(["firm","year"]).any()
display(data.groupby(["year","venue","status"]).size().unstack(fill_value=0))
display(data.eq("NA").groupby(data.status).sum())
assert len(data)==7978 and data.firm.nunique()==847`,
`audit=pd.DataFrame(results,columns=["venue","year","n","investment","cash_change","debt_reduction"])
display(audit)
assert audit.n.min()>=45
display(audit.groupby("venue").median())`],
};
