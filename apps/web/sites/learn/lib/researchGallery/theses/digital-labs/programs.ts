import { survivalRisk, survivalTree } from "../market-labs/survival";

export const digitalPrograms: Partial<Record<number,[string,string]>> = {
  32: [`from sklearn.linear_model import LogisticRegression
from datetime import datetime, timezone
events = []
for token,block in groups("asset").items():
    excursion = []
    prev = None
    def record(recovered):
        if len(excursion)>=2:
            events.append((token,excursion[:],int(recovered)))
        excursion.clear()
    for r in block:
        hour = datetime.fromisoformat(r["utc"]).replace(tzinfo=timezone.utc).timestamp()/3600
        if prev is not None and hour-prev!=1:
            record(False)
        prev = hour
        if abs(float(r["p"])-1)*10000 >= [5,3,8][mode]-1e-8:
            excursion.append(r)
        else:
            record(True)
    record(False)
def vector(block,t):
    r = block[t-1]
    return [np.log(t),abs(float(r["p"])-1)*100,np.log1p(float(r["v"])),float(r["p"])>1]
person = [(vector(b,t),int(t==len(b))) for _,b,e in events for t in range(2,len(b)+e)]
x,y = zip(*person)`,
`hazard = LogisticRegression(max_iter=400).fit(x,y)
km = 1.
for t in range(2,min(96,max(len(b) for _,b,_ in events))+1):
    risk = [i for i,(_,b,e) in enumerate(events) if len(b)+e>t]
    if not risk:
        break
    km *= 1-sum(len(events[i][1])==t for i in risk)/len(risk)
    # Apply the fitted hazards along observed histories still at risk.
    p = hazard.predict_proba([vector(events[i][1],t) for i in risk])[:,1]
    emit(t,100*p.mean(),100*sum(len(events[i][1])==t for i in risk)/len(risk),100*km)`],
  33: [`from sklearn.ensemble import IsolationForest
spread = 10000*np.log(column("coinbase")/column("binance"))
x = np.c_[spread,np.log(column("cbVol")),np.log(column("bnVol"))]
cut = int(.7*len(rows))
center = np.median(x[:cut],axis=0)
mad = np.maximum(np.median(abs(x[:cut]-center),axis=0),1e-6)
z = np.clip((x-center)/mad,-10,10)`,
`fit = IsolationForest(n_estimators=80,contamination=[.05,.02,.10][mode],random_state=1).fit(z[:cut])
for i,value in enumerate(-fit.decision_function(z[cut:]),cut):
    hist = spread[i-30:i]
    baseline = abs(spread[i]-np.median(hist))>3*1.4826*np.median(abs(hist-np.median(hist)))
    emit(rows[i]["utc"],value,spread[i],int(baseline))`],
  34: [`from sklearn.ensemble import GradientBoostingClassifier
b = 10000*(column("perp")/column("spot")-1)
ratio = np.log(column("perpVol")/column("spotVol"))
threshold = [3.,2.,4.][mode]
t = np.arange(6,len(rows)-2)
x = np.c_[b[t],b[t-1],ratio[t],ratio[t-1],np.abs(b[t])]
y = (np.minimum(abs(b[t+1]),abs(b[t+2]))>=threshold).astype(int)
cut = int(.7*len(t))
a = y[:cut-2]
weights = len(a)/(2*np.bincount(a)[a])`,
`fit = GradientBoostingClassifier(n_estimators=50,max_depth=2,random_state=42)
fit.fit(x[:cut-2],a,sample_weight=weights)
p = fit.predict(x[cut:])
for start in range(0,len(p),12):
    sl = slice(start,start+12)
    trend = (np.minimum(abs(b[t[cut:]]),abs(b[t[cut:]-1]))>=threshold)
    emit(rows[t[cut+start]]["utc"],p[sl].sum(),y[cut:][sl].sum(),trend[sl].sum())`],
  35: [`from sklearn.ensemble import GradientBoostingRegressor
tx = column("tx")
fee = 1e8*column("btcFees")/tx
load = tx/column("blocks")
t = np.arange(14,len(fee)-1)
x = np.c_[fee[t],fee[t-1],load[t],tx[t],np.log(tx[t]/tx[t-1])]
cut = int(.7*len(t))
q = [.9,.75,.5][mode]`,
`fit = GradientBoostingRegressor(loss="quantile",alpha=q,n_estimators=70,max_depth=2,random_state=8)
fit.fit(x[:cut],fee[t[:cut]+1])
for i,p in zip(t[cut:],fit.predict(x[cut:])):
    emit(rows[i+1]["utc"][:10],p,fee[i+1],np.quantile(fee[i-13:i+1],q))`],
  36: [`window = [21,14,30][mode]
series = {}
for name,block in groups("protocol").items():
    dates = [day(r["utc"][:10]) for r in block]
    x = np.diff(np.log([float(r["ethUsd"]) for r in block]))
    y = np.diff(np.log([float(r["ethTvlUsd"]) for r in block]))
    adj = []
    for t in range(window,len(x)):
        if dates[t+1]-dates[t-window]!=window+1:
            continue
        sl = slice(t-window,t)
        beta = np.cov(x[sl],y[sl])[0,1]/max(x[sl].var(ddof=1),1e-9)
        adj.append((block[t+1]["utc"][:10],y[t]-beta*x[t],y[t]))
    series[name] = adj`,
`for name,adj in series.items():
    score = 0.
    for i in range(14,len(adj)):
        date_t,v,raw = adj[i]
        if day(date_t)-day(adj[i-14][0])!=14:
            score = 0.
            continue
        hist = np.array([r[1] for r in adj[i-14:i]])
        med = np.median(hist)
        scale = max(.001,1.4826*np.median(abs(hist-med)))
        score = min(0,score+np.clip((v-med)/scale,-4,4)+.4)
        if score < -4:
            emit(name+" "+date_t,100*np.expm1(v),100*np.expm1(raw),score)
            score = 0.`],
  141: [`usd = np.c_[column("btcUsd"),column("ethUsd")]
vnd = usd*column("vndPerUsd")[:,None]
def returns(p):
    return p[1:]/p[:-1]-1
x = returns(vnd)
foreign = returns(usd)
shrink = [.4,0.,1.][mode]`,
`for i in range(40,len(x),5):
    cov = np.cov(x[i-40:i].T)
    cov = (1-shrink)*cov+shrink*np.diag(cov.diagonal())
    a = np.linalg.solve(cov,np.ones(2))
    w = np.clip(a/a.sum(),0,1)
    period = slice(i,i+5)
    def compound(r):
        return 100*(np.prod(1+r)-1)
    emit(rows[i+1]["utc"][:10],compound(x[period]@w),compound(x[period].mean(axis=1)),compound(foreign[period]@w))`],
  142: [`from sklearn.mixture import GaussianMixture
a,b = [10000*np.log(column(v+"c")/column(v+"t")) for v in ("k","b")]
common = (a+b)/2
x = np.c_[common,a-b,np.log((column("kcv")+column("ktv"))/(column("bcv")+column("btv")))]
med = np.median(x,axis=0)
mad = np.maximum(1e-6,np.median(abs(x-med),axis=0))
z = np.clip((x-med)/mad,-5,5)`,
`fit = GaussianMixture(n_components=[3,2,4][mode],random_state=8,n_init=4).fit(z)
order = np.argsort(fit.means_[:,0]).argsort()
cluster = order[fit.predict(z)]+1
for i in np.argsort(abs(common[24:]))[::-1][:60]+24:
    emit(rows[i]["utc"],common[i],np.median(common[i-24:i]),cluster[i])`],
  143: [`pairs = groups("symbol")
time = np.array([int(block[-1]["utc"][8:10])-7 for block in pairs.values()])
status = time<22
x = np.array([[np.log(np.mean([float(r["q"]) for r in block[:7]])),
    np.std(np.diff(np.log([float(r["p"]) for r in block[:7]])))] for block in pairs.values()])
assert status.any() and not status.all()
`+survivalRisk,
survivalTree+`

rng = np.random.default_rng(19)
query = x[x[:,0].argsort()[[3,13,24][mode]]]
p = np.mean([grow(rng.integers(len(x),size=len(x)),query) for _ in range(120)],axis=0)
for i,pred,base in zip(grid,p,km(np.arange(len(x)))):
    emit(i,100*pred,100*base,(time>=i).sum())`],
  144: [`from sklearn.ensemble import RandomForestRegressor
dates = [date.fromisoformat(r["utc"][:10]) for r in rows]
price = column("btcAt15h")*column("vndPerUsd")
loss = -100*np.diff(np.log(price))
t = np.arange(15,len(loss))
x = np.array([[loss[i-1],loss[i-15:i].std(),(dates[i+1]-dates[i]).days,int(dates[i+1].weekday()==0)] for i in t])
cut = int(.7*len(t))
model = RandomForestRegressor(n_estimators=90,min_samples_leaf=6,random_state=8)
model.fit(x[:cut],loss[t[:cut]])
leaves = model.apply(x[:cut])
hist = loss[t[:cut]]
order = np.argsort(hist)`,
`q = [.95,.90,.975][mode]
base = np.quantile(hist[x[:cut,2]==1],q)
for i,leaf in zip(t[cut:],model.apply(x[cut:])):
    matches = leaves==leaf
    w = (matches/matches.sum(axis=0)).mean(axis=1)
    j = np.searchsorted(w[order].cumsum(),q)
    emit(str(dates[i+1])+" / "+str((dates[i+1]-dates[i]).days),hist[order[j]],loss[i],base)`],
  145: [`pairs = groups("symbol")
q = np.array([[float(r["q"]) for r in b] for b in pairs.values()])
p = np.array([[float(r["p"]) for r in b] for b in pairs.values()])
change = np.diff(np.log(q),axis=1)
returns = 100*np.diff(np.log(p),axis=1)
market = np.diff(np.log(q.sum(axis=0)))
lag = [2,1,4][mode]`,
`for j,(name,b) in enumerate(pairs.items()):
    t = np.arange(lag,len(market)-1)
    y = returns[j,t+1]
    cut = int(.7*len(t))
    z = np.array([change[j,t-i] for i in range(lag)]).T
    base = np.c_[np.ones(len(t)),market[t],returns[j,t],abs(returns[j,t]),z]
    x = np.c_[base,np.maximum(z,0),np.maximum(z-.5,0),np.maximum(-z-.5,0)]
    def predict(a):
        return a[cut:]@ridge(a[:cut],y[:cut],1.)
    for i,pa,pb in zip(t[cut:],predict(x),predict(base)):
        emit(name+" "+b[i+2]["utc"][:10],pa,returns[j,i+1],pb)`],
  146: [`from sklearn.cluster import KMeans
curves,targets,labels = [],[],[]
for protocol,block in groups("protocol").items():
    q = np.array([float(r["weth"]) for r in block])
    for start in range(0,len(q)-30,30):
        window = q[start:start+30]
        anchor = 1+np.argmin(np.diff(np.log(window[:7])))
        if window[anchor]>=window[anchor-1]:
            continue
        path = window[anchor:anchor+22]/window[anchor-1]
        curves.append(path[:7]-1)
        after = np.flatnonzero(path[7:]>=1)
        targets.append(7+after[0] if len(after) else 22)
        labels.append(block[start+anchor]["utc"][:10]+" "+protocol)
curves,targets = np.array(curves),np.array(targets)
train = np.array([label[:7]<"2024-09" for label in labels])`,
`model = KMeans(n_clusters=[2,3,4][mode],random_state=7,n_init=10).fit(curves[train])
clusters = model.predict(curves)
for i in np.flatnonzero(~train):
    members = train & (clusters==clusters[i])
    emit(labels[i],np.median(targets[members]),targets[i],clusters[i]+1)`],
  147: [`transactions = np.c_[column("btcTx"),column("ethTx")]
prices = np.c_[column("btcUsd"),column("ethUsd")]
x = np.diff(np.log(transactions),axis=0)
vol = abs(np.diff(np.log(prices),axis=0)).mean(axis=1)
cut = int(.7*len(vol))
z = (x-x[:cut].mean(axis=0))/x[:cut].std(axis=0)
weights = np.linalg.svd(z[:cut],full_matrices=False)[2][0]
weights *= np.sign(weights[0])
raw = z@weights
phi = np.corrcoef(raw[1:cut],raw[:cut-1])[0,1]
state,var = 0.,1.
factors = []
for value in raw:
    prior = phi**2*var+1
    gain = prior/(prior+.5)
    state = phi*state+gain*(value-phi*state)
    var = (1-gain)*prior
    factors.append(state)`,
`h = [30,14,60][mode]
for i in range(cut,len(vol),2):
    sl = slice(i-h+1,i+1)
    corr = np.corrcoef(factors[sl],vol[sl])[0,1]
    simple = np.corrcoef(z[sl,0],vol[sl])[0,1]
    emit(rows[i+1]["utc"][:10],corr,simple,factors[i])`],
  148: [`prefix = ["bs","cb","bs"][mode]
available = np.array([column(prefix+s) for s in ("BTC","AAVE","ALGO","LINK","BCH")]).T
missing = 5-available.sum(axis=1)
rate = np.array([.02,.3])
stay = .95 if mode!=2 else .8
transition = np.array([[stay,1-stay],[1-stay,stay]])
prior = np.array([.95,.05])
moves = column(prefix+"Move")`,
`for r,m,v in zip(rows,missing,moves):
    likelihood = rate**m*(1-rate)**(5-m)
    joint = prior*likelihood
    post = joint/joint.sum()
    prior = post@transition
    emit(r["utc"],100*post[1],100*float(m>=2),v)`],
};
