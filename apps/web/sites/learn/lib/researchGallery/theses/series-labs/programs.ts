// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const seriesSklearn = [72,73,74,76,78,79,80,82,83,172,173,174,175,176,177,180,181,183,184];
export const seriesPrograms: Partial<Record<number,[string,string]>> = {
  71: [`p = column("sp")
m = [10,20,40][mode]
paths = np.lib.stride_tricks.sliding_window_view(p,m)
x = paths/np.maximum.accumulate(paths,axis=1)-1
z = (x-x.mean(axis=1,keepdims=True))/np.maximum(x.std(axis=1,keepdims=True),1e-9)
# Last window ending at a local drawdown of at least 2%.
i = np.flatnonzero(x[:,-1]<=-.02)[-1]`,
`profile = np.linalg.norm(z[:i-m-9]-z[i],axis=1)
selected = []
for j in profile.argsort():
    if x[j,-1]>=0 or any(abs(j-k)<m+10 for k in selected):continue
    selected.append(j)
    end = j+m-1
    emit(rows[end]["date"],profile[j],100*x[j,-1],100*(p[end+10]/p[end]-1))
    if len(selected)==8:break`],
  72: [`from sklearn.svm import OneClassSVM
r = np.diff(np.log(np.c_[column("sp"),column("nasdaq")]),axis=0)
gap = r[:,1]-r[:,0]
x = []
for t in range(21,len(r)):
    w = slice(t-21,t)
    x.append([*(r[t]/r[w].std(axis=0)),(gap[t]-gap[w].mean())/gap[w].std()])
x = np.array(x)`,
`n = int(.75*len(x))
svm = OneClassSVM(nu=[.02,.05,.1][mode],gamma="scale").fit(x[:n])
for i,s in enumerate(-svm.decision_function(x[n:]),n):
    emit(rows[i+22]["date"],s,abs(x[i,2]),s>0)
out.sort(key=lambda r:-r[1])`],
  73: [`from sklearn.ensemble import GradientBoostingRegressor
r = 100*np.diff(np.log(column(["brent","wti","brent"][mode])))
v = r*r
h = [1,1,5][mode]
t = np.arange(22,len(v)-h+1)
x = np.array([[1,v[i-1],v[i-5:i].mean(),v[i-22:i].mean()] for i in t])
y = np.array([v[i:i+h].mean() for i in t])
a,b = t+h<=500,t>=500`,
`har = np.maximum(0,x@ridge(x[a],y[a],.01))
tree = GradientBoostingRegressor(loss="huber",max_depth=2,n_estimators=40,random_state=9).fit(x[a,1:],y[a])
pred = np.maximum(0,tree.predict(x[:,1:]))
for i in np.flatnonzero(b):
    emit(rows[t[i]+h]["date"],pred[i],y[i],har[i])`],
  74: [`from scipy.stats import rankdata,t,norm
r = np.diff(np.log(np.c_[column("jpy"),column("krw")]),axis=0)
a = r[:750]
u = np.column_stack([rankdata(c)/(len(a)+1) for c in a.T])
rho = np.corrcoef(norm.ppf(u).T)[0,1]
nu = [4,8,16][mode]
# Conditional t and Gaussian CDFs integrated over the lower tail.`,
`for q in np.arange(.02,.21,.01):
    z = (np.arange(300)+.5)*q/300
    x = t.ppf(z,nu)
    tc = t.cdf((t.ppf(q,nu)-rho*x)*np.sqrt((nu+1)/((nu+x*x)*(1-rho*rho))),nu+1).mean()
    gc = norm.cdf((norm.ppf(q)-rho*norm.ppf(z))/np.sqrt(1-rho*rho)).mean()
    hit = r[750:]<=np.quantile(a,q,axis=0)
    if hit[:,0].sum():emit(str(round(100*q))+"%",100*tc,100*gc,100*hit.all(axis=1).sum()/hit[:,0].sum())`],
  76: [`from sklearn.decomposition import FastICA
n = column("long")
z = np.diff(np.c_[column("short"),column("real"),n-column("real")],axis=0)*100
fit = FastICA(n_components=3,whiten="unit-variance",random_state=8,max_iter=1500,tol=.001).fit(z[:400])
s = fit.transform(z)`,
`# Anchor ordering and sign to the largest aggregate diagonal loading.
order = max(itertools.permutations(range(3)),key=lambda p:sum(abs(fit.mixing_[j,k]) for j,k in enumerate(p)))
k = order[mode]
for i in range(400,len(s)):
    emit(rows[i+1]["date"],s[i,k]*fit.mixing_[mode,k],z[i,mode],s[i,k]*np.sign(fit.mixing_[mode,k]))`],
  77: [`names = list(rows[0])[1:]
x = np.column_stack([column(k) for k in names])
a = x[250:]<np.quantile(x[:250],[.05,.10,.15][mode],axis=0)
count = a.astype(float).T@a
w = count/np.maximum(1,a.sum(axis=0)[:,None]+a.sum(axis=0)-count)
np.fill_diagonal(w,0)
# Weighted modularity with local community updates.`,
`B = w-np.outer(w.sum(1),w.sum(1))/w.sum()
labels = np.arange(len(w))
for _ in range(20):
    old = labels.copy()
    for i in range(len(w)):
        score = lambda k:B[i,(labels==k)&(np.arange(len(w))!=i)].sum()
        k = max(np.unique(labels),key=score)
        if score(k)>score(labels[i])+1e-10:labels[i]=k
    if np.array_equal(old,labels):break
for i,name in enumerate(names):
    emit(name,w.sum(1)[i],np.corrcoef(x[250:].T)[i].sum()-1,labels[i]+1)`],
  78: [`from sklearn.ensemble import IsolationForest
for_fit = np.c_[column("range"),np.log1p(column("volume"))]`,
`for firm,b in groups("firm").items():
    x = for_fit[[r["firm"]==firm for r in rows]]
    fit = IsolationForest(n_estimators=60,contamination=[.02,.05,.10][mode],random_state=10).fit(x[:150])
    for i,s in enumerate(-fit.decision_function(x[150:]),150):
        emit(firm+" "+b[i]["date"],s,100*np.mean(x[i-60:i,0]<=x[i,0]),int(np.expm1(x[i,1])<np.median(np.expm1(x[:150,1]))))
out.sort(key=lambda r:-r[1])`],
  79: [`from sklearn.decomposition import SparsePCA
w = np.array([[.25]*4,[.4,.4,.1,.1],[.1,.1,.4,.4]][mode])
p = np.column_stack([column(k) for k in ["brent","coal","aluminium","copper"]])
r = 100*np.diff(np.log(p),axis=0)
f = SparsePCA(n_components=2,alpha=2,random_state=0,max_iter=150).fit(r[:130]).transform(r)`,
`x = np.c_[np.ones(len(f)-2),f[1:-1],f[:-2]]
y = r@w
pred = x@ridge(x[:128],y[2:130],1)
for i in range(130,len(y)):
    emit(rows[i+1]["month"],pred[i-2],y[i],y[i-12])`],
  80: [`from sklearn.mixture import GaussianMixture
from sklearn.preprocessing import StandardScaler
x = np.column_stack([column(k) for k in ["dealer","asset","leveraged","other","nonreport"]])
train = np.array([r["date"]<"2024-10" for r in rows])
z = StandardScaler().fit(x[train]).transform(x)`,
`model = GaussianMixture(n_components=mode+2,n_init=4,random_state=8).fit(z[train])
for i,p in zip(np.flatnonzero(~train),model.predict_proba(z[~train])):
    peers = train & np.array([r["contract"]==rows[i]["contract"] for r in rows])
    emit(rows[i]["date"]+" "+rows[i]["contract"],100*p.max(),100*np.mean(x[peers,2]<=x[i,2]),1+p.argmax())`],
  81: [`lag = [2,3,5][mode]
y = column("fsi")
x = np.c_[np.ones(len(rows)),np.log(column("vix")),column("spread"),np.log(column("dollar"))]
x[:,1:] = (x[:,1:]-x[:450,1:].mean(0))/x[:450,1:].std(0)
f = x@ridge(x[:450],y[:450],2)
e = y-f
phi = np.clip(e[1:450]@e[:449]/(e[:449]@e[:449]),0,.99)`,
`mu,P = 0.,1.
q = np.var(e[1:450]-phi*e[:449])
for i in range(len(y)-lag):
    mu,P = phi*mu,phi**2*P+q
    gain = P/(P+.1*q)
    mu += gain*(e[i]-mu)
    P *= 1-gain
    if i>=450:
        t = i+lag
        emit(rows[t]["date"],f[t]+phi**lag*mu,y[t],y[i])`],
  82: [`from sklearn.linear_model import QuantileRegressor
q = [.1,.25,.5][mode]
names = list(rows[0])[1:]
def design(r):
    p = np.exp(np.r_[0,np.log1p(r/100).cumsum()])
    # Causal temporal convolutions, absolute activation and pooled outputs.
    filters = [np.ones(5)/5,np.ones(10)/10,np.array([1,-1]),np.array([1,0,0,0,-1])]
    z = np.array([np.convolve(r,k,"full")[:len(r)] for k in filters])
    for i in range(30,len(r)-20,5):
        path = p[i:i+22]
        yield [i,100*(path/np.maximum.accumulate(path)-1).min(),*z[:,i-10:i].mean(1),*abs(z[:,i-10:i]).mean(1)]`,
`for name in names:
    d = np.array(list(design(column(name))))
    a,b = d[:,0]+21<=650,d[:,0]>=650
    model = QuantileRegressor(quantile=q,alpha=.005,solver="highs").fit(d[a,2:],d[a,1])
    pred = model.predict(d[b,2:])
    base = np.quantile(d[a,1],q)
    loss = lambda v:np.mean((d[b,1]-v)*(q-(d[b,1]<v)))
    emit(name,loss(pred),loss(base),100*np.mean(d[b,1]<pred))`],
  83: [`from sklearn.cluster import OPTICS
from sklearn.preprocessing import RobustScaler
r = 100*np.diff(np.log(np.c_[column("gold"),column("sp")]),axis=0)
x = np.array([[*r[i],r[i,0]-r[i,1],r[i-2:i+1,1].sum(),r[i-2:i+1,1].std()] for i in range(2,len(r))])`,
`labels = OPTICS(min_samples=[4,6,8][mode],xi=.05).fit_predict(RobustScaler().fit_transform(x))
for i,g in enumerate(labels):
    if x[i,1]<0:emit(rows[i+3]["month"],x[i,0],x[i,1],g)`],
  84: [`y = column("bei")
r = np.diff(np.c_[np.log(column("oil")),column("short"),column("real")],axis=0)
z = (r-r[:450].mean(axis=0))/r[:450].std(axis=0)
m,P = np.zeros(4),np.eye(4)
m[0] = y[0]`,
`# Local level with drifting regression coefficients; one-step prior forecasts.
for t in range(2,len(y)):
    h = np.r_[1,z[t-2]]
    P += np.diag([[.0001,.0005,.001][mode],.000001,.000001,.000001])
    pred = h@m
    if t>=500:emit(rows[t]["date"],100*pred,100*y[t],100*y[t-1])
    gain = P@h/(.0025+h@P@h)
    m += gain*(y[t]-pred)
    P -= np.outer(gain,h@P)`],
  85: [`names = list(rows[0])[1:]
p = np.cumsum(np.log1p(np.column_stack([column(k) for k in names])/100),axis=0)
n = 135
trials = []
for i,j in itertools.combinations(range(len(names)),2):
    x = np.c_[np.ones(n),p[:n,j]]
    coef = ridge(x,p[:n,i],1e-7)
    e = p[:,i]-coef[0]-coef[1]*p[:,j]
    w = e[:n-1]
    u = np.diff(e[:n])
    b = w@u/(w@w)
    t = b*np.sqrt((w@w)*(n-2)/np.sum((u-b*w)**2))
    trials.append((t,i,j,e))`,
`# Paired residual ADF (no constant); joint permutation null, familywise max statistic.
rng = np.random.default_rng(202)
sim = []
for _ in range(199):
    # Permuting the joint increments preserves contemporaneous correlations.
    a = np.diff(p[:n],axis=0)
    v = np.cumsum(a[rng.permutation(len(a))],axis=0)
    l,r = np.triu_indices(v.shape[1],1)
    x,y = v[:,r],v[:,l]
    x,y = x-x.mean(0),y-y.mean(0)
    z = y-x*(x*y).sum(0)/(x*x).sum(0)
    w,u = z[:-1],np.diff(z,axis=0)
    b = (w*u).sum(0)/(w*w).sum(0)
    sim.append(np.min(b*np.sqrt((len(w)-1)*(w*w).sum(0)/((u-b*w)**2).sum(0))))
for t,i,j,e in sorted(trials)[:[5,10,15][mode]]:
    emit(names[i]+" / "+names[j],np.std(e[n:]),np.std(e[:n]),(1+np.sum(np.asarray(sim)<=t))/200)`],
  169: [`v = np.log(column("vnd"))*10000
# Median filter isolated quotes, then PELT with absolute deviations on slopes.
h = [5,10,20][mode]
f = np.median(np.lib.stride_tricks.sliding_window_view(np.pad(v,2,mode="edge"),5),axis=1)
x = (f[h::h]-f[:-h:h])/h
scale = max(.1,np.median(abs(x-np.median(x))))`,
`pen = 2*np.log(len(x))
F,path,candidates = [-pen],[[]],[0]
for end in range(1,len(x)+1):
    costs = [(F[i]+np.sum(abs(x[i:end]-np.median(x[i:end])))/scale,i) for i in candidates]
    best,start = min(costs)
    F.append(best+pen)
    path.append(path[start]+[start])
    candidates = [i for c,i in costs if c<=F[-1]]+[end]
edges = path[-1]+[len(x)]
for a,b in zip(edges,edges[1:]):
    for i in range(a,b):
        emit(rows[(i+1)*h]["date"],np.median(x[a:b]),x[i],i==a and i>0)`],
  170: [`r = np.diff(np.log(np.column_stack([column(k) for k in ["vnd","jpy","krw","dollarPrev"]])),axis=0)*100
x,y = r[:,-1],r[:,mode]
b = (x[:450]@y[:450])/(x[:450]@x[:450])
noise = np.var(y[:450]-b*x[:450])`,
`beta,P = b,.1
for i in range(450,len(y)):
    P += .001
    gain = P*x[i]/(noise+P*x[i]**2)
    beta += gain*(y[i]-beta*x[i])
    P *= 1-gain*x[i]
    if i%3==0:emit(rows[i+1]["date"],beta,b,np.sqrt(P))`],
  171: [`r = np.diff(np.log(np.c_[column("vnd"),column("brentPrev"),column("dollarPrev")]),axis=0)
d = np.c_[np.ones(len(r)),r[:,2]]
x,y = (r[:,:2]-d@ridge(d,r[:,:2],1e-9)).T
def wave(a,s):
    t = np.arange(-4*s,4*s+1)/s
    k = np.exp(-.5*t*t+6j*t)/np.sqrt(s)
    return np.convolve(a,k,"same")[4*s:-4*s]
def coherence(a,b,s):
    u,v = wave(a,s),wave(b,s)
    c = np.mean(u*v.conj())
    return abs(c)**2/(np.mean(abs(u)**2)*np.mean(abs(v)**2)),np.angle(c)`,
`rng = np.random.default_rng(74)
block = [5,10,20][mode]
a = np.array_split(y,np.arange(block,len(y),block))
for s in [3,5,8,12,16,24,32,48,64]:
    c,phase = coherence(x,y,s)
    null = [coherence(x,np.concatenate([a[i] for i in rng.permutation(len(a))]),s)[0] for _ in range(99)]
    emit(s,c,np.quantile(null,.95),phase)`],
  172: [`from sklearn.linear_model import QuantileRegressor
q = [.5,.75,.9][mode]
y = column("absChange")
g = column("gapDays")
h = column("holiday")
wd = column("weekday")
# Shrink weekday and gap-specific offsets around a common holiday effect.
x = np.c_[g,h,wd[:,None]==np.unique(wd),h[:,None]*(wd[:,None]==np.unique(wd))]`,
`for year in ["2024","2025"]:
    test = np.array([r["date"].startswith(year) for r in rows])
    fit = QuantileRegressor(quantile=q,alpha=.001,solver="highs").fit(x[~test],y[~test])
    for i in np.flatnonzero(test&(h==1)):
        pool = y[(~test)&(abs(g-g[i])<=1)&(h==0)]
        if len(pool):emit(rows[i]["date"],fit.predict(x[i:i+1])[0],y[i],np.quantile(pool,q))`],
  173: [`from sklearn.cluster import DBSCAN
p,c,a = column("prior"),column("close"),column("cash")
plain = c/p-1
total = (c+a)/p-1
assert np.allclose(total-plain,a/p)
median = np.median(total)
z = (total-median)/max(1e-9,1.4826*np.median(abs(total-median)))`,
`labels = DBSCAN(eps=[.25,.5,.75][mode],min_samples=3).fit_predict(z[:,None])
for i,r in enumerate(rows):
    emit(r["firm"]+" "+r["ex"],100*total[i],100*plain[i],labels[i])`],
  174: [`from scipy.optimize import minimize
def garch(r):
    def variance(v):
        w,a,b = v
        h = [np.var(r[:80])]
        for e in r[:-1]:h.append(w+a*e*e+b*h[-1])
        return np.array(h)
    def loss(v):
        h = variance(v)[:200]
        return np.mean(np.log(h)+r[:200]**2/h)
    opt = minimize(loss,[.1,.08,.85],method="L-BFGS-B",bounds=[(.0001,5),(0,.19),(0,.80)])
    return variance(opt.x)`,
`for firm,g in groups("firm").items():
    r = np.array([[float(t[k]) for k in ["overnight","intraday"]] for t in g])
    h = np.array([garch(x) for x in r.T]).T
    z = r/np.sqrt(h)
    base = np.cov(z[:200].T)
    Q = base.copy()
    decay = [.90,.95,.98][mode]
    share = []
    for i in range(200,len(z)):
        Q = .02*base+(1-decay-.02)*np.outer(z[i-1],z[i-1])+decay*Q
        cov = Q[0,1]*np.sqrt(h[i].prod()/(Q[0,0]*Q[1,1]))
        share.append([*h[i],2*cov])
    emit(firm,*np.mean(share,axis=0))`],
  175: [`from sklearn.ensemble import IsolationForest
p = np.diff(np.log(column("index")))*100
r = np.column_stack([column(k) for k in list(rows[0])[2:]])[1:]
disp = np.median(abs(r-np.median(r,axis=1,keepdims=True)),axis=1)
t = np.arange(20,len(p)-5)
x = np.array([[disp[j],abs(p[j]),p[j-20:j].std()] for j in t])`,
`fit = IsolationForest(n_estimators=80,contamination=[.03,.07,.12][mode],random_state=3).fit(x[t<330])
for j,s in zip(t[t>=330],-fit.decision_function(x[t>=330])):
    emit(rows[j+1]["date"],s,np.mean(disp[:330]<disp[j]),p[j+1:j+6].std())
out.sort(key=lambda a:-a[1])`],
  176: [`from sklearn.ensemble import GradientBoostingRegressor
q = [.5,.75,.9][mode]`,
`for firm,g in groups("firm").items():
    r = np.array([float(a["intraday"])+float(a["overnight"]) for a in g])
    v = np.log1p([float(a["value"]) for a in g])
    t = np.arange(20,len(g)-5)
    x = np.array([[r[i-19:i+1].std(),v[i],np.sign(r[i])*v[i]] for i in t])
    y = np.array([r[i+1:i+6].std() for i in t])
    a,b = t+5<245,t>=245
    def loss(k):
        fit = GradientBoostingRegressor(loss="quantile",alpha=q,max_depth=2,n_estimators=35,random_state=9)
        e = y[b]-fit.fit(x[a,:k],y[a]).predict(x[b,:k])
        return np.mean(e*(q-(e<0)))
    emit(firm,loss(3),loss(2),loss(1))`],
  177: [`from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
assert all(r["usDate"]<r["date"] for r in rows)
x = np.c_[column("spPrev"),column("vixPrev")]
x = [x,x[:,:1],x[:,1:]][mode]
y = (column("gap")>0).astype(float)
a = np.array([r["date"]<"2025" for r in rows])
x = StandardScaler().fit(x[a]).transform(x)`,
`model = LogisticRegression(C=.3).fit(x[a],y[a])
for i,p in zip(np.flatnonzero(~a),model.predict_proba(x[~a])):
    emit(rows[i]["date"],100*p[1],100*y[i],100*y[a].mean())`],
  178: [`r = 100*np.diff(np.log(np.column_stack([column(k) for k in list(rows[0])[2:]])),axis=0)
fx = 100*np.diff(np.log(column("vnd")))
local = r.mean(1)
usd = local-fx
h = [5,10,20][mode]
paths = np.lib.stride_tricks.sliding_window_view(fx,h)
x = np.c_[np.ones(len(paths)),paths]
a = int(.7*len(paths))`,
`# Smooth lag coefficients with a first-difference penalty.
delta = np.diff(np.eye(h),axis=0)
P = np.zeros((h+1,h+1))
P[1:,1:] = 5*delta.T@delta+.1*np.eye(h)
fit = x@np.linalg.solve(x[:a].T@x[:a]+P,x[:a].T@local[h-1:h-1+a])
for i in range(a,len(x)):
    j = i+h-1
    emit(rows[j+1]["date"],usd[j],local[j],fit[i])`],
  179: [`venue = ["hose","hnx","hose"][mode]
x = np.c_[column(venue+"Range"),np.log(column(venue+"Value"))]
x = (x-x.mean(0))/x.std(0)
d = ((x[:,None]-x)**2).sum(2)
K = np.exp(-d/(np.median(d)*[1,1,2][mode]))
cs = np.pad(K.cumsum(0).cumsum(1),((1,0),(1,0)))
def score(i,j):
    return (cs[j,j]+cs[i,i]-cs[i,j]-cs[j,i])/(j-i)`,
`n = len(x)
for i in range(40,n-40,2):
    gain = score(0,i)+score(i,n)-score(0,n)
    emit(rows[i]["date"],gain,np.corrcoef(x[i-40:i].T)[0,1],np.corrcoef(x[i:i+40].T)[0,1])`],
  180: [`from scipy.stats import rankdata
p = np.diff(np.log(column("index")))
names = list(rows[0])[2:]
r = np.column_stack([column(k) for k in names])[1:]
u = np.array([rankdata(a)/(len(a)+1) for a in r.T]).T
q = [.1,.15,.2][mode]`,
`# Pair down days with closest unused positive index magnitude.
pos = set(np.flatnonzero(p>0))
a,b = [],[]
for i in np.argsort(p):
    if p[i]>=0 or not pos:break
    j = min(pos,key=lambda k:abs(p[i]+p[k]))
    if abs(p[i]+p[j])<.001:
        pos.remove(j)
        a.append(i)
        b.append(j)
for i,j in itertools.combinations(range(len(names)),2):
    lo = np.mean((u[a,i]<=q)&(u[a,j]<=q))
    hi = np.mean((u[b,i]>=1-q)&(u[b,j]>=1-q))
    emit(names[i]+" / "+names[j],100*lo,100*hi,np.corrcoef(r[:,i],r[:,j])[0,1])`],
  181: [`from sklearn.linear_model import Lasso
fx = column("fx")
names = list(rows[0])[2:]
y = np.array([column(name)-100 for name in names])
# Common and industry-specific lag coefficients, evaluated in the last year.
panel = []
for k,series in enumerate(y):
    for t in range(1,len(series)):
        panel.append([k,t,series[t],series[t-1],fx[t-1],*(fx[t-1]*np.eye(len(y))[k])])
d = np.array(panel)
a = d[:,1]<4`,
`fit = Lasso(alpha=[.1,.5,1][mode],max_iter=20000).fit(d[a,3:],d[a,2])
ar = Lasso(alpha=.1).fit(d[a,3:4],d[a,2])
for row in d[~a]:
    emit(names[int(row[0])],fit.predict(row[None,3:])[0],row[2],ar.predict(row[None,3:4])[0])`],
  182: [`tenor = np.array([1,2,3,5,7,10,15,20,30])
r = np.column_stack([column(k) for k in list(rows[0])[1:]])/100
delta = np.diff(r,axis=0)
w = np.gradient(tenor).astype(float)
w /= w.sum()
center = delta.mean(0)
u,s,v = np.linalg.svd((delta-center)*np.sqrt(w),full_matrices=False)`,
`k = mode+1
fit = center+((u[:,:k]*s[:k])@v[:k])/np.sqrt(w)
for j,t in enumerate(tenor):
    duration = t/(1+r[-2,j])
    emit(str(t)+"Y",100*duration*fit[-1,j],100*duration*delta[-1,j],100*duration*(delta[-1]@w))`],
  183: [`from sklearn.linear_model import QuantileRegressor
q = [.75,.9,.95][mode]
a,b = column("dynamic"),column("fixed")
def design(x):return np.c_[np.log(x[1:-1]),np.diff(np.log(x[:-1]))]`,
`for i in range(220,len(a),3):
    def predict(v):
        x = design(v)
        fit = QuantileRegressor(quantile=q,alpha=.005,solver="highs")
        fit.fit(x[i-182:i-2],np.log(v[i-180:i]))
        return np.exp(fit.predict(x[i-2:i-1])[0])
    emit(rows[i]["date"],predict(a),a[i],predict(b))`],
  184: [`from sklearn.ensemble import GradientBoostingRegressor
q = [.5,.75,.9][mode]
# Independent issuer holdout. Recovery = first two consecutive ranges below 1.5x peers.`,
`for firm,b in groups("firm").items():
    def design(g):
        z = np.array([[float(r["range"]),np.log1p(float(r["volume"])),float(r["peerRange"])] for r in g])
        return np.c_[np.arange(1,len(g)),z[:-1]],z[1:,0]
    other = next(g for name,g in groups("firm").items() if name!=firm)
    x,y = design(other)
    test,target = design(b)
    pred = GradientBoostingRegressor(loss="quantile",alpha=q,max_depth=1,n_estimators=20,random_state=2).fit(x,y).predict(test)
    ok = np.array([float(a["range"])<=1.5*float(a["peerRange"]) for a in b])
    hit = np.flatnonzero(ok[1:]&ok[:-1])+2
    event = hit[0] if len(hit) else len(b)+1
    for i,p in enumerate(pred,2):
        emit(firm+" "+str(i),p,target[i-2],int(i<event))
assert len(out)==58`],
};
