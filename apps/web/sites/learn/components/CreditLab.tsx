"use client";

import { useMemo, useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { analyze, loss, type Result } from "../lib/researchGallery/theses/credit-labs/models";
import { panelSpec, parseCounts, pooled, restricted, source } from "../lib/researchGallery/theses/credit-labs/data";
import { design } from "../lib/researchGallery/theses/credit-labs/design";

const select="learn-input ml-1 min-h-10 rounded-md px-2 text-[14px]";
const action="learn-action inline-flex min-h-10 items-center gap-2 rounded-md border border-learn-border px-3 text-[14px] hover:bg-learn-hover";
function exportRows(rows:Result[],labels:string[],id:number){
  const table=[labels,...rows.map(r=>[r.key,r.n,r.observed,r.baseline,r.estimate,r.detail])];
  const blob=new Blob(["\uFEFF"+table.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download="credit-"+id+"-results.csv";a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}

export function CreditLab({id,l}:{id:number;l:0|1}){
  const t=(a:string,b:string)=>l?b:a;
  const fmt=(x:number|null)=>x==null?"–":new Intl.NumberFormat(l?"vi-VN":"en",{maximumFractionDigits:4}).format(x);
  const binary=pooled(id), panel=panelSpec[id],privateInput=restricted(id), survival=id===2||id===3;
  const hhi=id===104||id===114, frontier=id===106, matrix=id===108;
  const plan=design(id);
  const defaultYear=frontier?2021:2015;
  const defaultParam=binary?50:matrix?8:10;
  const [year,setYear]=useState(defaultYear);
  const [param,setParam]=useState(defaultParam);
  const [option,setOption]=useState(false);
  const [group,setGroup]=useState("");
  const [sort,setSort]=useState(false);
  const [counts,setCounts]=useState<number[][]>();
  const [bad,setBad]=useState(false);
  const [cursor,setCursor]=useState(0);
  const rows=useMemo(()=>analyze(id,param,year,option,counts),[id,param,year,option,counts]);
  const groups=[...new Set(rows.map(r=>r.group))];
  const filter=groups.includes(group)?group:"";
  const data=rows.filter(r=>!filter||r.group===filter);
  if(sort)data.sort((a,b)=>hhi||frontier?b.estimate-a.estimate:Math.abs(b.observed-b.estimate)-Math.abs(a.observed-a.estimate));
  const focus=data[cursor]??data[0];
  const model=loss(data,"estimate",binary), baseline=loss(data,"baseline",binary);
  const labels=matrix?[t("From","Từ"),"n",t("Mid %","Vừa %"),t("Low %","Thấp %"),t("High %","Cao %"),t("Cutoff","Ngưỡng")]:
    survival?[t("Month","Tháng"),t("At risk","Còn rủi ro"),t("Hazard %","Nguy cơ %"),t("Naive %","Đơn biến %"),"CIF %",t("Survival %","Còn lại %")]:
    hhi?["CERT",t("Loan base","Dư nợ"),id===104?"ROA %":"Δ NCL (pp)","HHI",t("Adjusted H","H còn lại"),"1/H"]:
    frontier?[t("Bank","Ngân hàng"),t("Peers","Số NH"),t("Net / cost","Thuần / chi phí"),t("Gross %","Gộp %"),t("Net %","Thuần %"),"OPEX"]:
    binary?[source(id).columns.slice(0,-2).join(" / "),"n",t("Observed %","Thực tế %"),t("Baseline %","Mốc %"),t("Model %","Mô hình %"),t("Training n","Mẫu học")]:
    [t("Bank · year","Ngân hàng · năm"),t("Training n","Mẫu học"),t("Observed","Thực tế"),t("Prior","Kỳ trước"),t("Ridge","Ridge"),panel!.focus];
  const mean=(rs:Result[])=>rs.length?rs.reduce((s,r)=>s+r.observed,0)/rs.length:null;
  const metrics=panel||binary?[[binary?t("Cases","Hồ sơ"):t("Forecasts","Dự báo"),binary?data.reduce((s,r)=>s+r.n,0):data.length],[binary?"Brier · "+t("base","mốc"):"MAE · "+t("base","mốc"),baseline],[binary?"Brier · "+t("model","mô hình"):"MAE · Ridge",model]]:
    hhi?[["n",data.length],[labels[2]+" · H < 0.5",mean(data.filter(r=>r.group==="low"))],[labels[2]+" · H ≥ 0.5",mean(data.filter(r=>r.group==="high"))]]:
    survival?[[t("Months","Số tháng"),data.length],["CIF %",data.at(-1)?.estimate],[labels[3],data.at(-1)?.baseline]]:
    matrix?[[t("Transitions","Số cặp"),data.reduce((s,r)=>s+r.n,0)],[t("Low → low %","Thấp → thấp %"),data.find(r=>r.key==="0")?.baseline],[t("High → high %","Cao → cao %"),data.find(r=>r.key==="2")?.estimate]]:
    [[t("Banks","Ngân hàng"),data.length],[t("Top net score","Điểm thuần cao nhất"),data.length?Math.max(...data.map(r=>r.estimate)):null],[t("Below 50","Dưới 50"),data.filter(r=>r.estimate<50).length]];
  function reset(){setYear(defaultYear);setParam(defaultParam);setOption(false);setGroup("");setSort(false);setCounts(undefined);setCursor(0);setBad(false);}
  return <div data-credit-lab={id} className="space-y-5 text-[14px] leading-6 tabular-nums">
    <p className="font-medium text-learn-accent">{plan.method[l]} · {plan.source}</p>
    <p className="max-w-4xl text-learn-muted">{plan.sample[l]}</p>
    {privateInput&&<div className="space-y-2 border-l-2 border-learn-accent pl-4">
      <h2 className="text-base font-semibold">{t("Local analysis · authorized counts only","Phân tích trên máy · chỉ dùng số đếm được phép")}</h2>
      <p>{t("CSV header","Tên cột CSV")}: <code className="break-all">{source(id).columns.join(",")}</code></p>
      <p>{plan.recipe[l]}</p>
      <input type="file" accept=".csv" aria-label={t("Aggregate CSV","CSV tổng hợp")} className="max-w-full" onChange={async e=>{
        const file=e.target.files?.[0];e.target.value="";if(!file)return;
        try{const parsed=file.size<=100000&&parseCounts(id,await file.text());setBad(!parsed);setCounts(parsed||undefined);setCursor(0);}
        catch{setBad(true);setCounts(undefined);}
      }}/>
      {bad&&<p role="alert">{t("Check the exact header, counts, cohort totals and file size (100 KB).","Kiểm tra tiêu đề, số đếm, tổng từng nhóm và dung lượng tối đa 100 KB.")}</p>}
    </div>}
    <div className="flex flex-wrap items-center gap-3 border-y border-learn-border py-4">
      {(panel||matrix||frontier)&&<label>{frontier?t("Year","Năm"):t("First target year","Năm đích đầu tiên")}<select className={select} value={year} onChange={e=>{setYear(+e.target.value);setCursor(0);}}>{(frontier?[2016,2017,2018,2019,2020,2021,2022]:[2010,2012,2015,2018,2020,2022]).map(y=><option key={y}>{y}</option>)}</select></label>}
      {(panel||binary||matrix)&&<label>{matrix?t("Low below (%)","Thấp dưới (%)"):binary?t("Prior strength α","Trọng số ban đầu α"):"Ridge λ"}<select className={select} value={param} onChange={e=>setParam(+e.target.value)}>{(matrix?[5,6,7,8,9,10,11,12]:[1,5,10,25,50,100,250]).map(n=><option key={n}>{n}</option>)}</select></label>}
      {groups.length>1&&!hhi&&<label>{t("Test group","Nhóm kiểm định")}<select className={select} value={filter} onChange={e=>{setGroup(e.target.value);setCursor(0);}}><option value="">{t("All","Tất cả")}</option>{groups.map(g=><option key={g}>{g}</option>)}</select></label>}
      {!survival&&!binary&&<label><input type="checkbox" checked={option} onChange={e=>setOption(e.target.checked)}/> {matrix?t("Asset growth only","Chỉ tăng tài sản"):frontier?t("Drop net leader","Loại đơn vị dẫn đầu"):hhi?t("Exclude real estate","Bỏ bất động sản"):t("Hold out target bank","Loại ngân hàng đích khi học")}</label>}
      <button className={action+" sm:ml-auto"} onClick={reset}><RotateCcw size={15}/>{t("Reset","Đặt lại")}</button>
      {!!data.length&&<button className={action} onClick={()=>exportRows(data,labels,id)}><Download size={15}/>CSV</button>}
    </div>
    {!data.length?<p role="status">{privateInput?t("Waiting for an authorized file. No example records are invented.","Đang chờ tệp hợp lệ. Không tạo hồ sơ giả để thay thế."):t("No eligible results.","Không có quan sát đủ điều kiện.")}</p>:<>
      <dl className="grid grid-cols-3 gap-2">{metrics.map(([name,value])=><div key={String(name)} className="border-l-2 border-learn-border pl-2 sm:pl-4"><dt className="text-[13px] leading-5 text-learn-muted">{name}</dt><dd className="mt-1 break-words text-[17px] font-semibold sm:text-[24px]">{fmt(typeof value==="number"?value:null)}</dd></div>)}</dl>
      {matrix?<div className="space-y-2">
        <p>{t("Rows: origin state. Columns: next year. 0 low, 1 middle, 2 high.","Hàng: trạng thái đầu. Cột: năm sau. 0 thấp, 1 vừa, 2 cao.")}</p>
        {data.map(r=><div className="grid grid-cols-3 gap-1" key={r.key}>{[r.baseline,r.observed,r.estimate].map((p,j)=><div key={j} className={"rounded border border-learn-border p-2 sm:p-4 "+(p>=50?"bg-learn-hover text-learn-accent":"")}>{r.key} → {j}<br/><strong>{fmt(p)}%</strong></div>)}</div>)}
      </div>:<ResultPlot id={id} rows={data} labels={labels} l={l} selectRow={setCursor}/>}
      {focus&&<p className="border-l-2 border-learn-accent pl-3" aria-live="polite"><strong>{focus.key}</strong> · {labels[2]}: {fmt(focus.observed)} · {labels[3]}: {fmt(focus.baseline)} · {labels[4]}: {fmt(focus.estimate)} · {labels[5]}: {fmt(focus.detail)}</p>}
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-semibold">{panel?.label[l]??plan.method[l]}</h2>
        {!matrix&&!survival&&<label><input checked={sort} type="checkbox" onChange={e=>{setSort(e.target.checked);setCursor(0);}}/> {hhi||frontier?t("Highest first","Cao nhất trước"):t("Largest errors first","Sai số lớn trước")}</label>}
      </div>
      <div className="max-h-80 max-w-full overflow-auto">
        <table className="w-full whitespace-nowrap text-right text-[13px]">
          <thead className="sticky top-0 bg-learn-panel"><tr>{labels.map(c=><th key={c} className="px-2 py-2">{c}</th>)}</tr></thead>
          <tbody>{data.map((r,i)=><tr key={r.key} className={"border-t border-learn-border "+(r===focus?"bg-learn-hover":"")}>
            <th><button className="min-h-9 px-2 text-learn-accent hover:underline" onClick={()=>setCursor(i)}>{r.key}</button></th>
            {[r.n,r.observed,r.baseline,r.estimate,r.detail].map((v,j)=><td key={j} className="px-2">{fmt(v)}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </>}
    <p className="text-learn-muted">{plan.read[l]}</p>
    {!privateInput&&<p className="text-learn-muted">{plan.recipe[l]}</p>}
  </div>;
}

function ResultPlot({id,rows,labels,l,selectRow}:{id:number;rows:Result[];labels:string[];l:0|1;selectRow:(i:number)=>void}){
  const curve=id===2||id===3, hhi=id===104||id===114;
  const xvals=rows.map((r,i)=>curve?i:r.estimate),yvals=rows.map(r=>r.observed);
  if(curve)yvals.push(...rows.flatMap(r=>[r.estimate,r.baseline]));
  const paired=!curve&&!hhi&&id!==106;
  const common=[...xvals,...yvals];
  const x0=Math.min(0,...(paired?common:xvals)),x1=Math.max(1,...(paired?common:xvals));
  const y0=Math.min(0,...(paired?common:yvals)),y1=Math.max(1,...(paired?common:yvals));
  const x=(v:number)=>60+620*(v-x0)/(x1-x0);
  const y=(v:number)=>222-205*(v-y0)/(y1-y0);
  const fmt=(v:number)=>v.toLocaleString(l?"vi-VN":"en",{maximumFractionDigits:2});
  if(id===106)return <figure className="max-h-64 space-y-2 overflow-y-auto"><figcaption>{labels[4]}</figcaption>{rows.map((r,i)=><button className="grid w-full grid-cols-[4rem_1fr_5rem] items-center gap-2 text-left" key={r.key} onClick={()=>selectRow(i)}>{r.key}<progress className="w-full accent-[var(--learn-accent)]" max={100} value={r.estimate}/>{fmt(r.estimate)}%</button>)}</figure>;
  const title=curve?labels[3]+" / CIF · "+labels[0]:labels[2]+" × "+labels[4];
  return <figure className="border-y border-learn-border py-3">
    <figcaption className="font-medium">{title}{paired&&(l?" · đường chéo: dự báo bằng thực tế":" · diagonal: perfect agreement")}</figcaption>
    <svg className="mx-auto w-full max-w-3xl" viewBox="0 0 720 258" role="img" aria-label={title}>
      {[0,.25,.5,.75,1].map(v=><g key={v}><line x1="60" x2="680" y1={222-205*v} y2={222-205*v} className="stroke-learn-border"/>
        <text x="54" y={226-205*v} textAnchor="end" className="fill-learn-muted text-[12px]">{fmt(y0+(y1-y0)*v)}</text>
        <text x={60+620*v} y="243" textAnchor="middle" className="fill-learn-muted text-[12px]">{fmt(x0+(x1-x0)*v+(curve?1:0))}</text></g>)}
      {paired&&<line x1={60} x2={680} y1={222} y2={17} strokeDasharray="4 4" className="stroke-learn-muted"/>}
      {curve?(["baseline","estimate"] as const).map(k=><polyline key={k} fill="none" stroke={k==="baseline"?"var(--learn-muted)":"var(--learn-accent)"} strokeWidth="2.5" points={rows.map((r,i)=>x(i)+","+y(r[k])).join(" ")}/>):rows.map((r,i)=><circle key={r.key} r={pooled(id)?Math.min(12,3+Math.sqrt(r.n)/18):4} opacity=".7" cx={x(r.estimate)} cy={y(r.observed)} fill={hhi&&r.group==="low"?"var(--learn-code-call)":"var(--learn-accent)"} className="cursor-pointer" onClick={()=>selectRow(i)}><title>{r.key+": "+fmt(r.observed)}</title></circle>)}
    </svg>
  </figure>;
}
