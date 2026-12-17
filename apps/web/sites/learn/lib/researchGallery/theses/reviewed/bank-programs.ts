export const bankPrograms: Record<number,[string,string]> = {
  299: [`weight = [1.0, 0.5, 1.5][mode]
# A feasible benchmark scales one observed technology, never a mixture of banks.
def frontier(x, y):
    units = x / y[:,None]
    ratios = (units[None,:,:] / units[:,None,:]).max(axis=2)
    return ratios.min(axis=1), ratios
def rank(v):
    diff = v[None,:] - v[:,None]
    return 1 + (diff>1e-10).sum(1) + ((abs(diff)<=1e-10).sum(1)-1)/2
def evaluate(batch, haircut):
    x = np.array([[float(r[k]) for k in ("staff","dep","fixed")] for r in batch])
    loans = np.array([float(r["loan"]) for r in batch])
    risk = np.array([float(r["npl"]) for r in batch])
    assert (x>0).all() and (loans>haircut*risk).all() and (risk>=0).all()
    a, _ = frontier(x, loans)
    b, peers = frontier(x, loans-haircut*risk)
    return a, b, rank(b)-rank(a), peers
panels = groups("year")`,
`for year, batch in sorted(panels.items(),reverse=True):
    gross, adjusted, shift, _ = evaluate(batch,weight)
    for i,r in enumerate(batch):
        emit(year+" "+r["bank"],100*adjusted[i],100*gross[i],shift[i])`],
  300: [`denominator = "assets" if mode==1 else "credit"
def ratio(r, donor):
    n,d = ("peerExpense","peer"+denominator.capitalize()) if donor else ("expense",denominator)
    return 100*float(r[n])/float(r[d])
deals = defaultdict(dict)
for r in rows:
    k = (r["market"],r["year"],r["buyer"],r["target"])
    h = int(r["offset"])
    pair = deals[k].setdefault(int(r["match"]),{})
    assert h not in pair
    pair[h] = np.array([ratio(r,False),ratio(r,True)])
def change(pair,h):
    return pair[h]-pair[-1]`,
`events = []
buckets = defaultdict(list)
for (market,year,buyer,target),pairs in sorted(deals.items(),reverse=True):
    for h in [-2,1,2,3]:
        y,c = np.mean([change(pairs[j],h) for j in ([1,2] if mode==2 else [1])],axis=0)
        events.append([market,year,buyer,target,h,y,c,y-c])
        unit = buyer if market=="VN" else year
        buckets[market+" "+unit+" "+format(h,"+d")].append([y,c,y-c])
for label,values in buckets.items():
    emit(label,*np.mean(values,axis=0))`],
  301: [`panel = {(r["market"],r["bank"],int(r["year"])):r for r in rows}
def exposure(m,b,t):
    r = panel.get((m,b,t))
    if r is None: return
    income = float(r["interestNet"])+float(r["otherRevenue"])
    if income<=0: return
    broad = float(r["otherRevenue"])/income
    if not 0<=broad<=1: return
    if m=="VN":return [broad]
    fee,trade = [float(r[k])/income for k in ("depositFees","trading")]
    return [broad,fee,trade,broad-fee-trade]
def roa(r):
    return 100*float(r["netProfit"])/float(r["assets"])
def cohort(m,t,h,window):
    records = []
    for market,b,y in panel:
        if market!=m or y!=t:continue
        end = panel.get((m,b,t+h))
        shares = [exposure(m,b,t-j) for j in range(window)]
        if end is None or None in shares: continue
        start = panel[m,b,t]
        values = np.mean(shares,axis=0)
        records.append([roa(end)-roa(start),1,roa(start),math.log(float(start["assets"])),*values])
    return np.array(records)
def slopes(a):
    # One coefficient per 10 percentage point reallocation away from net interest.
    y,common = a[:,0],a[:,1:4]
    def fit(z):
        x = np.column_stack([common,z])
        beta,_,rank,_ = np.linalg.lstsq(x,y,rcond=None)
        assert rank==x.shape[1]
        return list(.1*beta[3:])
    return fit(a[:,4]) + (fit(a[:,5:])[:2] if a.shape[1]>5 else [])
window = [3,1,3][mode]
base = [2019,2019,2016][mode]`,
`contrasts = {}
for m in ["VN","US"]:
    for h in (1,2,3):
        actual = cohort(m,base,h,window)
        placebo = cohort(m,base-3,h,window)
        assert min(len(actual),len(placebo)) >= 12
        contrasts[m,h] = actual,placebo
        for label,a,b in zip(["ALL","FEE","TRADE"],slopes(actual),slopes(placebo)):
            emit(m+" "+label+" +"+str(h),a,b,a-b)`],
};

export const bankChecks:Record<number,[string,string]> = {
  299:[`assert not data.duplicated(["bank","year"]).any()
assert data.groupby("year").size().min()>=12
display(data.groupby("year").size())`,`# Re-estimate both benchmarks, successively omitting one competing bank.
changes = []
for year,batch in sorted(panels.items()):
    a,b,delta,peers = evaluate(batch,weight)
    assert (b<=1+1e-10).all()
    paths = np.full((len(b),len(b)),np.nan)
    for j in range(len(b)):
        keep = np.arange(len(b))!=j
        paths[j,keep] = evaluate([r for k,r in enumerate(batch) if keep[k]],weight)[2]
    for j,r in enumerate(batch):
        changes.append([year,r["bank"],batch[peers[j].argmin()]["bank"],delta[j],
                        np.nanmin(paths[:,j]),np.nanmax(paths[:,j])])
ranks=pd.DataFrame(changes,columns=["year","bank","benchmark","delta","low","high"])
ranks["stable_direction"]=(ranks.low>0)|(ranks.high<0)
display(ranks.loc[ranks.delta.abs().nlargest(12).index])
display(ranks.groupby("year").agg(moved=("delta",lambda x:(x!=0).sum()),stable=("stable_direction","sum")))`],
  300:[`keys = ["market","year","buyer","target"]
assert not data.duplicated(keys+["match","offset"]).any()
assert (data.groupby(keys).size()==10).all()
assert (data.buyer!=data.peer).all() and (data.target!=data.peer).all()
display(data.query("offset=='-1' and match=='1'").groupby(["market","year"]).size())`,
`pairs = pd.DataFrame(events,columns=keys+["offset","treated","control","gap"])
display(pairs[pairs.market=="VN"])
# Treat each deal as one unit. Keep the same deals across horizons.
us = pairs[pairs.market=="US"].pivot(index=keys,columns="offset",values="gap")
distance = data.loc[(data.market=="US")&(data.offset=="-1")&(data.match=="1")].set_index(keys).distance.astype(float)
display(pd.DataFrame({"all":us.mean(),"close":us[distance.reindex(us.index)<=0.5].mean(),
                      "small_lead":us[us[-2].abs()<=0.25].mean(),"median":us.median()}))
display(us.groupby(level="year").mean())
print("control reuse",data.query("match=='1' and offset=='-1' and market=='US'").peer.value_counts().head())`],
  301:[`assert not data.duplicated(["market","bank","year"]).any()
assert (data.query("market=='VN'")[["depositFees","trading"]]=="NA").all().all()
display(data.groupby(["market","year"]).bank.nunique())`,
`# Refit the entire regression after removing each bank in turn.
detail = []
for (market,h),samples in contrasts.items():
    for period,a in enumerate(samples):
        estimates = np.array([slopes(np.delete(a,j,axis=0)) for j in range(len(a))])
        for j,label in enumerate(["ALL","FEE","TRADE"][:estimates.shape[1]]):
            detail.append([market,base-period*3,h,label,len(a),slopes(a)[j],
                           estimates[:,j].min(),estimates[:,j].max()])
display(pd.DataFrame(detail,columns=["market","base","h","component","n","estimate","low","high"]))`]
};
