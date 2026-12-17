import { regionalPrograms } from "../regional-studies/programs";
import { accessPrograms,accessChecks } from "../reviewed/access-programs";
import { strategyPrograms,strategyChecks } from "../reviewed/strategy-programs";
import { corporatePrograms,corporateChecks } from "../reviewed/corporate-programs";
import { assetPrograms,assetChecks } from "../reviewed/asset-programs";
import { accessTechPrograms,accessTechChecks } from "../reviewed/accessTech-programs";
import { linksPrograms,linksChecks } from "../reviewed/links-programs";
import { warningPrograms,warningChecks } from "../reviewed/warning-programs";
import { riskPrograms,riskChecks } from "../reviewed/risk-programs";
import { bankChecks, bankPrograms } from "../reviewed/bank-programs";
import { reviewedPrograms } from "../reviewed/programs";
import { reviews } from "../reviewed";
import { vietnamPrograms } from "../vietnam-studies/programs";
import { vietnamStudies } from "../vietnam-studies";
import { finance1Programs, finance1Sklearn } from "../finance-studies/bank-performance/programs";
import { finance2Programs, finance2Sklearn } from "../finance-studies/corporate-decisions/programs";
import { finance3Programs, finance3Sklearn } from "../finance-studies/equity-portfolios/programs";
import { finance4Programs, finance4Sklearn } from "../finance-studies/market-structure/programs";
import { finance5Programs, finance5Sklearn } from "../finance-studies/international-finance/programs";
import { seriesPrograms, seriesSklearn } from "../series-labs/programs";
import { countryPrograms, countrySklearn } from "../country-labs/programs";
import { bankManagementPrograms, bankManagementSklearn } from "../bank-management-labs/programs";
import { investmentPrograms, investmentSklearn } from "../investment-labs/programs";
import { firmPrograms } from "../firm-labs/programs";
import { digitalPrograms } from "../digital-labs/programs";
import { survivalRisk, survivalTree } from "./survival";
import type { Topic } from "../model";
import { primaryStudies } from "../primary-studies";
import { marketStudies } from "./studies";

export const prepare = `import csv, io, json, math, itertools
from datetime import date
from collections import defaultdict
import numpy as np

def day(value):
    return date.fromisoformat(value).toordinal()

def column(name):
    a = np.array([float(r[name]) for r in rows])
    assert np.isfinite(a).all(), name
    return a

def partition(dates):
    dates = np.array(dates)
    levels = np.unique(dates)
    cut = levels[int(.7 * len(levels))]
    return dates < cut, dates >= cut

def ridge(x, y, penalty=1.0, weights=None):
    weights = np.ones(len(y)) if weights is None else weights
    p = np.eye(x.shape[1]) * penalty
    p[0, 0] = 0
    return np.linalg.solve((x.T*weights) @ x+p, (x.T*weights) @ y)

def groups(key):
    parts = defaultdict(list)
    for r in rows:
        parts[r[key]].append(r)
    return parts

rows = list(csv.DictReader(stream))
assert rows and all(None not in r and all(r.values()) for r in rows)
out = []
def emit(label, estimate, reference, extra):
    out.append([str(label)] + [round(float(v), 6) for v in (estimate, reference, extra)])`;

// Splitting preparation and estimation keeps the notebook cells identical to the lab.
export const marketPrograms: Partial<Record<number,[string,string]>> = {
  ...regionalPrograms,
  ...vietnamPrograms,
  ...digitalPrograms,
  ...bankManagementPrograms,
  ...finance1Programs,
  ...finance2Programs,
  ...finance3Programs,
  ...finance4Programs,
  ...finance5Programs,
  ...investmentPrograms,
  ...firmPrograms,
  ...countryPrograms,
  ...seriesPrograms,
  ...reviewedPrograms,
  ...bankPrograms,
  ...riskPrograms,
  ...warningPrograms,
  ...linksPrograms,
  ...accessTechPrograms,
  ...assetPrograms,
  ...corporatePrograms,
  ...strategyPrograms,
  ...accessPrograms,
  29: [`funds = groups("fund")
tickers = sorted({r["ticker"] for r in rows})
weights = {f:{r["ticker"]:float(r["weightPct"]) for r in block} for f,block in funds.items()}
assert all(len(weights[f]) == len(funds[f]) and 0 < sum(weights[f].values()) <= 100 for f in funds)
vectors = {f:np.array([w.get(t, 0) for t in tickers]) for f,w in weights.items()}
pairs = {}
for a,b in itertools.combinations(vectors, 2):
    u,v = vectors[a],vectors[b]
    shared = np.minimum(u,v).sum()
    pairs[a,b] = (shared / np.maximum(u,v).sum(), shared)`,
`threshold = [.25, .40, .55][mode]
# Single-link communities: merge every connected pair, including indirect links.
component = {f:{f} for f in funds}
for (a,b),(similarity,_) in pairs.items():
    if similarity >= threshold:
        union = component[a] | component[b]
        for f in union:
            component[f] = union
for (a,b),(score,mass) in sorted(pairs.items(),key=lambda p:-p[1][0]):
    emit(a+" / "+b, score, mass, int(b in component[a]))`],
  127: [`from sklearn.ensemble import RandomForestRegressor
assert all(day(r["priorDate"]) < day(r["date"]) for r in rows)
train, test = partition([r["date"] for r in rows])
tenor = column("years")
x = np.c_[tenor, np.log(column("offerBn")), column("initial"), column("priorPct")]
y = 100*(column("awardPct")-column("priorPct"))
forest = RandomForestRegressor(n_estimators=80, min_samples_leaf=5, max_features=.75, random_state=41)
forest.fit(x[train], y[train])
leaves = forest.apply(x[train])
order = y[train].argsort()`,
`q = [.5,.1,.9][mode]
for i in np.flatnonzero(test):
    matches = leaves == forest.apply(x[i:i+1])
    weights = (matches/matches.sum(axis=0)).mean(axis=1)
    j = np.searchsorted(weights[order].cumsum(),q)
    peer = y[train & (tenor==tenor[i])]
    if len(peer):
        emit(rows[i]["date"]+" "+rows[i]["bond"], y[train][order[j]], y[i], np.median(peer))`],
  128: [`x = np.array([column(k) for k in rows[0] if k!="date"]).T
dates = [r["date"] for r in rows]
mask = np.diff([day(d) for d in dates]) <= 10
changes = 100*np.diff(x,axis=0)[mask]
shape = changes-changes.mean(axis=1,keepdims=True)
center = np.median(shape,axis=0)
mad = 1.4826*np.median(abs(shape-center),axis=0)
z = np.clip(shape-center,-3*np.maximum(mad,.1),3*np.maximum(mad,.1))
z -= z.mean(axis=0)
u,s,v = np.linalg.svd(z,full_matrices=False)`,
`loading = v[mode]
if loading[abs(loading).argmax()] < 0:
    loading = -loading
factor = z @ loading
# Two-sided CUSUM, restarted on crossing four standard deviations.
pos = neg = 0
for label,f,shift in zip(np.array(dates[1:])[mask],factor,changes.mean(axis=1)):
    standardized = f/max(factor.std(),1e-8)
    pos,neg = max(0,pos+standardized-.5),min(0,neg+standardized+.5)
    alarm = int(pos >= 4)-int(neg <= -4)
    emit(label, f, shift, alarm)
    if alarm:
        pos = neg = 0`],
  129: [`x = np.c_[column("years"), np.log(column("faceBn")), column("couponPct")]
kind = np.array([r["floating"] for r in rows])
delta = abs(x[:,None]-x[None,:])/np.maximum(np.ptp(x,axis=0),1e-8)
distance = (delta.sum(axis=2)+(kind[:,None]!=kind[None,:]))/4`,
`k = [2,3,4][mode]
# Exact search over the small pilot, not a random initialisation.
choices = itertools.combinations(range(len(rows)),k)
medoids = list(min(choices,key=lambda c:distance[:,c].min(axis=1).sum()))
membership = distance[:,medoids].argmin(axis=1)
for i,g in enumerate(membership):
    a = distance[i,medoids[g]]
    b = np.partition(distance[i,medoids],1)[1]
    emit(rows[i]["bond"]+" / "+rows[medoids[g]]["bond"], a, b, g+1)`],
  130: [`time = np.array([day(r["observedThrough"])-day(r["start"]) for r in rows])
status = column("event")==1
x = np.c_[np.log(column("faceBn")),column("years")]
assert (time>0).all() and status.any()
`+survivalRisk,
survivalTree+`

rng = np.random.default_rng(17)
query = x[[0,3,8][mode]]
pred = np.mean([grow(rng.integers(len(x),size=len(x)),query) for _ in range(100)],axis=0)
for d,p,b in zip(grid,pred,km(np.arange(len(x)))):
    emit(d,100*p,100*b,(time>=d).sum())`],
  131: [`from sklearn.ensemble import GradientBoostingRegressor
lag = np.array([day(r["posted"])-day(r["eventDate"]) for r in rows])
event = np.array([r["event"]=="issue" for r in rows])
x = np.c_[event, np.log(column("faceBn"))]
assert (lag>=0).all()`,
`q = [.5,.8,.9][mode]
fit = GradientBoostingRegressor(loss="quantile",alpha=q,n_estimators=60,
    max_depth=2,min_samples_leaf=3,random_state=18).fit(x,lag)
for r,y,p,key in zip(rows,lag,fit.predict(x),event):
    emit(r["bond"],p,y,np.median(lag[event==key]))`],
  132: [`y = column("changePct")
year = np.array([r["first"][:4] for r in rows])
sector = np.array([r["sector"] for r in rows])
hnx = np.array([r["venue"]=="HNX" for r in rows])
vol = np.log(column("volume"))
def effects(g):
    return (g[:,None]==np.unique(g)).astype(float)
x = np.c_[np.ones(len(y)),hnx,vol-vol.mean(),effects(year),effects(sector)]`,
`# Huber IRLS with Gaussian shrinkage of sector and year intercepts.
penalty = [3.,.5,12.][mode]
prior = np.diag([0.,0.,0.]+[penalty]*(x.shape[1]-3))
beta = np.zeros(x.shape[1])
for step in range(40):
    residual = y-x@beta
    scale = max(1e-6,1.4826*np.median(abs(residual-np.median(residual))))
    w = np.minimum(1,1.345*scale/np.maximum(1e-8,abs(residual)))
    beta = np.linalg.solve((x.T*w)@x+prior,(x.T*w)@y)
for r,g,value,p in zip(rows,year,y,x@beta):
    emit(g+" "+r["venue"]+" "+r["issuer"],p,value,np.median(y[year==g]))`],
  133: [`def hit(r):
    ref,close = [round(1000*float(r[key])) for key in ("reference","close")]
    hnx = r["exchange"]=="HNX"
    band = 10 if hnx else 7
    tick = 100 if hnx or ref>=50000 else 50 if ref>=10000 else 10
    high = max(ref+tick, (ref*(100+band)//(100*tick))*tick)
    low = min(ref-tick, -(-ref*(100-band)//(100*tick))*tick)
    return None if close>high or close<low else int(close==high)-int(close==low)

panel = []
for symbol, block in groups("ticker").items():
    block.sort(key=lambda r:r["date"])
    volume = np.array([float(r["volume"]) for r in block])
    for i in range(10,len(block)-1):
        r,n = block[i:i+2]
        now,later = hit(r),hit(n)
        if None in (now,later) or day(n["date"])-day(r["date"])>7:
            continue
        move = 100*(float(r["close"])/float(r["reference"])-1)
        panel.append((n["date"],symbol,abs(later),abs(now),abs(move),
            np.log(volume[i]/np.median(volume[i-10:i])),int(r["exchange"]=="HNX")))
panel.sort()
train,test = partition([p[0] for p in panel])
y = np.array([p[2] for p in panel])
x = np.c_[np.ones(len(panel)),np.array([p[3:] for p in panel])]
assert 0<y[train].sum()<train.sum()`,
`from sklearn.linear_model import LogisticRegression
model = LogisticRegression(class_weight={0:1,1:[15,5,30][mode]},max_iter=500)
model.fit(x[train,1:],y[train])
alerts = model.predict(x[test,1:])
for symbol in sorted(groups("ticker")):
    m = np.array([p[1]==symbol for p in panel])[test]
    actual = y[test][m]
    pred = alerts[m]
    base = x[test,1][m]
    emit(symbol+" TP",pred@actual,base@actual,actual.sum())
    emit(symbol+" FP",pred@(1-actual),base@(1-actual),(1-actual).sum())
    emit(symbol+" FN",(1-pred)@actual,(1-base)@actual,actual.sum())`],
  134: [`panel = []
for ticker,block in groups("ticker").items():
    block.sort(key=lambda r:r["date"])
    for r,n in zip(block,block[1:]):
        if day(n["date"])-day(r["date"])>7:
            continue
        flow = (float(r["bought"])-float(r["sold"]))/float(r["volume"])
        move = abs(float(r["close"])/float(r["reference"])-1)
        cost = 100*abs(float(n["close"])/float(n["reference"])-1)/(float(n["volume"])/1e6)
        panel.append((n["date"],ticker,flow,move,cost))
panel.sort()
train,test = partition([p[0] for p in panel])
flow,move,y = np.array([p[2:] for p in panel]).T
stress = move>np.quantile(move[train],[.75,.5,.9][mode])`,
`def splines(f):
    return np.c_[f,np.maximum(0,f-.05),np.maximum(0,f-.15)]
base = np.c_[np.ones(len(y)),stress,splines(abs(flow))]
sales = splines(np.maximum(0,-flow))
x = np.c_[base,sales,sales*stress[:,None]]
def estimate(a):
    return a[test]@ridge(a[train],np.log1p(y[train]),.1)
full,null = estimate(x),estimate(base)
for ticker in sorted(groups("ticker")):
    for neg in (False,True):
        pick = (np.array([p[1]==ticker for p in panel]) & ((flow<0)==neg) & (flow!=0))[test]
        if pick.any():
            emit(ticker+(" −" if neg else " +"),full[pick].mean(),np.log1p(y[test][pick]).mean(),null[pick].mean())`],
  135: [`cycles = np.array([r["expiry"] for r in rows])
train,test = partition(cycles)
days = np.array([day(r["expiry"])-day(r["date"]) for r in rows])
share = column("nextVolume")/(column("nearVolume")+column("nextVolume"))
spread = column("near")-column("next")
def basis(a,knots):
    return np.c_[a,np.maximum(a[:,None]-np.array(knots),0)]`,
`time = basis(days/30,[.1,.25,.5])
liquidity = basis(share,[.01,.1,.5])
x = np.c_[np.ones(len(days)),time,liquidity]
if mode==1:
    x = np.c_[np.ones(len(days)),time]
pred = x@ridge(x[train],spread[train],[.2,.2,2][mode])
for i in np.flatnonzero(test):
    matched = spread[train & (days==days[i])]
    if len(matched):
        emit(rows[i]["date"],pred[i],spread[i],np.median(matched))`],
  136: [`total = sum(column(k) for k in ("nearOI","nextOI","quarterOI","farOI"))
bucket = np.array([(day(r["expiry"])-day(r["date"]))//7 for r in rows])
z = np.log(total)
z -= np.array([np.median(z[bucket==b]) for b in bucket])
z = (z-z.mean())/max(z.std(),1e-9)
# Integrated normal likelihood relative to a zero mean; variance fixed at one.
def evidence(block):
    v = [1.,.25,4.][mode]
    return .5*(v*block.sum()**2/(1+len(block)*v)-np.log1p(len(block)*v))`,
`cuts = np.arange(10,len(z)-9)
log_weights = [evidence(z)]
for i in cuts:
    log_weights.append(evidence(z[:i])+evidence(z[i:])-np.log(len(cuts)))
posterior = np.exp(log_weights-np.max(log_weights))
posterior /= posterior.sum()
for i,p in zip(cuts,posterior[1:]):
    emit(rows[i]["date"],100*p,100*posterior[0],z[i])`],
  137: [`from sklearn.tree import DecisionTreeRegressor
matches = []
for week,block in sorted(groups("date").items()):
    def remaining(r):
        return float(r["leftYears"])
    def age(r):
        return float(r["originalYears"])-remaining(r)
    candidates = []
    for a,b in itertools.combinations(sorted(block,key=age),2):
        gap = abs(remaining(a)-remaining(b))
        if gap<=[.5,.25,1.][mode] and age(b)-age(a)>=1:
            candidates.append((gap,a,b))
    used = set()
    for gap,a,b in sorted(candidates,key=lambda t:t[0]):
        if used.intersection([a["bond"],b["bond"]]):
            continue
        used.update([a["bond"],b["bond"]])
        matches.append((week,a["bond"]+"/"+b["bond"],remaining(a),age(b)-age(a),gap,
            np.log(float(a["turnoverBn"])/float(b["turnoverBn"]))))`,
`train,test = partition([m[0] for m in matches])
x = np.array([m[2:5] for m in matches])
y = np.array([m[-1] for m in matches])
tree = DecisionTreeRegressor(max_depth=3,min_samples_leaf=6,random_state=1)
tree.fit(x[train],y[train])
for i,p in zip(np.flatnonzero(test),tree.predict(x[test])):
    emit(matches[i][0]+" "+matches[i][1],p,y[i],np.median(y[train]))`],
  138: [`query = ["allocated wind power","allocated electric vehicles","allocated financing refinancing"][mode].split()
docs = [r["evidence"].lower().split() for r in rows if r["stage"]=="allocation"]
average = np.mean(list(map(len,docs)))
total = sum(float(r["amountBn"]) for r in rows if r["stage"]=="issue")
def bm25(doc):
    value = 0
    for word in query:
        df = sum(word in d for d in docs)
        tf = doc.count(word)
        value += math.log(1+(len(docs)-df+.5)/(df+.5))*tf*2.2/(tf+1.2*(.25+.75*len(doc)/average))
    return value`,
`for r,doc in zip([r for r in rows if r["stage"]=="allocation"],docs):
    topic = "wind" if "wind" in doc else "transport" if "vehicles" in doc else "?"
    eligible = "allocated" in doc and topic==r["category"]
    amount = float(r["amountBn"])
    emit(str(r["page"])+" · "+" ".join(doc),bm25(doc),amount,100*eligible*amount/total)
out.sort(key=lambda r:-r[1])`],
  139: [`rows.sort(key=lambda r:r["announcement"])
train,test = partition([r["announcement"] for r in rows])
volume = column("priorMedianVolume")
y = np.log(column("eventMeanVolume")/volume)
div = np.array([int(r["type"]=="dividend") for r in rows])
venue = np.array([int(r["venue"]=="HNX") for r in rows])
v = np.log(volume)-np.log(volume[train]).mean()
x = np.c_[np.ones(len(rows)),div,venue,v]
if mode==1:
    x = np.c_[x,div*v]
elif mode==2:
    x = x[:,[0,2,3]]`,
`beta = np.linalg.lstsq(x[train],y[train],rcond=None)[0]
for i in np.flatnonzero(test):
    r = rows[i]
    peers = y[train & (venue==venue[i])]
    emit(r["announcement"]+" "+r["issuer"]+" "+r["type"],x[i]@beta,y[i],100*np.mean(peers<=y[i]))`],
  140: [`ratios = {(r["issuer"],r["year"]):100*float(r["loansBn"])/float(r["assetsBn"]) for r in rows}
assert len(ratios)==len(rows) and all(0<=x<=100 for x in ratios.values())
def update(mean,var,value,elapsed):
    variance = var+elapsed*[9,1,36][mode]
    residual = value-mean
    noise = 16*max(1,abs(residual)/(1.5*np.sqrt(variance+16)))
    gain = variance/(variance+noise)
    return mean+gain*residual,(1-gain)*variance`,
`for name,block in groups("issuer").items():
    mean,var,last = None,16,0
    for r in sorted(block,key=lambda r:r["year"]):
        year = r["year"]
        value = ratios[name,year]
        peers = [x for (f,t),x in ratios.items() if f!=name and t==year]
        if mean is None:
            mean = value
        else:
            mean,var = update(mean,var,value,int(year)-last)
        last = int(year)
        if peers:
            emit(name+" "+year,mean,value,np.median(peers))`],
};

export const sklearnIds = [...finance5Sklearn,...finance4Sklearn,...finance3Sklearn,...finance2Sklearn,...finance1Sklearn,...investmentSklearn,...bankManagementSklearn,...countrySklearn,...seriesSklearn,53,54,55,56,57,58,59,60,62,63,65,66,67,68,70,149,150,151,152,153,154,155,156,158,159,160,161,164,165,166,167,168,32,33,34,35,127,131,133,137,142,144,146];

export function marketNotebook(topic:Topic,l:0|1){
  const id=topic.id, guide=marketStudies[id]!, paper=primaryStudies[id]!;
  const [features,model]=marketPrograms[id]!;
  const cells:object[]=[];
  const md=(source:string)=>cells.push({id:"step-"+cells.length,cell_type:"markdown",metadata:{},source});
  const code=(source:string)=>cells.push({id:"code-"+cells.length,cell_type:"code",metadata:{},execution_count:null,outputs:[],source});
  const tr=(en:string,vi:string)=>l?vi:en;
  const filename=topic.slug+".csv";
  const review=reviews[id];
  const research=vietnamStudies[id];
  md("# "+guide.title[l]+"\n\n"+topic.question[l]+"\n\n["+paper.paper[0]+"](https://doi.org/"+paper.paper[2]+")\n\n"+paper.analysis![l]);
  md(tr("## 1. Audit the sample\nPut the downloaded CSV beside this notebook. Use a Python 3 kernel with numpy, pandas, matplotlib and scikit-learn. Run from the top when you change inputs; never fill a missing observation with zero.",
    "## 1. Kiểm tra dữ liệu\nĐặt tệp CSV đã tải cùng thư mục với sổ tay. Chọn môi trường Python 3 có numpy, pandas, matplotlib và scikit-learn. Mỗi lần thay dữ liệu, chạy lại từ đầu. Không tự thay giá trị thiếu bằng số 0.")+"\n\n"+guide.dataNote![l]);
  if(review){
    const [name,url,en,vi]=review.comparison;
    md("### "+tr("Research design","Thiết kế nghiên cứu")+"\n\n"+review.mechanism[l]+"\n\n["+name+"]("+url+") · "+tr(en,vi)+"\n\n"+review.novelty[l]+"\n\n"+review.contribution[l]);
    md("### "+tr("Closest precedent","Đối chiếu nghiên cứu trước")+"\n\n["+review.precedent[0]+"]("+review.precedent[1]+") · "+tr(review.precedent[2],review.precedent[3]));
    md("### "+tr("Sources and definitions","Nguồn và định nghĩa")+"\n\n"+review.sources.map(([name,url])=>"- ["+name+"]("+url+")").join("\n")+"\n\n"+review.notation[l]);
  } else if(research)md("### "+tr("Sources","Nguồn dữ liệu")+"\n\n"+research.sources.map(([name,url])=>"- ["+name+"]("+url+")").join("\n"));
  code(`from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt
import io
stream = io.StringIO(Path("${filename}").read_text(encoding="utf-8-sig"))
${prepare}
source_rows = rows.copy()
data = pd.DataFrame(rows)
display(data.head())
display(data.nunique())
assert not data.duplicated().any()`);
  const checks=bankChecks[id]??accessChecks[id]??strategyChecks[id]??corporateChecks[id]??assetChecks[id]??accessTechChecks[id]??linksChecks[id]??warningChecks[id]??riskChecks[id];
  if(checks)code(checks[0]);
  else if(review)code(id===287?
    `assert not data.duplicated(["source","bank","year"]).any()
display(data.groupby("source").agg(first=("year","min"),last=("year","max"),banks=("bank","nunique"),rows=("year","size")))`:
    `assert not data.duplicated(["country","year"]).any()
assert data.groupby("country").size().min() >= 15
assert "VNM" in set(data.country)
display(data.groupby("year").country.nunique())`);
  md(tr("## 2. Define the observation and construct inputs","## 2. Xác định đơn vị quan sát và lập biến")+"\n\n"+guide.procedure[l]+"\n\n"+guide.modes[l].map((name,i)=>"- mode = "+i+": "+name).join("\n"));
  code(`mode = 0
assert mode in range(${guide.modes[l].length})
out = []
rows = source_rows.copy()
${features}`);
  md(tr("## 3. Estimate and compare","## 3. Ước lượng và đối chiếu")+"\n\n$$"+guide.equation+"$$\n\n"+guide.interpret[l]);
  code(model+"\nresult = pd.DataFrame(out, columns="+JSON.stringify(guide.columns[l])+")\nassert len(result) and np.isfinite(result.iloc[:,1:].values).all()\ndisplay(result.head(10))");
  md(tr("## 4. Inspect the output\nMatch the first rows and the units against the app. The figure follows the row order; labels are in the table. Change mode in step 2 and rerun from there before comparing.",
    "## 4. Đọc kết quả\nĐối chiếu các dòng đầu và đơn vị với ứng dụng. Trục ngang theo thứ tự dòng, nhãn nằm ở cột đầu của bảng. Đổi chế độ ở bước 2 rồi chạy lại từ đó để so sánh."));
  if(review){
    md("### "+tr("Which result would support the claim?","Kết quả nào ủng hộ giả thuyết?")+"\n\n$"+review.contrast[0]+"$\n\n"+tr(review.contrast[1],review.contrast[2]));
    md("### "+tr("Vietnam: check the first setting","Việt Nam: đối chiếu ở cấu hình đầu tiên")+"\n\n"+review.example[l]);
    md("### "+tr("Diagnostics for the selected specification","Kiểm tra kết quả của cấu hình đang chọn")+"\n\n"+review.report[l]);
    if(checks)code(checks[1]);
    if(id===94)code(`alerts = pd.DataFrame(predictions,columns=["country","year","full","base","event","ratio","flow"])
display(pd.crosstab(alerts.ratio,alerts.flow))
alerts["loss_gap"]=(alerts.full-alerts.event)**2-(alerts.base-alerts.event)**2
display(alerts[alerts.country=="VNM"])
display(alerts.groupby(pd.cut(alerts.full,[0,.1,.2,.4,.6,1],include_lowest=True),observed=True).event.agg(["size","mean"]))
display(alerts.groupby("year").loss_gap.mean())
assert (alerts.event==alerts.ratio*alerts.flow).all()
compact = []
for origin in range(2015,2025):
    train,test = year<origin,year==origin
    model = GradientBoostingClassifier(max_depth=2,n_estimators=50,min_samples_leaf=16,learning_rate=.05,random_state=5)
    prob = model.fit(full[train,:-1],y[train]).predict_proba(full[test,:-1])[:,1]
    ref = alerts[alerts.year==origin]
    compact.append([origin,np.mean((prob-y[test])**2),np.mean((ref.full-ref.event)**2),np.mean((ref.base-ref.event)**2)])
display(pd.DataFrame(compact,columns=["year","flow only + base","with gap","baseline"]).set_index("year"))`);
    if(id===282)code(`errors = pd.DataFrame(predictions,columns=["country","year","joint","base","observed","users","lines"])
errors["gap"]=abs(errors.joint-errors.observed)-abs(errors.base-errors.observed)
display(errors.groupby([errors.users>0,errors.lines>0]).gap.agg(["size","mean","median"]))
display(errors[errors.country=="VNM"])
display(errors.groupby("year").gap.mean())
from sklearn.preprocessing import SplineTransformer
curve_check = []
for origin in range(2014,2022):
    train,test = year+h<origin,year==origin
    spline = SplineTransformer(n_knots=4,degree=3,knots="quantile",include_bias=False)
    curves = spline.fit(base[train,3:]).transform(base[:,3:])
    flex = np.c_[base[:,:3],curves]
    cross = (du-du[train].mean())*(db-db[train].mean())
    # predict uses the current fold's train and test masks for standardization and ridge.
    additive,joint = predict(flex),predict(np.c_[flex,cross])
    gap = abs(joint-y[test])-abs(additive-y[test])
    expansion = (du[test]>0)&(db[test]>0)
    curve_check.append([origin,gap.mean(),gap[expansion].mean(),int(expansion.sum())])
display(pd.DataFrame(curve_check,columns=["year","gap","both rising","count rising"]))`);
    if(id===285)code(`paired = pd.DataFrame({"country":[r[0] for r in panel],"year":year,"broad":broad,"narrow":narrow,
                       "change_jobs":jobs,"income":income})
display(pd.crosstab(paired.broad,paired.narrow))
paired["changed"]=paired.broad!=paired.narrow
display(paired[paired.country=="VNM"])
display(paired.groupby(pd.qcut(income,4),observed=True).changed.agg(["size","mean"]))
display(paired[(paired.year-2000)%h==0].groupby("year").changed.mean())`);
    if(id===287)code(`scores = pd.DataFrame(predictions,columns=["source","bank","year","horizon","growth","base","event"])
scores["gap"]=(scores.growth-scores.event)**2-(scores.base-scores.event)**2
display(scores.groupby(["source","horizon"]).gap.agg(["mean","size"]))
lookup={(r["source"],r["bank"],int(r["year"])):r for r in rows}
def fixed_label(r):
    first=lookup[r.source,r.bank,r.year]
    last=lookup[r.source,r.bank,r.year+r.horizon]
    return int((float(last["npl"])-float(first["npl"]))/float(first["loan"])>=cut)
scores["fixed"]=scores.apply(fixed_label,axis=1)
display(pd.crosstab([scores.source,scores.event],scores.fixed))
display(scores.pivot_table(index=["source","year"],columns="horizon",values="gap"))`);
    if(id===94||id===282||id===285){
      md(tr("### How much depends on which economies we observe?\nKeep each economy’s full history together. Resample economies, not independent rows, and give each year equal weight. Compare the 2.5th and 97.5th percentiles with the range after dropping each year. Predictions are held fixed. This is a conditional sensitivity check, not inference about future common shocks or model selection.",
        "### Kết quả phụ thuộc vào thành phần mẫu đến đâu?\nGiữ nguyên chuỗi năm của từng nền kinh tế khi lấy mẫu lại, không rút từng dòng độc lập. Mỗi năm có trọng số bằng nhau. Đối chiếu khoảng từ phân vị 2,5 đến 97,5 với khoảng kết quả khi lần lượt bỏ một năm. Giữ nguyên dự báo đã có. Phép kiểm tra này không tính đến cú sốc chung trong tương lai hay sai số do chọn mô hình."));
      const metric=id===94?"alerts, 'loss_gap'":id===282?"errors, 'gap'":"paired.assign(disagreement=100*paired.changed), 'disagreement'";
      code(`frame, metric = ${metric}
matrix = frame.pivot(index="country",columns="year",values=metric).astype(float)
annual = matrix.mean()
rng = np.random.default_rng(2026)
v = matrix.to_numpy()
weight = rng.multinomial(len(v), np.full(len(v),1/len(v)), size=1000)
counts = weight @ np.isfinite(v).astype(float)
totals = weight @ np.nan_to_num(v)
draws = (totals[counts.min(axis=1)>0] / counts[counts.min(axis=1)>0]).mean(axis=1)
leave_year = (annual.sum()-annual)/(len(annual)-1)
display(pd.Series({"annual mean":annual.mean(),"p2.5":np.quantile(draws,.025),
                   "p97.5":np.quantile(draws,.975),"omit year min":leave_year.min(),
                   "omit year max":leave_year.max()}))`);
    }
    if(id===285)code(`for threshold in (0, .1, .25):
    eligible = jobs <= -threshold
    disagree = ((industry>0)!=(factory>0)) & eligible
    print(threshold, pd.Series(100*disagree).groupby(year).mean().mean())`);
    if(id===287){
      md(tr("### Refit with the initial loan balance\nUse changes in nonperforming balances divided by initial loans for both training and testing. Hold the windows and predictors fixed. Compare two-year minus one-year loss gaps within each source and origin. A negative difference favors the delayed signal. Changes of event prevalence make raw scores across labels incomparable.",
        "### Ước lượng lại với dư nợ đầu kỳ\nLấy phần thay đổi số dư nợ xấu chia cho dư nợ đầu kỳ, cả khi huấn luyện lẫn kiểm tra. Giữ nguyên khoảng thời gian và biến dự báo. Trong mỗi nguồn và năm gốc, lấy chênh lệch sai số ở kỳ hai năm trừ chênh lệch ở kỳ một năm. Giá trị âm ủng hộ giả thuyết tín hiệu xuất hiện muộn. Không so trực tiếp điểm Brier của hai cách gán nhãn vì tần suất biến cố có thể khác nhau."));
      code(`sensitivity = []
for h in (1,2):
    label = np.array([int((float(lookup[src,b,t+h]["npl"])-float(lookup[src,b,t]["npl"]))
                          /float(lookup[src,b,t]["loan"]) >= cut) for src,b,t in keys])
    for src,t in scores[["source","year"]].drop_duplicates().itertuples(index=False,name=None):
        tr = (a[:,0]<t-2)&(a[:,7]==0)
        te = (a[:,0]==t)&(a[:,7]==int(src=="Q4"))
        full = probability(a[tr,1:5],label[tr],a[te,1:5])
        base = probability(a[tr,3:5],label[tr],a[te,3:5])
        diff = np.mean((label[te]-full)**2-(label[te]-base)**2)
        sensitivity.append([src,t,h,diff])
fixed_scores = pd.DataFrame(sensitivity,columns=["source","year","horizon","gap"])
def delay(frame):
    gaps = frame.pivot_table(index=["source","year"],columns="horizon",values="gap")
    return gaps[2]-gaps[1]
display(pd.concat({"ratio":delay(scores),"initial loans":delay(fixed_scores)},axis=1))`);
    }
    if(id>=307&&id<=310){
      const [frame,pair]=id===307?["errors","full,benchmark"]:id===308?["slices","coverage,positive"]:id===309?["slopes","price,risk"]:["timing","forward,reverse"];
      code(`fig,axes=plt.subplots(1,2,figsize=(12,4))
for ax,(name,block) in zip(axes,${frame}.groupby("market")):
    block.set_index("year")[${JSON.stringify(pair!.split(","))}].plot.bar(ax=ax,title=name)
    ax.axhline(0,color="black",lw=.7)
plt.tight_layout()
plt.show()`);
    }
    else if(id===305)code(`fig,axes=plt.subplots(2,1,figsize=(10,6))
for ax,(name,block) in zip(axes,summary.query("n>=2").groupby(level=0)):
    block.droplevel(0)[["lead","post"]].plot.bar(ax=ax,title=name,rot=0)
    ax.axhline(0,color="black",lw=.7)
plt.tight_layout()
plt.show()`);
    else if(id===306)code(`ax=plt.subplots(figsize=(10,5))[1]
ax.hlines(result.iloc[:,0],result.iloc[:,1],result.iloc[:,2],color="#147565",linewidth=4)
ax.scatter(result.iloc[:,3],result.iloc[:,0],color="#ad541e",label="MIX")
ax.axvline(0,color="black",lw=.8)
ax.legend()
plt.tight_layout()
plt.show()`);
    else if(id===299)code(`ax=ranks.groupby("year").stable_direction.mean().plot.bar(figsize=(10,4))
ax.set_ylabel("${tr("Share with robust rank movements","Tỷ lệ thay đổi hạng bền vững")}")
plt.tight_layout()
plt.show()`);
    else if(id===300)code(`fig,axes=plt.subplots(1,2,figsize=(11,4))
for ax,(name,block) in zip(axes,pairs.groupby("market")):
    block.groupby("offset")[["treated","control"]].mean().plot.bar(ax=ax,title=name,rot=0)
    ax.axhline(0,color="black",lw=.8)
plt.tight_layout()
plt.show()`);
    else if(id===303||id===304)code(`fig,axes=plt.subplots(1,2,figsize=(11,4))
for ax,(market,block) in zip(axes,${id===303?"metrics":"scores"}.groupby("market")):
    ${id===303?'block.set_index("origin")[["threshold","linear"]]':'block.pivot(index="origin",columns="h",values="gap")'}.plot(ax=ax,marker="o",title=market)
    ax.axhline(0,color="black",lw=.8)
plt.tight_layout()
plt.show()`);
    else if(id===301||id===302)code(`result.set_index(result.columns[0]).iloc[:,:2].plot.bar(figsize=(11,4))
plt.tight_layout()
plt.show()`);
    else code(`chart=result.set_index(result.columns[0]).iloc[:,:2]
chart.plot(figsize=(11,4),marker=".",rot=45)
plt.tight_layout()
plt.show()`);
  } else if(id===291){
    md(tr("### Verify the matched years\nCheck each source before pooling. A plan for 2024 in a 2023 report is not 2023 use. Compare the HDB and VPB passages and reconcile both cost ratios. Never treat an unselected year as evidence against adoption.",
      "### Kiểm tra năm ghép dữ liệu\nĐối chiếu từng nguồn trước khi gộp. Kế hoạch cho năm 2024 trong báo cáo 2023 không chứng minh dịch vụ đã vận hành năm 2023. So sánh hai đoạn của HDB và VPB, tính lại cả hai tỷ lệ. Năm không có trong mẫu không phải bằng chứng ngân hàng chưa triển khai."));
    code(`assert not data.duplicated(["bank","year"]).any()
audit = data.assign(actual_label=label.astype(int), predicted=predicted.astype(int),
    text_error=abs(forecast-actual), keyword_error=abs(keyword-actual),
    change_pp=actual-cost, source=np.where(annual, "AR", "HV"))
display(audit.loc[audit.bank.isin(["HDB","VPB","TCB"]) & (audit.year.astype(int)>=2022)])
display(pd.crosstab([audit.source, audit.actual_label], audit.predicted))
display(audit.groupby("source")[["text_error","keyword_error"]].mean())
display(audit.loc[audit.predicted!=audit.actual_label, ["bank","year","page","${tr("noteEn","noteVi")}","actual_label","predicted"]])`);
    md(tr("### Two tests, two outcomes\nRead errors in percentage points. Negative differences favour the text score. A high classification accuracy does not imply lower cost errors. Compare equally weighted banks with the passage-weighted errors above.",
      "### Hai phép thử, hai kết quả\nĐơn vị sai số là điểm phần trăm. Chênh lệch âm có lợi cho mô hình văn bản. Phân loại đúng chưa chắc giúp giảm sai số dự báo chi phí. So kết quả khi mỗi ngân hàng có trọng số như nhau với cách tính theo từng đoạn ở trên."));
    code(`errors = audit.groupby("bank")[["text_error","keyword_error"]].mean()
display(errors.mean())
gap = (errors.text_error-errors.keyword_error).sort_values()
ax = gap.plot.barh(color=np.where(gap<0, "#087f75", "#b56c15"), figsize=(9,6))
ax.axvline(0, color="black", lw=1)
ax.set_xlabel("${tr("Text MAE minus keyword MAE (percentage points)", "MAE văn bản trừ MAE từ khóa (điểm phần trăm)")}")
plt.tight_layout()
plt.show()`);
  } else if(id===294){
    md(tr("### Reconcile the note before estimating\nCompare printed subtotals before removing incomplete lines. The count of unique issuer-years matters: ten balances from one audit are not ten auditor changes.",
      "### Đối chiếu thuyết minh trước khi ước lượng\nSo số cộng trên báo cáo trước khi loại dòng thiếu. Đếm số lần đổi theo doanh nghiệp và năm: mười khoản phải thu trong một báo cáo không phải mười lần đổi kiểm toán."));
    code(`assert not data.duplicated(["issuer","counterparty","year"]).any()
amounts = ["openingVND","closingVND"]
notes = data.copy()
notes[amounts] = notes[amounts].apply(pd.to_numeric,errors="coerce")
notes["complete"] = notes.openingVND.gt(0) & notes.closingVND.notna()
display(notes.groupby(["issuer","year","previousAuditor","auditor"]).complete.agg(["size","sum"]))
display(notes[~notes.complete][["issuer","counterparty","year","pdfPage"]+amounts])
checks = notes.groupby(["issuer","year"])[amounts].sum(min_count=1)
assert tuple(checks.loc[("SAB","2017")]) == (405682889005,60734014976)
assert tuple(checks.loc[("PVT","2024")]) == (434827156344,545879688436)
display(checks.loc[["SAB","PVT","PAN","DIG"]])`);
    md(tr("### Does one issuer drive the comparison?\nDrop SAB and refit every held-out prediction, not just the summary. Lower Brier loss means the assigned probabilities are closer to observed outcomes. Compare averaging across lines versus giving each issuer one vote.",
      "### Kết quả có phụ thuộc vào một doanh nghiệp?\nBỏ SAB rồi ước lượng lại từng xác suất ngoài mẫu, không chỉ bỏ dòng khi tính trung bình. Điểm Brier càng thấp thì xác suất ước lượng càng sát kết quả. So cách tính theo từng dòng và cách cho mỗi doanh nghiệp trọng số bằng nhau."));
    code(`def refit_losses(subset):
    losses = []
    for i in np.flatnonzero(subset):
        peer = subset & (issuers != issuers[i])
        same = peer & (switched == switched[i])
        def brier(mask):
            estimate = (1 + retained[mask].sum()) / (2 + mask.sum())
            return (estimate - float(retained[i]))**2
        losses.append((issuers[i],brier(same),brier(peer)))
    return pd.DataFrame(losses,columns=["issuer","switch_model","pooled"])
full = refit_losses(np.ones(len(issuers),dtype=bool))
np.testing.assert_allclose(full.iloc[:,1:], (result.iloc[:,1:3].values/100-retained[:,None])**2, atol=2e-8)
reduced = refit_losses(issuers!="SAB")
scores = pd.DataFrame({
    "all / row": full.iloc[:,1:].mean(),
    "all / issuer": full.groupby("issuer").mean().mean(),
    "ex SAB / row": reduced.iloc[:,1:].mean(),
    "ex SAB / issuer": reduced.groupby("issuer").mean().mean()
}).T
display(scores)
ax = scores.plot.bar(rot=15, color=["#087f75","#b56c15"],figsize=(9,4))
ax.set_ylabel("${tr("Brier loss","Điểm Brier")}")
plt.tight_layout()
plt.show()`);
  } else code(`ax = result.iloc[:,1:${guide.chart==="bars"?2:3}].plot(kind="${guide.chart==="line"?"line":"bar"}",figsize=(11,4),rot=45)
ax.set_title(${JSON.stringify(guide.title[l])})
ax.set_xlabel("${tr("Result row","Dòng kết quả")}")
plt.tight_layout()
plt.show()`);
  if(research||review){
    md("## 5. "+tr("Sensitivity across specifications","Kiểm tra độ nhạy theo từng cách ước lượng")+"\n\n"+(review??research)!.report[l]);
    code(`def compare_modes(mode):
    rows = [r.copy() for r in source_rows]
    out = []
    def emit(label, estimate, reference, extra):
        out.append([str(label)] + [round(float(v), 6) for v in (estimate, reference, extra)])
${(features+"\n"+model).split("\n").map(line=>"    "+line).join("\n")}
    return pd.DataFrame(out, columns=${JSON.stringify(guide.columns[l])})
variants = {label: compare_modes(i) for i,label in enumerate(${JSON.stringify(guide.modes[l])})}
pd.testing.assert_frame_equal(result, list(variants.values())[mode])
display(pd.concat(variants).round(5))`);
    md("## 6. "+tr("Falsification and extension","Kiểm tra phản chứng và mở rộng")+"\n\n"+(review?review.extension[l]:research!.extension[l]+"\n\n"+research!.protocol[l]));
  }
  if(id===225){
    md(tr("### Fixed cohort and merger check\nUse the same banks in every eligible year. Recalculate both denominators, then compare first negative gaps. In the last year combine the first two lenders without changing total lending. Verify the HHI identity.",
      "### Cố định nhóm và kiểm tra sáp nhập\nChỉ giữ ngân hàng có mặt trong mọi năm đủ điều kiện. Tính lại hai mẫu số rồi tìm năm đầu có chênh lệch âm. Ở năm cuối, gộp hai ngân hàng có dư nợ lớn nhất mà không đổi tổng dư nợ và kiểm tra đẳng thức HHI."));
    code(`p = data.copy()
p[['year','loan','dep','assets']] = p[['year','loan','dep','assets']].apply(pd.to_numeric)
assert not p.duplicated(['bank','year']).any()
p = p[p.groupby('year').bank.transform('size') >= 15]
fixed = p[p.groupby('bank').year.transform('size') == p.year.nunique()]
def measures(v):
    s = np.sort(100 * v / v.sum())[::-1]
    gini = (len(s)-1-2*np.arange(len(s))) @ s / (100*len(s))
    return [s@s, *[s[:k].sum() for k in (3,4,5)], gini]
metrics = pd.DataFrame([[name,year,key,*measures(frame[key].values)]
    for name,table in [('all',p),('fixed',fixed)]
    for year,frame in table.groupby('year') for key in ['loan','dep','assets']],
    columns=['panel','year','key','HHI','CR3','CR4','CR5','Gini'])
wide = metrics.pivot(index=['panel','year'],columns='key',values='HHI')
gap = (wide.loan-wide.dep).unstack('panel')
display(gap)
display(gap.where(gap<0).apply(lambda col: col.first_valid_index()))
v = p[p.year==p.year.max()].loan.sort_values(ascending=False).to_numpy()
delta = measures(np.r_[v[:2].sum(),v[2:]])[0] - measures(v)[0]
assert np.isclose(delta, 2 * (100*v[0]/v.sum()) * (100*v[1]/v.sum()))
print('Δ HHI:',delta)
metrics.to_csv('bank-metrics.csv',index=False)`);
  }
  if(review)md("## 7. "+tr("Report the findings","Trình bày kết quả")+"\n\n"+review.report[l]);
  else md(tr("## 5. Report limits and plan a robustness check","## 5. Nêu giới hạn và kiểm tra độ bền")+"\n\n"+guide.extension[l]+"\n\n"+topic.design[l]);
  code('result.to_csv("'+topic.slug+'-results-"+str(mode)+".csv",index=False,encoding="utf-8-sig")');
  return {nbformat:4,nbformat_minor:5,metadata:{kernelspec:{name:"python3",language:"python",display_name:"Python 3"}},cells};
}
