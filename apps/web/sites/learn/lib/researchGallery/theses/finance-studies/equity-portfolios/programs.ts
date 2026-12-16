// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const finance3Sklearn: number[] = [];
export const finance3Programs: Partial<Record<number,[string,string]>> = {
  245: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
target = [10,15,20][mode]`,
`for j in range(60,len(m)-19,20):
    leverage = min(1.,target/(ew[j-60:j].std()*np.sqrt(252)))
    s = ew[j:j+20].std()*np.sqrt(252)
    emit(dates[j],leverage*s,s,leverage)`],
  246: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
tail = [.10,.05,.025][mode]`,
`for j in range(125,len(m)-39,40):
    hit = [ew[i]<np.quantile(ew[i-125:i],tail) for i in range(j,j+40)]
    emit(dates[j],100*np.mean(hit),100*tail,sum(hit))`],
  247: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
step = [2,5,10][mode]
def beta(y,z,h):
    trim = len(y)//h*h
    u,v = (a[-trim:].reshape(-1,h).sum(axis=1) for a in (y,z))
    return np.polyfit(v,u,1)[0]`,
`for k,name in enumerate(names):
    s = x[:,k]
    b = [beta(s[:300],m[:300],h) for h in (1,step)]
    err = [np.mean(abs(s[300:]-p*m[300:])) for p in b]
    emit(name,*b,err[1]-err[0])`],
  248: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
period = [20,60,120][mode]`,
`for j in range(120,len(x)-19,20):
    score = x[j-period:j].sum(axis=0)
    leaders = np.argsort(score)[-4:]
    future = x[j:j+20].sum(axis=0)
    emit(dates[j],future[leaders].mean(),np.mean(future*(score>0)),(score>0).sum())`],
  249: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
period = [40,60,120][mode]`,
`for j in range(120,len(x)-19,20):
    past = x[j-period:j]
    z = np.c_[np.ones(period),m[j-period:j]]
    risk = (past-z@np.linalg.lstsq(z,past,rcond=None)[0]).std(axis=0)
    order = np.argsort(risk)
    r = x[j:j+20].sum(axis=0)
    emit(dates[j],r[order[-4:]].mean(),r[order[:4]].mean(),np.median(risk))`],
  250: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
blend = [0,.25,.6][mode]`,
`for j in range(100,len(x)-19,20):
    s = np.cov(x[j-100:j].T)
    s = (1-blend)*s+blend*np.diag(np.diag(s))
    # Coordinate minimization of half portfolio variance minus sum log weights.
    w = np.ones(len(names))
    for _ in range(50):
        for a in range(len(w)):
            u = s[a]@w-s[a,a]*w[a]
            w[a] = (np.sqrt(u*u+4*s[a,a])-u)/(2*s[a,a])
    assert np.max(abs(w*(s@w)-1))<1e-5
    w /= w.sum()
    block = x[j:j+20]
    emit(dates[j],(block@w).std(),ew[j:j+20].std(),100*w.max())`],
  251: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
cut = [0,-.5,-1][mode]`,
`for j in range(80,len(x)-19,20):
    z = np.minimum(x[j-80:j]-cut,0)
    w = 1/np.maximum(np.sqrt((z*z).mean(axis=0)),.01)
    w /= w.sum()
    def shortfall(r):
        return np.sqrt(np.mean(np.minimum(r-cut,0)**2))
    emit(dates[j],shortfall(x[j:j+20]@w),shortfall(ew[j:j+20]),1/(w@w))`],
  252: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
h = [60,120,240][mode]`,
`for k,name in enumerate(names):
    def draw(v):
        wealth = np.exp(np.cumsum(np.r_[0,v[-h:]])/100)
        loss = 100*(1-wealth/np.maximum.accumulate(wealth))
        return loss.max()
    a = draw(m)
    b = draw(x[:,k])
    wealth = np.exp(np.cumsum(np.r_[0,x[-h:,k]])/100)
    length = max([0]+[len(list(g)) for flag,g in itertools.groupby(wealth<np.maximum.accumulate(wealth)) if flag])
    emit(name,b,a,length)`],
  253: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
h = [2,5,10][mode]`,
`for j in range(0,len(x)-119,20):
    def vr(u):
        return np.var(np.convolve(u,np.ones(h),"valid"))/(h*np.var(u))
    block = x[j:j+120]
    emit(dates[j+119],vr(block[:,:8].mean(axis=1)),vr(block[:,8:].mean(axis=1)),1)`],
  254: [`names = list(rows[0])[2:]
x = np.column_stack([column(k) for k in names])[1:]
m = 100*np.diff(np.log(column("index")))
dates = np.array([r["date"] for r in rows[1:]])
ew = x.mean(axis=1)
window = [100,150,200][mode]`,
`for end in range(window,len(x)+1,20):
    r = x[end-window:end]
    def curve(a):
        market = a.mean(axis=1)
        csad = abs(a-market[:,None]).mean(axis=1)
        z = np.c_[np.ones(len(a)),abs(market),market**2]
        return np.linalg.lstsq(z,csad,rcond=None)[0][-1]
    emit(dates[end-1],curve(r[:,:8]),curve(r[:,8:]),curve(r))`],
};
