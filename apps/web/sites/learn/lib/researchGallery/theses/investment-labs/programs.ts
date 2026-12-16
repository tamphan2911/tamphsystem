// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const investmentSklearn: number[] = [];
export const investmentPrograms: Partial<Record<number,[string,string]>> = {
  205: [`panel = []
for firm, records in groups("firm").items():
    r = sorted(records, key=lambda v:v["quarter"])
    q = np.array([4*int(v["quarter"][:4])+int(v["quarter"][-1]) for v in r])
    assert np.all(np.diff(q)==1) and q[0]%4==0 and q[-1]%4==0
    cash, assets, debt = (np.array([float(v[k]) for v in r]) for k in ("cash","assets","shortDebt"))
    level = 100*[cash/assets, (cash-debt)/assets, debt/assets][mode]
    panel.append(np.diff(level).reshape(-1,4))
x = np.array(panel)`,
`# Each firm-year supplies one Q1 and three other quarters. Within-block OLS.
indicator = np.array([1.,0.,0.,0.])
z = indicator-indicator.mean()
def contrast(values):
    centered = values-values.mean(axis=-1,keepdims=True)
    return (centered@z)/(z@z)
for i,t in enumerate(q[1::4]//4):
    y = x[:,i,:]
    first, other = y[:,0].mean(), y[:,1:].mean()
    beta = contrast(y).mean()
    assert np.isclose(beta,first-other)
    emit(int(t),first,other,beta)`],
  206: [`# Only completed offers tracked by the accompanying notices are events.
sample = {}
for firm, records in groups("firm").items():
    a,b,c = sorted(records,key=lambda v:v["year"])
    assert int(c["year"])-1==int(b["year"])==int(a["year"])+1
    opening = float(b["assets"])
    delta = lambda k: float(c[k])-float(b[k])
    pre = [math.log(opening),float(b["cash"])/opening,float(b["shortDebt"])/opening,
           (float(b["cash"])-float(a["cash"]))/float(a["assets"])]
    gross = float(c["trackedIssueBn"]) if c["trackedIssueBn"]!="NA" else None
    net_debt = float(c["borrowed"])+float(c["repaymentFlow"])
    uses = [delta("cash"),delta("shortDebt"),-float(c["capexFlow"]),float(c["operatingFlow"]),net_debt]
    sample[firm] = (c["sector"],c["year"],pre,np.array(uses)*100/opening,gross,opening)`,
`for firm,(sector,year,pre,values,gross,opening) in sample.items():
    if gross is None:
        continue
    peers = sorted(k for k,v in sample.items() if v[:2]==(sector,year) and v[4] is None)
    x = np.array([sample[k][2] for k in peers])
    scale = x.std(axis=0)
    distance = np.linalg.norm((x-pre)/np.where(scale>0,scale,1),axis=1)
    matches = [peers[i] for i in np.argsort(distance,kind="stable")[:mode+1]]
    assert len(matches)==mode+1
    comparison = np.mean([sample[k][3] for k in matches],axis=0)
    for j,metric in enumerate(("Cash","ST","Capex","CFO","NetDebtFlow")):
        emit(f"{firm} {year} {metric} / {'+'.join(matches)}",values[j],comparison[j],100*gross/opening)
    # Other items include investment disposals, payouts, fees and exchange effects.
    other = values[0]-values[3]-values[4]+values[2]-100*gross/opening
    print(firm, "other / assets (%)", round(other,3))`],
  207: [`issuer = np.array([r["issuer"] for r in rows])
tenor = np.array([(day(r["maturity"])-day(r["issue"]))/365.25 for r in rows])
coupon = column("initialPct")
knot = [2.,2.5,3.][mode]
controls = np.array([[r["security"]=="Secured", r["reset"]=="Float",
                      r["sector"]=="FI", r["sector"]=="RE",
                      r["issue"][5:7]=="08", r["issue"][5:7]=="10"] for r in rows])
x = np.c_[np.ones(len(rows)),tenor,np.maximum(tenor-knot,0),controls]
assert min(tenor)<knot<max(tenor)`,
`# Exclude all tranches of the scored issuer, including same-day siblings.
pred = np.zeros(len(rows))
baseline = np.zeros(len(rows))
for firm in np.unique(issuer):
    keep = issuer!=firm
    beta = ridge(x[keep],coupon[keep],penalty=1)
    pred[~keep] = x[~keep]@beta
    baseline[~keep] = coupon[keep].mean()
print("MAE vs mean",np.mean(abs(coupon-pred)),np.mean(abs(coupon-baseline)))
for i in np.argsort(tenor,kind="stable"):
    r = rows[i]
    label = r["code"]+" "+r["sector"]+" "+r["security"][0]
    emit(label,coupon[i],pred[i],tenor[i])`],
  208: [`panel = []
for firm, records in groups("firm").items():
    history = sorted(records,key=lambda r:int(r["year"]))
    for i in range(3,len(history)):
        prev,now = history[i-1:i+1]
        yr = int(now["year"])
        if yr-int(history[i-3]["year"])!=3:
            continue
        base = float(prev["assets"])
        paid = lambda r:-100*float(r["dividendFlow"])/base
        earnings = 100*float(prev["pretax"])/base
        panel.append((firm,yr,paid(now),paid(prev),earnings))
names = np.array([r[0] for r in panel])
years,actual,lag,profit = np.array([r[1:] for r in panel]).T
assert min(actual)>=0`,
`# Refit only on past outcomes. No claim that lagged accounting profit is distributable.
for t in (2023,2024,2025):
    train = years<t
    if mode==2:
        train &= profit>=0
    x = np.c_[lag, np.maximum(0,profit) if mode==1 else profit]
    effects = (names[:,None]==np.unique(names[train])).astype(float)
    design = np.c_[effects,x]
    beta,_,rank,_ = np.linalg.lstsq(design[train],(actual-lag)[train],rcond=None)
    assert rank==design.shape[1]
    speed = -beta[-2]
    print(t,"speed",speed,"slope ratio",beta[-1]/speed if 0<speed<1 else None)
    test = (years==t)&(effects.sum(axis=1)>0)
    estimate = np.maximum(0,lag+design@beta)
    for j in np.where(test)[0]:
        emit(f"{names[j]} {t}",estimate[j],lag[j],actual[j])`],
};
