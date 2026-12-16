// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const bankManagementSklearn: number[] = [];
export const bankManagementPrograms: Partial<Record<number,[string,string]>> = {
  201: [`panel = []
for bank, g in groups("bank").items():
    ordered = sorted(g, key=lambda r: int(r["year"]))
    for a, b in zip(ordered, ordered[1:]):
        if int(b["year"])-int(a["year"]) != 1:
            continue
        change = lambda key: 100*(float(b[key])-float(a[key]))/float(a["assets"])
        growth, deposits, equity = [change(key) for key in ("assets","deposits","equity")]
        panel.append((bank, int(b["year"]), growth, deposits, equity, growth-deposits-equity))
bank = np.array([r[0] for r in panel])
year, growth, dep, capital, other = np.array([r[1:] for r in panel]).T
assert np.allclose(dep+capital+other,growth)
y = [dep,capital,other][mode]`,
`# Partial out bank and year intercepts in the unbalanced sample.
effects = np.c_[bank[:,None]==np.unique(bank), year[:,None]==np.unique(year)]
def slope(x,y):
    z = np.c_[x,y]
    a,b = (z-effects@np.linalg.lstsq(effects,z,rcond=None)[0]).T
    return a@b/(a@a)
beta = slope(growth,y)
for t in np.unique(year):
    ix = year==t
    emit(int(t),y[ix].mean(),growth[ix].mean(),beta)`],
  202: [`assets = column("assets24")
opening = column("customer23")+column("interbank23")
closing = column("customer24")+column("interbank24")
base = [(opening+closing)/2,closing,opening][mode]
expense = column("depositExpense24")
rate = 100*expense/base
distance = abs(np.log(assets[:,None]/assets))
np.fill_diagonal(distance,np.inf)`,
`# Symmetric decomposition of the rate difference into numerator and base effects.
for i in assets.argsort():
    j = distance[i].argmin()
    price = 50*(expense[i]-expense[j])*(1/base[i]+1/base[j])
    volume = 50*(expense[i]+expense[j])*(1/base[i]-1/base[j])
    assert np.isclose(price+volume,rate[i]-rate[j])
    emit(rows[i]["bank"]+" / "+rows[j]["bank"],rate[i],rate[j],100*price)`],
  203: [`cap = [30,90,180][mode]
pairs = []
for bank, issues in groups("bank").items():
    senior = [r for r in issues if r["class"]=="Senior"]
    for bond in issues:
        if bond["class"]!="Subordinated": continue
        gap = lambda r: abs(day(r["date"])-day(bond["date"]))
        peer = min(senior,key=lambda r:(gap(r),r["bond"]))
        if gap(peer)>cap: continue
        duration = lambda r: (day(r["maturity"])-day(r["date"]))/365.25
        pairs.append((bond,peer,duration(bond)-duration(peer)))`,
`# Keep the sign, date and tenor mismatch visible; no unsupported credit-spread regression.
for b,p,tenor in sorted(pairs,key=lambda item:item[0]["date"]):
    emit(b["bond"]+" / "+p["bond"],float(b["coupon"]),float(p["coupon"]),tenor)`],
  204: [`npl = column("group3")+column("group4")+column("group5")
general,specific,other = [column(k) for k in ("general","specific","other")]
assert npl.min()>0
broad = 100*(general+specific+other)/npl
common = 100*(general+specific)/npl
selected = [common,100*specific/npl,100*(general+specific)/column("group5")][mode]`,
`years = column("year")
for t in np.unique(years):
    subset = np.where(years==t)[0]
    for i in subset[np.argsort(-selected[subset])]:
        rank = lambda a: 1+np.sum(a[subset]>a[i])
        emit(rows[i]["bank"]+" "+str(int(t)),selected[i],broad[i],rank(broad)-rank(selected))`],
};
