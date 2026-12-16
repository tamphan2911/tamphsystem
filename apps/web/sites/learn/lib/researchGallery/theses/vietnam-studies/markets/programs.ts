export const marketsPrograms:Partial<Record<number,[string,string]>>={
  296: [`# A gap is a disclosure proxy, not a finding about the truth of a claim.
year,plan,n,spec = map(column,("year","plan","targets","specificity"))
gap = (plan==1)&(n==0)
cutoff = (2.5,3.0,3.2)[mode]
y = (column("worstSigma")>=cutoff).astype(float)
x = np.column_stack((np.ones(len(y)),plan,np.log1p(n),spec,gap))
def probability(z):
    return 1/(1+np.exp(-np.clip(z,-25,25)))
def fit(a,b):
    beta = np.zeros(a.shape[1])
    for _ in range(30):
        p = probability(a@beta)
        w = (p*(1-p)).clip(1e-6)
        update = ridge(a,a@beta+(b-p)/w,penalty=2,weights=w)
        if np.max(abs(update-beta))<1e-8: break
        beta = update
    return beta`,
`# Reserve an extra fiscal year to avoid overlapping outcome windows.
for t in range(2019,2024):
    train,test = year<=t-2,year==t
    score = []
    for j in (5,4):
        beta = fit(x[train,:j],y[train])
        pred = probability(x[test,:j]@beta)
        score.append(10000*np.mean((pred-y[test])**2))
    emit(t,*score,100*y[test].mean())`],
  297: [`# Each stock has its own market beta for each decision. No post-event training.
width = (1,3,6)[mode]
events = defaultdict(lambda:defaultdict(list))
for r in rows:
    events[r["event"]][r["ticker"]].append(r)
def measure(records):
    k,ret,mkt = np.array([[float(r[j]) for j in ("offset","retPct","marketPct")]
                          for r in records]).T
    assert np.array_equal(np.sort(k),np.arange(-99,6))
    pre = (k<=-10)
    X = np.column_stack((np.ones(len(k)),mkt))
    residual = ret-X@np.linalg.lstsq(X[pre],ret[pre],rcond=None)[0]
    return np.array([residual[(k>=a)&(k<a+width)].sum() for a in (0,-9)])`,
`for date,companies in sorted(events.items()):
    book = defaultdict(list)
    for records in companies.values():
        book[records[0]["segment"]].append(measure(records))
    avg = {k:np.mean(v,axis=0) for k,v in book.items()}
    for sector in ("GEN","EPC","THERM"):
        value, placebo = avg[sector]-avg["PEER"]
        emit(date+" "+sector,value,placebo,avg[sector][0])`],
  298: [`# Exposure is the highest observed storm-centre wind within 400 km of one city.
wind,depth,lag,lag2 = map(column,("maxKt","priorNonlife","gdpLag","gdpLag2"))
storm = (wind>=(34,50,64)[mode]).astype(float)
z = depth-np.median(depth)
q1,q3 = np.quantile(z,[.25,.75])
def fe(key):
    labels = np.array([r[key] for r in rows])
    return (labels[:,None]==np.unique(labels)[None,1:]).astype(float)
country = np.array([r["country"] for r in rows])
X = np.column_stack((np.ones(len(z)),storm,z,storm*z,np.log(lag),fe("country"),fe("year")))
def contrast(design,mask,y):
    b = np.linalg.lstsq(design[mask],y[mask],rcond=None)[0]
    return b[1]+b[3]*np.array([q1,q3])`,
`# The pre-period outcome is a diagnostic, not a response to the shock.
for h in range(-1,4):
    y = 100*np.log(lag/lag2) if h<0 else 100*np.log(column("gdp"+str(h))/lag)
    design = np.delete(X,4,axis=1) if h<0 else X
    both = contrast(design,np.ones(len(z),dtype=bool),y)
    differences = [np.diff(contrast(design,country!=c,y))[0] for c in np.unique(country)]
    emit("t"+("{:+d}".format(h) if h else ""),*both,np.ptp(differences))`],
};
