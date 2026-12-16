// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const countrySklearn = [87,88,89,90,91,94,96,97,98,99,100,191,192,193,196,198,199,200];
export const countryPrograms: Partial<Record<number,[string,string]>> = {
  86: [`x = np.array([column(k) for k in ("capital","liquid","npl")]).T
x = (x-x.mean(0))/x.std(0)
k = mode+2
# Euclidean projection of each row onto the probability simplex
def simplex(z):
    u = -np.sort(-z, axis=1)
    t = (u.cumsum(1)-1)/np.arange(1,z.shape[1]+1)
    j = (u > t).sum(1)-1
    return np.maximum(z-t[np.arange(len(z)),j,None],0)
a = np.ones((len(x),k))/k
b = np.eye(len(x))[np.argsort(x[:,0])[np.linspace(0,len(x)-1,k).astype(int)]]`,
`for step in range(350):
    z = b@x
    a = simplex(a-(a@z-x)@z.T/(np.linalg.norm(z)**2+1e-8))
    b = simplex(b-a.T@(a@z-x)@x.T/(np.linalg.norm(a)**2*np.linalg.norm(x)**2+1e-8))
for i,r in enumerate(rows):
    peer = [j for j,s in enumerate(rows) if r["income"]==s["income"] and i!=j]
    if peer:
        emit(r["country"],np.linalg.norm(x[i]-a[i]@b@x),np.linalg.norm(x[i]-x[peer].mean(0)),a[i].max())`],
  87: [`from sklearn.ensemble import GradientBoostingRegressor
q = [.5,.8,.9][mode]
pairs = [(a,b) for g in groups("country").values() for a,b in zip(g,g[1:]) if int(b["year"])==int(a["year"])+1]
x = np.array([[float(a[k]) for k in ("service","short","exports_gdp")] for a,b in pairs])
y = np.array([float(b["service"]) for a,b in pairs])
years = np.array([int(b["year"]) for a,b in pairs])`,
`for t in range(2016,2025):
    tr,te = years<t,years==t
    reg = GradientBoostingRegressor(loss="quantile",alpha=q,n_estimators=65,min_samples_leaf=12,max_depth=2,learning_rate=.06,random_state=42)
    pred = reg.fit(x[tr],y[tr]).predict(x[te])
    def risk(e):
        return np.maximum(q*e,(q-1)*e).mean()
    emit(t,risk(y[te]-pred),risk(y[te]-x[te,0]),100*np.mean(y[te]>pred))`],
  88: [`from sklearn.cluster import SpectralCoclustering
cells = {(r["borrower"],r["lender"],r["quarter"]):float(r["claims_usd_m"]) for r in rows}
dates = sorted(groups("quarter"))
borrowers = sorted(groups("borrower"))
banks = [b for b in sorted(groups("lender")) if all((c,b,t) in cells for c in borrowers for t in dates)]`,
`labels = []
for t in dates:
    claims = np.array([[cells[c,b,t] for b in banks] for c in borrowers])
    shares = claims/claims.sum(1,keepdims=True)
    model = SpectralCoclustering(n_clusters=mode+2,random_state=12,n_init=12).fit(shares)
    labels.append(model.row_labels_)
    concentrations = (shares**2).sum(1)
for j,c in enumerate(borrowers):
    sets = [set(np.where(l==l[j])[0])-{j} for l in labels]
    stability = np.mean([len(a&b)/max(1,len(a|b)) for a,b in zip(sets,sets[1:])])
    emit(c,stability,concentrations[j],labels[-1][j]+1)`],
  89: [`from scipy.cluster.hierarchy import linkage,cut_tree
from scipy.spatial.distance import squareform
series = {c:np.array([[float(r["housing_yoy"]),float(r["credit_gdp"])] for r in g if r["quarter"].endswith("Q4")]) for c,g in groups("country").items()}
series = {c:np.column_stack([x[1:,0],np.diff(x[:,1])]) for c,x in series.items() if len(x)==16}
x = np.array(list(series.values()))
x = (x-x.mean(1,keepdims=True))/x.std(1,keepdims=True)
gamma = [.1,.6,1.5][mode]`,
`def soft(a,b):
    cost = ((a[:,None]-b)**2).sum(2)
    d = np.full((len(a)+1,len(a)+1),np.inf)
    d[0,0] = 0
    for i,j in np.ndindex(cost.shape):
        d[i+1,j+1] = cost[i,j]-gamma*np.logaddexp(np.logaddexp(-d[i,j+1]/gamma,-d[i+1,j]/gamma),-d[i,j]/gamma)
    return d[-1,-1]
own = np.array([soft(a,a) for a in x])
dist = np.zeros((len(x),len(x)))
for i,j in itertools.combinations(range(len(x)),2):
    dist[i,j] = dist[j,i] = max(0,soft(x[i],x[j])-(own[i]+own[j])/2)
cluster = cut_tree(linkage(squareform(dist),method="average"),n_clusters=4).ravel()
for i,c in enumerate(series):
    j = np.argsort(dist[i]+1e9*(np.arange(len(x))==i))[0]
    emit(c+" / "+list(series)[j],dist[i,j],np.sum((x[i]-x[j])**2),cluster[i]+1)`],
  90: [`from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import GradientBoostingClassifier
panel = []
for g in groups("country").values():
    for a,b,c in zip(g,g[1:],g[2:]):
        if int(c["year"])-int(a["year"])==2 and float(b["crisis"])==0:
            panel.append([int(c["year"]),float(b["credit"])-float(a["credit"]),float(b["funding"]),float(c["crisis"])])
year,dc,fund,y = np.array(panel).T
x = np.c_[dc,fund]`,
`for start in (2000,2004,2008,2012,2016):
    tr,te = year<start,(year>=start)&(year<start+4)
    w = [1,3,6][mode]
    model = GradientBoostingClassifier(n_estimators=40,learning_rate=.05,max_depth=2,min_samples_leaf=12,random_state=7)
    p = model.fit(x[tr],y[tr],sample_weight=np.where(y[tr]>0,w,1)).predict_proba(x[te])[:,1]
    p = p/(w-(w-1)*p)
    base = LogisticRegression().fit(x[tr,:1],y[tr]).predict_proba(x[te,:1])[:,1]
    emit(str(start)+"-"+str(int(year[te].max())),np.mean((p-y[te])**2),np.mean((base-y[te])**2),y[te].sum())`],
  91: [`from sklearn.cluster import KMeans
x = np.c_[column("usd_m"),column("eur_m")/column("eur_usd"),column("jpy_m")/column("jpy_usd")]
assert x.min()>0
shares = x/x.sum(1,keepdims=True)
z = np.log(shares)
z -= z.mean(1,keepdims=True)
train = np.array([r["quarter"]<"2024" for r in rows])`,
`model = KMeans(n_clusters=mode+2,random_state=10,n_init=15).fit(z[train])
labels = model.predict(z)
for c in sorted(groups("country")):
    j = [i for i,r in enumerate(rows) if r["country"]==c]
    i = j[-1]
    fit = np.exp(model.cluster_centers_[labels[i]])
    emit(c,100*fit[0]/fit.sum(),100*shares[i,0],np.sum(np.diff(labels[j])!=0))`],
  92: [`panel = []
for c,g in groups("country").items():
    for a,b,d in zip(g,g[1:],g[2:]):
        if int(d["year"])-int(a["year"])!=2: continue
        def gap(s,t):
            return 100*(float(t["interest_lcu"])/float(s["debt_lcu"])-float(t["gdp_lcu"])/float(s["gdp_lcu"])+1)
        panel.append((c,int(d["year"]),gap(a,b),float(b["inflation"]),100*float(b["debt_lcu"])/float(b["gdp_lcu"]),gap(b,d)))
country = np.array([v[0] for v in panel])
year,lag,infl,debt,y = np.array([v[1:] for v in panel]).T`,
`for t in range(2015,2024):
    tr,te = year<t,year==t
    # Gaussian random intercepts: shrink the country offsets, not the shared slopes.
    x = np.c_[np.ones(len(y)),lag,infl,debt,country[:,None]==np.unique(country)]
    p = np.diag([0.]*4+[[1,8,40][mode]]*(x.shape[1]-4))
    beta = np.linalg.solve(x[tr].T@x[tr]+p,x[tr].T@y[tr])
    pred = x[te]@beta
    emit(t,np.mean(abs(pred-y[te])),np.mean(abs(lag[te]-y[te])),np.mean((pred>0)==(y[te]>0)))`],
  93: [`year = [2010,2020,2024][mode]
rows = [r for r in rows if int(r["year"])==year]
x = np.array([column(k)/column("gdp") for k in ("pe_a","pe_l","fdi_a","fdi_l","debt_a","debt_l","reserves")]).T
z = np.arcsinh(x)
dist = ((z[:,None]-z)**2).sum(2)
kernel = np.exp(-dist/np.median(dist[dist>0]))
degree = kernel.sum(1)`,
`values,vectors = np.linalg.eigh(kernel/np.sqrt(np.outer(degree,degree)))
coords = vectors[:,-3:-1]*values[-3:-1]/np.sqrt(degree[:,None])
net = column("net")/column("gdp")
for i,r in enumerate(rows):
    j = (np.linalg.norm(coords-coords[i],axis=1)+1e6*(np.arange(len(x))==i)).argmin()
    k = (abs(net-net[i])+1e6*(np.arange(len(x))==i)).argmin()
    emit(r["country"]+" / "+rows[j]["country"],np.linalg.norm(z[i]-z[j]),np.linalg.norm(z[i]-z[k]),100*abs(net[i]-net[j]))`],
  94: [`from sklearn.ensemble import GradientBoostingClassifier
panel = []
for g in groups("country").values():
    for j in range(6,len(g)):
        if int(g[j]["year"])-int(g[j-6]["year"])!=6: continue
        change = np.diff([float(r["fdi"]) for r in g[j-6:j+1]])
        floor = np.quantile(change[:-1],[.1,.2,.3][mode])
        b = g[j-1]
        panel.append([int(g[j]["year"]),change[-2],float(b["credit"]),float(b["months"]),int(change[-2]<0),int(change[-1]<min(0,floor))])
year,lag,credit,reserve,fall,y = np.array(panel).T
x = np.c_[lag,credit,reserve,fall]`,
`for t in range(2015,2025):
    tr,te = year<t,year==t
    model = GradientBoostingClassifier(max_depth=2,n_estimators=50,min_samples_leaf=16,learning_rate=.05,random_state=5)
    pred = model.fit(x[tr],y[tr]).predict_proba(x[te])[:,1]
    base = np.array([y[tr&(fall==v)].mean() for v in fall[te]])
    emit(t,np.mean((pred-y[te])**2),np.mean((base-y[te])**2),int(y[te].sum()))`],
  95: [`hazard = 1/[12,24,48][mode]
# Gaussian mean of first differences, with variance fixed after a training prefix.
def density(x,m,v):
    return np.exp(-.5*(x-m)**2/v)/np.sqrt(2*np.pi*v)`,
`for c,g in groups("country").items():
    x = np.diff([float(r["dsr"]) for r in g])
    if len(x)!=83: continue
    var = np.var(x[:16])+.01
    prob,mu,prec = np.ones(1),np.zeros(1),np.ones(1)*.25
    scores = []
    for v in x[16:]:
        reset = hazard*density(v,0,5*var)
        stay = (1-hazard)*prob*density(v,mu,var*(1+1/prec))
        prob = np.r_[reset,stay]
        prob /= prob.sum()
        mu = np.r_[v/1.25,(prec*mu+v)/(prec+1)]
        prec = np.r_[1.25,prec+1]
        scores.append(prob[0])
    i = int(np.argmax(scores))
    emit(c+" "+g[17+i]["quarter"],100*scores[i],100*hazard,x[16+i])`],
  96: [`from scipy.cluster.hierarchy import linkage,cut_tree
panel = {c:g for c,g in groups("country").items() if len(g)==20}
x = np.array([[float(r["credit"]) for r in g] for g in panel.values()])
income = np.array([g[0]["income"] for g in panel.values()])
# Trapezoidal quadrature on a common annual grid
weight = np.sqrt(np.r_[.5,np.ones(18),.5]/19)
z = (x-x.mean(0))*weight`,
`u,s,v = np.linalg.svd(z,full_matrices=False)
scores = (u*s)[:,:mode+2]
labels = cut_tree(linkage(scores,method="ward"),n_clusters=4).ravel()
for i,c in enumerate(panel):
    def error(mask):
        return np.linalg.norm((x[i]-x[mask].mean(0))*weight)
    explained = 100*np.sum(scores[i]**2)/np.sum(z[i]**2)
    emit(c+" / "+str(labels[i]+1),error(labels==labels[i]),error(income==income[i]),explained)`],
  97: [`from scipy.cluster.hierarchy import linkage,cut_tree
p = column("domestic_pct")/100
z = np.log(p/(1-p))
entropy = -p*np.log2(p)-(1-p)*np.log2(1-p)`,
`labels = cut_tree(linkage(z[:,None],method="ward"),n_clusters=mode+2).ravel()
for i in np.argsort(p):
    center = np.mean(z[labels==labels[i]])
    emit(rows[i]["country"],100*p[i],100/(1+np.exp(-center)),entropy[i])`],
  98: [`from sklearn.gaussian_process import GaussianProcessRegressor
from sklearn.gaussian_process.kernels import RBF
panel = []
for c,g in groups("country").items():
    for a,b,d in zip(g,g[1:],g[2:]):
        if int(d["year"])-int(a["year"])!=2: continue
        m,n = float(b["months"]),float(d["months"])
        imp = float(b["reserves_usd"])/m
        panel.append([int(d["year"]),m,np.log(float(b["fx"])/float(a["fx"])),np.log(imp),n-m])
year,m,fx,imp,y = np.array(panel).T
x = np.c_[m,fx,imp]`,
`for t in range(2016,2025):
    tr,te = year<t,year==t
    z = (x-x[tr].mean(0))/x[tr].std(0)
    model = GaussianProcessRegressor(RBF([.5,1.5,4.][mode]),alpha=.3,optimizer=None,normalize_y=True)
    pred,sd = model.fit(z[tr],y[tr]).predict(z[te],return_std=True)
    emit(t,abs(pred-y[te]).mean(),abs(y[te]).mean(),sd.mean())`],
  99: [`from scipy.special import ndtri
from scipy.spatial.distance import cdist
panel = {c:g for c,g in groups("country").items() if len(g)==12}
x = np.array([[float(r["npl"]) for r in g] for g in panel.values()])
z = (x-x.mean(1,keepdims=True))/x.std(1,keepdims=True)
means = z.reshape(len(x),[3,4,6][mode],-1).mean(2)
symbol = np.digitize(means,ndtri([.25,.5,.75]))
d = cdist(symbol,symbol,"cityblock")`,
`centers = [int(d.sum(1).argmin())]
for _ in range(3):
    centers.append(int(d[:,centers].min(1).argmax()))
for _ in range(30):
    labels = d[:,centers].argmin(1)
    for j in range(4):
        ix = np.where(labels==j)[0]
        centers[j] = ix[d[np.ix_(ix,ix)].sum(1).argmin()]
for i,c in enumerate(panel):
    j = centers[labels[i]]
    emit(c+" / "+list(panel)[j],d[i,j],np.corrcoef(x[i],x[j])[0,1],x[i,-1])`],
  100: [`from sklearn.linear_model import ElasticNet
panel = []
for c,g in groups("country").items():
    for j in range(3,len(g)):
        if int(g[j]["year"])-int(g[j-3]["year"])!=3: continue
        w = np.array([float(g[j][k]) for k in ("fuel_weight","metal_weight")])/100
        a = np.array([[float(r[k]) for k in ("oil","copper","reer")] for r in g[j-3:j+1]])
        changes = 100*np.diff(np.log(a),axis=0)
        panel.append([c,int(g[j]["year"]),*(changes[:2,:2]@w),changes[1,2],changes[2,2]])
country = np.array([r[0] for r in panel])
year,a,b,lag,y = np.array([r[1:] for r in panel]).T
ind = (country[:,None]==np.unique(country))
x = np.c_[a,b,lag,ind,ind*b[:,None]]`,
`for t in range(2018,2025):
    tr,te = year<t,year==t
    z = (x-x[tr].mean(0))/np.maximum(x[tr].std(0),.01)
    model = ElasticNet(alpha=[.05,.2,.6][mode],l1_ratio=.5,max_iter=8000)
    pred = model.fit(z[tr],y[tr]).predict(z[te])
    emit(t,abs(pred-y[te]).mean(),abs(y[te]).mean(),np.count_nonzero(model.coef_))`],
  185: [`panel = []
for c,g in groups("country").items():
    for a,b,d in zip(g,g[1:],g[2:]):
        if int(d["year"])-int(a["year"])!=2: continue
        past,now = np.diff([float(r["policy"]) for r in (a,b,d)])
        panel.append([c,int(d["year"]),past,now,float(d["lending"])-float(b["lending"])])
country = np.array([r[0] for r in panel])
year,past,now,y = np.array([r[1:] for r in panel]).T
regime = [now>0,year>=2020,now<0][mode]
base = np.c_[np.ones(len(y)),past,now]
x = np.c_[base,regime,past*regime,now*regime]`,
`for t in (2020,2021,2022,2023):
    tr,te = year<t,year==t
    p = x[te]@ridge(x[tr],y[tr],.5)
    b = base[te]@ridge(base[tr],y[tr],.5)
    for tag,flag in [("VNM",country[te]=="VNM"),("ex-VNM",country[te]!="VNM")]:
        emit(str(t)+" "+tag,np.mean(abs(p[flag]-y[te][flag])),np.mean(abs(b[flag]-y[te][flag])),y[te][flag].mean())`],
  186: [`panel = {c:np.array([float(r["policy"]) for r in g]) for c,g in groups("country").items() if len(g)==10}
us = np.array([float(r["us_policy"]) for r in groups("country")["VNM"]])
spread = panel.pop("VNM")-us
changes = np.diff(np.array(list(panel.values())).T,axis=0)
factors = mode+1`,
`for j in range(5,10):
    # Only changes through year j-1 may enter the forecast for j.
    z = changes[:j-1]-changes[:j-1].mean(0)
    _,_,v = np.linalg.svd(z,full_matrices=False)
    scores = z@v[:factors].T
    x = np.c_[np.ones(j-1),spread[1:j],scores]
    pred = x[-1]@ridge(x[:-1],spread[2:j])
    emit(2014+j,pred,spread[j-1],spread[j])`],
  187: [`panel = {c:g for c,g in groups("country").items() if len(g)==12}
names = list(panel)
x = np.array([[float(r["capital"]) for r in g] for g in panel.values()])
i = names.index("VNM")
peer = np.delete(x,i,0)
penalty = [.5,3,15][mode]`,
`for j in range(4,12):
    lag = x[:,:j-1].ravel()
    offsets = np.eye(len(x)).repeat(j-1,0)
    design = np.c_[np.ones(len(lag)),lag,offsets]
    beta = ridge(design,x[:,1:j].ravel(),penalty)
    fit = beta[0]+beta[1]*x[:,j-1]+beta[2:]
    emit(2008+j,fit[i],np.median(peer[:,j]),x[i,j])`],
  188: [`panel = {c:np.array([float(r["roa"]) for r in g]) for c,g in groups("country").items() if len(g)==17}
x = np.array(list(panel.values()))
z = (x-x[:,:4].mean(1,keepdims=True))/np.maximum(x.std(1,keepdims=True),.01)
width = mode+2`,
`# Common break in a vector of standardized country paths
def score(k):
    delta = z[:,:k].mean(1)-z[:,k:].mean(1)
    return k*(17-k)*np.sum(delta**2)/17
split = max(range(4,14),key=score)
for i,c in enumerate(panel):
    pre = x[i,split-width:split]
    def duration(target):
        return next((j for j,v in enumerate(x[i,split:]) if v>=target),17-split)
    emit(c,duration(pre.mean()),duration(pre.max()),2003+split)`],
  190: [`equity,debt = column("equity"),column("debt")
# Retain divestment. Compare the absolute magnitudes of the two signed net flows.
z = np.log(abs(debt)/abs(equity))
share = 100*abs(debt)/(abs(debt)+abs(equity))
window = [4,8,12][mode]`,
`for j in range(2*window,len(z)+1):
    a,b = z[j-2*window:j-window],z[j-window:j]
    score = (b.mean()-a.mean())/np.sqrt((a.var(ddof=1)+b.var(ddof=1))/window)
    emit(rows[j-1]["quarter_end_month"],score,share[j-window:j].mean(),debt[j-1])`],
  191: [`from scipy.cluster.hierarchy import linkage,cut_tree
from scipy.spatial.distance import squareform
panel = {c:g for c,g in groups("country").items() if len(g)==20}
x = np.array([[float(r["short"]) for r in g] for g in panel.values()])
fx = np.log([[float(r["fx"]) for r in g] for g in panel.values()])
dx,df = np.diff(x),np.diff(fx)
if mode==2:
    dx = dx-df*np.sum(df*dx,axis=1,keepdims=True)/np.maximum(np.sum(df**2,axis=1,keepdims=True),1e-8)
band = [1,3,3][mode]`,
`dist = np.zeros((len(x),len(x)))
for i,j in itertools.combinations(range(len(x)),2):
    cost = np.full((20,20),np.inf)
    cost[0,0] = 0
    for u in range(1,20):
        for v in range(max(1,u-band),min(20,u+band+1)):
            cost[u,v] = abs(dx[i,u-1]-dx[j,v-1])+min(cost[u-1,v],cost[u,v-1],cost[u-1,v-1])
    dist[i,j] = dist[j,i] = cost[-1,-1]
labels = cut_tree(linkage(squareform(dist),method="average"),n_clusters=4).ravel()
for i,c in enumerate(panel):
    j = (dist[i]+1e8*(np.arange(len(x))==i)).argmin()
    emit(c+" / "+list(panel)[j],dist[i,j],np.sum(abs(dx[i]-dx[j])),labels[i]+1)`],
  192: [`from sklearn.linear_model import QuantileRegressor
panel = []
for c,g in groups("country").items():
    for a,b,d in zip(g,g[1:],g[2:]):
        if int(d["year"])-int(a["year"])!=2: continue
        debt,exp = np.log([[float(r[k]) for r in (a,b,d)] for k in ("debt_usd","exports_usd")])
        panel.append([c,int(d["year"]),debt[1]-exp[1],debt[1]-debt[0],exp[1]-exp[0],float(b["fuel"]),float(b["metal"]),debt[2]-exp[2]])
country = np.array([r[0] for r in panel])
year,lag,debt,exports,fuel,metal,y = np.array([r[1:] for r in panel]).T
q = [.5,.75,.9][mode]
x = np.c_[lag,debt,exports,fuel,metal,country[:,None]==np.unique(country)]`,
`for t in range(2017,2025):
    tr,te = year<t,year==t
    z = (x-x[tr].mean(0))/np.maximum(x[tr].std(0),.1)
    model = QuantileRegressor(quantile=q,alpha=.012,solver="highs")
    p = model.fit(z[tr],y[tr]).predict(z[te])
    def loss(e):
        return np.maximum(q*e,(q-1)*e).mean()
    emit(t,loss(y[te]-p),loss(y[te]-lag[te]),np.mean(y[te]>p))`],
  193: [`from sklearn.linear_model import QuantileRegressor
x,y = np.log1p(column("branches")),np.log1p(column("accounts"))
year = column("year")
features = np.c_[x,year-2010]`,
`model = QuantileRegressor(quantile=[.7,.85,.95][mode],alpha=.01,solver="highs").fit(features,y)
frontier = np.expm1(model.predict(features))
for c in sorted(groups("country")):
    ix = [i for i,r in enumerate(rows) if r["country"]==c]
    i = ix[-1]
    emit(c+" "+str(int(year[i])),np.expm1(y[i]),frontier[i],np.expm1(x[i]))`],
  194: [`first = 100*column("debt_apr")/column("gdp_apr")
later = 100*column("debt_oct")/column("gdp_oct")
limit = [40,60,80][mode]
train = column("year")<2024
revision = (later-first)[train]`,
`for i in np.where(~train)[0]:
    # Exclude the same country's older revisions when estimating the error distribution.
    others = [r["country"]!=rows[i]["country"] for r in rows if int(r["year"])<2024]
    chance = np.mean(first[i]+revision[others]>=limit)
    emit(rows[i]["country"],100*chance,100*int(first[i]>=limit),later[i]-first[i])`],
  195: [`window = [4,6,8][mode]`,
`for c,g in groups("country").items():
    history = []
    for a,b in zip(g,g[1:]):
        if int(b["year"])-int(a["year"])!=1:
            history = []
            continue
        scale = 100/float(b["gdp"])
        delta = (float(b["net"])-float(a["net"]))*scale
        flow = (float(b["ca"])+float(b["ka"]))*scale
        err = delta-flow
        history.append([delta,flow,err])
    if len(history)>window:
        x = np.array(history[-window-1:-1])[:,2]
        z = (err-np.median(x))/max(1.4826*np.median(abs(x-np.median(x))),.01)
        emit(c+" "+g[-1]["year"],delta,flow,z)`],
  196: [`from scipy.sparse.csgraph import connected_components
from scipy.spatial.distance import cdist
k = [2,4,6][mode]
snapshots = []`,
`for year in range(2012,2020):
    g = [r for r in rows if int(r["year"])==year]
    names = [r["country"] for r in g]
    x = np.log1p([[float(r[key]) for key in ("liquid","loans_deposits")] for r in g])
    z = (x-x.mean(0))/x.std(0)
    d = cdist(z,z)
    order = (d+np.eye(len(g))*1e5).argsort(1)
    edge = np.zeros_like(d,dtype=bool)
    edge[np.arange(len(g))[:,None],order[:,:k]] = True
    _,clusters = connected_components(edge&edge.T,directed=False)
    if "VNM" in names:
        i = names.index("VNM")
        snapshots.append({c:(int(clusters[j]==clusters[i]),d[i,j]) for j,c in enumerate(names)})
for c in sorted(set.union(*(set(s) for s in snapshots))-{"VNM"}):
    data = [s[c] for s in snapshots if c in s]
    emit(c,np.mean([v[0] for v in data]),np.mean([v[1] for v in data]),len(data))`],
  197: [`penalty = [.5,4,20][mode]`,
`for c,g in groups("country").items():
    panel = []
    for a,b,d in zip(g,g[1:],g[2:]):
        if int(d["year"])-int(a["year"])!=2: continue
        change = np.diff([float(r["bank_credit"]) for r in (a,b,d)])
        panel.append([change[0],float(b["fdi"]),change[1],float(d["fdi"])])
    if len(panel)<18: continue
    a = np.array(panel)
    errors = []
    for j in range(12,len(a)):
        mu,sd = a[:j,:2].mean(0),a[:j,:2].std(0)
        x = np.c_[np.ones(j+1),(a[:j+1,:2]-mu)/sd]
        y = (a[:j,2:]-mu)/sd
        # Zero-mean Gaussian prior on slopes after standardization.
        fit = ridge(x[:-1],y,penalty)
        var = x[-1]@fit
        ar = x[-1,:2]@ridge(x[:-1,:2],y[:,0],penalty)
        errors.append(abs(a[j,2]-(np.array([var[0],ar])*sd[0]+mu[0])))
    emit(c,*np.mean(errors,axis=0),len(errors))`],
  198: [`from sklearn.cluster import DBSCAN
points = []
for c,g in groups("country").items():
    if len(g)<6: continue
    years = np.array([float(r["year"]) for r in g])
    slopes = [np.polyfit(years-years[0],np.log([float(r[k]) for r in g]),1)[0]*100 for k in ("credit","accounts","income")]
    points.append([c,*slopes])
x = np.array([r[1:] for r in points])
controls = np.c_[np.ones(len(x)),x[:,2]]
adjusted = x[:,:2]-controls@np.linalg.lstsq(controls,x[:,:2],rcond=None)[0]`,
`z = adjusted/adjusted.std(0)
labels = DBSCAN(eps=[.45,.8,1.25][mode],min_samples=3).fit_predict(z)
objectives = z*[1,-1]
for i,row in enumerate(points):
    dominates = np.all(objectives>=objectives[i],axis=1)&np.any(objectives>objectives[i],axis=1)
    emit(row[0]+(" *" if not dominates.any() else ""),*adjusted[i],labels[i])`],
  199: [`from sklearn.linear_model import ElasticNet
events = np.where(column("change_bp")!=0)[0]
rates = np.c_[column("y2"),column("y10")]*100
h = [0,1,5][mode]
# Changes between the pre-announcement close and the close h sessions later
move = column("change_bp")[events]
y = rates[events+h]-rates[events-1]
controls = np.c_[rates[events-1]-rates[events-6],rates[events-1,1]-rates[events-1,0]]`,
`for j,tenor in enumerate(["2Y","10Y"]):
    for n in range(12,len(events)+1):
        x = np.c_[move[:n],controls[:n]]
        z = (x-x.mean(0))/x.std(0)
        fit = ElasticNet(alpha=.35,l1_ratio=.7).fit(z,y[:n,j])
        simple = np.polyfit(x[:,0],y[:n,j],1)[0]
        emit(tenor+" "+rows[events[n-1]]["date"],25*fit.coef_[0]/x[:,0].std(),25*simple,n)`],
  200: [`from scipy.special import logsumexp
tau = [.3,.7,1.5][mode]
def log_evidence(z):
    # Integrate a Gaussian mean with variance tau squared against unit observation variance.
    return -.5*np.log1p(len(z)*tau**2)+.5*z.sum()**2/(len(z)+1/tau**2)`,
`for c,g in groups("country").items():
    if len(g)!=22: continue
    x = np.array([[float(r[k]) for k in ("life","nonlife")] for r in g])
    if x.min()<=0: continue
    ratio = np.log(x[:,0]/x[:,1])
    z = (ratio-ratio.mean())/max(ratio.std(),.01)
    cuts = list(range(4,len(z)-3))
    scores = np.array([log_evidence(z[:j])+log_evidence(z[j:]) for j in cuts])
    log_bf = logsumexp(scores)-np.log(len(cuts))-log_evidence(z)
    t = cuts[np.argmax(scores)]
    share = 100*x[:,0]/x.sum(1)
    emit(c,100/(1+np.exp(-log_bf)),share[-4:].mean()-share[-8:-4].mean(),1998+t)`],
};
