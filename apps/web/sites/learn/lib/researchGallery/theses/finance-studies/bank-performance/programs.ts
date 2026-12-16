// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const finance1Sklearn: number[] = [];
export const finance1Programs: Partial<Record<number,[string,string]>> = {
  225: [`year = column("year")
loan, resource = column("loan"),column(["dep","assets","dep"][mode])
def concentration(v):
    s = v/v.sum()
    return 100*np.sort(s)[-4:].sum() if mode==2 else 10000*s@s`,
`for t in np.unique(year):
    mask = year==t
    if mask.sum()>=15:
        emit(int(t),concentration(loan[mask]),concentration(resource[mask]),mask.sum())`],
  226: [`firm = np.array([r["bank"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
risk = 100*column("npl")/column("loan")
x = risk[a]
y = 100*(column("loan")[b]/column("loan")[a]-1)`,
`for t in np.unique(year):
    i = year==t
    if i.sum()<14: continue
    high = x[i]>=np.median(x[i])
    def score(v):
        return [np.mean(v),np.median(v),np.quantile(v,.25)][mode]
    emit(int(t),score(y[i][high]),score(y[i][~high]),i.sum())`],
  227: [`firm = np.array([r["bank"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
net = column("branches")
x = 100*(net[b]/net[a]-1)
v = column(["dep","loan","assets"][mode])
y = 100*(v[b]/v[a]-1)`,
`for t in np.unique(year):
    i = year==t
    if i.sum()<14: continue
    high = x[i]>0
    if high.sum()<3 or (~high).sum()<3: continue
    emit(int(t),np.median(y[i][high]),np.median(y[i][~high]),np.polyfit(x[i],y[i],1)[0])`],
  228: [`firm = np.array([r["bank"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
staff = column("staff")
x = (column("pay")/staff)[a]
profits = column("profit")
v = [profits/staff,100*profits/column("assets"),profits/column("pay")][mode]
y = v[b]`,
`for t in np.unique(year):
    i = year==t
    if i.sum()<14: continue
    high = x[i]>=np.median(x[i])
    def score(v):
        return [np.mean(v),np.median(v),np.quantile(v,.25)][mode]
    emit(int(t),score(y[i][high]),score(y[i][~high]),i.sum())`],
  229: [`assets,profit,equity = [column(k) for k in ("assets","profit","equity")]
roe = profit/equity
lev = assets/equity
year = column("year")`,
`# Symmetric decomposition is exact even when returns are negative.
for t in np.unique(year):
    i = year==t
    if i.sum()<15:
        continue
    z = (equity/assets)[i]
    low = z<=np.quantile(z,[.25,.4,.5][mode])
    r,m = (profit/assets)[i],lev[i]
    u,v = m[low].mean(),m[~low].mean()
    x,y = np.average(r[low],weights=m[low]),np.average(r[~low],weights=m[~low])
    emit(int(t),100*(x-y)*(u+v)/2,100*(u-v)*(x+y)/2,100*(roe[i][low].mean()-roe[i][~low].mean()))`],
  230: [`firm = np.array([r["bank"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
x = 100*(column("equity")/column("assets"))[a]
v = column("loan")
y = 100*(v[b]-v[a])/column("assets")[a]
flag = np.array([r["type"]=="SOCB" for r in rows])[a]`,
`for t in np.unique(year):
    i = (year==t)&([np.ones(len(x),bool),~flag,x<=np.percentile(x,90)][mode])
    if i.sum()>=12:
        xx,yy=x[i],y[i]
        slope = np.polyfit(xx,yy,1)[0]
        emit(int(t),yy[xx>=np.median(xx)].mean(),yy[xx<np.median(xx)].mean(),slope)`],
  231: [`net,other = column("interest")-column("expense"),column("other")
income = net+other
h = np.divide(other,income,out=np.zeros_like(income),where=income>0)
balance = 2*h*(1-h)
roa = 100*column("profit")/column("assets")
year = column("year")`,
`for t in np.unique(year):
    i = (year==t)&(net>0)&(other>=0)
    if i.sum()<15: continue
    high = balance[i]>np.median(balance[i])
    def score(z):
        return [np.mean(z),np.quantile(z,.25),100*np.mean(z<1)][mode]
    emit(int(t),score(roa[i][high]),score(roa[i][~high]),i.sum())`],
  232: [`firm = np.array([r["bank"] for r in rows])
dates = column("year").astype(int)
ix = {(k,t):i for i,(k,t) in enumerate(zip(firm,dates))}
a,b = np.array([(ix[k,t-1],i) for (k,t),i in ix.items() if (k,t-1) in ix]).T
year = dates[b]
r = 100*column("profit")/column(["assets","equity","assets"][mode])
x,y = r[a],r[b]`,
`for t in np.unique(year):
    i = year==t
    if i.sum()<15: continue
    base = np.quantile(x[i],.75 if mode!=2 else .25)
    lead = x[i]>=base if mode!=2 else x[i]<=base
    keep = y[i]>=np.quantile(y[i],.75) if mode!=2 else y[i]<=np.quantile(y[i],.25)
    emit(int(t),100*keep[lead].mean(),100*keep.mean(),lead.sum())`],
  233: [`size = np.log(column("assets"))
rate = 100*column(["opex","profit","opex"][mode])/column("assets")
year = column("year")`,
`for t in np.unique(year):
    i = year==t
    if i.sum()<16: continue
    x = size[i]-size[i].mean()
    y = rate[i]
    if mode==2: y=np.clip(y,*np.quantile(y,[.1,.9]))
    # Deleted residuals from the hat matrix give leave-one-bank-out errors.
    def mae(X):
        h = X@np.linalg.pinv(X)
        return np.mean(abs((y-h@y)/(1-np.diag(h))))
    linear = np.c_[np.ones(len(x)),x]
    curve = np.c_[linear,x*x]
    emit(int(t),mae(curve),mae(linear),np.linalg.lstsq(curve,y,rcond=None)[0][-1])`],
  234: [`base = column(["staff","branches","assets"][mode])
gross = column("loan")/base
net = gross-column("npl")/base
year = column("year")`,
`def rank(z):
    return np.array([1+(z>v).sum() for v in z])
for t in np.unique(year):
    i = year==t
    if i.sum()<12: continue
    x,y = rank(gross[i]),rank(net[i])
    j = np.argmax(abs(x-y))
    bank = rows[np.where(i)[0][j]]["bank"]
    emit(f"{int(t)} {bank}",x[j],y[j],np.mean(abs(x-y)))`],
};
