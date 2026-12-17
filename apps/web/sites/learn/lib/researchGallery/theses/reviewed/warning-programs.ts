export const warningPrograms:Record<number,[string,string]>={
  323:[`def logit(x,y,w,lam):
    b = np.zeros(x.shape[1])
    for _ in range(30):
        p = 1/(1+np.exp(-np.clip(x@b,-25,25)))
        h = (x.T*(p*(1-p)*w))@x
        reg = np.eye(len(b))*lam
        reg[0,0] = 0
        step = np.linalg.solve(h+reg, x.T@(w*(y-p))-reg@b)
        b += step
        if np.max(abs(step))<1e-8: break
    return b
def design():
    assets,e,n,r,d = (column(k) for k in ["size","capital","bad","earn","fund"])
    base = np.column_stack([np.ones(len(e)),assets,np.clip(e,-5,30),
             np.clip(n,0,30),np.clip(r,-10,10),np.clip(d,0,100)])
    return base,np.column_stack([base,np.maximum(8-e,0).clip(0,15),
             np.maximum(n-5,0).clip(0,20),base[:,3]*base[:,2]])

def caught(score,y):
    k = math.ceil(len(y)*[.02,.05,.01][mode])
    return y[np.argsort(-score,kind="stable")[:k]].sum()`,
`year,y = column("year"),column("failure")
simple,full = design()
for first,last in [(2010,2011),(2012,2013),(2014,2016),(2017,2019),(2020,2022),(2023,2024)]:
    hits = []
    for t in range(first,last+1):
        train,test = year<=t-2,year==t
        a = []
        for X in (full,simple):
            b = logit(X[train],y[train],np.ones(train.sum()),5)
            a.append(caught(X[test]@b,y[test]))
        hits.append(a+[y[test].sum()])
    emit(str(first)+"-"+str(last),*np.sum(hits,axis=0))`],
  324:[`quarters = groups("q")
def rank(x):
    # Average ranks for tied observations.
    _,inv,n = np.unique(x,return_inverse=True,return_counts=True)
    return ((n.cumsum()-.5*n)/len(x))[inv]-.5

def signals(group):
    m,v,a,d = [rank([float(r[k]) for r in group]) for k in ("momentum","vol","volume","traded")]
    X = np.column_stack([np.ones(len(m)),m,v,a,d,m*a,m*v,a*v])
    y = np.array([float(r["ret"]) if r["ret"]!="NA" else np.nan for r in group])
    entry = np.array([int(r["entry"]) for r in group])
    return X,y,entry`,
`past = []
annual = defaultdict(list)
for t,g in sorted(quarters.items()):
    X,y,entry = signals(g)
    ok = np.isfinite(y)
    if t>="2017Q1":
        # Omit the immediately preceding signal: its return ends today.
        fit = np.vstack(past[:-1])
        b = ridge(fit[:,:-1],fit[:,-1],25)
        chosen = np.argsort(-(X@b),kind="stable")[:math.ceil(len(y)*.2)]
        net = np.where(ok,y-.5,np.where(entry,[-30,0,-100][mode],0))
        annual[t[:4]].append([net[chosen].mean(),net.mean(),100*(~ok[chosen]).mean()])
    past.append(np.column_stack([X[ok],rank(y[ok])]))
for yr,values in annual.items():
    emit(yr,*np.mean(values,axis=0))`],
  325:[`def logit(x,y,w,lam):
    b = np.zeros(x.shape[1])
    for _ in range(30):
        p = 1/(1+np.exp(-np.clip(x@b,-25,25)))
        h = (x.T*(p*(1-p)*w))@x
        reg = np.eye(len(b))*lam
        reg[0,0] = 0
        step = np.linalg.solve(h+reg, x.T@(w*(y-p))-reg@b)
        b += step
        if np.max(abs(step))<1e-8: break
    return b
train = np.array([r["split"]=="train" for r in rows])
y = column("action")*column("specific")
z = np.log1p(np.column_stack([column(k) for k in
    ["words","dates","quantity","intent","scope","change","past","future"]]))
X = np.column_stack([np.ones(len(y)),z,z[:,1]*z[:,3],z[:,2]*z[:,5]])
b = logit(X[train],y[train],np.ones(train.sum()),2)
prob = 1/(1+np.exp(-X@b))`,
`threshold = [.5,.3,.7][mode]
flag = prob>=threshold
rule = ((z[:,1]+z[:,2])>0)&(z[:,3]>0)
for a,s in [(1,1),(1,0),(0,1),(0,0)]:
    mask = (~train)&(column("action")==a)&(column("specific")==s)
    emit("A"+str(a)+" S"+str(s),flag[mask].sum(),rule[mask].sum(),mask.sum())`],
  326:[`def logit(x,y,w,lam):
    b = np.zeros(x.shape[1])
    for _ in range(30):
        p = 1/(1+np.exp(-np.clip(x@b,-25,25)))
        h = (x.T*(p*(1-p)*w))@x
        reg = np.eye(len(b))*lam
        reg[0,0] = 0
        step = np.linalg.solve(h+reg, x.T@(w*(y-p))-reg@b)
        b += step
        if np.max(abs(step))<1e-8: break
    return b
size,term,jobs,n,loss,yr = [column(k) for k in ["size","term","jobs","n","charged","year"]]
base = np.column_stack([np.ones(len(n)),size==1,size==2,size==3,term==1,term==2])
full = np.column_stack([base,jobs==1,jobs==2,size*(jobs==1),size*(jobs==2)])
def deviance(X,train,test):
    b = logit(X[train],loss[train]/n[train],n[train],5)
    s = X[test]@b
    return 1000*(n[test]@np.logaddexp(0,s)-loss[test]@s)/n[test].sum()`,
`held = [[],["CA","WA","OR"],["FL","TX","GA"]][mode]
outside = np.array([r["state"] in held for r in rows])
for t in range(2014,2020):
    # Three-year loss horizon; retain an extra year of separation.
    train = (yr<=t-4)&(~outside)
    test = (yr==t)&(outside if held else True)
    emit(str(t),deviance(full,train,test),deviance(base,train,test),
         1000*loss[test].sum()/n[test].sum())`],
};

export const warningChecks:Record<number,[string,string]>={
  323:[`assert not data.duplicated(["cert","year"]).any()
display(data.groupby("year").failure.agg(["size","sum"]))`,
`assert all(0<=a<=n and 0<=b<=n for _,a,b,n in out)
display(pd.DataFrame(hits,columns=["extended","base","failures"]))`],
  324:[`assert not data.duplicated(["ticker","q"]).any()
display(data.groupby("venue").ticker.nunique())`,
`assert all(0<=m<=100 for _,a,b,m in out)
display(pd.DataFrame(annual["2024"],columns=["rank","all","missing"]))`],
  325:[`assert not data.duplicated(["split","idx"]).any()
display(pd.crosstab(data.action,data.specific))`,
`assert sum(r[3] for r in out)==320
for col in [1,2]:
    tp = out[0][col]
    print("precision",tp/sum(r[col] for r in out),"recall",tp/out[0][3])`],
  326:[`assert not data.duplicated(["state","year","size","term","jobs"]).any()
assert pd.to_numeric(data.n).sum()==469301`,
`assert max(yr[train])+4<=min(yr[test])
display(pd.DataFrame(out,columns=["year","jobs","base","per1000"]))`],
};
