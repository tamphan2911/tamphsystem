import { marketNotebook, marketPrograms } from "../market-labs/programs";
import type { Topic } from "../model";
import { primaryStudies } from "../primary-studies";
import { reports } from "./studies";
import { observationsFor } from "./data";

const programs: Record<number,string> = {
  17: `groups = (['liquidity'], ['operations','activity'], ['interest','market','fx']) if topic == 17 else (
    ['flood','drought','disaster','climate'], ['emissions','carbon','energy','transition'], list(df.columns[4:]))
terms = groups[mode]
f = df[terms]
n = (f > 0).sum()
if topic == 17:
    weight = np.log((len(df)+1)/(n+1))
    df['score'] = (f*weight).sum(axis=1) / np.sqrt(df.length)
else:
    weight = np.log((len(df)+1)/(n+0.5))
    norm = 1.2*(0.25 + 0.75*df.length/df.length.mean())
    df['score'] = ((2.2*f*weight) / f.add(norm,axis=0)).sum(axis=1)
out = df[df.score>0].sort_values('score',ascending=False,kind='stable')`,
  18: `records = []
for year, new in df.groupby('year'):
    old = df[df.year==year-1]
    if old.empty: continue
    a = old.iloc[:,5:].to_numpy(float)
    idf = 1 + np.log((len(a)+1)/(1+(a>0).sum(axis=0)))
    for _, row in new.iterrows():
        v = row.iloc[5:].to_numpy(float)*idf
        candidates = []
        for (_, other), w in zip(old.iterrows(),a*idf):
            if mode==0 and row.segment!=other.segment: continue
            denom = np.linalg.norm(v)*np.linalg.norm(w)
            if denom: candidates.append((v@w/denom,other.segment))
        if candidates:
            score,match = max(candidates,key=lambda x:x[0])
            records.append(dict(year=year,segment=row.segment,priorSegment=match,score=score))
out = pd.DataFrame(records)`,
  19: `y = (df.profit/df.assets).to_numpy()
z = (100*df.iloc[:,6:17].sum(axis=1)/df.length).to_numpy()
records = []
for i in range(2,len(y)-1):
    beta = (z[:i] @ np.diff(y[:i+1])) / (z[:i] @ z[:i] + [0.1,1,10][mode])
    records.append(dict(year=df.year.iloc[i+1],baseline=100*y[i],score=100*(y[i]+beta*z[i]),actual=100*y[i+1]))
out = pd.DataFrame(records)`,
  21: `prev = df.groupby('issuer').shift()
gap = (pd.to_datetime(df.end)-pd.to_datetime(prev.end)).dt.days
ar = df.receivables-prev.receivables
inv = df.inventory-prev.inventory
df['score'] = 200*[ar,inv,ar+inv][mode]/(df.assets+prev.assets)
out = df[(gap>330)&(gap<400)].sort_values('score',ascending=False,kind='stable')`,
  22: `a = df.profit if mode==1 else df.cfo
df['score'] = a-df.profit if mode==0 else 100*a/df.assets.replace(0,np.nan)
out = df.dropna(subset=['score'])`,
  23: `records = []
for issuer, group in df.groupby('issuer',sort=False):
    g = group.copy().reset_index(drop=True)
    end = pd.to_datetime(g.end)
    gap = end.diff().dt.days
    for col in ['ytdCfo','ytdProfit']:
        delta = g[col].diff().where((gap.sub(91).abs()<=13)&((g.days.diff()-gap).abs()<=1))
        g[col+'_q'] = g[col].where(g.days<110,delta)
    for i in range(4,len(g)):
        w = g.iloc[i-4:i+1]
        if w[['ytdCfo_q','ytdProfit_q']].isna().any().any(): continue
        if any(abs((end[i]-end[i-k]).days-91*k)>15 for k in range(1,5)): continue
        if g.filed[i-1]>=g.filed[i]: continue
        baseline = g.ytdCfo_q[i-4]
        estimate = baseline + 0.25*mode*(g.ytdProfit_q[i-1]-g.ytdCfo_q[i-1])
        records.append(dict(issuer=issuer,end=g.end[i],baseline=baseline,score=estimate,actual=g.ytdCfo_q[i]))
out = pd.DataFrame(records)`,
  24: `records = []
for issuer,g in df.groupby('issuer',sort=False):
    g = g.reset_index(drop=True)
    q = g.valueIndex.shift().rolling(12).quantile((mode+1)/10)
    dates = pd.to_datetime(g.week)
    for i in range(12,len(g)-1):
        if (dates[i+1]-dates[i]).days!=7: continue
        records.append(dict(issuer=issuer,week=g.week[i+1],threshold=q[i],score=int(g.valueIndex[i]<q[i]),actual=int(g.valueIndex[i+1]<q[i])))
out = pd.DataFrame(records)
display(pd.crosstab(out.actual,out.score))`,
  25: `x = df.pivot(index='week',columns='issuer',values='returnPercent')
assert x.notna().all().all()
if mode!=2: x=x.iloc[mode*25:mode*25+25]
R = .9*x.corr().values + .1*np.eye(x.shape[1])
np.fill_diagonal(R,1)
D = np.sqrt(2*(1-R))
groups = [[i] for i in range(len(R))]
while len(groups)>4:
    _,i,j=min((D[np.ix_(a,b)].mean(),i,j) for i,a in enumerate(groups) for j,b in enumerate(groups) if j>i)
    groups[i].extend(groups.pop(j))
out = pd.DataFrame({'issuer':x.columns,'score':[next(k+1 for k,g in enumerate(groups) if i in g) for i in range(len(R))]})
fig, ax = plt.subplots(figsize=(8,8))
fig.colorbar(ax.imshow(R,vmin=-1,vmax=1,cmap="RdBu_r"),ax=ax)
ax.set_xticks(range(len(R)),x.columns,rotation=90)
ax.set_yticks(range(len(R)),x.columns)
plt.show()`,
  26: `y = df[['y2','y5','y10'][mode]]
df['score'] = y.shift()
df['actual'] = y
out = df.dropna().copy()
out['errorBp'] = 100*(out.score-out.actual)
print("RMSE (bp)",np.sqrt((out.errorBp**2).mean()))`,
  28: `r = df[['market','smb','hml'][mode]]
df['score'] = r.rolling(12).std(ddof=1)
df['threshold'] = df.score.shift().rolling(60).quantile(.8)
df['next'] = r.shift(-1)
out = df.dropna().copy()
out['high'] = out.score>out.threshold
display(out.groupby('high').next.agg(['size','mean','std']))`,
  30: `p = [0.90,0.95,0.99][mode]
df['actual'] = 100*np.log(df.vndPerUsd/df.vndPerUsd.shift()).abs()
df['score'] = df.actual.shift().rolling(60).quantile(p)
out = df.dropna().copy()
u = out.actual-out.score
out['breach'] = u>0
out['loss'] = np.maximum(p*u,(p-1)*u)
print(out.breach.mean(),out.loss.mean())`,
  115: `df['score'] = df.cue.str.contains('ngoại trừ').astype(int)
df['label'] = np.select([df.score.eq(1),df.cue.str.contains('trung thực và hợp lý')],['qualified','fair'],'check')
out = df[df.score==1] if mode else df`,
  116: `def tokens(name):
    return set(name.lower().split()) - {'công','ty','tnhh'}
records = []
for i,row in df.iterrows():
    for _,other in df.iloc[:i].iterrows():
        a,b = tokens(row.legal),tokens(other.legal)
        sim = 1 if mode and row.alias==other.alias else len(a&b)/len(a|b)
        records.append(dict(left=row.legal,right=other.legal,year=row.year,prior=other.year,score=sim))
out = pd.DataFrame(records).sort_values('score',ascending=False,kind='stable')`,
  117: `terms = ['nợ ngắn hạn','vốn chủ sở hữu âm','khấu hao']
out = df[df.section=='emphasis'].copy()
out['score'] = out.cues.map(lambda s:sum(w in s for w in terms))
if mode: out = out[out.cues.str.contains(terms[mode-1])]`,
  118: `df['score'] = df.assets/1000**mode-(df.liabilities+df.equity)
out = df`,
  119: `df['score'] = df.comparative - df.profit
df['review'] = df.score.abs()>0.5*mode
out = df`,
  120: `df['actual'] = (pd.to_datetime(df.filed)-pd.to_datetime(df.end)).dt.days
df['score'] = df.groupby('issuer').actual.transform(lambda x:x.shift().rolling([1,3,5][mode],min_periods=1).median())
out = df.dropna(subset=['score'])`,
  121: `def amount(s):
    return float(s.replace('.','').replace(',','.'))
out = df[df.context=='balance'].copy()
a,b = out.closing.map(amount),out.opening.map(amount)
out['score'] = [a,b,a-b][mode]`,
  122: `def classify(r):
    if mode: return int('đảm bảo' in r.cues)
    if not re.fullmatch(r'[0-9]{4}-[0-9]{2}',r.context): return 0
    return -1 if 'không có' in r.cues else int('có tài sản đảm bảo' in r.cues)
df['score'] = df.apply(classify,axis=1)
out = df`,
  123: `def sim(a,b):
    if mode and ('địa lý' in a)!=('địa lý' in b): return 0
    x,y = set(a.lower().split()),set(b.lower().split())
    return len(x&y)/len(x|y)
out = df[df.year==2024].copy()
out['score'] = out.apply(lambda r:max((sim(r.heading,t) for t in df.loc[(df.issuer==r.issuer)&(df.year==2023),'heading']),default=0),axis=1)`,
  124: `df['role'] = np.select([df.cue.str.contains('không hưởng'),df.cue.str.contains('đăng ký')],[1,2],3)
df['when'] = pd.to_datetime(df.date,format='%d/%m/%Y')
df['score'] = (df.when-df.groupby(['issuer','event']).when.transform('first')).dt.days
out = df[df.role==mode] if mode else df`,
  125: `sig = df.iloc[:,6:6+8*(mode+1)]
df['score'] = (sig==sig.shift()).mean(axis=1)
out = df[df.issuer.eq(df.issuer.shift())&df.year.eq(df.year.shift())].sort_values('score',ascending=False,kind='stable')`,
  126: `df['score'] = [df.promise+df.target+df.byYear,df.outstanding,df.package+df.limit][mode]
out = df[(df.number>0)&(df.score>0)].sort_values('score',ascending=False,kind='stable')`,
};

export function reportNotebook(t:Topic,l:0|1){
  if(marketPrograms[t.id])return marketNotebook(t,l);
  const id=t.id,p=reports[id]!,paper=primaryStudies[id]!,table=observationsFor(id);
  const tr=(a:string,b:string)=>l?b:a;
  const cells:object[]=[];
  const md=(source:string)=>cells.push({id:"step-"+cells.length,cell_type:"markdown",metadata:{},source});
  const code=(source:string)=>cells.push({id:"code-"+cells.length,cell_type:"code",metadata:{},execution_count:null,outputs:[],source});
  md("# "+t.title[l]+"\n\n"+t.question[l]+"\n\n["+paper.paper[0]+"](https://doi.org/"+paper.paper[2]+")\n\n"+paper.analysis![l]);
  md(tr("## 1. Load the prepared extract\nKeep the CSV next to this notebook. Install pandas, numpy and matplotlib in the current kernel if missing. The sample is a worked benchmark, not a population estimate.",
    "## 1. Đọc mẫu thực hành\nĐặt CSV cùng thư mục với sổ tay. Nếu thiếu thư viện, cài pandas, numpy và matplotlib trong môi trường đang chạy. Mẫu dùng để kiểm tra quy trình, không đại diện tổng thể."));
  code(`from pathlib import Path
import re
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
path = Path("${t.slug}.csv")
raw = pd.read_csv(path, encoding="utf-8-sig", dtype={"opening":str,"closing":str})
display(raw.head())
print(raw.shape)`);
  if(p.dataNote)md(p.dataNote[l]);
  if(id===24||id===25)md(tr("VCI · 20 liquid Vietnamese stocks, 2025. For each Friday-ending week sum daily close × volume and rebase to 100 in the first observed week. This proxy is not official traded value. Returns in percent use the last available close against the previous observed week. The initial base week and incomplete final week are excluded.",
    "VCI · 20 cổ phiếu Việt Nam có giao dịch thường xuyên năm 2025. Cộng giá đóng cửa nhân khối lượng theo tuần kết thúc thứ Sáu, lấy tuần đầu làm gốc 100. Đây không phải giá trị khớp lệnh chính thức. Lợi suất tuần tính theo phần trăm từ hai giá đóng cửa cuối tuần quan sát được. Bỏ tuần gốc và tuần cuối chưa đủ dữ liệu."));
  md(tr("## 2. Check the unit of observation\nReview missing values and duplicate records. Keep the original order; do not fill gaps with zero. Compare your source with the document page or filing accession.",
    "## 2. Kiểm tra đơn vị quan sát\nXem cột thiếu và dòng trùng. Giữ thứ tự gốc, không thay ô thiếu bằng số 0. Đối chiếu với trang báo cáo hoặc mã hồ sơ công bố.")+"\n\n"+t.sample[l]);
  code(`assert list(raw.columns) == ${JSON.stringify(table[0])}
assert not raw.empty and raw.iloc[:,0].notna().all()
if 'date' in raw:
    period = pd.to_datetime(raw.date).dt.to_period('M')
    assert list(period) == list(pd.period_range(period.iloc[0],period.iloc[-1],freq='M'))
display(raw.isna().sum())
print(raw.duplicated().sum())`);
  md(tr("## 3. Choose a specification","## 3. Chọn cách tính")+"\n\n"+p.procedure[l]+"\n\n$$"+p.equation+"$$\n\n"+p.modes[l].map((m,i)=>"- mode = "+i+": "+m).join("\n"));
  code(`topic = ${id}
mode = 0
assert mode in range(${p.modes[l].length})
df = raw.copy()
${programs[id===20?17:id]}`);
  md(tr("## 4. Reconcile results\nCompare the first five results to the web app at the same setting. For forecasts the dashed series is observed; inspect the mean absolute error and the largest misses. Otherwise check the ranking or flags against the original evidence. The horizontal axis follows output order.",
    "## 4. Đối chiếu kết quả\nSo năm dòng đầu với ứng dụng ở cùng chế độ. Với dự báo, đường nét đứt là số thực tế; xem sai số tuyệt đối bình quân và các trường hợp lệch nhiều nhất. Với bài khác, đối chiếu thứ hạng hoặc cờ cảnh báo với tài liệu gốc. Trục ngang theo thứ tự kết quả."));
  code(`assert len(out) and np.isfinite(out.score).all()
display(out.head(10))
view = out.reset_index(drop=True)
fig, ax = plt.subplots(figsize=(10,4))
if 'threshold' in view:
    ax.plot(view.score)
    ax.plot(view.threshold,'--')
elif 'actual' in view:
    ax.plot(view.score,label="${tr("Forecast","Dự báo")}")
    ax.plot(view.actual,'--',label="${tr("Observed","Thực tế")}")
    ax.legend()
    print("MAE", (view.score-view.actual).abs().mean())
else:
    ax.bar(view.index[:30],view.score[:30],color='#14877a')
ax.set_title("${p.title[l]}")
plt.tight_layout()
plt.show()`);
  md(tr("## 5. Extend and report","## 5. Mở rộng và báo cáo")+"\n\n"+t.design[l]+"\n\n"+p.extension[l]+"\n\n"+tr("Rerun steps 3–4 with another mode. Keep the same units, show exclusions and explain one disagreement before interpreting the result.","Chạy lại bước 3–4 với chế độ khác. Giữ nguyên đơn vị, nêu rõ trường hợp bị loại và giải thích một kết quả khác biệt trước khi kết luận."));
  code('out.to_csv("'+t.slug+'-results-"+str(mode)+".csv",index=False,encoding="utf-8-sig")');
  return {nbformat:4,nbformat_minor:5,metadata:{kernelspec:{name:"python3",language:"python",display_name:"Python 3"}},cells};
}
