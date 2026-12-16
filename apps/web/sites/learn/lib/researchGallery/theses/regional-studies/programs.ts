// First block builds inputs, second block estimates and evaluates. Shared with both notebooks.
export const regionalSklearn: number[] = [];
export const regionalPrograms: Partial<Record<number,[string,string]>> = {
  275: [`b,s=column("buyers_mn"),column("spend_usd")
h=mode+1`,
`for t in range(h,len(rows)):
    acq=(b[t]-b[t-h])*(s[t]+s[t-h])/2000
    cart=(s[t]-s[t-h])*(b[t]+b[t-h])/2000
    emit(rows[t]["year"],acq,cart,(b[t]*s[t]-b[t-h]*s[t-h])/1000)`],
  276: [`h=mode+1`,
`for yr,g in sorted(groups("year").items()):
    rates={r["country"]:float(r["mobile"])/float(r["broadband"]) for r in g if float(r["broadband"])>=h}
    peers=[v for c,v in rates.items() if c!="VNM"]
    if "VNM" in rates and len(peers)>=3: emit(yr,rates["VNM"],np.median(peers),len(peers))`],
  277: [`shift=[0,1,10][mode]`,
`for yr,g in sorted(groups("year").items()):
    x=np.log([float(r["servers"])+shift for r in g])
    y=np.array([float(r["users"]) for r in g])
    i=next(i for i,r in enumerate(g) if r["country"]=="VNM")
    peers=np.arange(len(x))!=i
    slope,a=np.polyfit(x[peers],y[peers],1)
    emit(yr,y[i],a+slope*x[i],slope)`],
  278: [`h=mode+2`,
`for c,g in groups("country").items():
    y=np.array([float(r["users"]) for r in g])
    a,b=[],[]
    for t in range(h,len(g)):
        trend=np.polyfit(np.arange(h),y[t-h:t],1)
        a.append(abs(np.clip(np.polyval(trend,h),0,100)-y[t]))
        b.append(abs(y[t-1]-y[t]))
    emit(c,np.mean(a),np.mean(b),len(a))`],
  279: [`h=mode+1`,
`for c,g in groups("country").items():
    a,b=(np.array([float(r[k]) for r in g]) for k in ("industry","fdi"))
    y=a[h:]-a[:-h]
    x=b[:-h]
    flag=x>=np.median(x)
    emit(c,y[flag].mean(),y[~flag].mean(),np.polyfit(x,y,1)[0])`],
  280: [`h=mode+3`,
`for c,g in groups("country").items():
    changes=[100*np.log(float(v["tourism"])/float(u["tourism"])) for u,v in zip(g,g[1:]) if int(v["year"])==1+int(u["year"])]
    if len(changes)>h+1 and int(g[-1]["year"])==2020:
        block=changes[-h-1:-1]
        emit(c,abs(changes[-1]),np.median(np.abs(block)),np.std(block))`],
  281: [`h=mode+2`,
`for c,g in groups("country").items():
    v=np.array([float(r["fdi"]) for r in g])
    base=np.mean(v[15-h:15])
    emit(c,v[15]-base,np.mean(v[-h:])-base,float(g[15]["export"]))`],
  282: [`h=mode`,
`for c,g in groups("country").items():
    x,y=(np.diff([float(r[k]) for r in g]) for k in ("users","fdi"))
    x=x[:len(y)-h]
    y=y[h:]
    full=np.corrcoef(x,y)[0,1]
    keep=np.arange(len(y))!=abs(y).argmax()
    emit(c,full,np.corrcoef(x[keep],y[keep])[0,1],len(y))`],
  283: [`h=mode+1`,
`for end in range(2005+h,2025):
    d={c:{int(r["year"]):float(r["income"]) for r in g} for c,g in groups("country").items()}
    rates={c:100*np.log(v[end]/v[end-h])/h for c,v in d.items()}
    peers=[v for c,v in rates.items() if c!="VNM"]
    emit(end,rates["VNM"],np.median(peers),np.std([np.log(v[end]) for v in d.values()]))`],
  284: [`h=mode+1`,
`for c,g in groups("country").items():
    x,y=(np.array([float(r[k]) for r in g]) for k in ("export","imports"))
    z=np.array([float(r["growth"]) for r in g])[h:]
    emit(c,np.corrcoef((x+y)[:-h],z)[0,1],np.corrcoef((x-y)[:-h],z)[0,1],len(z))`],
  285: [`h=mode+1`,
`for c,g in groups("country").items():
    a,b=(np.array([float(r[k]) for r in g]) for k in ("industry","employment"))
    x,y=a[h:]-a[:-h],b[h:]-b[:-h]
    emit(c,x.mean(),y.mean(),100*np.mean(x*y<0))`],
  286: [`h=mode+1`,
`for c,g in groups("country").items():
    u,y=(np.array([float(r[k]) for r in g]) for k in ("users","growth"))
    x=np.column_stack([np.ones(len(y)-h-1),y[h:-1],u[h:-1]-u[:-h-1]])
    z=y[h+1:]
    err=[]
    for t in range(8,len(z)):
        err.append([abs(z[t]-x[t,:j]@ridge(x[:t,:j],z[:t],1)) for j in (3,2)])
    emit(c,*np.mean(err,axis=0),len(err))`],
};
