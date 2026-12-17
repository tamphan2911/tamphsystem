export const corporatePrograms:Partial<Record<number,[string,string]>>={
  292: [`def estimate(records,prefix):
    firm_groups = defaultdict(list)
    for r in records: firm_groups[r["firm"]].append(r)
    # Construct changes on the same fiscal calendar, never on adjacent row numbers.
    excess, inventory, supplier = {}, {}, {}
    peers = defaultdict(list)
    for firm, records in firm_groups.items():
        book = {int(r["year"]):r for r in records}
        for t,r in book.items():
            if t-1 not in book: continue
            a,b = [np.array([float(row[k]) for k in ("customerDays","stockDays","supplierDays")])
                   for row in (book[t-1],r)]
            if np.min([a,b]) < 0 or np.max([a,b]) > 365: continue
            key = (firm,t)
            d, inventory[key], supplier[key] = b-a
            peers[r["industry"],t].append((key,d))
    for items in peers.values():
        if len(items) < 3: continue
        for k,d in items:
            excess[k] = d-np.median([v for j,v in items if k!=j])
    threshold = (0,5,10)[mode]
    panel = []
    for (firm,t),d in excess.items():
        if (firm,t-1) not in excess or (firm,t+1) not in supplier: continue
        lag = excess[firm,t-1]
        panel.append([t+1,1,max(d-threshold,0),max(-d-threshold,0),
                      max(lag-threshold,0),max(-lag-threshold,0),
                      inventory[firm,t],supplier[firm,t+1]])
    a = np.array(panel)
    year, x, y = a[:,0], a[:,1:-1], a[:,-1]
    # A positive coefficient on the slowdown term means that payment days lengthen.
    for t in range(2020,2025):
        train, test = year<t, year==t
        beta = ridge(x[train],y[train],penalty=10)
        prediction = x[test]@beta
        emit(prefix+str(t),np.mean(abs(prediction-y[test])),np.mean(abs(y[test])),beta[1])`,
`# Refit each universe independently, including the peer groups and cutoffs.
estimate(rows,"All ")
for exchange,part in groups("exchange").items():
    estimate(part,exchange+" ")`],
  293: [`def estimate(records,prefix):
    def values(name):
        return np.array([float(r[name]) for r in records])
    # Fit within sector-year; classify pressure using lagged contractual maturities.
    names = [r["firm"] for r in records]
    years = values("year").astype(int)
    due = dict(zip(zip(names,years),values("due")))
    inv,ds,dr,ppe,sales,acc,cfo = map(values,("invAssets","deltaSales","deltaAR","ppe","sales","accrual","cfo"))
    cells = defaultdict(list)
    for i,r in enumerate(records):
        cells[r["industry"],years[i]].append(i)
    contrasts = defaultdict(list)
    q = (.50,.66,.75)[mode]
    for (_,t),idx in cells.items():
        if len(idx)<12: continue
        j = np.array(idx)
        X = np.column_stack((inv[j],ds[j],ppe[j]))
        Z = np.column_stack((inv[j],sales[j],ds[j]))
        if min(np.linalg.matrix_rank(X),np.linalg.matrix_rank(Z))<3: continue
        b = np.linalg.lstsq(X,acc[j],rcond=None)[0]
        normal = X@b-dr[j]*b[1]
        flow = Z@np.linalg.lstsq(Z,cfo[j],rcond=None)[0]
        pair = np.column_stack((acc[j]-normal,flow-cfo[j]))
        pressure = np.array([due.get((names[i],t-1),np.nan) for i in j])
        if np.isfinite(pressure).sum()<8: continue
        cutoff = np.nanquantile(pressure,q)
        hi,lo = pressure>cutoff, pressure<=cutoff
        if min(hi.sum(),lo.sum())<2: continue
        contrasts[t].append(pair[hi].mean(0)-pair[lo].mean(0))
    # Equal industry weights keep large reporting cells from dominating the result.
    for t,values in sorted(contrasts.items()):
        d = 100*np.mean(values,axis=0)
        emit(prefix+str(t),d[0],d[1],len(values))`,
`# Refit each universe independently, including the peer groups and cutoffs.
estimate(rows,"All ")
for exchange,part in groups("exchange").items():
    estimate(part,exchange+" ")`],
  294: [`# A dash is not zero. Keep unknown cases in the audit file, outside the risk set.
eligible = [r for r in rows if r["openingVND"].isdigit() and r["closingVND"].isdigit()
            and int(r["openingVND"])>0]
assert all(int(r["switch"]) == (r["previousAuditor"] != r["auditor"]) for r in rows)
ratio = np.array([int(r["closingVND"])/int(r["openingVND"]) for r in eligible])
threshold = (.50,.90,1.00)[mode]
retained = ratio>=threshold
switched = np.array([int(r["switch"]) for r in eligible])`,
`# A single audit engagement covers all counterparties. Never split that issuer.
issuers = np.array([r["issuer"] for r in eligible])
for i,r in enumerate(eligible):
    other = issuers != issuers[i]
    group = other & (switched==switched[i])
    p = (1+retained[group].sum())/(2+group.sum())
    base = (1+retained[other].sum())/(2+other.sum())
    emit(r["issuer"]+" "+r["counterparty"]+" "+r["year"],100*p,100*base,int(retained[i]))`],
  295: [`def estimate(records,prefix):
    firm_groups = defaultdict(list)
    for r in records: firm_groups[r["firm"]].append(r)
    # At the close of year t, predict cash tax in year t+1 relative to closing cash t.
    pairs = []
    for firm, records in firm_groups.items():
        book = {int(r["year"]):r for r in records}
        for t,r in book.items():
            if not all(k in book for k in (t-1,t+1)): continue
            trail = [float(book[k]["paidToOpeningCash"]) for k in (t-1,t)]
            pairs.append([t+1,float(r["paidToProfit"])<.10,np.median(trail),
                          float(r["profitToPriorAssets"]),float(r["cashToPriorAssets"]),
                          float(book[t+1]["paidToOpeningCash"])])
    a = np.array(pairs)
    year, low, base, y = a[:,0],a[:,1],a[:,2],a[:,-1]
    x = np.column_stack((low,np.log1p(a[:,2:5])))
    tau = (.75,.85,.95)[mode]
    def pinball(e):
        return np.mean(np.maximum(tau*e,(tau-1)*e))
    # Empirical conditional quantile of the 50 closest historical observations.
    for t in range(2020,2025):
        train, test = year<t, (year==t)&(low==1)
        sd = x[train].std(axis=0).clip(.001)
        predictions = []
        for z in x[test]:
            dist = np.sum(((x[train]-z)/sd)**2,axis=1)
            nearest = np.argsort(dist,kind="stable")[:50]
            predictions.append(np.quantile(y[train][nearest],tau))
        e = y[test]-predictions
        emit(prefix+str(t),100*pinball(e),100*pinball(y[test]-base[test]),100*np.mean(e<=0))`,
`# Refit each universe independently, including the peer groups and cutoffs.
estimate(rows,"All ")
for exchange,part in groups("exchange").items():
    estimate(part,exchange+" ")`],
};
