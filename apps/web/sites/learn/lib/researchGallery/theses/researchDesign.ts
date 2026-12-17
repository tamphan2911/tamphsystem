import {catalogEntries} from "./library";
import {marketInputs} from "./market-labs/inputs";
import {reports} from "./report-labs/studies";
import {observationsFor} from "./report-labs/data";
import {analyse} from "./report-labs/engine";
import {analyze} from "./credit-labs/models";
import {creditStudies} from "./credit-labs/studies";
import {design} from "./credit-labs/design";
import {pooled,restricted} from "./credit-labs/data";
import {detailedFintech} from "./deep-fintech";
import {parseDemoTable,runDemo} from "./demo-calculations";
import {backtest,defaults,scores,models} from "./deposit-model";
import {readPanel,samplePanel} from "./deposit-panel";
import {lenses} from "./lenses";
import type {Topic} from "./model";

const byId=new Map(catalogEntries.map(e=>[e.topic.id,e]));
const lensMap=new Map(lenses.flatMap(lens=>lens.ids.map(id=>[id,lens] as const)));
export function readingSet(t:Topic){
  const lens=lensMap.get(t.id);
  if(!lens)return;
  const seen=new Set([t.paper[2],t.backgroundPaper?.[2]]);
  const related=lens.ids.filter(id=>id!==t.id).map(id=>byId.get(id)!).filter(entry=>entry?.topic.evidence)
    .sort((a,b)=>Number(b.field===byId.get(t.id)?.field)-Number(a.field===byId.get(t.id)?.field)||Math.abs(a.topic.id-t.id)-Math.abs(b.topic.id-t.id))
    .filter(({topic})=>{
      if(seen.has(topic.paper[2]))return false;
      seen.add(topic.paper[2]);return true;
    }).slice(0,2);
  return {lens,related};
}
type Table={title:string;head:string[];rows:(string|number|null)[][];note?:string};
export function pilot(t:Topic,l:0|1):Table|undefined{
  const id=t.id;
  const tr=(en:string,vi:string)=>l?vi:en;
  const sample=tr("Illustrative rows","Một số dòng kết quả");
  const cols=[tr("Unit","Đơn vị"),tr("Value","Giá trị"),tr("Comparison","Đối chiếu")];
  const app=marketInputs(id,l);
  if(app){
    // Use a named observation shared by modes; never align samples by array index.
    const shared=app.initial[0]!.filter(row=>app.initial.every(mode=>mode.some(r=>r[0]===row[0])));
    const last=shared.find(r=>r[0]==="VN"||r[0]==="VNM")??shared.at(-1)??app.initial[0]!.at(-1)!;
    const rows=app.initial.map((output,j)=>{
      const row=output.find(r=>r[0]===last[0]);
      return [app.modes[j]!,output.length,...(row?row.slice(1):[null,null,null])];
    });
    return {title:app.columns[0]+": "+last[0],head:[tr("Specification","Cách tính"),"n",...app.columns.slice(1)],rows,
      note:tr("n counts result rows per specification. A dash means the selected key is absent. Changes in the estimation sample can change the comparison even when the label is identical.","n là số dòng kết quả của từng cách tính. Dấu gạch ngang nghĩa là không có khóa đã chọn. Cùng nhãn quan sát nhưng khác mẫu ước lượng vẫn có thể cho kết quả khác nhau.")};
  }
  if(reports[id]){
    const output=analyse(id,observationsFor(id),0);
    return {title:sample+" · "+reports[id]!.modes[l][0],head:[tr("Unit","Đơn vị"),tr("Score","Điểm"),tr("Reference","Mốc"),tr("Evidence","Bằng chứng")],
      rows:output.slice(0,4).map(r=>[r.issuer+" "+r.key,r.score,r.reference??null,r.detail])};
  }
  if(creditStudies[id]){
    const plan=design(id);
    if(restricted(id))return {title:plan.method[l],head:[],rows:[],note:plan.recipe[l]};
    const sampleRows=analyze(id,pooled(id)?50:id===108?8:10,id===106?2021:2015,false);
    const labels=id===108?[tr("Origin","Ban đầu"),"n",tr("Low %","Thấp %"),tr("Mid %","Vừa %"),tr("High %","Cao %")]:
      id===104||id===114?["CERT",tr("Loans","Dư nợ"),"HHI",id===104?"ROA %":"Δ NCL",tr("Adjusted H","H điều chỉnh")]:
      id===106?[tr("Bank","Ngân hàng"),"n",tr("Gross %","Gộp %"),tr("Net / cost","Thuần / chi phí"),tr("Net %","Thuần %")]:
      [tr("Unit","Đơn vị"),"n",tr("Baseline","Mốc"),tr("Observed","Thực tế"),tr("Estimate","Ước lượng")];
    return {title:plan.settings,head:labels,rows:sampleRows.slice(0,4).map(r=>[r.key,r.n,r.baseline,r.observed,r.estimate]),note:plan.read[l]};
  }
  const demo=detailedFintech[t.slug]?.demo;
  if(!demo)return;
  if(demo.kind==="deposit-forecast"){
    const panel=readPanel(samplePanel("later"));
    if("error" in panel)throw Error(panel.error);
    const folds=backtest(panel.rows,defaults);
    return {title:defaults.bank,head:[tr("Model","Mô hình"),"MAE","RMSE",tr("Bias","Độ lệch")],rows:models.map(m=>{
      const s=scores(folds,m);return [m,s.mae,s.rmse,s.bias];
    })};
  }
  if(!demo.sample)return {title:demo.title[l],head:[],rows:[],note:demo.status[l]};
  const parsed=parseDemoTable(demo.sample,demo.columns.length);
  if("error" in parsed)throw Error(parsed.error);
  const output=runDemo(demo.kind,parsed.rows,0);
  if("error" in output)throw Error(output.error);
  return {title:demo.result[l],head:cols,rows:output.results.slice(-4).map(r=>[r.key,r.value,r.secondary]),note:demo.unit[l]};
}
