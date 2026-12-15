import { creditStudies } from "./studies";
import { dictionary } from "./dictionary";
import { design } from "./design";
import { panelSpec, pooled, restricted, source, splitYear } from "./data";
import { primaryStudies } from "../primary-studies";
import type { Topic } from "../model";

export function notebook(topic:Topic,l:0|1) {
  const id=topic.id;
  const study=creditStudies[id]!;
  const paper=primaryStudies[id]!.paper;
  const spec=panelSpec[id];
  const plan=design(id);
  const tr=(en:string,vi:string)=>l?vi:en;
  const cells:unknown[]=[];
  function cell(type:"markdown"|"code",value:string){
    const lines=value.trim().split("\n");
    cells.push({id:"step-"+cells.length,cell_type:type,metadata:{},source:lines.map((s,i)=>i===lines.length-1?s:s+"\n"),
      ...(type==="code"?{execution_count:null,outputs:[]}: {})});
  }
  const md=(text:string)=>cell("markdown",text);
  const code=(text:string)=>cell("code",text);
  md("# "+study.title[l]+"\n\n"+topic.question[l]+"\n\n["+paper[0]+"](https://doi.org/"+paper[2]+")\n\n"+primaryStudies[id]!.analysis![l]);
  md(tr("## 1. Prepare the data","## 1. Chuẩn bị dữ liệu")+"\n\n"+plan.source+"\n\n"+plan.sample[l]+"\n\n"+
    tr("Use a Python 3 kernel with pandas, NumPy and Matplotlib. Place the CSV beside this notebook, keep its original column names and run the cells in order. Check missingness before removing anything.",
       "Dùng nhân Python 3 có pandas, NumPy và Matplotlib. Đặt CSV cùng thư mục với sổ tay, giữ nguyên tên cột và chạy lần lượt. Kiểm tra dữ liệu thiếu trước khi loại quan sát.")+
    (restricted(id)?tr(" Fill the template with authorized aggregate counts first. Do not use personal records."," Điền số đếm gộp đã được phép sử dụng vào mẫu trước. Không dùng hồ sơ cá nhân."):""));
  code(`import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from pathlib import Path

path = Path("${topic.slug}.csv")
df = pd.read_csv(path)
assert list(df) == ${JSON.stringify(source(id).columns)}
assert len(df), "${tr("This template needs authorized counts","Cần bổ sung số đếm được phép sử dụng vào biểu mẫu")}"
print(df.shape)
display(df.head(), df.isna().sum())`);
  md("## 2. "+plan.method[l]+"\n\n"+plan.recipe[l]+"\n\n"+dictionary(id,l).map(([key,txt])=>"- **"+key+"**: "+txt).join("\n")+"\n\n$"+plan.formula+"$$\n\n"+plan.read[l]);
  if(pooled(id)){
    const keys:Record<number,[string[],string[]]>={
      1:[["delay"],["delay","util"]],4:[[],["lti"]],5:[["size","term"],["size","term","sector"]],
      6:[["thin"],["thin","loss","stress"]],113:[["band"],["band","shock"]],
    };
    code(`assert not df.duplicated(list(df.columns[:-2])).any()
assert (df.n > 0).all() and df.events.between(0, df.n).all()
${id===113?'assert (df.n >= 10).all() and df.split.isin([0,1]).all() and df.shock.isin([0,1]).all()':''}
train = df[df.iloc[:,0] < ${splitYear[id]}].copy()
test = df[df.iloc[:,0] >= ${splitYear[id]}].copy()
assert len(train) and len(test)
alpha = 50
prior = train.events.sum() / train.n.sum()
print(len(train), len(test), prior)`);
    md(tr("## 3. Shrink sparse cells toward the training rate\n\nUse a left join to retain unseen test cells. Do not use test outcomes to calculate any probability. The squared error of cell means alone is not individual Brier loss.",
      "## 3. Làm trơn nhóm ít quan sát\n\nNối trái để giữ ô kiểm định mới. Không dùng kết quả tập thử khi tính xác suất. Bình phương sai lệch giữa hai tỷ lệ của một ô không phải điểm Brier từng hồ sơ."));
    code(`out = test.copy()
for label, keys in zip(["baseline", "model"], ${JSON.stringify(keys[id])}):
    if not keys:
        out[label] = prior
        continue
    rates = train.groupby(keys, as_index=False)[["events","n"]].sum()
    rates[label] = (rates.events + alpha * prior) / (rates.n + alpha)
    out = out.merge(rates[keys + [label]], how="left", on=keys, validate="many_to_one")
    out[label] = out[label].fillna(prior)
out["actual"] = out.events / out.n
for label in ["baseline","model"]:
    p = out[label]
    print(label, (out.events*(1-p)**2 + (out.n-out.events)*p**2).sum()/out.n.sum())
display(out.head())`);
  }else if(id===2||id===3){
    code(`assert (df >= 0).all().all() and (df % 1 == 0).all().all()
assert df.month.tolist() == list(range(1, len(df)+1))
remaining = df.risk - df.delinquent - df.prepaid - df.censored
assert (df.risk > 0).all() and (remaining >= 0).all()
assert np.array_equal(remaining.values[:-1],df.risk.values[1:])
hazard = df.${id===2?"delinquent":"prepaid"} / df.risk
survival = (1 - (df.delinquent + df.prepaid)/df.risk).cumprod()`);
    md(tr("## 3. Weight each hazard by survival at the start, not the end, of the month.","## 3. Nhân xác suất có điều kiện với xác suất còn trong nhóm đầu tháng, không dùng cuối tháng."));
    code(`out = df.copy()
out["baseline"] = 1-(1-hazard).cumprod()
out["model"] = (survival.shift(1,fill_value=1)*hazard).cumsum()
out["survival"] = survival
assert (out.model <= out.baseline + 1e-10).all()
display(out.tail())`);
  }else if(id===104||id===114){
    code(`x = df[["LNCI","LNCON","LNAG","LNRE"]].copy()
x["other"] = df.LNLSGR - x.sum(axis=1)
assert (x >= 0).all().all()
out = df.copy()
out["baseline"] = x.div(x.sum(axis=1),axis=0).pow(2).sum(axis=1)`);
    md(tr("## 3. Compare sector definitions\n\nStart with all balances. Set remove_property to True to remove real estate and recompute the denominator, not just the numerator.","## 3. So sánh cách phân nhóm\n\nBắt đầu với toàn bộ dư nợ. Đặt remove_property bằng True để loại bất động sản rồi tính lại cả mẫu số."));
    code(`remove_property = False
if remove_property:
    x = x.drop(columns="LNRE")
x = x[x.sum(axis=1) > 0]
out = out.loc[x.index].copy()
out["model"] = x.div(x.sum(axis=1),axis=0).pow(2).sum(axis=1)
out["breadth"] = 1 / out.model
${id===114?'out = out.dropna(subset=["nclNext"]).copy()\nout["outcome"] = out.nclNext - out.ncl':'out["outcome"] = out.ROA'}
display(out.groupby(out.model >= 0.5).outcome.agg(["size","mean","median"]))`);
  }else{
    code(`assert not df.duplicated(["bank","year"]).any()
df = df[(df.assets>0)&(df.deposits<=df.assets)&(df.loans>0)&(df.loans<=df.assets)].copy()
df = df.sort_values(["bank","year"]).reset_index(drop=True)
def adjacent(col,shift):
    g = df.groupby("bank")
    return g[col].shift(shift).where(g.year.shift(shift) == df.year-shift)
df["capital"] = 100*df.equity/df.assets
df["funding"] = 100*df.deposits/df.assets
df["llpShare"] = 100*df.llp/df.loans
df["nplShare"] = 100*df.npl/df.loans
df["liquidShare"] = 100*df.liquid/df.assets
df["mix"] = 100*df.noninterest/df.income.where(df.income>0)
df["cost"] = 100*df.expense/df.deposits.where(df.deposits>0)
df["loanGrowth"] = 100*df.loans/adjacent("loans",1)-100
df["marginChange"] = df.nim-adjacent("nim",1)
df["reserveChange"] = df.llpShare-adjacent("llpShare",1)
df["badChange"] = df.nplShare-adjacent("nplShare",1)
df["roaMove"] = abs(df.roa-adjacent("roa",1))
df["feeChange"] = 100*(df.noninterest-adjacent("noninterest",1))/adjacent("assets",1)
display(df.groupby("year").bank.nunique())`);
    md(tr("## 3. Construct comparable observations\n\nAn adjacent record is not necessarily the next year. The previous cell checks the year before constructing changes. Inspect how many banks survive each restriction.",
      "## 3. Lập mẫu có thể so sánh\n\nDòng liền kề chưa chắc là năm liền kề. Ô trước kiểm tra năm trước khi tính thay đổi. Hãy đếm số ngân hàng còn lại sau mỗi điều kiện lọc."));
    if(id===106)code(`out = df[(df.year==2021)&(df.opex>0)&(df.npl>=0)&(df.loans>df.npl)].copy()
gross = out.loans/out.opex
net = (out.loans-out.npl)/out.opex
out["baseline"] = 100*gross/gross.max()
out["model"] = 100*net/net.max()
out = out.sort_values("model", ascending=False)
display(out[["bank","baseline","model"]])`);
    else if(id===108)code(`cut = 8
bands = [-np.inf,cut,cut+3,np.inf]
df["next"] = adjacent("capital",-1)
d = df[df.year>=2014].dropna(subset=["capital","next"])
a,b = [pd.cut(d[col], bands, labels=False, right=False) for col in ["capital","next"]]
out = 100*pd.crosstab(a,b,normalize="index").reindex(columns=[0,1,2],fill_value=0)
out.columns = ["baseline","middle","model"]
assert np.allclose(out.sum(axis=1),100)
display(out)`);
    else{
      code(`target = "${spec!.target}"
features = ${JSON.stringify([spec!.target,...spec!.predictors])}
df["actual"] = adjacent(target,-1)
usable = df.dropna(subset=features+["actual"]).copy()
display(usable[features+["actual"]].describe())`);
      md(tr("## 4. Refit before each prediction\n\nCenter on training observations and leave the intercept unpenalized. Change holdout to True to check whether estimates transfer to an unseen bank.",
        "## 4. Ước lượng lại trước từng dự báo\n\nTrừ trung bình tập học, không phạt hệ số chặn. Đổi holdout thành True để kiểm tra khả năng áp dụng cho ngân hàng chưa dùng khi học."));
      code(`penalty, holdout = 10, False
records = []
for _, row in usable[usable.year>=2014].iterrows():
    train = usable[usable.year < row.year]
    if holdout:
        train = train[train.bank != row.bank]
    if len(train)<40:
        continue
    x = train[features].to_numpy(float)
    y = train.actual.to_numpy(float)
    sd = x.std(axis=0)
    sd[sd<1e-10] = np.inf
    z = (x-x.mean(axis=0))/sd
    beta = np.linalg.solve(z.T@z + penalty*np.eye(len(features)), z.T@(y-y.mean()))
    prediction = y.mean() + ((row[features].to_numpy(float)-x.mean(axis=0))/sd)@beta
    records.append([row.bank,row.year+1,row.actual,row[target],prediction])
out = pd.DataFrame(records,columns=["bank","year","actual","baseline","model"])
print(len(out))
display(out[["baseline","model"]].sub(out.actual,axis=0).abs().mean())`);
    }
  }
  md(tr("## Results and sensitivity","## Kết quả và kiểm tra độ nhạy")+"\n\n"+study.design[l]+"\n\n"+
    tr("Record the sample count and settings. Change one assumption at a time. Report the result even if the simpler benchmark wins. Do not redistribute private inputs or small-cell outputs.",
       "Ghi số quan sát và cấu hình. Mỗi lần chỉ đổi một giả định. Báo kết quả ngay cả khi phương án đơn giản tốt hơn. Không chia sẻ dữ liệu riêng hay kết quả có thể nhận diện nhóm nhỏ."));
  code(`${id===108?'out.plot.bar(stacked=True, figsize=(9,4))':id===104||id===114?'out.plot.scatter(x="model",y="outcome",figsize=(9,4))':id===2||id===3?'out.plot(x="month",y=["baseline","model"],figsize=(9,4))':id===106?'out.plot.bar(x="bank",y=["baseline","model"],figsize=(10,4))':pooled(id)?'out.plot.scatter(x="model",y="actual",s=24,figsize=(8,4))':'out.groupby("year")[["actual","baseline","model"]].mean().plot(figsize=(10,4))'}
plt.title("${study.title[l]}")
plt.tight_layout()
plt.show()
out.to_csv("${topic.slug}-results.csv", index=${id===108?"True":"False"})`);
  return {nbformat:4,nbformat_minor:5,metadata:{kernelspec:{display_name:"Python 3",name:"python3",language:"python"}},cells};
}
