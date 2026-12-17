export const bankingPrograms:Partial<Record<number,[string,string]>>={
  287: [`# Never compute a change across providers. Only HV observations train the model.
sample=[]
for src,records in groups("source").items():
    panel={(r["bank"],int(r["year"])):r for r in records}
    def ratio(key):
        r=panel[key]
        return float(r["npl"])/float(r["loan"])
    growth={}
    for (b,t),r in panel.items():
        if (b,t-1) in panel:
            growth[b,t]=float(r["loan"])/float(panel[b,t-1]["loan"])-1
    for (b,t),g in growth.items():
        peers=[v for (c,y),v in growth.items() if c!=b and y==t]
        if len(peers)<10 or (b,t+1) not in panel or (b,t+2) not in panel:continue
        gap=g-np.median(peers)
        sample.append([t,gap,gap**2,ratio((b,t)),np.log(float(panel[b,t]["assets"])),
                       ratio((b,t+1))-ratio((b,t)),ratio((b,t+2))-ratio((b,t)),int(src=="Q4")])

a=np.array(sample)
cut=[.01,.005,.02][mode]`,
`# Fit two penalized logistic models on fully observed outcomes only.
def probability(X,y,Q):
    s=X.std(0)+1e-8
    Z=np.column_stack([np.ones(len(X)),(X-X.mean(0))/s])
    R=np.column_stack([np.ones(len(Q)),(Q-X.mean(0))/s])
    beta=np.zeros(Z.shape[1])
    P=np.eye(len(beta)); P[0,0]=0
    sigmoid=lambda v:1/(1+np.exp(-np.clip(v,-30,30)))
    for _ in range(18):
        p=sigmoid(Z@beta)
        beta+=np.linalg.solve(Z.T@((p*(1-p))[:,None]*Z)+P,Z.T@(y-p)-P@beta)
    return sigmoid(R@beta)
for h in (1,2):
    target=(a[:,4+h]>=cut).astype(float)
    for source in (0,1):
        for t in range(2012,int(max(a[:,0]))+1):
            train=(a[:,0]<t-2)&(a[:,7]==0)
            test=(a[:,0]==t)&(a[:,7]==source)
            if not test.any():continue
            p=probability(a[train,1:5],target[train],a[test,1:5])
            q=probability(a[train,3:5],target[train],a[test,3:5])
            emit(("Q4 " if source else "HV ")+str(t)+" +"+str(h),np.mean((target[test]-p)**2),np.mean((target[test]-q)**2),test.sum())`],
  288: [`panel={(r["bank"],int(r["year"])):r for r in rows}
def val(b,t,k):return float(panel[b,t][k])
rates={(b,t):val(b,t,"deposits")/val(b,t-1,"deposits")-1 for b,t in panel if (b,t-1) in panel}
sample=[]
for (b,t),g in rates.items():
    peers=[v for (k,y),v in rates.items() if k!=b and y==t]
    if len(peers)<10 or (b,t+1) not in panel:continue
    sample.append([b,t,val(b,t,"liquid")/val(b,t,"assets"),np.median(peers),val(b,t,"nim"),val(b,t+1,"nim"),val(b,t,"rateChange")])
banks=sorted(set(row[0] for row in sample))
a=np.array([r[1:] for r in sample])
indicators=np.array([[int(b==row[0]) for b in banks] for row in sample])`,
`for t in sorted(set(a[:,0])):
    if t<2012:continue
    train=a[:,0]<t-1
    test=a[:,0]==t
    x=a[:,1]
    knot=np.quantile(x[train],[.25,.50,.75][mode])
    slow=a[:,2]<np.median(a[train,2])
    hinge=np.maximum(0,x-knot)
    rate=a[:,5]
    base=np.column_stack([np.ones(len(x)),a[:,3],x,slow,x*slow,rate,rate*x,indicators])
    full=np.column_stack([base,hinge,slow*hinge])
    def mae(Z):
        prediction=Z[test]@ridge(Z[train],a[train,4],.01)
        return np.mean(abs(a[test,4]-prediction))
    emit(int(t),mae(full),mae(base),100*knot)`],
  289: [`h=mode+1
def matches(records):
    panel={(r["bank"],int(r["year"])):r for r in records}
    def risk(b,t):
        r=panel[b,t]
        return float(r["npl"])/float(r["loan"])
    def dep(b,t):return float(panel[b,t]["dep"])
    years=sorted({t for b,t in panel})
    banks=sorted({b for b,t in panel})
    for t in years:
        common=[b for b in banks if all((b,y) in panel for y in range(t-1,t+h+1))]
        if len(common)<12:continue
        r=np.array([risk(b,t)-risk(b,t-1) for b in common])
        d=np.array([[dep(b,t),dep(b,t+h)] for b in common])
        size=np.log([float(panel[b,t]["assets"]) for b in common])
        change=np.diff(np.log(d/d.sum(0)),axis=1).ravel()*100
        stress=np.argsort(-r)[:len(r)//4]
        pool=[i for i in range(len(r)) if r[i]<=np.median(r)]
        control=[min(pool,key=lambda k:abs(size[i]-size[k])) for i in stress]
        yield t,change[stress].mean(),change[control].mean(),len(stress)`,
`# Deposit and broader funding denominators are never pooled.
for source,records in groups("source").items():
    for t,high,matched,count in matches(records):
        emit(source+" "+str(t),high,matched,count)`],
  290: [`panel={(r["bank"],int(r["year"])):np.array([float(r[k]) if r[k]!="unreported" else np.nan for k in ("loans","npl","opex","assets")]) for r in rows}
def measures(v):return [100*v[2]/v[3],100*v[1]/v[0]]
# Omit the transaction year; compare two full years on each side.
offsets=[-2,-1,1,2]
exclude={"SHB","HBB","HDB","GAB","MSB","MDB","STB","PNB","MHB","BIDV","SCB","TNB","FCB","PVB","WEB"}
def project(v):
    u=np.sort(v)[::-1]
    theta=(u.cumsum()-1)/np.arange(1,len(v)+1)
    return np.maximum(v-theta[u>theta][-1],0)`,
`for bank,target,year in [("SHB","HBB",2012),("HDB","GAB",2013),("MSB","MDB",2015),("BIDV","MHB",2015)]:
    pool=sorted({b for b,t in panel if b not in exclude and all((b,year+k) in panel for k in offsets)})
    obs=np.array([measures(panel[bank,year+k]+(panel[target,year+k] if k<0 else 0)) for k in offsets])
    donors=np.array([[measures(panel[b,year+k]) for k in offsets] for b in pool])
    # MHB's missing expenses rule out a combined cost comparison.
    keep = np.flatnonzero(np.isfinite(obs).all(axis=0))
    assert len(pool)>=3 and len(keep)>0
    X=donors[:,:2,keep].reshape(len(pool),-1).T
    y=obs[:2,keep].ravel()
    scale=X.std(1)+1e-6
    X=(X-y[:,None])/scale[:,None]
    H=X.T@X+[.1,1,10][mode]*np.eye(len(pool))
    w=np.ones(len(pool))/len(pool)
    for _ in range(700):w=project(w-H@w/np.trace(H))
    control=np.einsum("i,ijk->jk",w,donors)
    for j,k in enumerate(offsets):
        for i in keep:
            name=("Cost","NPL")[i]
            emit(bank+" "+name+" "+str(k),obs[j,i],control[j,i],obs[j,i]-control[j,i])`],
  291: [`# One selected annual-report passage per bank and reporting year.
bank=np.array([r["bank"] for r in rows])
X=np.column_stack([np.ones(len(rows)),*[column(k) for k in ("rollout","named","intent","execution")]])
label=column("deployed")
cost=column("costPct")
actual=column("futurePct")
threshold=[.5,.35,.65][mode]
assert np.allclose(cost,100*column("expense")/column("assets"),rtol=0,atol=1e-6)
assert np.allclose(actual,100*column("futureExpense")/column("futureAssets"),rtol=0,atol=1e-6)
annual=np.array([r["costSource"]!="HV" for r in rows], dtype=float)
base=np.column_stack([np.ones(len(cost)),cost,annual])`,
`# Outer fold: test one bank. Inner folds: predict each training bank without its labels.
predicted=np.zeros(len(rows))
forecast=np.zeros(len(rows))
keyword=np.zeros(len(rows))
for b in sorted(set(bank)):
    test=bank==b
    train=~test
    score=np.empty(len(rows))
    for target in sorted(set(bank)):
        block=bank==target
        fit=train & ~block
        score[block]=X[block]@ridge(X[fit],label[fit],1)
    flag=(score>=threshold).astype(float)
    predicted[test]=flag[test]
    def predict(feature):
        z=np.column_stack([base,feature])
        return z[test]@ridge(z[train],actual[train],1)
    forecast[test]=predict(flag)
    keyword[test]=predict(X[:,1])
    emit(b,np.mean(abs(forecast[test]-actual[test])),np.mean(abs(keyword[test]-actual[test])),
         np.mean(predicted[test]==label[test])*100)`],
};
