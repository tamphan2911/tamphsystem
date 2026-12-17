export const accessPrograms:Record<number,[string,string]>={
  305:[`def measure(m,t):
    r=book.get((m,t))
    if r is None:return
    a,l,n,d,c,dd,dc = r
    # Only the US discloses expenses and balances on the same domestic scope.
    if market=="US" and mode==2:d,c=dd,dc
    old=book.get((m,t-1))
    if old is None:return
    if mode==1:
        denominator=(d+old[3])/2
    else:denominator=d
    return [math.log(a),100*n/l,100*c/denominator,100*math.log(d)]
def compare(t):
    sample=[]
    for bank,y in book:
        if y!=t:continue
        window=[measure(bank,t+h) for h in (-2,-1,0,1)]
        if any(x is None for x in window):continue
        p,q,s,u=np.array(window)
        first,prior=book[bank,t-2],book[bank,t-1]
        risk=s[1]-q[1]
        if risk>=0.5 or risk<=0:
            sample.append([bank,risk>=0.5,q[0],q[1],100*prior[4]/prior[3],100*math.log(prior[3]/first[3]),
                           q[2]-p[2],s[2]-q[2],u[2]-s[2],u[3]-s[3]])
    if not sample:return []
    x=np.array([r[2:] for r in sample])
    high=np.array([r[1] for r in sample])
    if high.all() or not high.any():return []
    scale=x[:,:4].std(0)
    z=x[:,:4]/np.where(scale>0,scale,1)
    controls=np.flatnonzero(~high)
    pairs=[]
    for i in np.flatnonzero(high):
        distances=np.linalg.norm(z[controls]-z[i],axis=1)
        j=controls[distances.argmin()]
        if distances.min()<=2.5:
            pairs.append([market,t,sample[i][0],sample[j][0],distances.min(),*(x[i,4:]-x[j,4:])])
    return pairs`,
`pairs=[]
for market in ("VN","US"):
    book={(r["bank"],int(r["year"])):[float(r[k]) if r[k]!="NA" else np.nan for k in
          ("assets","loan","npl","dep","fundingExpense","domDep","domInterest")]
          for r in rows if r["market"]==market}
    for t in sorted(set(y for _,y in book)):
        matches=compare(t)
        pairs.extend(matches)
        if len(matches)>=2:
            means=np.mean([r[5:] for r in matches],axis=0)
            emit(market+" "+str(t),means[2],means[0],means[3])`],
  306:[`dormant=[0,.05,.10][mode]
book={(r["mfi"],int(r["year"])):r for r in rows}
intervals=[]
for (b,t),r in book.items():
    n=book.get((b,t+1))
    if not n or n["newClients"]=="NA" or n["endMonth"]!=r["endMonth"]:continue
    start,end,new=int(r["active"]),int(n["active"]),int(n["newClients"])
    # Feasibility depends on the assumed ceiling on returning dormant clients.
    if end>start+new+int(dormant*start):continue
    low=max(0,end-new-int(dormant*start))/start
    high=min(1,end/start)
    assert 0<=low<=high<=1
    intervals.append([r["country"],t,b,100*float(r["par30"]),100*low,100*high,100*end/(start+new)])
def contrasts(items):
    x=np.array([r[3:] for r in items])
    high=x[:,0]>np.median(x[:,0])
    if not high.any() or high.all():return
    a=x[high].mean(0)
    b=x[~high].mean(0)
    return [a[1]-b[2],a[2]-b[1],a[3]-b[3]]`,
`by_cell=defaultdict(list)
for row in intervals:
    by_cell[tuple(row[:2])].append(row)
international=defaultdict(list)
national=[]
for (country,t),batch in sorted(by_cell.items()):
    if len(batch)<4:continue
    bounds=contrasts(batch)
    if bounds is None:continue
    if country=="Vietnam":
        national.append((t,bounds))
    else:
        international[t].append(bounds)
for t,bounds in national:
    emit("VN "+str(t),*bounds)
for t,values in sorted(international.items()):
    if len(values)>=5:
        emit("INT "+str(t),*np.mean(values,axis=0))`],
};

export const accessChecks:Record<number,[string,string]>={
  305:[`assert not data.duplicated(["market","bank","year"]).any()
assert data.loc[data.market=="VN","domInterest"].eq("NA").all()
display(data.groupby("market").agg(n=("bank","size"),banks=("bank","nunique"),start=("year","min"),end=("year","max")))`,
`pairs_frame=pd.DataFrame(pairs,columns=["market","year","treated","peer","distance","lead","event","post","balance"])
summary=pairs_frame.groupby(["market","year"]).agg(n=("treated","size"),peers=("peer","nunique"),
    distance=("distance","max"),lead=("lead","mean"),post=("post","mean"),growth=("balance","mean"))
display(summary[summary.n>=2])
display(pairs_frame.query("market=='VN' and year==2012"))
display(pairs_frame.query("distance<1.5").groupby(["market","year"])[["lead","post","balance"]].mean())`],
  306:[`assert not data.duplicated(["mfi","year"]).any()
assert data.par30.astype(float).between(0,1).all()
display(data.loc[data.country=="Vietnam"].groupby("year").mfi.nunique())
display(data[data.mfi=="100419"].tail(6))`,
`limits=pd.DataFrame(intervals,columns=["country","year","mfi","par","low","high","mix"])
display(limits.query("country=='Vietnam'").groupby("year").agg(n=("mfi","size"),median=("par","median")))
display(limits.query("mfi=='100419'"))
display(limits.groupby("year").agg(pairs=("mfi","size"),countries=("country","nunique")))
print("n:",len(limits),"ratio > 100:",int((limits.mix>100).sum()))
assert (limits.low<=limits.high).all() and (limits.high<=100).all()`],
};
