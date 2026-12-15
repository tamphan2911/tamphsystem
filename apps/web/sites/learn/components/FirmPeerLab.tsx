"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Download, RotateCcw } from "lucide-react";
import { bridge, firmHeader, firmSample, peerTests, profiles, type Profile } from "../lib/researchGallery/theses/firm-peers";
import { GridTable, number, type Locale } from "./DepositFigures";
import type { Demo } from "../lib/researchGallery/theses/deep-model";

const input = "learn-input block min-h-10 w-full rounded-md px-2 text-[14px]";
const action = "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-learn-border px-3 text-[14px] hover:bg-learn-hover";
const note = "text-[14px] leading-6 text-learn-muted";
const labels = [["Net margin (%)","Biên ròng (%)"],["Asset turnover","Vòng quay tài sản"],["Equity multiplier","Hệ số nhân vốn chủ"]] as const;
function MapPlot({ points, from, to, l, pick }: { points: Profile[]; from: Profile; to: Profile; l: Locale; pick: (s:string)=>void }) {
  const min = (i: number) => Math.min(0, ...points.map(p => p.parts[i]!));
  const max = (i: number) => Math.max(0, ...points.map(p => p.parts[i]!));
  const xMin = min(1), yMin = min(0), xRange = max(1) - xMin || 1, yRange = max(0) - yMin || 1;
  const x = (p: Profile) => 76 + (p.parts[1]! - xMin) * 425 / xRange;
  const y = (p: Profile) => 278 - (p.parts[0]! - yMin) * 218 / yRange;
  const ticks = [0,0.25,0.5,0.75,1];
  return <figure className="min-w-0">
    <svg viewBox="0 0 550 335" className="w-full" role="img" aria-label={l ? "Biên ròng theo vòng quay tài sản" : "Net margin against asset turnover"}>
      <text x="76" y="21" className="fill-learn-text text-[14px]">{labels[0][l]}</text>
      {ticks.map(t=><g key={t}>
        <line x1="76" x2="501" y1={278-t*218} y2={278-t*218} className="stroke-learn-border"/>
        <text x="65" y={283-t*218} textAnchor="end" className="fill-learn-muted text-[13px]">{number(l, yMin+t*yRange,1)}</text>
        <text x={76+t*425} y="303" textAnchor="middle" className="fill-learn-muted text-[13px]">{number(l,xMin+t*xRange)}</text>
      </g>)}
      <text x="290" y="329" textAnchor="middle" className="fill-learn-text text-[14px]">{labels[1][l]}</text>
      {points.map(p=><circle key={p.key} className="cursor-pointer" cx={x(p)} cy={y(p)} r={Math.min(15,5*Math.sqrt(p.parts[2]!))} stroke="var(--learn-panel)" strokeWidth={1.5}
        fill={p === from ? "var(--learn-code-call)" : p === to ? "var(--learn-accent)" : "var(--learn-muted)"} opacity={p === from || p === to ? 1 : 0.48}
        onClick={()=>pick(p.key)}><title>{p.key + " · ROE " + number(l,p.roe) + "%"}</title></circle>)}
    </svg>
    <figcaption className={note}>{l ? "Mỗi điểm là một doanh nghiệp trong một năm. Diện tích tăng theo hệ số nhân vốn chủ, giới hạn tại 9 lần. Chọn điểm để đổi đối tượng B." : "One firm-year per mark. Area scales with the equity multiplier, capped at 9×. Select a point to change B."}</figcaption>
  </figure>;
}

export function FirmPeerLab({ demo, l }: { demo: Demo; l: Locale }) {
  const tr = (en:string, vi:string) => l ? vi : en;
  const fmt = (n:number) => number(l,n);
  const sample = firmSample(demo.sample!);
  const [csv, setCsv] = useState(sample);
  const [fileError, setFileError] = useState(false);
  const [a, setA] = useState("HPG_2025");
  const [b, setB] = useState("FPT_2025");
  const [k, setK] = useState(2);
  const [omit, setOmit] = useState(true);
  const result = useMemo(()=>profiles(csv)!, [csv]);
  const { points } = result;
  const from = points.find(p=>p.key===a) ?? points[0]!;
  const to = points.find(p=>p.key===b) ?? points[1]!;
  const parts = bridge(from,to);
  const scale = Math.max(0.01, ...parts.map(Math.abs));
  const tests = useMemo(()=>peerTests(points,k,omit),[points,k,omit]);
  const mae = (peer:boolean) => tests.reduce((s,r)=>s+Math.abs((peer?r.estimate:r.roe)-r.actual),0)/tests.length;
  const options = points.map(p=><option key={p.key}>{p.key}</option>);
  function download() {
    const url = URL.createObjectURL(new Blob([csv], { type:"text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = "listed-firms.csv"; link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <div data-firm-peers className="space-y-6">
    <p className={note}>{csv === sample ? tr("Worked sample: FPT and Hòa Phát, 2021–2025. These two issuers illustrate the method, not the whole market.", "Mẫu thực hành: FPT và Hòa Phát, 2021–2025. Hai doanh nghiệp minh họa phương pháp, không đại diện toàn thị trường.") : tr("Local file · no data uploaded", "Tệp riêng · xử lý trên máy")} · {points.length} {tr("firm-years", "quan sát doanh nghiệp–năm")}</p>
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-3 border-y border-learn-border py-4">
      <label className="text-[14px] font-semibold text-[var(--learn-code-call)]">A · {fmt(from.roe)}% ROE<select className={input+" mt-2"} value={from.key} onChange={e=>setA(e.target.value)}>{options}</select></label>
      <button title={tr("Swap profiles","Đổi vị trí")} className={action} onClick={()=>{setA(to.key);setB(from.key);}}><ArrowLeftRight size={16}/></button>
      <label className="text-[14px] font-semibold text-learn-accent">B · {fmt(to.roe)}% ROE<select className={input+" mt-2"} value={to.key} onChange={e=>setB(e.target.value)}>{options}</select></label>
    </div>
    <div className="grid gap-6 lg:grid-cols-2">
      <MapPlot points={points} from={from} to={to} l={l} pick={setB}/>
      <div className="min-w-0 space-y-4">
        <h2 className="text-[19px] font-semibold">{tr("ROE difference", "Chênh lệch ROE")} · {fmt(to.roe-from.roe)} {tr("pp", "điểm %")}</h2>
        {parts.map((value,i)=><div key={i}><p className="flex justify-between gap-3 text-[14px]"><span>{labels[i]![l]}</span><strong>{value>0?"+":""}{fmt(value)}</strong></p>
          <div className="relative my-2 h-2 bg-learn-raised"><span className="absolute inset-y-0 left-1/2 border-l border-learn-muted"/><span className="absolute inset-y-0" style={{left: (value<0?50+50*value/scale:50).toFixed(3)+"%",width:(50*Math.abs(value)/scale).toFixed(3)+"%",background:value<0?"var(--learn-accent)":"var(--learn-code-call)"}}/></div>
        </div>)}
        <p className={note}>{tr("Replace A’s factors with B’s in all six orders. Average each factor’s contribution across orders. The three add up to B minus A before rounding. This is accounting attribution, not causation.", "Lần lượt thay các thành phần của A bằng B theo sáu thứ tự. Lấy trung bình phần đóng góp của mỗi thành phần. Trước khi làm tròn, tổng ba số bằng B trừ A. Đây là cách phân bổ chênh lệch kế toán, không phải tác động nhân quả.")}</p>
        <GridTable caption={tr("Reconcile the three factors", "Đối chiếu ba thành phần")} headings={[tr("Factor","Thành phần"), "A", "B"]} rows={labels.map((label,i)=>[label[l],fmt(from.parts[i]!),fmt(to.parts[i]!)])}/>
      </div>
    </div>
    <section className="space-y-4 border-t border-learn-border pt-5">
      <h2 className="text-[19px] font-semibold">{tr("Do similar profiles predict next year’s ROE?", "Hồ sơ tương đồng có dự báo được ROE năm sau?")}</h2>
      <div className="flex flex-wrap items-center gap-4 text-[14px]">
        <label className="flex items-center gap-2">{tr("Neighbours","Số láng giềng")}<select className={input+" !w-auto"} value={k} onChange={e=>setK(Number(e.target.value))}>{[1,2,3,5,10].map(i=><option key={i}>{i}</option>)}</select></label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={omit} onChange={e=>setOmit(e.target.checked)}/>{tr("Exclude the target firm","Loại doanh nghiệp cần dự báo")}</label>
      </div>
      {!tests.length ? <p className={note}>{tr("Too few earlier peers. Lower k or import more firm histories.", "Không đủ hồ sơ ở các năm trước. Giảm k hoặc nhập thêm lịch sử doanh nghiệp.")}</p> : <>
        <p className="text-[15px] font-medium">{tr("Test observations","Số dự báo")}: {tests.length} · MAE (kNN): {fmt(mae(true))} · MAE ({tr("persistence","giữ nguyên")}): {fmt(mae(false))}</p>
        {tests.length < 30 && <p className={note}>{tr("Small teaching sample. Errors are descriptive and do not establish market-wide accuracy.", "Mẫu thực hành nhỏ. Sai số chỉ có tính mô tả, không xác nhận độ chính xác trên toàn thị trường.")}</p>}
        <div className="max-h-96 overflow-auto"><GridTable caption={tr("Earlier peers and observed outcomes (%)","Láng giềng trong quá khứ và kết quả thực tế (%)")}
          headings={[tr("Origin","Năm gốc"),tr("Nearest profiles","Hồ sơ gần nhất"),"kNN",tr("Unchanged","Giữ nguyên"),tr("Next ROE","ROE năm sau")]}
          rows={tests.map(t=>[t.key,t.nearest.map(p=>p.key).join(", "),fmt(t.estimate),fmt(t.roe),fmt(t.actual)])}/></div>
      </>}
    </section>
    <section className="space-y-3 border-t border-learn-border pt-4">
      <h2 className="font-semibold">{tr("Use the full listed-firm panel","Dùng dữ liệu toàn bộ doanh nghiệp niêm yết")}</h2>
      <p className={note}>{tr("Use one monetary unit for all years. Positive sales, opening and closing assets and equity are required. Losses are valid. Import up to 1,500 rows (120 KB) per file.", "Dùng cùng đơn vị cho mọi năm. Doanh thu, tài sản và vốn chủ đầu kỳ, cuối kỳ phải dương. Chấp nhận lỗ. Nhập tối đa 1.500 dòng (120 KB) mỗi tệp.")} <code className="break-all">{firmHeader}</code></p>
      <div className="flex flex-wrap items-center gap-2">
        <button className={action} onClick={download}><Download size={14}/>CSV</button>
        <button className={action} onClick={()=>{ setCsv(sample);setFileError(false);setA("HPG_2025");setB("FPT_2025");setOmit(true);setK(2); }}><RotateCcw size={14}/>{tr("Restore sample","Khôi phục mẫu")}</button>
        <input className="max-w-full text-[14px]" aria-label={tr("Load financial statements","Nhập báo cáo tài chính")} type="file" accept=".csv,.tsv" onChange={async e=>{
          const file=e.target.files?.[0]; e.target.value="";
          if (!file) return;
          try {
            if(file.size>120000) return setFileError(true);
            const raw=(await file.text()).replaceAll("\t",",");
            const parsed=profiles(raw);
            if (!parsed || parsed.points.length<2) return setFileError(true);
            setFileError(false);setCsv(raw);setA(parsed.points[0]!.key);setB(parsed.points[1]!.key);
          } catch {setFileError(true);}
        }}/>
      </div>
      {fileError && <p role="alert">{tr("Check the header, unique keys like HPG_2024 and at least two eligible profiles. Previous data retained.", "Kiểm tra tên cột, mã duy nhất như HPG_2024 và ít nhất hai hồ sơ hợp lệ. Vẫn giữ dữ liệu trước.")}</p>}
      <p className={note}>{tr("Missing prior year", "Thiếu năm trước")}: {result.openings} · {tr("Unusable denominators or missing fields","Mẫu số không hợp lệ hoặc thiếu biến")}: {result.invalid}</p>
      <p className="flex flex-wrap gap-4 text-[14px] text-learn-accent"><a href={demo.source.href}>FPT 2025 · 12</a><a href="https://file.hoaphat.com.vn/hoaphat-com-vn/2024/04/hpg-annual-report-2023.pdf#page=13">HPG 2023 · 13</a><a href="https://file.hoaphat.com.vn/hoaphat-com-vn/2026/04/annual-report-2025-hpg.pdf#page=11">HPG 2025 · 11</a></p>
    </section>
  </div>;
}
