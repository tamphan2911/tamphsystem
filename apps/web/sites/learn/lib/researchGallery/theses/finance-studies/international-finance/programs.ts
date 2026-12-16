// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const finance5Sklearn: number[] = [];
export const finance5Programs: Partial<Record<number,[string,string]>> = {
  265: [`names = list(rows[0])[2:]
fx = np.diff(np.log(column("vnd")))
h = [1,5,10][mode]`,
`def slope(r,f):
    return np.polyfit(f,r,1)[0]
for name in names:
    p = np.diff(np.log(column(name)))
    ix = len(p)//h*h
    u,v = [a[-ix:].reshape(-1,h).sum(axis=1) for a in (p,fx)]
    cut = len(u)//2
    emit(name,slope(u[:cut],v[:cut]),slope(u[cut:],v[cut:]),np.corrcoef(u,v)[0,1])`],
  266: [`names = list(rows[0])[2:]
fx = np.diff(np.log(column("vnd")))
r = np.mean([100*np.diff(np.log(column(s))) for s in names],axis=0)
h = [60,100,140][mode]`,
`for end in range(h,len(r)+1,20):
    a,b = r[end-h:end],fx[end-h:end]
    emit(rows[end]["date"],a[b>0].mean(),a[b<0].mean(),100*np.mean(b>0))`],
  267: [`gap = abs(column("gap"))
us = column("spPrev")
fear = column("vixPrev")
assert all(r["usDate"]<r["date"] for r in rows)`,
`for end in range(100,len(rows)+1,50):
    g,s,v = (a[end-100:end] for a in (gap,us,fear))
    flag = v>=np.quantile(v,[.7,.8,.9][mode])
    coef = np.linalg.lstsq(np.c_[np.ones(100),abs(s),flag],g,rcond=None)[0][-1]
    emit(rows[end-1]["date"],g[flag].mean(),g[~flag].mean(),coef)`],
  268: [`r = 100*np.diff(np.log(column("vnd")))
h = [10,20,40][mode]
x = []
for i in range(40,len(r)-4,5):
    p = (np.sum(r[i-h:i]>0)+.5)/(h+1)
    entropy = -p*np.log(p)-(1-p)*np.log(1-p)
    x.append((i,r[i-h:i].std(),entropy,r[i:i+5].std()))
x = np.array(x)`,
`for j in range(50,len(x)):
    u = np.c_[np.ones(len(x)),x[:,1:3]]
    loss = lambda z: abs(x[j,3]-z[j]@ridge(z[:j],x[:j,3],.01))
    emit(rows[int(x[j,0])+1]["date"],loss(u),loss(u[:,:2]),x[j,3])`],
  269: [`oil,fx = [np.diff(np.log(column(s))) for s in ("brentPrev","vnd")]
q = [.1,.15,.2][mode]`,
`for j in range(160,len(oil)+1,40):
    a,b = oil[j-160:j],fx[j-160:j]
    high = b>=np.quantile(b,1-q)
    bad = a<=np.quantile(a,q)
    emit(rows[j]["date"],100*high[bad].mean(),100*high[~bad].mean(),bad.sum())`],
  270: [`g = groups("borrower")
periods = sorted(set(r["quarter"] for r in rows))
def coverage(records):
    return set.intersection(*[{r["lender"] for r in records if r["quarter"]==p} for p in periods])`,
`def score(records,p,common):
    c = np.array([float(r["claims_usd_m"]) for r in records if r["lender"] in common and r["quarter"]==p])
    shares = np.sort(c/c.sum())
    return [100*np.sum(shares**2),100*shares[-1],100*shares[-3:].sum()][mode]
for country,records in g.items():
    common = coverage(records)
    assert len(common)>=3
    v = [score(records,p,common) for p in periods]
    emit(country,v[-1],v[0],v[1])`],
  271: [`asean = {"IDN","MYS","THA","PHL","SGP","KHM","LAO","MMR","BRN"}
cols = ["service","short"]`,
`for t,g in sorted(groups("year").items()):
    vn = [r for r in g if r["country"]=="VNM"]
    if not vn:continue
    def score(r):
        a,b = [float(r[k]) for k in cols]
        return [a,b,(a+b)/2][mode]
    peers = [score(r) for r in g if r["country"] in asean]
    if len(peers)<3:continue
    v = score(vn[0])
    emit(t,v,np.median(peers),100*np.mean(np.array(peers)<v))`],
  272: [`asean = {"IDN","MYS","THA","PHL","SGP","KHM","LAO","MMR","BRN"}
h = [2,3,5][mode]`,
`def variability(data,yr):
    d = {int(r["year"]):float(r["fdi"]) for r in data}
    return np.std([d[t] for t in range(yr-h+1,yr+1)]) if all(t in d for t in range(yr-h+1,yr+1)) else None
by = groups("country")
for yr in range(2000+h-1,2025):
    x = variability(by["VNM"],yr)
    peers = [v for c,g in by.items() if c in asean and (v:=variability(g,yr)) is not None]
    if x is not None and len(peers)>=3: emit(yr,x,np.median(peers),len(peers))`],
  273: [`v = sorted(groups("country")["VNM"],key=lambda a:a["year"])
res,months = [np.array([float(r[k]) for r in v]) for k in ("reserves_usd","months")]
h = [1,2,3][mode]`,
`for j in range(h,len(v)):
    actual = 100*np.log(months[j]/months[j-h])
    reserve = 100*np.log(res[j]/res[j-h])
    emit(v[j]["year"],reserve,actual-reserve,actual)`],
  274: [`asean = {"IDN","MYS","THA","PHL","SGP","KHM","LAO","MMR","BRN"}`,
`for t,g in sorted(groups("year").items()):
    def score(r):
        life,non = float(r["life"]),float(r["nonlife"])
        return [life,non,life+non][mode]
    own = next(score(r) for r in g if r["country"]=="VNM")
    peers = [score(r) for r in g if r["country"] in asean]
    emit(t,own,np.median(peers),len(peers))`],
};
