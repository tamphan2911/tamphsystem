export const assetPrograms:Record<number,[string,string]>={
  315:[`def design(venue):
    samples=[]
    for r in rows:
        if venue!="All" and venue!=r["venue"]:continue
        fields=["priorSkew","priorCrash","priorStale","priorVol","items","env","social","gov"]
        if any(r[k]=="NA" for k in fields):continue
        skew,crash,stale,vol,n,e,s,g=[float(r[k]) for k in fields]
        if mode==2 and stale>.25:continue
        pulse=math.log1p(g if mode==1 else e+s)
        samples.append([int(r["year"]),float(r["crash"]),skew,crash,stale,vol,math.log1p(n),pulse])
    return np.array(samples)
def brier(train,test,end):
    x,z=train[:,2:end],test[:,2:end]
    scale=np.maximum(x.std(0),1e-8)
    def standard(a):
        return np.c_[np.ones(len(a)),(a-x.mean(0))/scale]
    X,Z=standard(x),standard(z)
    b=np.zeros(X.shape[1])
    def prob(a):return 1/(1+np.exp(-np.clip(a@b,-24,24)))
    penalty=np.eye(len(b))
    penalty[0,0]=0
    for _ in range(25):
        p=prob(X)
        h=(X.T*(p*(1-p)))@X+penalty
        step=np.linalg.solve(h,X.T@(p-train[:,1])+penalty@b)
        b-=step
        if abs(step).max()<1e-9:break
    return 100*np.mean((prob(Z)-test[:,1])**2)`,
`results=[]
for m in ("All","HOSE","HNX"):
    a=design(m)
    for t in sorted(set(a[:,0])):
        tr=a[a[:,0]+1<t-1]
        te=a[a[:,0]==t]
        if len(tr)<125 or len(te)<40 or len(set(tr[:,1]))<2:continue
        full=brier(tr,te,None)
        base=brier(tr,te,-1)
        results.append([m,int(t),len(te),te[:,1].mean(),full,base,full-base])
        emit(f"{m} {int(t)}",full,base,full-base)`],
  316:[`def clocks(index):
    # Last US close before a Vietnamese session; sum US moves during local closures.
    pending=[]
    obs=[]
    for r in rows:
        if r[index]!="NA":
            if pending and (mode!=1 or len(pending)==1):
                same=r["NASDAQCOM"]
                if same!="NA":
                    obs.append([int(r["date"][:4]),float(r[index]),sum(pending),float(same)])
            pending=[]
        if r["NASDAQCOM"]!="NA":pending.append(float(r["NASDAQCOM"]))
    return np.array(obs)
def dcc(x):
    # Variance and correlation for t use innovations only through t-1.
    anchor=np.corrcoef(x[:120].T)
    q=anchor.copy()
    var=x[:120].var(0)
    a,b=(.08,.88) if mode==2 else (.03,.95)
    for pair in x[120:]:
        rho=q[0,1]/math.sqrt(q[0,0]*q[1,1])
        z=pair/np.sqrt(var)
        yield rho
        q=(1-a-b)*anchor+a*np.outer(z,z)+b*q
        var=.94*var+.06*pair**2`,
`results=[]
for m,index in [("HOSE","VNINDEX"),("HNX","HNXINDEX")]:
    sample=clocks(index)
    y=sample[120:,0]
    aligned=np.array(list(dcc(sample[:,[1,2]])))
    future=np.array(list(dcc(sample[:,[1,3]])))
    for t in sorted(set(y)):
        if sum(y==t)<120:continue
        a=aligned[y==t].mean()
        b=future[y==t].mean()
        results.append([m,int(t),sum(y==t),a,b,a-b])
        emit(f"{m} {int(t)}",a,b,a-b)`],
  317:[`def baskets(venue,t):
    universe=[r for r in rows if int(r["year"])==t and (venue=="All" or r["venue"]==venue) and r["items"]!="NA"]
    def score(r):
        # Intensity versus absolute attention; neither is an emissions estimate.
        items=float(r["items"])
        intensity=(float(r["env"])+float(r["social"]))/(items+3)
        return math.log1p(float(r["gov"])) if mode==1 else intensity
    values=np.array([score(r) for r in universe])
    # Bound log-weights before normalizing, so a rare news signal cannot dominate.
    z=(values-values.mean())/max(values.std(),1e-9)
    tilt=np.exp(np.clip((.55 if mode==2 else .25)*z,-3,3))
    full={r["ticker"]:w for r,w in zip(universe,tilt/tilt.sum())}
    base={r["ticker"]:1/len(universe) for r in universe}
    returns={r["ticker"]:float(r["ret"]) for r in universe if r["ret"]!="NA"}
    return full,base,returns
def evaluate(weights,prior,returns):
    turnover=.5*sum(abs(weights.get(i,0)-prior.get(i,0)) for i in set(weights)|set(prior)) if prior else 1
    mass=sum(weights[i] for i in returns)
    gain=sum(weights[i]*ret for i,ret in returns.items())
    return gain/mass-.25*turnover,100*(1-mass),turnover`,
`results=[]
for m in ("All","HOSE","HNX"):
    old,oldbase={},{}
    for t in sorted(set(int(r["year"]) for r in rows)):
        w,b,r=baskets(m,t)
        if len(r)<30:continue
        f,missing,turn=evaluate(w,old,r)
        g,missbase,turnbase=evaluate(b,oldbase,r)
        results.append([m,t,len(r),f,g,missing,missbase,turn,turnbase,100*max(w.values())])
        emit(f"{m} {t}",f,g,missing)
        old,oldbase=w,b`],
  318:[`# Group labels in the paper are retrospective, not adoption dates.
panel={(r["bank"],int(r["year"])):r for r in rows}
def differences():
    byyear=defaultdict(list)
    for (i,t),r in panel.items():
        p=panel.get((i,t-1))
        f=panel.get((i,t+1))
        old=panel.get((i,t-2))
        if p is None or f is None or old is None:continue
        def move(a,b):return float(b["bad"])-float(a["bad"])
        intensity=float(r["severe"] if mode==1 else r["storms"])
        byyear[t].append([float(r["group"]),intensity,move(p,r),move(p,f),move(old,p)])
    for t,v in sorted(byyear.items()):
        a=np.array(v)
        mask=a[:,0]==1
        if min(mask.sum(),(~mask).sum())<2:continue
        gap=a[mask,2:].mean(0)-a[~mask,2:].mean(0)
        yield [t,len(a),a[0,1],*gap]
def slope(a):
    x=np.c_[np.ones(len(a)),a[:,2]]
    if mode==2:x=np.c_[x,a[:,0]-a[:,0].mean()]
    b,_,rank,_=np.linalg.lstsq(x,a[:,3:],rcond=None)
    assert rank==x.shape[1]
    return b[1]`,
`events=np.array(list(differences()))
results=[]
for omitted in [None,*events[:,0]]:
    a=events if omitted is None else events[events[:,0]!=omitted]
    label="Full" if omitted is None else str(int(omitted))
    b=slope(a)
    results.append([label,len(a),*b])
    emit(label,*b)`],
};

export const assetChecks:Record<number,[string,string]>={
  315:[`assert not data.duplicated(["ticker","year"]).any()
display(data.groupby(["year","venue"]).agg(firms=("ticker","size"),events=("crash","sum")))
display(data.eq("NA").sum())`,
`scores=pd.DataFrame(results,columns=["market","year","n","incidence","extended","base","gap"])
assert scores.n.min()>=40
display(scores)
display(scores.groupby("market").gap.mean())`],
  316:[`assert not data.date.duplicated().any()
display(data.eq("NA").groupby(data.date.astype(str).str.slice(0,4)).sum())`,
`pairs=pd.DataFrame(results,columns=["market","year","sessions","first","same","gap"])
assert pairs.sessions.min()>=120
display(pairs)
display(pairs.groupby("market").gap.median())`],
  317:[`assert not data.duplicated(["ticker","year"]).any()
display(data.eq("NA").groupby(data.year).sum())`,
`audit=pd.DataFrame(results,columns=["market","year","n","tilt","equal","missing","base_missing","turnover","base_turnover","max_weight"])
display(audit)
# Sensitivity: unknown holdings have zero recovery, not zero return.
audit["tilt_floor"]=(audit.tilt+.25*audit.turnover)*(1-audit.missing/100)-audit.missing-.25*audit.turnover
audit["equal_floor"]=(audit.equal+.25*audit.base_turnover)*(1-audit.base_missing/100)-audit.base_missing-.25*audit.base_turnover
display(audit[["year","market","tilt_floor","equal_floor"]])`],
  318:[`assert not data.duplicated(["bank","year"]).any()
assert (data.groupby("year").storms.nunique()==1).all()
display(data.groupby(["year","group"]).size().unstack())`,
`display(pd.DataFrame(events,columns=["year","n","storms","same","next","prior"]))
sensitivity=pd.DataFrame(results,columns=["omitted","years","same","next","prior"])
display(sensitivity)
display(sensitivity.iloc[1:][["same","next","prior"]].agg(["min","max"]))`],
};
