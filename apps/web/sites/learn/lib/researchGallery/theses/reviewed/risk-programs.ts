const historyCode=`def fields(r):
    keys = ("assets","loan","dep","equity","netProfit","npl","provision")
    return [float(r[k]) for k in keys] + [float(r[k]) if r[k]!="NA" else np.nan
        for k in ("stockSales","retained","tierOne","writeOff")]
panel = {(r["market"],r["bank"],int(r["year"])):fields(r) for r in rows}
assert len(panel)==len(rows)
def path(market,bank,t,h):
    return [panel.get((market,bank,s)) for s in range(t-1,t+h+1)]
`;

export const riskPrograms:Record<number,[string,string]>={
  302:[historyCode+`def design(m,h):
    obs = []
    for key in panel:
        market,b,t=key
        if m!=market:continue
        sequence = path(m,b,t,h)
        if None in sequence:continue
        p,r,end = sequence[0],sequence[1],sequence[-1]
        # The deposit/loan overlap is a narrow proxy, not all liquidity creation.
        def balance(v):return min(v[1],v[2]) if mode!=1 else v[1]
        growth = 100*(balance(end)-balance(r))/r[0]
        flow = (r[3]-p[3])/p[0]
        first,second = [flow-r[4]/p[0],r[4]/p[0]] if m=="VN" else [r[7]/p[0],r[8]/p[0]]
        obs.append([t,growth,100*first,100*second,math.log(p[0]),p[5]/p[1],
                    100*(r[2]-p[2])/p[0],100*(r[0]-p[0])/p[0]])
    return np.array(obs)
def estimate(a):
    yx=a[:,1:].copy()
    if mode==2:
        yx = np.clip(yx,*np.percentile(yx,[2,98],axis=0))
    for t in np.unique(a[:,0]):
        mask = a[:,0]==t
        yx[mask] -= yx[mask].mean(axis=0)
    y,x = yx[:,0],yx[:,1:]
    beta,_,rank,_=np.linalg.lstsq(x,y,rcond=None)
    assert rank==x.shape[1]
    return beta[0],beta[1]`,
`windows = {}
for market in ["VN","US"]:
    for h in (1,2,3):
        observations=design(market,h)
        windows[market,h]=observations
        first,second=estimate(observations)
        emit(market+" +"+str(h),first,second,first-second)`],
  303:[historyCode+`def lending(market):
    obs=[]
    for m,b,t in panel:
        if m!=market:continue
        p,r,end=path(m,b,t,1)
        if p is None or end is None:continue
        capital = p[9] if mode==2 and m=="US" else 100*p[3]/p[0]
        if capital<=0:continue
        stress = 100*(r[5]/r[1]-p[5]/p[1])
        if mode==1:stress=100*(p[4]/p[0]-r[4]/r[0])
        obs.append([t,100*math.log(end[1]/r[1]),capital,stress,100*math.log(r[1]/p[1]),
                    math.log(p[0]),100*p[5]/p[1],100*math.log(r[2]/p[2])])
    return np.array(obs)
def validate(train,test):
    def matrix(a,c=None):
        z=a[:,2:]
        x=np.c_[np.ones(len(a)),z]
        if c is None:return x
        high=(z[:,0]>=c).astype(float)
        return np.c_[x,high,high*z[:,1]]
    def regress(c):
        x=matrix(train,c)
        beta=np.linalg.lstsq(x,train[:,1],rcond=None)[0]
        return np.mean((train[:,1]-x@beta)**2),beta
    cuts=np.percentile(train[:,2],[25,35,45,55,65,75])
    cut=min(cuts,key=lambda c:regress(c)[0])
    def loss(c):
        beta=regress(c)[1]
        return np.mean(abs(test[:,1]-matrix(test,c)@beta)),beta
    threshold,beta=loss(cut)
    linear,_=loss(None)
    return threshold,linear,cut,beta[-1]`,
`results = []
for market in ["VN","US"]:
    obs=lending(market)
    for year in sorted(set(obs[:,0])):
        train=obs[obs[:,0]<year-1]
        test=obs[obs[:,0]==year]
        if len(train)<75 or len(test)<10 or year<2014:continue
        a,b,c,s=validate(train,test)
        results.append([market,int(year),len(train),len(test),a,b,c,s])
        emit(market+" "+str(int(year)),a,b,c)`],
  304:[historyCode+`def loss_data(market,h):
    obs=[]
    for m,b,t in panel:
        if market!=m:continue
        seq=path(m,b,t,h)
        if None in seq:continue
        p,r,last=seq[0],seq[1],seq[-1]
        # US gross charge-offs in the target year; VN future NPL stock.
        loss=last[5] if market=="VN" else last[10]
        exposure=last[1] if mode==1 else r[1]
        obs.append([t,100*loss/exposure,100*r[5]/r[1],100*p[5]/p[1],
                    math.log(r[0]),100*math.log(r[1]/p[1]),100*r[4]/r[0],100*r[6]/r[1]])
    return np.array(obs)
def errors(train,test):
    def predictions(extra):
        # Residualize the signal using the same baseline and training years only.
        def matrix(a):return np.c_[np.ones(len(a)),a[:,2:6 if mode==2 else 7]]
        x,z=matrix(train),matrix(test)
        if extra:
            pi=np.linalg.lstsq(x,train[:,-1],rcond=None)[0]
            x=np.c_[x,train[:,-1]-x@pi]
            z=np.c_[z,test[:,-1]-z@pi]
        return z@np.linalg.lstsq(x,train[:,1],rcond=None)[0]
    return abs(test[:,1]-predictions(True)),abs(test[:,1]-predictions(False))`,
`losses=[]
for m in ("VN","US"):
    for h in [1,2,3]:
        obs=loss_data(m,h)
        for year in sorted(set(obs[:,0])):
            train=obs[obs[:,0]+h<year]
            test=obs[obs[:,0]==year]
            if year<2015 or len(train)<75 or len(test)<10:continue
            a,b=errors(train,test)
            losses.append([m,int(year),h,len(test),a.mean(),b.mean(),(a-b).mean()])
            emit(m+" "+str(int(year))+" +"+str(h),a.mean(),b.mean(),(a-b).mean())`],
};

const sample=`assert not data.duplicated(["market","bank","year"]).any()
assert (data.query("market=='VN'")[["tierOne","writeOff","retained","stockSales"]]=="NA").all().all()
assert (data.npl.astype(float)>=0).all()
display(data.groupby("market").agg(start=("year","min"),end=("year","max"),banks=("bank","nunique"),rows=("bank","size")))`;

export const riskChecks:Record<number,[string,string]>={
  302:[sample,`# Remove entire origin years, then refit the slopes rather than the average.
sensitivity = []
for (market,h),a in windows.items():
    full = estimate(a)
    loo = [np.subtract(*estimate(a[a[:,0]!=t])) for t in np.unique(a[:,0])]
    sensitivity.append([market,h,len(a),full[0]-full[1],min(loo),max(loo)])
display(pd.DataFrame(sensitivity,columns=["market","h","n","difference","min","max"]))`],
  303:[sample,`metrics = pd.DataFrame(results,columns=["market","origin","train","test","threshold","linear","cut","interaction"])
metrics["gain"]=metrics.linear-metrics.threshold
display(metrics)
display(metrics.groupby("market")[["gain","interaction","cut"]].agg(["mean","min","max"]))
assert all(r.train>=75 and r.test>=10 for r in metrics.itertuples())`],
  304:[sample,`scores = pd.DataFrame(losses,columns=["market","origin","h","n","full","base","gap"])
display(scores.groupby(["market","h"]).agg(years=("origin","size"),mean_gap=("gap","mean"),wins=("gap",lambda v:(v<0).sum())))
# Compare horizons over the intersection of observed test years.
for market,block in scores.groupby("market"):
    fixed=block.pivot(index="origin",columns="h",values="gap").dropna()
    print(market)
    display(fixed)
    display(fixed.mean())
    display(fixed.loc[~fixed.index.isin([2020,2021])].mean())`]
};
