export const linksPrograms:Record<number,[string,string]>={
  320:[`panel = {(r["bank"],int(r["year"])):r for r in rows}
def profile(b,t):
    r = panel[b,t]
    return np.array([float(r[k]) for k in ("scale","loanRatio","depositRatio","reserveRatio")])

def matches(b,t,k):
    # Exclude known links up to the outcome year, not future disclosures.
    known = {i for (i,y),v in panel.items() if y<=t+1 and v["evidence"]!="NA"}
    pool = sorted(i for i,y in panel if y==t and i not in known
                  and all((i,t+j) in panel for j in [-2,-1,1]))
    x = np.array([profile(i,t-1) for i in pool])
    distance = ((x-profile(b,t-1))/x.std(axis=0))**2
    return [pool[j] for j in np.argsort(distance.sum(axis=1))[:k]]`,
`for (b,t),r in sorted(panel.items()):
    if r["evidence"]!="launch": continue
    peers = matches(b,t,[3,5,1][mode])
    def change(i):
        old,base,end = [profile(i,t+j) for j in [-2,-1,1]]
        return np.array([end[1]-base[1],end[2]-base[2],base[1]-old[1]])
    gap = change(b)-np.mean([change(i) for i in peers],axis=0)
    emit(b+" "+str(t),*gap)`],
  321:[`bands = sorted(set(column("low")))
position = {(r["state"],r["quarter"]):bands.index(float(r["low"])) for r in rows}
base = {r["state"]:(float(r["fintech"])/5,float(r["ceiling"]))
        for r in rows if r["quarter"]=="2022Q4"}

def slope(sample):
    # Each state contributes once at this horizon.
    x,c,y0,lag,y = np.array(sample).T
    X = np.column_stack([np.ones(len(y)),x,y0,y0-lag,c])
    return np.linalg.lstsq(X,y-y0,rcond=None)[0][1]`,
`year = [2022,2019,2005][mode]
for h in range(1,13):
    q = str(year+1+(h-1)//4)+"Q"+str(1+(h-1)%4)
    data = []
    for s,(dose,cap) in sorted(base.items()):
        if (s,q) not in position: continue
        data.append([dose,cap,position[s,str(year)+"Q4"],
                     position[s,str(year-1)+"Q4"],position[s,q]])
    sample = np.array(data)
    raw = np.polyfit(sample[:,0],sample[:,-1]-sample[:,2],1)[0]
    emit("Q+"+str(h),slope(data),raw,len(data))`],
};

export const linksChecks:Record<number,[string,string]>={
  320:[`assert not data.duplicated(["bank","year"]).any()
display(data[data.evidence=="launch"])`,
`for (b,t),r in panel.items():
    if r["evidence"]=="launch":
        print(b,t,matches(b,t,[3,5,1][mode]))
display(pd.DataFrame(out))`],
  321:[`assert not data.duplicated(["state","quarter"]).any()
display(data.groupby("state").size().value_counts())`,
`display(pd.DataFrame(out,columns=["h","adjusted","raw","N"]))`],
};
