export const strategyPrograms:Record<number,[string,string]>={
  307:[`def panel(market,columns):
    return {(r["bank"],int(r["year"])):[float(r[k]) if r[k]!="NA" else np.nan for k in columns.split()]
            for r in rows if r["market"]==market}
def npl(row):
    return 100*row[2]/row[1]
def design(m):
    data=panel(m,"assets loan npl offices states hhi commonRisk")
    sample=[]
    for (b,t),r in data.items():
        p=data.get((b,t-1))
        end=data.get((b,t+1))
        if p is None or end is None:continue
        scale=math.log(r[3])
        expansion=math.log(r[3]/p[3])
        extra=[expansion] if m=="VN" else [r[6 if mode!=1 else 5],expansion*r[6 if mode!=1 else 5]]
        sample.append([t,npl(end),1,npl(r),math.log(r[0]),scale,math.log(r[1]/p[1]),*([expansion] if m=="US" else []),*extra])
    return np.array(sample)
def compare(tr,te,last):
    def predict(x,z):
        avg=x[:,1:].mean(0)
        sd=x[:,1:].std(0)
        sd[sd<1e-7]=1
        X=np.c_[x[:,0],(x[:,1:]-avg)/sd]
        Z=np.c_[z[:,0],(z[:,1:]-avg)/sd]
        return Z@ridge(X,tr[:,1],penalty=10 if mode==2 else 1)
    def mae(k):
        return np.mean(abs(predict(tr[:,2:k],te[:,2:k])-te[:,1]))
    return mae(None),mae(-last)`,
`history=[]
for market in ("VN","US"):
    obs=design(market)
    for t in sorted(set(obs[:,0])):
        tr=obs[obs[:,0]+1<t]
        te=obs[obs[:,0]==t]
        if len(tr)<65 or len(te)<8 or len(set(tr[:,0]))<3:continue
        a,b=compare(tr,te,1 if market=="VN" else 2)
        history.append([market,int(t),len(tr),len(te),a,b,a-b])
        emit(market+" "+str(int(t)),a,b,a-b)`],
  308:[`def panel(market,columns):
    return {(r["bank"],int(r["year"])):[float(r[k]) if r[k]!="NA" else np.nan for k in columns.split()]
            for r in rows if r["market"]==market}
def npl(row):
    return 100*row[2]/row[1]
def changes(m):
    data=panel(m,"assets loan npl interestNet otherRevenue depositFees")
    obs=[]
    for (b,t),r in data.items():
        p=data.get((b,t-1))
        if p is None:continue
        index=5 if mode==2 and m=="US" else 4
        def movement(k):
            return 100*(r[k]/r[0]-p[k]/p[0])
        obs.append([t,movement(3),movement(index)])
    return np.array(obs)
def hedge(a):
    x,y=a[:,1:].T
    negative=x<0
    active=x<np.median(x[negative]) if mode==1 and negative.any() else negative
    if active.sum()<3:return
    loss=-x[active]
    offset=np.minimum(np.maximum(y[active],0),loss)
    return 100*offset.sum()/loss.sum(),100*np.mean(y[active]>0),100*np.mean(y[active]<0),active.sum()`,
`coverage=[]
for market in ("VN","US"):
    obs=changes(market)
    for t in sorted(set(obs[:,0])):
        block=obs[obs[:,0]==t]
        main=hedge(block)
        if main is None:continue
        coverage.append([market,int(t),len(block),*main])
        emit(market+" "+str(int(t)),*main[:3])`],
  309:[`def panel(market,columns):
    return {(r["bank"],int(r["year"])):[float(r[k]) if r[k]!="NA" else np.nan for k in columns.split()]
            for r in rows if r["market"]==market}
def npl(row):
    return 100*row[2]/row[1]
def exposures(m):
    data=panel(m,"assets loan npl offices entry yieldPct")
    events=defaultdict(list)
    for (b,t),r in data.items():
        prev=data.get((b,t-1))
        old=data.get((b,t-2))
        end=data.get((b,t+1))
        if prev is None or old is None or end is None:continue
        exposure=r[4] if m=="US" else math.log(r[3]/prev[3])
        if not np.isfinite(exposure):continue
        events[t].append([exposure,math.log(prev[0]),npl(prev),prev[5],
                          math.log(prev[1]/old[1]),r[5]-prev[5],end[5]-prev[5],
                          npl(end)-npl(prev),npl(prev)-npl(old)])
    return events
def effect(a):
    x=a[:,:5].copy()
    # Divide by a within-year SD, so the slope is for one SD more exposure.
    s=x[:,0].std()
    if s<1e-6:return
    x[:,0]=(x[:,0]-x[:,0].mean())/s
    if mode==2:x=x[:,:1]
    x=np.c_[np.ones(len(x)),x]
    y=a[:,[5 if mode==1 else 6,7,8]]
    beta,_,rank,_=np.linalg.lstsq(x,y,rcond=None)
    if rank==x.shape[1]:return beta[1]`,
`responses=[]
for market in ("VN","US"):
    for t,batch in sorted(exposures(market).items()):
        if len(batch)<10:continue
        slopes=effect(np.array(batch))
        if slopes is not None:
            responses.append([market,t,len(batch),*slopes])
            emit(market+" "+str(t),*slopes)`],
  310:[`def panel(market,columns):
    return {(r["bank"],int(r["year"])):[float(r[k]) if r[k]!="NA" else np.nan for k in columns.split()]
            for r in rows if r["market"]==market}
def npl(row):
    return 100*row[2]/row[1]
def payroll(m):
    data=panel(m,"assets loan npl staff payroll netProfit otherRevenue")
    sample=[]
    for (b,t),r in data.items():
        p=data.get((b,t-1))
        end=data.get((b,t+1))
        if p is None or end is None:continue
        if not all(v>0 for v in [p[3],p[4],r[3],r[4],end[3],end[4]]):continue
        def wage(a,c):return 100*math.log((c[4]/c[3])/(a[4]/a[3]))
        sample.append([t,wage(p,r),math.log(p[0]),npl(p),100*p[6]/p[0],100*p[5]/p[0],
                       100*math.log(r[3]/p[3]),npl(end)-npl(r),npl(r)-npl(p),wage(r,end)])
    return np.array(sample)
def slope(a,reverse=False):
    w=a[:,9 if reverse else 1]
    y=a[:,8 if reverse else 7]
    if mode==1:w=np.clip(w,*np.percentile(w,[5,95]))
    controls=a[:,2:7] if mode!=2 else a[:,[2,3,4,6]]
    x=np.c_[np.ones(len(w)),w,controls]
    beta,_,rank,_=np.linalg.lstsq(x,y,rcond=None)
    assert rank==x.shape[1]
    return 10*beta[1]`,
`checks=[]
for market in ("VN","US"):
    obs=payroll(market)
    for year in sorted(set(obs[:,0])):
        a=obs[obs[:,0]==year]
        if len(a)<12:continue
        forward,reverse=slope(a),slope(a,True)
        checks.append([market,int(year),len(a),forward,reverse,forward-reverse])
        emit(market+" "+str(int(year)),forward,reverse,forward-reverse)`],
};

export const strategyChecks:Record<number,[string,string]>={
  307:[`assert not data.duplicated(["market","bank","year"]).any()
display(data.groupby("market").agg(banks=("bank","nunique"),years=("year","nunique"),rows=("bank","size")))
display(data.eq("NA").groupby(data.market).sum())`,
`errors=pd.DataFrame(history,columns=["market","year","train","test","full","benchmark","gap"])
display(errors)
display(errors.groupby("market").gap.agg(["mean","median","size"]))
usa=data.query("market=='US'").copy()
usa["difference"]=usa.commonRisk.astype(float)-usa.hhi.astype(float)
display(usa.nlargest(8,"difference")[["bank","year","states","hhi","commonRisk"]])`],
  308:[`assert not data.duplicated(["market","bank","year"]).any()
display(data.groupby("market").agg(banks=("bank","nunique"),years=("year","nunique"),rows=("bank","size")))
display(data.eq("NA").groupby(data.market).sum())`,
`slices=pd.DataFrame(coverage,columns=["market","year","pairs","coverage","positive","negative","declines"])
display(slices)
assert (slices.positive+slices.negative<=100.000001).all()
display(slices.groupby("market")[["coverage","positive","negative"]].median())`],
  309:[`assert not data.duplicated(["market","bank","year"]).any()
display(data.groupby("market").agg(banks=("bank","nunique"),years=("year","nunique"),rows=("bank","size")))
display(data.eq("NA").groupby(data.market).sum())`,
`slopes=pd.DataFrame(responses,columns=["market","year","n","price","risk","lead"])
slopes["warning"]=(slopes.price<0)&(slopes.risk>0)
slopes["weak_timing"]=slopes.lead.abs()>=slopes.risk.abs()
display(slopes)
display(slopes.groupby("market")[["warning","weak_timing"]].mean())`],
  310:[`assert not data.duplicated(["market","bank","year"]).any()
display(data.groupby("market").agg(banks=("bank","nunique"),years=("year","nunique"),rows=("bank","size")))
display(data.eq("NA").groupby(data.market).sum())`,
`timing=pd.DataFrame(checks,columns=["market","year","n","forward","reverse","difference"])
display(timing)
timing["reverse_larger"]=timing.reverse.abs()>=timing.forward.abs()
display(timing.groupby("market")[["forward","reverse","reverse_larger"]].mean())`],
};
