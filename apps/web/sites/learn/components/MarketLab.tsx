"use client";

import { ReportEvidence } from "./ReportEvidence";
import { ResearchDiagnostics } from "./ResearchDiagnostics";
import { FirmDiagnostics } from "./FirmDiagnostics";
import { useEffect, useRef, useState } from "react";
import { ArrowDownWideNarrow, ChevronLeft, ChevronRight, Play, RotateCcw, Search } from "lucide-react";

type Row = [string, number, number, number];
type Props = {
  id:number; l:0|1; modes:string[]; columns:string[]; chart:"line"|"bars"|"paired";
  initial:Row[][]; code:string; sklearn:boolean; interpret:string; count:number; sampleNote?:string;
  evidence?: Record<string,string>[];
};
const control="learn-action inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-learn-border px-3 hover:bg-learn-hover disabled:opacity-50 aria-pressed:border-learn-accent aria-pressed:text-learn-accent";
const limit=10;

export function MarketLab({id,l,modes,columns,chart,initial,code,sklearn,interpret,count,sampleNote,evidence}:Props) {
  const tr=(en:string,vi:string)=>l?vi:en;
  const [mode,setMode]=useState(0);
  const [query,setQuery]=useState("");
  const [cohort,setCohort]=useState("");
  const [page,setPage]=useState(0);
  const [sort,setSort]=useState(false);
  const [fits,setFits]=useState<Record<number,Row[]>>({});
  const [running,setRunning]=useState(false);
  const [error,setError]=useState(false);
  const worker=useRef<Worker|null>(null);
  useEffect(()=>()=>{worker.current?.terminate()},[]);
  const all=fits[mode]??initial[mode]!;
  const comparison=(id>=287&&id<=319)||[322,94,282,285].includes(id)?{mode,labels:modes,results:initial.map((saved,i)=>fits[i]??saved)}:undefined;
  const exchangePanel=[292,293,295,311,312,313,314,315,317].includes(id);
  const cohorts=id===306?["VN","INT"]:id===299?Array.from(new Set(all.map(r=>r[0].slice(0,4)))):id>=300&&id<=310?["VN","US"]:
    id===287||id===289?["HV","Q4"]:id===290?["SHB","HDB","MSB","BIDV"]:
    exchangePanel?["All","HOSE","HNX"]:evidence?Array.from(new Set(evidence.map(r=>(r.bank??r.issuer)!))).sort():
    id===296||id===316?["HOSE","HNX"]:id===297?["GEN","EPC","THERM"]:id===298?["Full","Three","One"]:[];
  const panelName=(key:string)=>{
    switch(key){
      case "INT":return tr("Other countries","Các nước khác");
      case "HV":return "HV · Harvard Dataverse";
      case "Q4":return "Q4 · Mendeley";
      case "All":return tr("Pooled","Mẫu gộp");
      case "GEN":return tr("GEN · Generation","GEN · Phát điện");
      case "EPC":return tr("EPC · Suppliers","EPC · Nhà cung cấp");
      case "THERM":return tr("THERM · Thermal power","THERM · Nhiệt điện");
      case "Full":return tr("Full · Three sites","Full · Ba điểm");
      case "Three":return tr("Three · Matched","Three · Mẫu đối chiếu");
      case "One":return tr("One · Matched","One · Mẫu đối chiếu");
      default:return key;
    }
  };
  const filtered=all.filter(r=>(!cohort||r[0]===cohort||r[0].startsWith(cohort+" "))&&r[0].toLowerCase().includes(query.toLowerCase().trim()));
  if(sort)filtered.sort((a,b)=>b[1]-a[1]);
  const rows=filtered.slice(page*limit,(page+1)*limit);
  const fmt=(n:number)=>n.toLocaleString(l?"vi-VN":"en-US",{maximumFractionDigits:comparison?6:5});
  function stop(){
    worker.current?.terminate();
    worker.current=null;
    setRunning(false);
  }
  function run(){
    setRunning(true);setError(false);
    const fail=()=>{stop();setError(true)};
    try{
      const w=worker.current??new Worker("/learn-runtime/runner.js");
      worker.current=w;
      w.onerror=fail;
      w.onmessage=({data})=>{
        try{
          if(data.hasError)return fail();
          const output=JSON.parse(data.text.trim().split("\n").at(-1)) as Row[];
          if(!output.length||!output.every(r=>r.length===4&&r.slice(1).every(Number.isFinite)))return fail();
          setFits(previous=>({...previous,[mode]:output}));
          setRunning(false);
          setPage(0);
        }catch{fail()}
      };
      w.postMessage({language:"python",pythonPackages:sklearn?["numpy","scikit-learn"]:["numpy"],
        code:"mode = "+mode+"\n"+code+"\nprint(json.dumps(out,allow_nan=False))"});
    }catch{fail()}
  }
  const status=error?tr("Refit failed. Previous results retained. Check access to jsDelivr and retry.","Chưa chạy lại được. Vẫn giữ kết quả cũ. Kiểm tra kết nối tới jsDelivr và thử lại."):
    running?tr("Running Python locally…","Đang chạy Python trên trình duyệt…"):
    fits[mode]&&id===68&&mode!==0?tr("Scored in this browser","Đã chấm điểm trên trình duyệt"):
    fits[mode]?tr("Refitted in this browser","Đã ước lượng lại tại trình duyệt"):tr("Saved model fit","Kết quả đã ước lượng");
  const reset=()=>{stop();setFits({});setMode(0);setQuery("");setCohort("");setPage(0);setSort(false);setError(false)};
  const line=chart==="line";
  const paired=chart!=="bars";
  const plot=line?filtered:rows;
  const additive=id===229||id===273||id===275;
  const series: (1|2|3)[]=additive?[1,2,3]:paired?[1,2]:[1];
  const values=plot.flatMap(r=>series.map(j=>r[j]));
  const low=Math.min(0,...values);
  const high=Math.max(0,...values);
  const pos=(v:number)=>(v-low)/(high-low||1);
  const color="var(--learn-accent, #167bba)";
  const seriesColors=[color,"#cf8924","#0d9488"];
  function caption(){
    if(comparison)return <><strong>{tr("Worked example","Ví dụ minh họa")} · {modes[0]}</strong><br/>{interpret}</>;
    if(id<225||id>286)return interpret;
    const row=plot.find(r=>r[0]==="VN"||r[0]==="VNM")??plot.at(-1);
    if(!row)return null;
    const relation=additive
      ? tr("Sum of signed contributions","Tổng hai phần có dấu")+": "+fmt(row[1]+row[2])
      : tr("Difference","Chênh lệch")+" ("+columns[1]+" − "+columns[2]+"): "+fmt(row[1]-row[2]);
    return <><strong>{modes[mode]} · {row[0]}</strong><br/>{columns[1]}: {fmt(row[1])} · {columns[2]}: {fmt(row[2])} · {columns[3]}: {fmt(row[3])}<br/>{relation}</>;
  }
  const x=(i:number)=>6+708*i/Math.max(plot.length-1,1);
  const y=(v:number)=>188-176*pos(v);
  const legend=(<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-learn-muted">
    {columns.slice(1,series.length+1).map((title,i)=><span key={title} className="inline-flex items-center gap-2"><span className="inline-block h-2 w-4 rounded-sm" style={{backgroundColor:seriesColors[i]}}/>{title}</span>)}
  </div>);
  return <section data-market-lab={id} className="min-w-0 space-y-5 text-[14px]">
    <div className="flex flex-wrap items-center gap-2">
      {modes.map((m,i)=><button className={control} key={m} disabled={running} aria-pressed={mode===i} onClick={()=>{setMode(i);setError(false);setPage(0)}}>{m}</button>)}
      <button className={control+" sm:ml-auto"} data-refit onClick={running?stop:run}><Play size={15}/>{running?tr("Cancel","Hủy"):id===68&&mode!==0?tr("Run model","Chạy mô hình"):tr("Refit model","Ước lượng lại")}</button>
      <button className={control} title={tr("Reset","Đặt lại")} onClick={reset}><RotateCcw size={15}/></button>
    </div>
    <div className="flex flex-wrap justify-between gap-2 text-[13px] text-learn-muted">
      <span>{fmt(count)} {tr("observations","quan sát")} · {all.length} {tr("results","kết quả")}</span>
      <span role="status" data-fit-state={running?"busy":error?"error":fits[mode]?"fitted":"saved"}>{status}</span>
    </div>
    {sampleNote&&<p className="border-l-2 border-learn-accent pl-3 leading-6 text-learn-muted">{sampleNote}</p>}
    {cohorts.length>0&&<label className="flex flex-wrap items-center gap-3">
      {id===299?tr("Frontier year","Năm ước lượng biên"):id>=300&&id<=310?tr("Market","Thị trường"):id===290?tr("Acquirer","Ngân hàng nhận sáp nhập"):id===291||id===319?tr("Bank","Ngân hàng"):id===294?tr("Issuer","Doanh nghiệp"):id===297?tr("Segment","Nhóm hoạt động"):id===298?tr("Exposure","Vùng ảnh hưởng"):tr("Source panel","Nguồn dữ liệu")}
      <select className="min-w-0 max-w-full rounded-md border border-learn-border bg-learn-raised p-2"
        data-cohort={id} value={cohort} onChange={e=>{setCohort(e.target.value);setPage(0);setQuery("")}}>
        <option value="">{exchangePanel?tr("Compare panels","So sánh các mẫu"):tr("All","Tất cả")}</option>
        {cohorts.map(c=><option key={c} value={c}>{panelName(c)}</option>)}
      </select>
    </label>}
    {evidence&&<ReportEvidence key={cohort} records={evidence} cohort={cohort} l={l} mode={mode} id={id}/>}
    <ResearchDiagnostics key={comparison?id:mode} id={id} rows={filtered} l={l} columns={columns} comparison={comparison}/>
    <FirmDiagnostics id={id} rows={filtered} l={l} mode={mode}/>
    <figure className="space-y-4 rounded-lg border border-learn-border bg-learn-raised p-4">
      {legend}
      {!plot.length?<p>{tr("No matching rows.","Không có dòng phù hợp.")}</p>:
       line?<div className="flex gap-2 text-[12px] tabular-nums text-learn-muted">
        <div className="flex flex-col justify-between"><span>{fmt(high)}</span><span>{fmt(low)}</span></div>
        <div className="min-w-0 grow">
          <svg viewBox="0 0 720 200" preserveAspectRatio="none" role="img" aria-label={columns.slice(1,series.length+1).join(" / ")} className="h-52 w-full">
            {[0,.25,.5,.75,1].map(f=><path key={f} d={"M6 "+y(low+f*(high-low))+" H714"} stroke="currentColor" opacity=".2"/>)}
            {[...series].reverse().map(j=><g key={j}>
              <polyline points={plot.map((r,i)=>x(i)+","+y(r[j])).join(" ")} fill="none" stroke={seriesColors[j-1]} strokeWidth="2.4" strokeDasharray={j===2?"5 4":j===3?"2 3":undefined} vectorEffect="non-scaling-stroke"/>
              {plot.map((r,i)=><circle key={i} cx={x(i)} cy={y(r[j])} r={plot.length<15?4:2} fill={seriesColors[j-1]}><title>{r[0]+" · "+columns[j]+": "+fmt(r[j])}</title></circle>)}
            </g>)}
          </svg>
          <div className="flex justify-between"><span>{plot[0]![0]}</span><span>{plot.at(-1)![0]}</span></div>
        </div>
      </div>:id===29?<div className="grid gap-2 sm:grid-cols-2">
        {rows.map(r=><div key={r[0]} className="border-l-4 py-2 pl-3" style={{borderColor:r[1]>=[.25,.4,.55][mode]!?color:"transparent"}}>
          <div className="flex justify-between"><span>{r[0]}</span><b>{fmt(r[1])}</b></div>
          <div className="mt-2 h-2 rounded bg-learn-hover"><div className="h-full rounded" style={{width:100*r[1]+"%",background:color}}/></div>
          <div className="mt-1 text-xs text-learn-muted">{fmt(r[2])} pp · {r[3]?tr("Same component","Cùng nhóm"):tr("Separate","Khác nhóm")}</div>
        </div>)}
      </div>:<div className="space-y-2">
        {rows.map((r,i)=><div key={i} className="grid items-center gap-1 text-xs tabular-nums sm:grid-cols-[14rem_minmax(0,1fr)_6rem]">
          <span className="min-w-0 break-words">{r[0]}</span>
          <div className="relative space-y-1 border-x border-learn-border py-1">
            <span className="absolute inset-y-0 border-l border-learn-muted" style={{left:100*pos(0)+"%"}}/>
            {(paired?[r[1],r[2]]:[r[1]]).map((v,j)=><div key={j} className="relative h-2 rounded-sm" title={columns[j+1]+": "+fmt(v)} style={{left:100*Math.min(pos(v),pos(0))+"%",width:100*Math.abs(pos(v)-pos(0))+"%",backgroundColor:seriesColors[j]}}/>)}
          </div><strong className="sm:text-right">{fmt(r[1])}</strong>
        </div>)}
      </div>}
      {(plot.length>0||id<225||id>286)&&<figcaption className="border-t border-learn-border pt-3 leading-6 text-learn-muted">{caption()}</figcaption>}
    </figure>
    <div className="flex flex-wrap items-center gap-2">
      <label className="flex min-h-10 min-w-0 items-center gap-2 rounded-md border border-learn-border px-3">
        <Search size={15}/><input className="min-w-0 bg-transparent" type="search" value={query} placeholder={columns[0]} aria-label={columns[0]} onChange={e=>{setPage(0);setQuery(e.target.value)}}/>
      </label>
      {!line&&<button className={control} aria-pressed={sort} onClick={()=>{setPage(0);setSort(!sort)}}><ArrowDownWideNarrow size={15}/>{columns[1]}</button>}
      <div className="ml-auto flex items-center gap-2">
        <button className={control} title={tr("Previous","Trang trước")} disabled={!page} onClick={()=>setPage(page-1)}><ChevronLeft size={16}/></button>
        <span>{filtered.length?page+1:0} / {Math.ceil(filtered.length/limit)}</span>
        <button className={control} title={tr("Next","Trang sau")} disabled={(page+1)*limit>=filtered.length} onClick={()=>setPage(page+1)}><ChevronRight size={16}/></button>
      </div>
    </div>
    <div className="overflow-x-auto"><table className="w-full text-left text-[13px] tabular-nums">
      <thead><tr>{columns.map(c=><th className="p-2 text-learn-muted" key={c}>{c}</th>)}</tr></thead>
      <tbody>{rows.map(([name,...v],i)=><tr key={i} className="border-t border-learn-border hover:bg-learn-hover">
        <th scope="row" className="p-2 font-medium">{name}</th>{v.map((n,j)=><td key={j} className="p-2">{fmt(n)}</td>)}
      </tr>)}</tbody>
    </table></div>
  </section>;
}
