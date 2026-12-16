// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const finance2Sklearn: number[] = [];
export const finance2Programs: Partial<Record<number,[string,string]>> = {
  235: [`firm = np.array([r["firm"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
d = 100*(column("shortDebt")+column("longDebt"))/column("assets")
if mode==2: d -= 100*column("cash")/column("assets")`,
`for t in np.unique(year):
    i = year==t
    prior,now = d[a][i],d[b][i]
    target = np.mean(prior) if mode==1 else np.median(prior)
    high = prior>target
    speed = np.polyfit(target-prior,now-prior,1)[0]
    emit(int(t),(prior-now)[high].mean(),(now-prior)[~high].mean(),speed)`],
  236: [`firm = np.array([r["firm"] for r in rows])
dates = np.array([int(r["quarter"][:4])*4+int(r["quarter"][-1])-1 for r in rows])
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]//4
debt = column("shortDebt")+column("longDebt")
x = column("shortDebt")[a]/np.maximum(debt[a],1e-9)
y = 100*column(["cash","profit","sales"][mode])[b]/column("assets")[b]`,
`for t in np.unique(year):
    i = (year==t)&(debt[a]>0)
    cut = x[i]>=.8
    emit(int(t),np.median(y[i][cut]),np.median(y[i][~cut]),i.sum())`],
  237: [`firm = np.array([r["firm"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
x = column("fixedAssets")[a]/column("assets")[a]
y = 100*column("shortDebt")[b]/column("assets")[b]
if mode==1: y -= 100*column("shortDebt")[a]/column("assets")[a]
if mode==2: y -= 100*column("cash")[b]/column("assets")[b]`,
`for t in np.unique(year):
    i = year==t
    high = x[i]>=np.median(x[i])
    emit(int(t),np.mean(y[i][high]),np.mean(y[i][~high]),np.polyfit(x[i],y[i],1)[0])`],
  238: [`firm = np.array([r["firm"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
invest = -100*column("capex")/column("assets")
sector = np.array([r["industry"] for r in rows])`,
`for t in np.unique(year):
    errors = []
    for j in np.where(year==t)[0]:
        i = a[j]
        peers = invest[a[(year==t)&(sector[a]==sector[i])&(a!=i)]]
        if len(peers)<2: continue
        estimate = [peers.mean(),np.median(peers),.5*(peers.mean()+invest[i])][mode]
        errors.append([abs(estimate-invest[b[j]]),abs(invest[i]-invest[b[j]])])
    emit(int(t),*np.mean(errors,axis=0),len(errors))`],
  239: [`firm = np.array([r["firm"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
x = (column("stockDays")+column("customerDays")-column("supplierDays"))[a]
y = 100*column("margin")[b]`,
`for t in np.unique(year):
    i = year==t
    z = np.clip(x[i],*np.quantile(x[i],[(mode+1)*.025,1-(mode+1)*.025]))/100
    u = np.c_[np.ones(len(z)),z]
    def score(m):
        h = m@np.linalg.pinv(m)
        return np.mean(abs((y[i]-h@y[i])/(1-np.diag(h))))
    v = np.c_[u,z*z]
    emit(int(t),score(v),score(u),np.linalg.lstsq(v,y[i],rcond=None)[0][-1])`],
  240: [`firm = np.array([r["firm"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
days = column(["supplierDays","customerDays","stockDays"][mode])
sector = np.array([r["industry"] for r in rows])`,
`for t in np.unique(year):
    diffs = []
    for j in np.where(year==t)[0]:
        i = a[j]
        peers = a[(year==t)&(sector[a]==sector[i])&(a!=i)]
        if len(peers)<3: continue
        target = np.median(days[peers])
        diffs.append([abs(days[i]-target),abs(days[b[j]]-target)])
    x,y = np.array(diffs).T
    emit(int(t),np.median(y),np.median(x),100*np.mean(y<x))`],
  241: [`firm = np.array([r["firm"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
d = column("debtRatio")[a]
p = column("cashPerShare")
v = column("coverage")[a]`,
`for t in np.unique(year):
    i = (year==t)&(v>=[0,2,4][mode])
    if i.sum()<10: continue
    high = d[i]>=np.median(d[i])
    paid = p[b][i]>p[a][i]
    emit(int(t),100*paid[high].mean(),100*paid[~high].mean(),i.sum())`],
  242: [`firm = np.array([r["firm"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
assets = column("assets")
x = 100*column("cfo")[a]/assets[a]
y = -100*column("capex")[b]/assets[a]
debt = column("shortDebt")[a]/assets[a]`,
`for t in np.unique(year):
    i = year==t
    high = debt[i]>=np.quantile(debt[i],[.5,.4,.6][mode])
    u,v = x[i],y[i]
    slopes = [np.polyfit(u[z],v[z],1)[0] for z in (high,~high)]
    emit(int(t),*slopes,i.sum())`],
  243: [`firm = np.array([r["firm"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
cfo = column("cfo")
remove = column("deltaReceivables")+column("deltaInventory")+column("deltaPayables")
z = 100/column("assets")[a]
actual = cfo[b]*z`,
`for t in np.unique(year):
    i = year==t
    adjusted = (cfo[a]-[1,.5,.25][mode]*remove[a])*z
    err = lambda v: abs(actual[i]-v[i]).mean()
    emit(int(t),err(adjusted),err(cfo[a]*z),i.sum())`],
  244: [`firm = np.array([r["firm"] for r in rows])
dates = np.array([int(r["quarter"][:4])*4+int(r["quarter"][-1])-1 for r in rows])
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]//4
cash = column("cash")/column("assets")
ebit = column("ebit")/column("assets")
debt = column("shortDebt")/column("assets")
x = np.c_[np.ones(len(a)),ebit[a],cash[a],debt[a]]
y = (ebit[b]<0).astype(float)`,
`for t in np.unique(year)[2:]:
    train,test = year<t,year==t
    u = x[:,:[2,3,4][mode]]
    prob = np.clip(u[test]@ridge(u[train],y[train],.1),0,1)
    score = lambda p: np.mean((p-y[test])**2)
    emit(int(t),score(prob),score(y[train].mean()),100*y[test].mean())`],
};
