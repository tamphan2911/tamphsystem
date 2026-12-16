// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const finance4Sklearn: number[] = [];
export const finance4Programs: Partial<Record<number,[string,string]>> = {
  255: [`series = []
for code,g in sorted(groups("ticker").items()):
    dates = [r["date"] for r in g]
    v = np.array([float(r["volume"]) for r in g])
    move = np.array([abs(float(r["close"])/float(r["reference"])-1) for r in g])
    assert not series or dates==calendar
    calendar = dates
    series.append([np.log1p(v),move,np.log1p(move*1e8/np.maximum(v,1))][mode])
x = np.array(series).T`,
`for end in range(60,len(x)+1,20):
    y = x[end-60:end]
    eig = np.linalg.eigvalsh(np.corrcoef(y.T))
    emit(calendar[end-1],100*eig[-1]/len(eig),100/len(eig),100*eig[-2]/len(eig))`],
  256: [`h = [10,20,40][mode]`,
`for code,g in groups("ticker").items():
    p = np.array([float(r["close"]) for r in g])
    v = np.array([float(r["volume"]) for r in g])
    ratio = np.array([v[i]/np.median(v[i-h:i]) for i in range(h,len(v))])
    breaks = np.array([p[i]>p[i-h:i].max() or p[i]<p[i-h:i].min() for i in range(h,len(v))])
    emit(code,np.median(ratio[breaks]),np.median(ratio[~breaks]),breaks.sum())`],
  257: [`lag = [1,2,3][mode]`,
`for code,g in groups("ticker").items():
    flow = np.array([(float(r["bought"])-float(r["sold"]))/max(1,float(r["volume"])) for r in g])[:-lag]
    move = np.array([100*(float(r["close"])/float(r["reference"])-1) for r in g])[lag:]
    emit(code,move[flow>0].mean(),move[flow<0].mean(),np.corrcoef(flow,move)[0,1])`],
  258: [`near = column("near")
vol = column("nearVolume")
h = [5,10,15][mode]`,
`for expiry,records in groups("expiry").items():
    seq = [i for i,r in enumerate(rows) if i>=h and r["expiry"]==expiry and rows[i-1]["expiry"]==expiry]
    if len(seq)<5: continue
    v = np.array([vol[i]/np.median(vol[i-h:i]) for i in seq])
    r = 100*abs(near[seq]/near[np.array(seq)-1]-1)
    high = v>=np.median(v)
    emit(expiry,r[high].mean(),r[~high].mean(),np.corrcoef(r,v)[0,1])`],
  259: [`front = column("nearOI")
others = column("nextOI")+column("quarterOI")+column("farOI")
flag = (front>0)&(others>0)
days = np.array([day(r["expiry"])-day(r["date"]) for r in rows])
share = 100*others/(front+others)`,
`for expiry in sorted(groups("expiry")):
    i = flag&np.array([r["expiry"]==expiry for r in rows])
    late = days<=[4,7,10][mode]
    if (i&late).sum() and (i&~late).sum():
        emit(expiry,np.median(share[i&late]),np.median(share[i&~late]),i.sum())`],
  260: [`valid = np.diff([day(r["date"]) for r in rows])<=10
s = column(["y5","y10","y15"][mode])-column("y1")`,
`for j in range(0,len(s)-15,8):
    i = np.arange(j,j+15)
    i = i[valid[i]]
    high = s[i]>=np.median(s[i])
    # Yield declines have the opposite sign to price changes.
    delta = -100*np.diff(s+column("y1"))[i]
    emit(rows[j+15]["date"],np.mean(delta[high]),np.mean(delta[~high]),np.median(s[i])*100)`],
  261: [`valid = np.diff([day(r["date"]) for r in rows])<=10
z = column(["y2","y5","y10"][mode])
x = np.c_[np.ones(len(z)),100*(column("y10")-column("y1")),100*(2*column("y5")-column("y2")-column("y10"))]`,
`for i in range(30,len(z)-1):
    if not valid[i]:continue
    sample = np.where(valid[:i])[0]
    change = 100*np.diff(z)
    pred = x[i]@ridge(x[sample],change[sample],10)
    emit(rows[i+1]["date"],abs(change[i]-pred),abs(change[i]),change[i])`],
  262: [`valid = np.diff([day(r["date"]) for r in rows])<=10
short,mid,long = [(1,3,5),(2,5,10),(5,10,20)][mode]
a,b,c = [column("y"+str(k)) for k in (short,mid,long)]
w = (long-mid)/(long-short)`,
`for j in range(0,len(a)-8,8):
    i = np.arange(j,j+8)
    i = i[valid[i]]
    curve = 100*(b-w*a-(1-w)*c)
    s = 100*(c-a)
    emit(rows[j+8]["date"],np.std(np.diff(curve)[i]),np.std(np.diff(s)[i]),curve[j+8])`],
  263: [`panel = []
for date_label,g in sorted(groups("date").items()):
    codes = [r["bond"] for r in g]
    flows = {r["bond"]:float(r["turnoverBn"]) for r in g if codes.count(r["bond"])==1}
    panel.append((date_label,sorted(flows,key=flows.get,reverse=True)))`,
`k = [3,5,7][mode]
for (t,a),(u,b) in zip(panel,panel[1:]):
    if day(u)-day(t)>10 or min(len(a),len(b))<=k: continue
    def hit(codes):
        return 100*np.mean([code in b for code in codes])
    emit(u,hit(a[:k]),hit(a[k:]),len(a))`],
  264: [`spread = column("next")-column("near")
h = [1,2,3][mode]`,
`for expiry in sorted(groups("expiry")):
    i = np.array([j for j in range(len(rows)-h) if rows[j]["expiry"]==rows[j+h]["expiry"]==expiry],int)
    if len(i)<6:continue
    gap = abs(spread[i])
    change = gap-abs(spread[i+h])
    wide = gap>=np.median(gap)
    emit(expiry,change[wide].mean(),change[~wide].mean(),np.median(gap))`],
};
