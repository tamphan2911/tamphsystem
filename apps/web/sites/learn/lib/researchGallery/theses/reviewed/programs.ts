// One Python implementation for the web worker and both notebook languages.
export const reviewedPrograms: Partial<Record<number,[string,string]>> = {
  94: [`from sklearn.ensemble import GradientBoostingClassifier
# Target: a decline in both the ratio and the dollar flow on a fixed GDP base.
panel=[]
q=[.1,.2,.3][mode]
for country,series in groups("country").items():
    for j in range(6,len(series)):
        window=series[j-6:j+1]
        if int(window[-1]["year"])-int(window[0]["year"])!=6: continue
        fdi=np.array([float(r["fdi"]) for r in window])
        usd=np.array([float(r["usdFDImn"]) for r in window])
        gdp=np.array([float(r["usdGDPmn"]) for r in window])
        delta=np.diff(fdi)
        fixed=100*np.diff(usd)/gdp[:-1]
        def crash(x):return x[-1]<min(0,np.quantile(x[:-1],q))
        b=window[-2]
        panel.append([country,int(window[-1]["year"]),delta[-2],fixed[-2],float(b["credit"]),
                      float(b["months"]),int(crash(delta)),int(crash(fixed))])
year,lag,flow,credit,reserve,ratio_event,flow_event=np.array([r[1:] for r in panel]).T
y=ratio_event*flow_event
base=np.c_[lag,credit,reserve]
full=np.c_[base,flow,lag-flow]`,
`# Same learners and target; only the information set changes.
predictions=[]
for t in range(2015,2025):
    tr,te=year<t,year==t
    def predict(X):
        tree=GradientBoostingClassifier(max_depth=2,n_estimators=50,min_samples_leaf=16,learning_rate=.05,random_state=5)
        return tree.fit(X[tr],y[tr]).predict_proba(X[te])[:,1]
    p,b=predict(full),predict(base)
    predictions.extend([[panel[i][0],t,a,c,y[i],ratio_event[i],flow_event[i]]
                        for i,a,c in zip(np.flatnonzero(te),p,b)])
    emit(t,np.mean((p-y[te])**2),np.mean((b-y[te])**2),int(y[te].sum()))`],
  282: [`# All predictors are observed by the origin. Compare on exactly the same test countries.
h=mode+1
panel=[]
for c,series in groups("country").items():
    d={int(r["year"]):r for r in series}
    for t in sorted(d):
        if not all(k in d for k in range(t-1,t+h+1)):continue
        a,b,z=d[t-1],d[t],d[t+h]
        du=float(b["users"])-float(a["users"])
        db=float(b["broadband"])-float(a["broadband"])
        x=float(b["fdi"])
        panel.append([c,t,x,np.log(float(b["income"])),float(b["trade"]),du,db,float(z["fdi"])-x])
year,fdi,income,trade,du,db,y=np.array([r[1:] for r in panel]).T
base=np.c_[fdi,income,trade,du,db]`,
`predictions=[]
for t in range(2014,2022):
    train=year+h<t
    test=year==t
    # Center the two changes using training means before multiplying.
    cross=(du-du[train].mean())*(db-db[train].mean())
    def predict(x):
        z=(x-x[train].mean(0))/(x[train].std(0)+1e-8)
        z=np.c_[np.ones(len(z)),z]
        return z[test]@ridge(z[train],y[train],5)
    p,b=predict(np.c_[base,cross]),predict(base)
    predictions.extend([[panel[i][0],t,a,c,y[i],du[i],db[i]] for i,a,c in zip(np.flatnonzero(test),p,b)])
    emit(t,np.mean(abs(p-y[test])),np.mean(abs(b-y[test])),int(test.sum()))`],
  285: [`# Compare the same employment measure with matched and mismatched output boundaries.
h=mode+1
panel=[]
for c,series in groups("country").items():
    d={int(r["year"]):r for r in series}
    for t in sorted(d):
        if not all(k in d for k in range(t,t+h+1)):continue
        def change(key):return float(d[t+h][key])-float(d[t][key])
        panel.append([c,t,change("industry"),change("manufacturing"),change("employment"),float(d[t]["income"])])
year,industry,factory,jobs,income=np.array([r[1:] for r in panel]).T
broad=(industry>0)&(jobs<=0)
narrow=(factory>0)&(jobs<=0)`,
`# Paired risks use the same country-windows, including years without expansion.
for t in sorted(set(year)):
    take=year==t
    emit(int(t),100*broad[take].mean(),100*narrow[take].mean(),100*(broad[take]!=narrow[take]).mean())`],
  287: [`# Never compute a change across providers. Only HV observations train the model.
keys=[]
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
        keys.append((src,b,t))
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
predictions=[]
for h in (1,2):
    target=(a[:,4+h]>=cut).astype(float)
    for source in (0,1):
        for t in range(2012,int(max(a[:,0]))+1):
            train=(a[:,0]<t-2)&(a[:,7]==0)
            test=(a[:,0]==t)&(a[:,7]==source)
            if not test.any():continue
            p=probability(a[train,1:5],target[train],a[test,1:5])
            q=probability(a[train,3:5],target[train],a[test,3:5])
            predictions.extend([[*keys[i],h,u,v,target[i]] for i,u,v in zip(np.flatnonzero(test),p,q)])
            emit(("Q4 " if source else "HV ")+str(t)+" +"+str(h),np.mean((target[test]-p)**2),np.mean((target[test]-q)**2),test.sum())`],
};
