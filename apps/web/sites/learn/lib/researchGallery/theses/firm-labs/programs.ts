// Each pair is shared by the in-browser worker and the two notebook languages.
export const firmPrograms: Partial<Record<number,[string,string]>> = {
  51: [`import numpy as np
raw = np.column_stack([column(c)/column("assets") for c in ["shortDebt","longDebt","equity","cash"]])
train = column("year")<2024
center = np.median(raw[train],axis=0)
scale = np.maximum(np.median(abs(raw[train]-center),axis=0),.01)
x = (raw-center)/scale
def simplex(z):
    u = -np.sort(-z,axis=1)
    v = (u.cumsum(axis=1)-1)/np.arange(1,u.shape[1]+1)
    k = (u>v).sum(axis=1)-1
    return np.maximum(z-v[np.arange(len(z)),k,None],0)
def mix(obs,profiles):
    a = np.ones((len(obs),len(profiles)))/len(profiles)
    for _ in range(80):
        a = simplex(a-(a@profiles-obs)@profiles.T/(np.linalg.norm(profiles)**2+1e-9))
    return a`,
`k = mode+2
sample = x[train]
b = np.eye(len(sample))[np.argsort(np.linalg.norm(sample,axis=1))[-k:]]
for _ in range(25):
    a = mix(sample,b@sample)
    step = a.T@(a@b@sample-sample)@sample.T
    b = simplex(b-step/(np.linalg.norm(a)**2*np.linalg.norm(sample)**2))
w = mix(x,b@sample)
for i in np.flatnonzero(column("year")==2025):
    same = train & np.array([r["industry"]==rows[i]["industry"] for r in rows])
    peers = np.median(x[same],axis=0)
    emit(rows[i]["firm"]+" / A"+str(1+w[i].argmax()),np.linalg.norm(x[i]-w[i]@b@sample),np.linalg.norm(x[i]-peers),100*w[i].max())`],
  52: [`def standard(a):
    return (a-a[:16].mean(axis=0))/np.maximum(a[:16].std(axis=0),1e-8)
paths = {}
for name,g in groups("firm").items():
    if len(g)!=20: continue
    paths[name] = standard(np.array([[float(r["inventory"])/-float(r["cost"]),float(r["receivables"])/float(r["sales"]),float(r["dpo"])] for r in g]))
def dtw(a,b):
    n = len(a)
    cost = np.full((n+1,n+1),np.inf)
    cost[0,0] = 0.
    for i in range(1,n+1):
        for j in range(max(1,i-band),min(n,i+band)+1):
            cost[i,j] = np.sum((a[i-1]-b[j-1])**2)+min(cost[i-1,j],cost[i,j-1],cost[i-1,j-1])
    return np.sqrt(cost[-1,-1]/n)`,
`band = [1,0,1][mode]
k = [3,3,4][mode]
u = list(paths)
dist = np.array([[dtw(paths[a][:16],paths[b][:16]) for b in u] for a in u])
anchors = list(min(itertools.combinations(range(len(u)),k),key=lambda c:dist[:,c].min(axis=1).sum()))
for i,name in enumerate(u):
    med = u[anchors[dist[i,anchors].argmin()]]
    a,b = paths[name],paths[med]
    emit(name+" / "+med,dtw(a[:16],b[:16]),dtw(a[16:],b[16:]),np.corrcoef(a[:16].ravel(),b[:16].ravel())[0,1])`],
  53: [`from sklearn.neighbors import LocalOutlierFactor
a = column("assets")
x = np.c_[column("cash")/a,column("currentLiab")/a,(column("shortDebt")+column("longDebt")-column("cash"))/a,column("profit")/column("sales")]
sector = np.array([r["industry"] for r in rows])
history = np.array([r["quarter"]<"2025" for r in rows])`,
`for industry in np.unique(sector):
    mask = (sector==industry)&history
    test = np.flatnonzero((sector==industry)&~history)
    mid = np.median(x[mask],axis=0)
    scale = np.maximum(.005,1.4826*np.median(abs(x[mask]-mid),axis=0))
    z = (x-mid)/scale
    model = LocalOutlierFactor(n_neighbors=[10,20,30][mode],novelty=True).fit(z[mask])
    for i,s in zip(test,-model.score_samples(z[test])):
        emit(rows[i]["firm"]+" "+rows[i]["quarter"],s,z[i,0],100*x[i,0])
out.sort(key=lambda r:-r[1])`],
  54: [`from scipy.cluster.hierarchy import linkage,cut_tree
from scipy.spatial.distance import pdist
x = np.c_[column("yearOne"),column("yearsTwoToFive"),column("later")]
assert np.allclose(x.sum(axis=1),1,atol=.00001) and x.min()>=0`,
`support = np.array([1,3.5,[7,10,15][mode]])
cdf = np.cumsum(x,axis=1)[:,:-1]*np.diff(support)
tree = linkage(pdist(cdf,metric="cityblock"),method="average")
labels = cut_tree(tree,n_clusters=3).ravel()
for i,r in enumerate(rows):
    costs = abs(cdf[labels==labels[i]]-cdf[i]).sum(axis=1)
    emit(r["firm"]+" "+r["year"],costs.mean(),100*x[i,0],labels[i]+1)`],
  55: [`from sklearn.ensemble import GradientBoostingClassifier
panel = []
for name,block in groups("firm").items():
    if len(block)<3: continue
    for j,(r,s) in enumerate(zip(block,block[1:])):
        if int(s["year"])!=int(r["year"])+1: break
        event = float(s["cashPerShare"])<float(r["cashPerShare"])*[.9,.8,.7][mode]
        panel.append([name,j+1,float(r["coverage"]),float(r["debtRatio"]),int(event),int(s["year"])])
        if event: break
a = np.array([p[1:] for p in panel])
x,y = a[:,:3],a[:,3]
train = a[:,4]<=2021`,
`fit = GradientBoostingClassifier(n_estimators=40,max_depth=1,random_state=9).fit(x[train],y[train])
for i in np.flatnonzero(~train):
    same = train & ((x[:,1]>=2)==(x[i,1]>=2))
    risk = same & (x[:,0]==x[i,0])
    if not risk.any(): continue
    km = np.prod([1-y[same & (x[:,0]==d)].mean() for d in np.unique(x[same,0]) if d<=x[i,0]])
    emit(panel[i][0]+" "+str(panel[i][-1]),100*fit.predict_proba(x[i:i+1])[0,1],100*y[i],100*km)`],
  56: [`from sklearn.mixture import GaussianMixture
x = np.c_[-column("dividends"),-column("equityRepayment")]/column("assets")[:,None]
assert x.min()>=0
z = np.log1p(100*x)
train = column("year")<2023`,
`k = mode+2
fit = GaussianMixture(n_components=k,n_init=5,random_state=14).fit(z[train])
labels = fit.means_.sum(axis=1).argsort().argsort()[fit.predict(z)]
rules = (x[:,0]>0).astype(int)+2*(x[:,1]>0)
trans = np.zeros((k,k))
for i in range(1,len(x)):
    if rows[i]["firm"]==rows[i-1]["firm"] and int(rows[i]["year"])-int(rows[i-1]["year"])==1 and not train[i]:
        trans[labels[i-1],labels[i]] += 1
for i in range(k):
    for j in range(k):
        if trans[i].sum()>0:
            emit(str(i+1)+" → "+str(j+1),100*trans[i,j]/trans[i].sum(),trans[i,j],trans[i].sum())`],
  57: [`from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
panel = []
for name,b in groups("firm").items():
    for a,r,s in zip(b,b[1:],b[2:]):
        if int(s["year"])-int(a["year"])!=2 or float(r["capex"])>=0: continue
        ratio = lambda row,k:float(row[k])/float(row["assets"])
        use = lambda row:float(row["sales"])/float(row["fixedAssets"])
        y = float(s["capex"])/float(r["capex"])<[.8,.7,.6][mode]
        panel.append([name,s["year"],int(y),ratio(r,"shortDebt"),use(r)/use(a)-1,ratio(r,"cash"),-ratio(r,"capex")])
x = np.array([p[3:] for p in panel])
y = np.array([p[2] for p in panel])
year = np.array([int(p[1]) for p in panel])
train,cal,test = year<=2021,(year==2022)|(year==2023),year>=2024
x = StandardScaler().fit(x[train]).transform(x)`,
`logit = LogisticRegression().fit(x[train],y[train])
rf = RandomForestClassifier(n_estimators=60,min_samples_leaf=5,random_state=6).fit(x[train],y[train])
p = rf.predict_proba(x)[:,1:2]
calibrator = LogisticRegression().fit(p[cal],y[cal])
for i,prob,base in zip(np.flatnonzero(test),calibrator.predict_proba(p[test]),logit.predict_proba(x[test])):
    emit(panel[i][0]+" "+panel[i][1],100*prob[1],100*base[1],y[i])`],
  58: [`from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import RobustScaler
from sklearn.model_selection import StratifiedKFold
x = np.c_[column("roa"),column("debt"),column("wc"),column("liquidity"),column("ebit"),column("sales")]
y = column("event")
# With one uncensored interval, log-rank splits reduce to testing a binary event.
# A leaf's Kaplan-Meier failure probability is its observed event fraction.`,
`for i,(a,b) in enumerate(StratifiedKFold(5,shuffle=True,random_state=23).split(x,y)):
    z = RobustScaler().fit(x[a]).transform(x)
    logit = LogisticRegression(max_iter=1000).fit(np.clip(z[a],-6,6),y[a])
    forest = RandomForestClassifier(n_estimators=80,min_samples_leaf=[8,16,32][mode],random_state=10).fit(x[a],y[a])
    for model,w in [(logit,np.clip(z[b],-6,6)),(forest,x[b])]:
        p = model.predict_proba(w)[:,1]
        high = np.argsort(-p)[:int(np.ceil(len(b)/10))]
        emit(str(i+1)+" / "+("RF" if model is forest else "LR"),100*y[b][high].mean(),100*y[b].mean(),np.mean((y[b]-p)**2))`],
  59: [`from sklearn.cluster import SpectralClustering
from sklearn.preprocessing import RobustScaler
industry = np.array([r["industry"] for r in rows])
days = column("supplierDays")
x = np.c_[days,column("inventoryDays"),column("debtRatio"),column("logAssets"),column("salesGrowth")]
med = np.array([np.median(x[industry==s],axis=0) for s in industry])
z = np.clip(RobustScaler().fit_transform(x-med),-4,4)`,
`labels = SpectralClustering(n_clusters=mode+2,affinity="rbf",gamma=.25,random_state=11,assign_labels="kmeans").fit_predict(z)
for i,r in enumerate(rows):
    emit(r["firm"]+" "+industry[i],days[i],med[i,0],labels[i]+1)
out.sort(key=lambda r:r[3])`],
  60: [`import re
from sklearn.linear_model import LogisticRegression
# Attention over token positions. Numeric tokens share a representation.
# No customer names, numeric magnitudes or issuer codes in the learned head.
def contextual(line):
    tokens = ["#" if "%" in w else w.lower() for w in line.split()]
    j = tokens.index("#")
    z = np.array([[w=="customer",w=="threshold",w=="share",w=="revenue",w=="direct"] for w in tokens],float)
    scores = z@np.array([2,2,2,1,1])-abs(np.arange(len(tokens))-j)/4
    a = np.exp(scores)
    return a@z/a.sum()
x = np.array([contextual(r["line"]) for r in rows])
y = column("type")`,
`for issuer in groups("issuer"):
    valid = np.array([r["issuer"]==issuer for r in rows])
    tag = LogisticRegression(C=[10,1,100][mode],class_weight="balanced").fit(x[~valid],y[~valid])
    for i,p in zip(np.flatnonzero(valid),tag.predict_proba(x[valid])[:,1]):
        span = re.search(r"([0-9.]+)%",rows[i]["line"])
        value = float(span[1])
        emit(rows[i]["line"],value*(p>=.5),value*y[i],p)`],
  61: [`paths,details = [],[]
for name,b in groups("firm").items():
    if len(b)!=10: continue
    taxes = np.array([-float(r["cashTax"]) for r in b])
    income = np.array([float(r["pretax"]) for r in b])
    if any(income[i:i+5].sum()<=0 for i in range(6)):continue
    paths.append([100*taxes[i:i+5].sum()/income[i:i+5].sum() for i in range(6)])
    details.append((name,(income[-5:]<0).sum()))
x = np.array(paths)
center = np.median(x,axis=0)
y = x-center`,
`# Principal component pursuit with singular-value and elementwise shrinkage.
penalty = [1,.75,1.25][mode]/np.sqrt(max(y.shape))
mu = 1.25/np.linalg.norm(y,2)
sparse,dual = np.zeros_like(y),np.zeros_like(y)
for _ in range(200):
    u,s,v = np.linalg.svd(y-sparse+dual/mu,full_matrices=False)
    low = (u*np.maximum(s-1/mu,0))@v
    z = y-low+dual/mu
    sparse = np.sign(z)*np.maximum(abs(z)-penalty/mu,0)
    dual += mu*(y-low-sparse)
    mu *= 1.08
    if np.linalg.norm(y-low-sparse)<1e-6:break
for i,(name,losses) in enumerate(details):
    emit(name,x[i,-1],center[-1]+low[i,-1],np.mean(x[:,-1]<=x[i,-1])*100)`],
  62: [`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import re
records = []
for r in rows:
    for snippet in r["clause"].split(" ; "):
        v = float(re.search(r"[0-9.]+",snippet)[0])
        target = int(v==float(r["leverage"]))
        assert target or v==float(r["coverage"])
        records.append((r["issuer"],r["period"],re.sub(r"[0-9.]+","",snippet),v,target))
text = [p[2] for p in records]
y = np.array([p[4] for p in records])`,
`for issuer in groups("issuer"):
    train = np.array([r[0]!=issuer for r in records])
    vec = TfidfVectorizer(ngram_range=(1,[1,2,3][mode])).fit([s for s,b in zip(text,train) if b])
    x = vec.transform(text)
    head = LogisticRegression(C=10).fit(x[train],y[train])
    for i in np.flatnonzero(~train):
        if not x[i].nnz:continue
        pred = head.predict_proba(x[i])[0,1]
        r = records[i]
        emit(issuer+" "+r[1]+" / "+("L" if pred>=.5 else "IC"),r[3],y[i],pred)`],
  63: [`from sklearn.ensemble import RandomForestRegressor
v = column("available")
x = np.c_[v[1:-1],np.diff(v[:-1])]
y = v[2:]`,
`q = [.25,.5,.75][mode]
for i in range(3,len(y)):
    forest = RandomForestRegressor(n_estimators=80,max_features=1,bootstrap=True,random_state=18).fit(x[:i],y[:i])
    leaves = forest.apply(x[:i+1])
    same = leaves[:-1]==leaves[-1]
    counts = np.array([np.bincount(s,minlength=i) for s in forest.estimators_samples_]).T*same
    weights = (counts/counts.sum(axis=0)).mean(axis=1)
    order = np.argsort(y[:i])
    k = np.searchsorted(np.cumsum(weights[order]),q)
    emit(rows[i+2]["quarter"],y[order[k]],y[i],x[i,0])`],
  64: [`name = ["HPG","FPT","VNM","HAH","MWG","NKG"][mode]
b = groups("firm")[name]
y = np.array([100*float(r["operating"])/float(r["sales"]) for r in b])
assert len(y)==28
# Seasonal differences remove fixed quarter effects before segmenting.
v = y[4:]-y[:-4]
sigma = max(.1,1.4826*np.median(abs(v-np.median(v))))
cost = lambda a: np.sum(abs(a-np.median(a)))/sigma`,
`penalty = np.log(len(v))
opt = [-penalty]
path,candidates = [[]],[0]
for end in range(1,len(v)+1):
    trials = [(opt[s]+cost(v[s:end]),s) for s in candidates]
    best,start = min(trials)
    opt.append(best+penalty)
    path.append(path[start]+[start])
    candidates = [s for c,s in trials if c<=opt[-1]]+[end]
breaks = path[-1]+[len(v)]
for left,right in zip(breaks,breaks[1:]):
    for i in range(left,right):
        emit(b[i+4]["quarter"],np.median(v[left:right]),v[i],int(i==left and i>0))`],
  65: [`from sklearn.preprocessing import SplineTransformer
events = []
for name,b in groups("firm").items():
    for a,r,s in zip(b,b[1:],b[2:]):
        if int(s["year"])-int(a["year"])==2:
            size = float(r["assets"])
            events.append([name,s["industry"],int(s["year"]),-100*float(s["capex"])/size,
                np.log(size),float(r["cash"])/size,float(r["sales"])/float(a["sales"])-1,-float(r["capex"])/size])
x = np.array([p[4:] for p in events])
y = np.array([p[3] for p in events])
year = np.array([p[2] for p in events])
train,cal,test = year<=2021,(year>=2022)&(year<=2023),year>=2024
bt = SplineTransformer(n_knots=4,degree=2,include_bias=False).fit(x[train])
basis = np.c_[np.ones(len(x)),bt.transform(x)]`,
`fit = basis@ridge(basis[train],y[train],1)
alpha = [.2,.1,.05][mode]
k = min(cal.sum(),math.ceil((cal.sum()+1)*(1-alpha)))
radius = np.sort(abs(y-fit)[cal])[k-1]
for i in np.flatnonzero(test):
    emit(events[i][0]+" "+str(year[i]),fit[i],y[i],radius)`],
  66: [`from sklearn.decomposition import NMF
x = np.column_stack([column(c) for c in ["productivity","cloud","personal"]])/column("total")[:,None]
assert np.allclose(x.sum(axis=1),1)`,
`k = mode+1
fit = NMF(n_components=k,init="random" if k==1 else "nndsvda",random_state=8,max_iter=5000,tol=.001)
fit.fit(x[:6])
weights = fit.transform(x)
estimated = weights@fit.components_
for r,a,b in zip(rows,x,estimated):
    emit(r["year"],100*b[1],100*a[1],np.sum(a**2))`],
  67: [`from sklearn.ensemble import HistGradientBoostingRegressor
s = column("revenue")
ratio = 100*column("rd")/s
x = np.c_[ratio[1:-1],np.diff(s[:-1])/s[:-2]]
y = ratio[2:]`,
`for j in range(5,len(y)):
    fit = HistGradientBoostingRegressor(max_iter=[20,40,80][mode],monotonic_cst=[1,0],max_leaf_nodes=3,min_samples_leaf=2,random_state=13)
    pred = fit.fit(x[:j],y[:j]).predict(x[j:j+1])[0]
    a = np.c_[np.ones(len(x)),x[:,0]]
    emit(rows[j+2]["year"],pred,y[j],a[j]@ridge(a[:j],y[:j],.001))`],
  68: [`from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
panel = []
for name,b in groups("firm").items():
    for r,s in zip(b,b[1:]):
        if int(s["year"])-int(r["year"])!=1:continue
        a = float(r["assets"])
        net = (float(s["proceeds"])+float(s["repayments"]))/a
        panel.append((name,s["year"],net,(-float(r["capex"])-float(r["cfo"]))/a,
            float(r["cash"])/a,float(r["shortDebt"])/a,(float(r["proceeds"])+float(r["repayments"]))/a))
x = np.array([p[3:] for p in panel])
t = np.array([int(p[1]) for p in panel])
y = np.digitize([p[2] for p in panel],[-.01,.01])-1
train = t<=2022
x = StandardScaler().fit(x[train]).transform(x)`,
`logit = LogisticRegression(class_weight="balanced",max_iter=300).fit(x[train],y[train])
p = logit.predict_proba(x[~train])
# Frozen 22-tree CatBoost fit, balanced classes, depth 3, seed 15, through FY2022.
trees = [[[[2,-1.168665885925293],[0,0.6070183515548706],[1,-0.9452557563781738]],[-0.30668257195277066,0.6133651439055415,-0.30668257195277077,0.004307572018767048,-0.028537612953236962,0.0242300409344701,0,0,0,0.09559955828640174,-0.2147280388903246,0.11912848060392292,-0.16459928032144916,0.43069062413082604,-0.2660913438093764,0.105226823038386,-0.1581723741961204,0.052945551157735714,-0.17540215090890368,0.24101203670013807,-0.06560988579123435,0.0077554510599523434,-0.22448469415126923,0.21672924309131708]],[[[0,0.31170445680618286],[1,-0.5390264391899109],[3,-0.4022228717803955]],[0.06751120038168075,-0.08993578509725976,0.022424584715579458,0,0,0,0.31735686680333064,-0.3687699426260004,0.05141307582266862,0.045548700326931355,-0.057962934904089984,0.012414234577158597,-0.07822933852481904,0.21553592676299946,-0.1373065882381799,-0.03976922988103732,-0.14280092366498104,0.1825701535460185,-0.13047050599814294,0.2627154092521198,-0.13224490325397595,0.056872344946048016,-0.20489193491895763,0.14801958997290904]],[[[2,1.052210807800293],[0,-0.5158624053001404],[3,0.765256404876709]],[-0.03996613933369593,0.06522641069486862,-0.02526027136117186,0.09097733304336623,-0.12656039811379682,0.035583065070430624,-0.01740516253027722,0.06091670289841267,-0.043511540368135676,0.0965124761080058,-0.26177068254024183,0.16525820643223596,-0.035467333130149645,-0.039991860164312845,0.0754591932944625,0,0,0,-0.02614112322937727,-0.28407372704602213,0.310214850275399,0.2566206678340883,-0.05212192383087739,-0.20449874400321125]],[[[2,2.2742128372192383],[1,4.020457744598389],[2,-1.055478811264038]],[-0.0921173730098138,0.21605287319140795,-0.123935500181592,0,0,0,-0.008747438916652297,0.021283703454845395,-0.012536264538193025,0,0,0,0.06596742950579537,-0.14330366295776786,0.07733623345197249,-0.055111374519704125,0.1847004587820146,-0.12958908426231056,0,0,0,0,0,0]],[[[0,0.5263009667396545],[0,0.9549244046211243],[0,-0.20826812088489532]],[0.010072218184848103,0.02104048248900607,-0.031112700673855076,0,0,0,0,0,0,0,0,0,0.017246839512728693,-0.016511795781351698,-0.0007350437313771553,-0.08817557050599412,0.16938310824610778,-0.08120753774011392,0,0,0,0.08624350361183951,-0.2762164143739274,0.18997291076208764]],[[[2,1.2212533950805664],[2,2.332139015197754],[3,-0.09764791280031204]],[0.08915504595590877,-0.08174856847161381,-0.007406477484294078,0.012604155582586742,-0.15343484699562834,0.14083069141304155,0,0,0,0,0,0,-0.1031498904525331,0.07818953774629642,0.024960352706237348,0.243518381223941,-0.16541852828374182,-0.07809985294019921,0,0,0,-0.09325143916998571,0.1736866194294559,-0.08043518025947023]],[[[0,1.1272916793823242],[2,-0.7097184658050537],[3,0.23426489531993866]],[0.021178611047098103,0.06730301193913167,-0.08848162298622919,-0.0318221474341237,-0.024240182223071574,0.056062329657195265,-0.01826238579779155,-0.0512147891576691,0.0694771749554609,0,0,0,0.05223728387255764,-0.007687966105987314,-0.04454931776657038,0.13269865874582643,-0.12137784096050921,-0.011320817785317225,0.009924759431757206,0.011718298318224065,-0.021643057749981376,0.036840332082090185,-0.1722953627832922,0.13545503070120202]],[[[0,-0.011889120563864708],[1,-0.8490121364593506],[3,-0.20505668222904205]],[-0.11176308573684844,0.05685267571471449,0.05491041002213402,0,0,0,0.0687121680146244,-0.03318212795303265,-0.03553004006159225,0.11030666847402008,-0.210534828134045,0.10022815966002488,-0.12953379686771627,0.08163225830080804,0.047901538566908285,0.06965536061696832,-0.04119714653540308,-0.02845821408156489,-0.03965417715147144,0.07418943116093091,-0.03453525400945963,-0.013589208791364315,-0.025263759039011124,0.03885296783037513]],[[[1,-0.995978832244873],[2,-1.0043444633483887],[1,0.7801353931427002]],[-0.1279982914036311,0.24675999428224768,-0.1187617028786164,0.006500014964259314,-0.05881397434987924,0.052313959385620376,-0.022899175099160864,-0.06695134286839353,0.08985051796755437,0.022834645016277945,-0.01784169205856053,-0.0049929529577170725,0,0,0,0.001992287705110249,0.08109205526299536,-0.0830843429681057,0,0,0,0.01357435403758809,-0.2405837413043125,0.22700938726672418]],[[[3,-1.1054306030273438],[0,-1.2658228874206543],[3,-0.1350359320640564]],[-0.011670972926371401,-0.14128570219097356,0.15295667511734495,0.02339945688142139,-0.03654836973135403,0.013148912849932541,-0.014867850198261413,0.048242280305573,-0.0333744301073117,0.06640090653005196,-0.09727972134303696,0.03087881481298485,0,0,0,-0.17752546647197656,0.28038707424592685,-0.10286160777395052,0,0,0,-0.008770167454484506,0.009486864301834225,-0.0007166968473497684]],[[[0,-0.3485821485519409],[3,-0.8991489410400391],[1,-0.05515645444393158]],[0.043807717165299416,-0.059698711222151764,0.015890994056852445,0.07092847502545942,-0.0848336164490039,0.013905141423544494,-0.03529385476825882,-0.01953821318781233,0.054832067956071165,-0.01094560815216327,0.07142137789002771,-0.060475769737865115,0.0710587335382333,-0.16625008068154878,0.09519134714331534,-0.0006158653626907492,-0.02179675644668335,0.022412621809374103,-0.11829916632977786,0.08103661052225428,0.037262555807523336,0.05470874448140202,-0.09080436931446947,0.03609562483306735]],[[[2,0.7915619611740112],[3,1.0273295640945435],[1,-0.47030913829803467]],[-0.047137613682833694,0.09245222712471224,-0.0453146134418788,0.11790622611296848,-0.25402046889662633,0.13611424278365783,-0.0468675801783476,-0.07553839922667832,0.12240597940502602,-0.011703294043712759,0.15264057326252867,-0.140937279218816,-0.012618317687186588,0.021292580041695652,-0.008674262354509094,0.08747077325841496,-0.18064327093357968,0.09317249767516483,-0.028093635820128693,-0.11095873425659407,0.1390523700767228,0.16719502509163467,-0.1007518063011947,-0.06644321879043992]],[[[1,4.847825050354004],[0,0.41607701778411865],[2,-0.706283450126648]],[0.05359152460942016,0.00501743955899137,-0.05860896416841175,0.10632582544774408,-0.08752012213871725,-0.01880570330902679,0.0017488650165156166,-0.02810923910758859,0.026360374091073068,0,0,0,-0.01759239320996974,0.022025124102881197,-0.004432730892911716,0,0,0,-0.000993318712128189,-0.09043142786806932,0.09142474658019711,0,0,0]],[[[3,-1.2918710708618164],[0,-1.4518115520477295],[1,-0.6849183440208435]],[0.021831444339712416,-0.028649404336063392,0.006817959996350942,0.09827601385856634,-0.0943569565144784,-0.0039190573440879605,-0.058780479635999736,0.12630294886938007,-0.0675224692333804,0.04616788734121093,-0.14260861393940139,0.09644072659819061,-0.007217320366452897,-0.0673903825518268,0.0746077029182797,-0.1629122078285308,0.30944372014677113,-0.1465315123182402,-0.13821025294614317,-0.06986191073249576,0.208072163678639,0.029441418257409768,-0.010137591309963693,-0.01930382694744601]],[[[0,0.25975096225738525],[2,0.7441896200180054],[3,0.25878357887268066]],[-0.00042398089934985437,0.03755440246695821,-0.03713042156760851,-0.041306698188569094,-0.08408977029206535,0.1253964684806342,0.10724206645320665,-0.17681234903938203,0.06957028258617542,-0.15593657516496076,-0.06473843361072662,0.22067500877568727,-0.06401708424511443,0.047583305486725534,0.01643377875838895,-0.044887797354600904,0.028684296807826484,0.016203500546774385,0.008177554230386255,-0.12143172921579062,0.1132541749854044,0.12518256844531975,-0.02402118018454253,-0.1011613882607773]],[[[2,-0.3990834057331085],[0,-1.0604625940322876],[0,-0.7931660413742065]],[-0.07751916171191053,0.075831591198032,0.0016875705138786597,0.047074065215993936,-0.16866238296149705,0.12158831774550309,0.26882277145375644,-0.3493102780102253,0.0804875065564688,0.15812277367269503,-0.20456505514534132,0.04644228147264614,0,0,0,0,0,0,0.016336256604679033,-0.06313849026062765,0.04680223365594887,-0.07626785824379112,0.1292214560482504,-0.05295359780445904]],[[[3,0.4472198486328125],[3,0.5489519834518433],[3,0.7077971696853638]],[-0.0179597063582941,-0.01248043682216697,0.030440143180461145,0.25313466663961204,-0.20967529334680463,-0.04345937329280757,0,0,0,-0.1563508714869143,0.167753101460487,-0.011402229973572865,0,0,0,0,0,0,0,0,0,0.07269851696043925,-0.06750274176777203,-0.005195775192667014]],[[[2,-1.200544834136963],[0,0.0003236429765820503],[0,-0.3974796533584595]],[-0.0010648926279799595,-0.020538973757296658,0.021603866385276508,-0.006587481739003413,-0.05908969804189265,0.06567717978089622,0,0,0,0,0,0,0.11748430960741944,-0.07803828358962328,-0.03944602601779624,-0.026878076789998998,0.12237127957498031,-0.09549320278498118,-0.22036470455021898,0.3122392688818071,-0.09187456433158799,0.10267620112376742,-0.1634297135823196,0.06075351245855272]],[[[3,-1.354156255722046],[1,-0.7782630920410156],[1,-0.537259578704834]],[-0.05753969662780393,0.15849703170866183,-0.10095733508085789,0.10981162358829376,-0.14368805329846626,0.033876429710172476,0.05221888309197189,-0.07742752767787849,0.025208644585906635,-0.20372876773762041,0.23917685063648395,-0.03544808289886315,0,0,0,0,0,0,-0.062075126804381354,-0.06367276192673323,0.12574788873111456,0.05090660172978262,-0.05155099455865587,0.0006443928288732837]],[[[0,0.4501999020576477],[3,0.6389119625091553],[3,1.1238858699798584]],[0.025286215603239653,-0.017233351387980534,-0.008052864215258597,-0.10058635857881089,-0.056606319264814436,0.15719267784362523,-0.07834459191396842,0.2241832045696881,-0.14583861265571968,0.09461840724663444,-0.017654957087421857,-0.07696345015921274,0,0,0,0,0,0,0.0627760967392248,-0.0897206748734789,0.0269445781342541,-0.12023289862300163,0.08165193575707183,0.038580962865929797]],[[[2,0.6164757609367371],[3,0.4472198486328125],[1,0.042047254741191864]],[0.016763364633502153,0.044068368924752264,-0.06083173355825478,0.061882944183868485,-0.2043429396994826,0.14245999551561409,0.16771332791339275,-0.04389819669034656,-0.12381513122304595,-0.05727555376879216,0.0715022425735051,-0.014226688804712905,-0.04593769630057782,0.032640935430197436,0.013296760870380378,-0.04706071800944979,-0.08271579359488555,0.12977651160433534,-0.12743392857472025,0.0016977544793316483,0.1257361740953886,0.10700579978785531,-0.13647445898720226,0.029468659199346978]],[[[2,1.0089411735534668],[2,0.6164757609367371],[2,0.13891300559043884]],[0.0021952433584248514,-0.0426853511668987,0.04049010780847406,0,0,0,0,0,0,0,0,0,-0.02272768215993204,0.1959667031563712,-0.17323902099643923,0,0,0,-0.11489705865639405,-0.10670316408545578,0.22160022274184968,0.12086553026907987,-0.06034036151200492,-0.06052516875707491]]]
logits = np.zeros_like(p)
for splits,leaves in trees:
    index = sum((x[~train,j].astype('float32')>np.float32(c)).astype(int)<<k for k,(j,c) in enumerate(splits))
    logits += np.reshape(leaves,(-1,3))[index]
q = np.exp(logits)/np.exp(logits).sum(axis=1,keepdims=True)
for i,v in zip(np.flatnonzero(~train),[p,q,(p+q)/2][mode]):
    emit(panel[i][0]+" "+panel[i][1],logit.classes_[v.argmax()],y[i],100*v.max())`],
  70: [`from sklearn.cluster import HDBSCAN
from sklearn.preprocessing import RobustScaler
x = np.c_[np.log1p(column("valueUSD")),np.log1p(column("lines")),column("notices"),column("medianDays"),column("directShare")]
z = RobustScaler().fit_transform(x)`,
`fit = HDBSCAN(min_cluster_size=[6,12,24][mode],min_samples=5,copy=True).fit(z)
for ticker in groups("firm"):
    idx = [i for i,r in enumerate(rows) if r["firm"]==ticker]
    dates = np.array([day(rows[i]["week"]) for i in idx])
    emit(ticker,100*np.mean(fit.labels_[idx]<0),100*np.mean(np.diff(dates)>14),len(idx))`],
  149: [`from sklearn.linear_model import ElasticNet
from sklearn.preprocessing import StandardScaler
records = []
for name,b in groups("firm").items():
    for a,r,s in zip(b,b[1:],b[2:]):
        if int(s["year"])-int(a["year"])!=2:continue
        inv = float(r["inventory"])-float(a["inventory"])
        trade = float(r["supplier"])
        records.append((name,s["industry"],s["year"],float(s["debt"])-float(r["debt"]),inv,trade,trade*inv,float(r["sales"]),float(r["debt"])))
train = np.array([p[2]<"2023" for p in records])
data = np.array([p[3:] for p in records])
ids = np.array([p[0] for p in records])
sector = np.array([p[1] for p in records])
m = {key:data[(ids==key)&train].mean(axis=0) for key in set(ids[train])}
use = np.array([name in m for name in ids])
means = np.array([m.get(name,np.zeros(data.shape[1])) for name in ids])
z = data-means
x = StandardScaler().fit(z[train,1:]).transform(z[:,1:])`,
`model = ElasticNet(alpha=[.001,.005,.01][mode],l1_ratio=.6,max_iter=4000).fit(x[train],z[train,0])
fit = model.predict(x)+means[:,0]
for group in sorted(set(sector)):
    for year in ["2023","2024"]:
        sel = use & (sector==group) & np.array([r[2]==year for r in records])
        if sel.any():
            emit(group+" "+year,100*fit[sel].mean(),100*data[sel,0].mean(),sel.sum())`],
  150: [`from sklearn.linear_model import QuantileRegressor
y = column("stockDays")+column("customerDays")-column("supplierDays")
names = np.array([r["firm"] for r in rows])
years = column("year")
cohort = np.array([r["industry"] for r in rows])
lag = np.flatnonzero((np.diff(years)==1)&(names[1:]==names[:-1]))
x = np.c_[y[lag]/100,column("margin")[lag],(names[lag,None]==np.unique(names)).astype(float)]
train = years[lag+1]<=2022`,
`q = [.75,.9,.5][mode]
model = QuantileRegressor(quantile=q,alpha=.03,solver="highs").fit(x[train],y[lag[train]+1])
pred = model.predict(x)
for c in sorted(set(cohort)):
    history = y[(cohort==c)&(years<=2022)]
    for date_t in [2023,2024]:
        sel = (cohort[lag]==c)&(years[lag+1]==date_t)
        if sel.any() and len(history):
            emit(c+" "+str(date_t),np.median(pred[sel]),np.quantile(y[lag[sel]+1],q),np.quantile(history,q))`],
  151: [`from sklearn.decomposition import SparseCoder
b = column("borrowed")
h = column("hedged")/b
mix = np.c_[h,1-h]
assert np.all(mix>=0)`,
`# Select one non-negative direction from a dictionary of observed profiles.
atoms = mix[[h.argmin(),h.argmax()]]
atoms /= np.linalg.norm(atoms,axis=1,keepdims=True)
profile = SparseCoder(dictionary=atoms,transform_algorithm="omp",transform_n_nonzero_coefs=1).transform(mix).argmax(axis=1)
for i,r in enumerate(rows):
    gross = float(r["debtVndBn"])*[.01,.05,-.05][mode]
    emit(r["year"]+" "+r["currency"],gross*(1-h[i]),gross,profile[i]+1)`],
  152: [`from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import HistGradientBoostingClassifier
records = []
def qnum(r):return int(r["quarter"][:4])*4+int(r["quarter"][-1])
def coverage(r):return -float(r["ebit"])/float(r["interest"])
level = [1.,1.5,2.][mode]
for name,b in groups("firm").items():
    for a,r,s in zip(b,b[1:],b[2:]):
        if qnum(s)-qnum(a)!=2 or coverage(r)<level:continue
        size = float(r["assets"])
        records.append((name,s["quarter"],int(coverage(s)<level),min(coverage(r),20),
                        (float(r["ebit"])-float(a["ebit"]))/size,
                        (float(a["interest"])-float(r["interest"]))/size,float(r["cash"])/size,float(r["shortDebt"])/size))
x = np.array([r[3:] for r in records])
y = np.array([r[2] for r in records])
train = np.array([r[1]<"2024" for r in records])`,
`logit = LogisticRegression(max_iter=600).fit(x[train],y[train])
model = HistGradientBoostingClassifier(max_iter=40,max_leaf_nodes=5,monotonic_cst=[-1,-1,1,0,0],random_state=4)
model.fit(x[train],y[train])
for date_t in sorted(set(p[1] for p in records if p[1]>="2024")):
    m = np.array([p[1]==date_t for p in records])
    emit(date_t,100*model.predict_proba(x[m])[:,1].mean(),100*y[m].mean(),100*logit.predict_proba(x[m])[:,1].mean())`],
  153: [`from sklearn.mixture import GaussianMixture
x = column("margin")
adjusted = x-column("capitalToSales")*[1,.5,.25][mode]
idx = list(groups("firm"))
order = [[i for i,r in enumerate(rows) if r["firm"]==s] for s in idx]
profiles = np.array([list(adjusted[a])+list(column("financeToSales")[a]) for a in order])`,
`mix = GaussianMixture(n_components=2,covariance_type="diag",reg_covar=.001,n_init=4,random_state=9).fit(profiles)
prob = mix.predict_proba(profiles)[:,mix.means_[:,0].argmin()]
for s,indices,p in zip(idx,order,prob):
    for i in indices:
        emit(s+" "+rows[i]["year"],100*adjusted[i],100*x[i],p)`],
  154: [`from scipy.optimize import minimize
from scipy.special import log_ndtr
due = column("next")
total = due+column("later")
scale = [1.75,2.5,3.5][mode]
# Administrative top-coding on a proxy, not censored project completions.
ratio = column("additionsNext")/total
x = np.c_[np.ones(len(rows)),np.log(total/1000)]`,
`def loss(a):
    z = (np.minimum(ratio,scale)-x@a[:2])/np.exp(a[2])
    ll = np.where(ratio>=scale,log_ndtr(-z),-.5*z*z-a[2]-.5*np.log(2*np.pi))
    return -ll.sum()+.05*(a@a)
fit = minimize(loss,[2.,0.,0.],method="L-BFGS-B",bounds=[(-20,20),(-10,10),(-4,4)])
assert fit.success
for i,r in enumerate(rows):
    emit(r["year"],x[i]@fit.x[:2],ratio[i],due[i]/total[i])`],
  155: [`from sklearn.ensemble import GradientBoostingRegressor
x = np.c_[column("volatility"),column("ratio"),[day(r["exDate"])-day(r["date"]) for r in rows]]
y = 100*(1-column("price")/column("close"))`,
`for firm in groups("firm"):
    mask = np.array([r["firm"]==firm for r in rows])
    fit = GradientBoostingRegressor(n_estimators=[15,30,60][mode],max_depth=1,min_samples_leaf=2,random_state=7)
    fit.fit(x[~mask],y[~mask])
    for i in np.flatnonzero(mask):
        emit(firm+" "+rows[i]["date"],fit.predict(x[i:i+1])[0],y[i],np.median(y[~mask]))`],
  156: [`from sklearn.tree import DecisionTreeRegressor
x = np.log(column("authorizedMillion"))[:,None]
y = column("completedMillion")/column("authorizedMillion")
assert np.all((y>=0)&(y<=1))`,
`for i,r in enumerate(rows):
    train = np.arange(len(x))!=i
    eta = np.full(len(x),np.log(y[train].mean()/(1-y[train].mean())))
    for j in range([10,30,60][mode]):
        p = 1/(1+np.exp(-eta))
        stump = DecisionTreeRegressor(max_depth=1,random_state=7).fit(x[train],(y-p)[train])
        eta += .3*stump.predict(x)
    emit(r["firm"],100/(1+np.exp(-eta[i])),100*y[i],100*y[train].mean())`],
  157: [`history = [r for r in rows if mode==0 or r["firm"]==["","NLG","VJC"][mode]]
duration = np.array([int(r["asOf"])-int(r["year"]) for r in history])
full = np.array([float(r["usedBn"])>=float(r["lossBn"]) for r in history])
grid = np.arange(1,7)
# Last cell denotes all mass beyond year five.
allowed = (grid[None,:]<=duration[:,None])==full[:,None]`,
`p = np.ones(len(grid))/len(grid)
for _ in range(500):
    mass = allowed*p
    q = (mass/mass.sum(axis=1,keepdims=True)).mean(axis=0)
    if abs(p-q).max()<1e-9:break
    p = q
for t in grid[:-1]:
    emit(t,100*p[grid<=t].sum(),100*np.mean(full&(duration<=t)),100*np.mean(full|(duration<t)))`],
  158: [`from sklearn.decomposition import NMF
x = np.c_[column("yearOne"),column("yearsTwoToFive"),column("later")]
assert np.allclose(x.sum(axis=1),1,atol=.00001)
sector = np.array([r["industry"] for r in rows])
load = column("intensity")`,
`model = NMF(n_components=2,init="nndsvda",random_state=3,max_iter=2000)
w = model.fit_transform(x)
long = model.components_[:,2].argmax()
mix = w*model.components_.sum(axis=1)
rng = np.random.default_rng(12)
for i,r in enumerate(rows):
    peers = load[(sector==sector[i])&(np.arange(len(x))!=i)]
    if len(peers)<2:continue
    boot = np.median(rng.choice(peers,(500,len(peers))),axis=1)
    emit(r["firm"],100*load[i],100*np.quantile(boot,[.5,.1,.9][mode]),100*mix[i,long]/mix[i].sum())`],
  159: [`from sklearn.linear_model import ElasticNet
from sklearn.preprocessing import StandardScaler
panel = []
for s,b in groups("firm").items():
    for a,p,r in zip(b,b[1:],b[2:]):
        if int(r["year"])-int(a["year"])!=2:continue
        vals = [float(r[k])/float(p[k])-1 for k in ["usd","eur","jpy"]]
        lag = [float(p[k])/float(a[k])-1 for k in ["usd","eur","jpy"]]
        panel.append([s,r["year"],float(r["translationDelta"]),float(p["translationDelta"]),float(p["fxCashEffect"]),float(p["assetTurnover"]),*vals,*lag])
z = np.array([r[2:] for r in panel])
train = np.array([r[1]<"2023" for r in panel])
x = StandardScaler().fit(z[train,1:]).transform(z[:,1:])`,
`fit = ElasticNet(alpha=[.0001,.0005,.001][mode],l1_ratio=.8,max_iter=5000).fit(x[train],z[train,0])
for i in np.flatnonzero(~train):
    emit(panel[i][0]+" "+panel[i][1],1e4*fit.predict(x[i:i+1])[0],1e4*z[i,0],1e4*z[i,1])`],
  160: [`from sklearn.ensemble import GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
x = (100*column("priorOperating")/column("priorRevenue"))[:,None]
y = (column("chargeBn")>0).astype(int)`,
`for i,r in enumerate(rows):
    train = np.arange(len(x))!=i
    model = GradientBoostingClassifier(n_estimators=[5,10,20][mode],max_depth=1,min_samples_leaf=3,random_state=42)
    base = LogisticRegression(C=.1,class_weight="balanced")
    def predict(m):
        return 100*m.fit(x[train],y[train]).predict_proba(x[i:i+1])[0,1]
    emit(r["year"],predict(model),predict(base),y[i])`],
  161: [`from scipy.cluster.hierarchy import linkage,cut_tree
x = np.c_[column("d30"),column("d60"),column("d90"),column("older")]
p = x/x.sum(axis=1,keepdims=True)
z = np.log(p)-np.log(p).mean(axis=1,keepdims=True)`,
`tree = linkage(z,method=["average","complete","ward"][mode])
labels = cut_tree(tree,n_clusters=2).ravel()
for i,r in enumerate(rows):
    emit(r["report"]+" "+r["year"],100*p[i,-1],100*p[i,-2:].sum(),labels[i]+1)`],
  162: [`amount = column("cashBn")+column("equityBn")
cash = column("cashBn")/amount
buyer = np.array([r["buyer"] for r in rows])
def gap(x):return np.abs(x[:,None]-x)/np.ptp(x)
w = [2,1,4][mode]
dist = (gap(np.log(amount))+w*gap(cash)+(buyer[:,None]!=buyer))/(2+w)`,
`def assign(ids):
    pairs = itertools.combinations(np.unique(ids),2)
    med = min(pairs,key=lambda c:dist[ids][:,c].min(axis=1).sum())
    return np.argmin(dist[:,med],axis=1)
rng = np.random.default_rng(23)
idx = np.arange(len(rows))
labels = assign(idx)
samples = rng.choice(idx,(300,len(rows)))
runs = np.array([assign(s) for s in samples if len(np.unique(s))>=2])
for i,r in enumerate(rows):
    keep = idx!=i
    stable = ((runs[:,keep]==runs[:,i,None])==(labels[keep]==labels[i])).mean()
    emit(r["target"],100*cash[i],100*stable,labels[i]+1)`],
  163: [`panel = []
for name,b in groups("firm").items():
    for a,r,s in zip(b,b[1:],b[2:]):
        if int(s["year"])-int(a["year"])!=2:continue
        spread = float(r["financingCost"])-float(a["financingCost"])
        cash = float(r["cash"])
        panel.append((name,s["year"],float(s["supplier"]),float(r["supplier"]),float(a["supplier"]),
                     float(r["debt"]),cash,spread,spread*cash,float(r["inventory"]),float(r["cost"])))
x = np.array([p[2:] for p in panel])
y = x[:,0]
train = np.array([p[1]<"2023" for p in panel])
features = np.c_[np.ones(len(x)),x[:,1:]]`,
`def fitted(a,lam):
    return a@ridge(a[train],y[train],lam)
full = fitted(features,[.1,1.,5.][mode])
base = fitted(features[:,:3],1e-6)
for i,r in enumerate(panel):
    if not train[i] and r[1]=="2024":
        emit(r[0],100*full[i],100*y[i],100*base[i])`],
  164: [`from sklearn.linear_model import QuantileRegressor
s = column("surprise")
v = column("priorVol")
x = np.c_[100*v,100*np.maximum(s,0),100*np.maximum(-s,0)]
y = 100*column("nextVol")
train = np.array([r["date"]<"2025" for r in rows])`,
`q = [.5,.75,.9][mode]
model = QuantileRegressor(quantile=q,alpha=.01,solver="highs").fit(x[train],y[train])
base = QuantileRegressor(quantile=q,alpha=.01,solver="highs").fit(x[train,:1],y[train])
for i in np.flatnonzero(~train):
    emit(rows[i]["firm"]+" "+rows[i]["quarter"],model.predict(x[i:i+1])[0],y[i],base.predict(x[i:i+1,:1])[0])`],
  165: [`from sklearn.preprocessing import SplineTransformer,StandardScaler
from sklearn.linear_model import LogisticRegression
panel = []
for name,b in groups("firm").items():
    for r,s in zip(b,b[1:]):
        if int(s["year"])-int(r["year"])!=1:continue
        cfo,capex = float(r["cfo"]),-float(r["capex"])
        release = sum(float(r[k]) for k in ["deltaReceivables","deltaInventory","deltaPayables"])
        panel.append([name,int(s["year"]),int(float(s["cfo"])>=-float(s["capex"])),cfo/capex,
            (cfo-release)/capex,release/float(r["assets"]),capex/float(r["assets"])])
x = np.array([p[3:] for p in panel])
y = np.array([p[2] for p in panel])
t = np.array([p[1] for p in panel])
train,cal,test = t<=2021,(t==2022)|(t==2023),t>=2024`,
`raw = np.clip(x,-5,5)
spline = SplineTransformer(n_knots=mode+3,degree=2).fit(raw[train])
basis = spline.transform(raw)
gam = LogisticRegression(max_iter=600).fit(basis[train],y[train])
score = gam.decision_function(basis).reshape(-1,1)
platt = LogisticRegression().fit(score[cal],y[cal])
for i,p in zip(np.flatnonzero(test),platt.predict_proba(score[test])):
    emit(panel[i][0]+" "+str(t[i]),100*p[1],100*y[i],x[i,0])`],
  166: [`from sklearn.decomposition import SparsePCA
from sklearn.mixture import GaussianMixture
from sklearn.preprocessing import RobustScaler
raw = np.c_[column("ppe"),column("turnover"),column("depreciation"),column("margin")]
train = column("year")==2023
z = RobustScaler().fit(raw[train]).transform(raw)
z = np.clip(z,-5,5)`,
`sp = SparsePCA(n_components=2,alpha=[1,.3,2][mode],random_state=3,max_iter=80)
features = sp.fit(z[train]).transform(z)
mix = GaussianMixture(n_components=3,n_init=3,random_state=7).fit(features[train])
labels = mix.predict(features)
growth = column("growth")
for k in range(3):
    for rising in [False,True]:
        mask = (~train)&(labels==k)&((growth>=0)==rising)
        if mask.any():
            emit(str(k+1)+(" +" if rising else " −"),100*np.median(raw[mask,3]),100*np.median(raw[mask,0]),mask.sum())`],
  167: [`from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import ElasticNet
change = np.log(column("dividend")/column("prior"))
x = np.c_[np.maximum(change,0),np.minimum(change,0),column("volatility")]
train = np.array([r["date"]<"2024-12-20" for r in rows])
test = np.array([r["date"]>="2025" for r in rows])
x = StandardScaler().fit(x[train]).transform(x)`,
`h = [1,3,5][mode]
y = 100*column("ar"+str(h))
fit = ElasticNet(alpha=.02,l1_ratio=.5).fit(x[train],y[train])
for i in np.flatnonzero(test):
    emit(rows[i]["firm"]+" "+rows[i]["date"],fit.predict(x[i:i+1])[0],y[i],change[i])`],
  168: [`from sklearn.ensemble import GradientBoostingClassifier
x = np.c_[column("turnover"),column("marginChange")]
y = np.digitize(column("reserveToStock"),[.002,.03])
train = column("year")==2023`,
`p = []
for k in [0,1]:
    fit = GradientBoostingClassifier(n_estimators=[5,10,20][mode],max_depth=1,min_samples_leaf=2,random_state=8)
    p.append(fit.fit(x[train],y[train]>k).predict_proba(x)[:,1])
lo,hi = p
cross = hi>lo
lo[cross] = hi[cross] = (lo[cross]+hi[cross])/2
for i in np.flatnonzero(~train):
    last = next(j for j,r in enumerate(rows) if r["firm"]==rows[i]["firm"] and train[j])
    emit(rows[i]["firm"],lo[i]+hi[i],y[i],y[last])`],
};
