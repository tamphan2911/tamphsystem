export const accessTechPrograms:Record<number,[string,string]>={
  319:[`def features(r):
    a,b,c,d=[float(r[k]) for k in ["rollout","named","intent","execution"]]
    # Observed editorial cues, never words from the after-the-fact annotations.
    return [1,a,b,c,d,a*c,b*d]
def predict(train,test):
    X=np.array([features(r) for r in train])
    y=np.array([int(r["deployed"]) for r in train])
    Z=np.array([features(r) for r in test])
    return np.clip(Z@ridge(X,y,penalty=1),0,1)
def scores(a):
    # Cross-fit the first stage by bank, even within the cost training set.
    pred=np.zeros(len(a))
    for bank in set(r["bank"] for r in a):
        ii=[j for j,r in enumerate(a) if r["bank"]==bank]
        pred[ii]=predict([r for r in a if r["bank"]!=bank],[a[j] for j in ii])
    return pred
def cost(a,q):
    return np.array([[1,float(r["costPct"]),math.log(float(r["assets"])),s] for r,s in zip(a,q)])`,
`results=[]
for bank,test in sorted(groups("bank").items()):
    tr=[r for r in rows if r["bank"]!=bank]
    score=predict(tr,test)
    features_tr=scores(tr)
    cut=[.5,.35,.65][mode]
    labels=(score>=cut).astype(int)
    truth=np.array([int(r["deployed"]) for r in test])
    current=cost(tr,(features_tr>=cut).astype(int))
    future=cost(test,labels)
    y=np.array([float(r["futurePct"]) for r in tr])
    target=np.array([float(r["futurePct"]) for r in test])
    def loss(k):return abs(future[:,:k]@ridge(current[:,:k],y)-target).mean()
    a,b=loss(4),loss(3)
    acc=100*np.mean(truth==labels)
    results.append([bank,len(test),a,b,acc,int(sum(labels>truth)),int(sum(labels<truth))])
    emit(bank,a,b,acc)`],
  322:[`def changes():
    places=defaultdict(dict)
    for r in rows:
        places[r["city"]][int(r["month"])]=[int(r[k]) for k in ["state","payers","payments","receivers"]]
    dates=sorted(set(int(r["month"]) for r in rows))
    for i,t in enumerate(dates):
        if i<4:continue
        cells=defaultdict(list)
        for series in places.values():
            three=[series.get(dates[j]) for j in (i-4,i-2,i)]
            if any(a is None or min(a[1:])<=0 for a in three):continue
            x,y,z=three
            if len(set(a[0] for a in three))!=1:continue
            if mode==2 and y[1]<1000:continue
            def growth(b,a,k):return 100*math.log(b[k]/a[k])
            prior=growth(y,x,1)
            signal=growth(y,x,3)
            if mode==1:signal=growth(z,y,3)
            active=growth(z,y,1)
            volume=growth(z,y,2)
            cells[y[0]].append([signal,math.log(y[1]),math.log(y[3]),prior,active,volume-active,volume])
        yield t,cells`,
`results=[]
for t,cells in changes():
    a=np.vstack([v-np.mean(v,axis=0) for v in cells.values() if len(v)>=4])
    b,_,rank,_=np.linalg.lstsq(a[:,:4],a[:,4:],rcond=None)
    assert rank==4
    active,frequency,total=10*b[0]
    assert abs(active+frequency-total)<1e-7
    results.append([t,len(a),active,frequency,total])
    emit(str(t),active,frequency,total)`],
};

export const accessTechChecks:Record<number,[string,string]>={
  319:[`assert not data.duplicated(["bank","year"]).any()
display(pd.crosstab(data.bank,data.deployed))
assert len(data)==140`,
`audit=pd.DataFrame(results,columns=["bank","n","deployment","base","accuracy","false_positive","false_negative"])
display(audit)
display((audit.deployment<audit.base).sum())`],
  322:[`assert not data.duplicated(["city","month"]).any()
display(data.groupby("month").city.nunique())
assert len(data)==66824`,
`audit=pd.DataFrame(results,columns=["month","cities","payer","frequency","total"])
display(audit)
assert np.allclose(audit.payer+audit.frequency,audit.total)`],
};
