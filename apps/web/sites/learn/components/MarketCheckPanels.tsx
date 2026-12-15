"use client";

import { useMemo, useState } from "react";
import type { DemoResult } from "../lib/researchGallery/theses/demo-calculations";
import { auctionTest, filingAudit, hedgeTest } from "../lib/researchGallery/theses/market-checks";

type Props = { rows:DemoResult[]; l:0|1 };
const field = "learn-input min-h-9 rounded-md px-2 text-[14px]";
const band = "space-y-3 border-y border-learn-border py-4 text-[14px] leading-6 tabular-nums";
const number=(l:number)=>{
  const fmt=new Intl.NumberFormat(l?"vi-VN":"en",{maximumFractionDigits:4});
  return (v:number|null)=>v==null?"—":fmt.format(v);
};

export function HedgePanel({rows,l}:Props) {
  const [months,setMonths]=useState(6);
  const tr=(a:string,b:string)=>l?b:a;
  const fmt=number(l);
  const result=hedgeTest(rows,months);
  return <section className={band} data-hedge>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-lg font-semibold">{tr("Rolling hedge · out-of-sample risk","Phòng hộ cuốn chiếu · rủi ro ngoài mẫu")}</h2>
      <label>{tr("Prior monthly changes","Số biến động tháng trước")} <select className={field} value={months} onChange={e=>setMonths(Number(e.target.value))}>{[4,6,9,12,24,36].map(n=><option key={n}>{n}</option>)}</select></label>
    </div>
    {!result ? <p>{tr("Use successive YYYY-MM rows.","Cần các tháng liên tiếp dạng YYYY-MM.")}</p> : result.rolling==null ? <p>{tr("Insufficient months or variation. Shorten the window or load a longer series.","Thiếu số tháng hoặc biến thiên. Giảm độ dài cửa sổ hoặc nhập chuỗi dài hơn.")}</p> : <>
      <div className="grid grid-cols-2 gap-4">{(["unit","rolling"] as const).map(k=><div className="border-l-2 border-learn-accent pl-3" key={k}>
        {k==="unit"?tr("Fixed 1:1","Cố định 1:1"):tr("Rolling OLS","OLS cuốn chiếu")}
        <p className="text-xl font-semibold">{fmt(result[k])}%</p>
      </div>)}</div>
      <p>{tr("Variance reduction vs unhedged Brent","Mức giảm phương sai so với không phòng hộ Brent")} · n = {result.scores.length}. {tr("Negative means more risk. Monthly price changes, before costs; not a trading return.","Nếu âm, rủi ro tăng. Dùng biến động giá tháng trước chi phí, không phải lợi suất giao dịch.")}</p>
      <div className="max-h-64 overflow-auto"><table className="w-full text-right">
        <thead><tr>{[tr("Month","Tháng"),"β","Δ Brent","Δ WTI","Δ Brent − βΔ WTI"].map(s=><th key={s} className="whitespace-nowrap px-2 py-1">{s}</th>)}</tr></thead>
        <tbody>{result.scores.map(t=><tr key={t.key} className="border-t border-learn-border"><th scope="row" className="whitespace-nowrap px-2 py-1 font-medium">{t.key}</th>{[t.beta,t.b,t.w,t.rolling].map((v,i)=><td className="px-2" key={i}>{fmt(v)}</td>)}</tr>)}</tbody>
      </table></div>
    </>}
  </section>;
}

export function AuctionPanel({rows,l}:Props){
  const [cut,setCut]=useState(50);
  const result=useMemo(()=>auctionTest(rows),[rows]);
  const fmt=number(l);
  const tr=(a:string,b:string)=>l?b:a;
  const total=(i:number)=>rows.reduce((s,r)=>s+r.values[i]!,0);
  const alerts=result?.out.filter(r=>r.estimate>=cut/100)??[];
  const hits=alerts.filter(r=>r.actual).length;
  return <section className={band} data-auction>
    <h2 className="text-lg font-semibold">{tr("Allocation and weak-demand alerts","Phân bổ và cảnh báo cầu yếu")}</h2>
    <p>{tr("Awarded / called","Trúng / gọi")} · {fmt(total(1))} / {fmt(total(0))} = {fmt(100*total(1)/total(0))}% · {tr("Unallocated","Chưa phân bổ")}: {fmt(total(0)-total(1))} {tr("VND bn","tỷ đồng")}</p>
    <div className="max-h-56 space-y-2 overflow-auto">{rows.map(r=><div key={r.key} className="grid grid-cols-[minmax(0,1fr)_2fr_5rem] items-center gap-2 text-[13px]">
      <span className="break-all">{r.key}</span><progress className="h-3 w-full accent-[var(--learn-code-call)]" aria-label={r.key} max={100} value={r.value!}/><span className="text-right">{r.flag?"! ":""}{fmt(r.value)}%</span>
    </div>)}</div>
    <h3 className="font-semibold">{tr("Pre-auction logistic model","Mô hình logit trước phiên")}</h3>
    {!result?.out.length?<p className="text-learn-muted">{tr("No forecasts. Use YYYY-MM-DD:round keys. Require 20 earlier rounds on at least five dates, varying offer sizes and both outcomes. Never train on the same day.","Chưa có dự báo. Dùng khóa YYYY-MM-DD:mã. Cần 20 đợt trước thuộc ít nhất năm ngày, khối lượng gọi khác nhau và cả hai nhóm kết quả. Không học từ phiên cùng ngày.")}</p>:<>
      <p>n = {result.out.length} · Brier (logit) {fmt(result.model)} · {tr("Historical rate","Tỷ lệ lịch sử")} {fmt(result.prior)}</p>
      <label className="flex flex-wrap items-center gap-3">{tr("Alert probability","Ngưỡng xác suất cảnh báo")} {cut}% <input type="range" value={cut} min={0} max={100} onChange={e=>setCut(Number(e.target.value))}/></label>
      <p>{tr("Hits","Đúng")} {hits} · {tr("False alarms","Báo nhầm")} {alerts.length-hits} · {tr("Misses","Bỏ sót")} {result.out.filter(t=>t.actual).length-hits}</p>
    </>}
  </section>;
}

export function FilingPanel({rows,l,tolerance}:Props & {tolerance:number}) {
  const [factor,setFactor]=useState(1);
  const [only,setOnly]=useState(false);
  const tr=(a:string,b:string)=>l?b:a;
  const fmt=number(l);
  const labels={match:tr("Within tolerance","Trong ngưỡng"),unit:tr("Check units","Kiểm tra đơn vị"),sign:tr("Check sign","Kiểm tra dấu"),value:tr("Check value","Kiểm tra số liệu")};
  const items=filingAudit(rows,factor,tolerance);
  const queue=items.filter(r=>r.reason!=="match");
  return <section className={band} data-filing>
    <h2 className="text-lg font-semibold">{tr("Reconciliation queue","Danh sách đối chiếu")} · {queue.length}/{rows.length}</h2>
    <div className="flex flex-wrap items-center gap-4">
      <label>{tr("Candidate units","Đơn vị số trích")} <select className={field} value={factor} onChange={e=>setFactor(Number(e.target.value))}>
        <option value={1e-6}>VND</option><option value={0.001}>{tr("VND thousand","Nghìn đồng")}</option><option value={1}>{tr("VND million","Triệu đồng")}</option><option value={1000}>{tr("VND billion","Tỷ đồng")}</option>
      </select></label>
      <label><input type="checkbox" checked={only} onChange={e=>setOnly(e.target.checked)}/> {tr("Exceptions only","Chỉ hiện sai lệch")}</label>
    </div>
    <div className="max-h-64 overflow-auto">{(only?queue:items).map(r=><div key={r.key} className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-learn-border py-2">
      <span className="break-all">{r.key}</span><span>Δ {fmt(r.delta)}</span><strong className={r.reason!=="match"?"text-learn-accent":""}>{labels[r.reason]}</strong>
    </div>)}</div>
    <p className="text-learn-muted">{tr("Queue only: normalize to VND million before comparing. Verify possible scale errors against the filing. The raw table and CSV below retain the original units.","Chỉ danh sách này quy đổi về triệu đồng để so sánh. Kiểm tra lại đơn vị trên báo cáo gốc. Bảng và CSV bên dưới giữ nguyên số đã nhập.")}</p>
  </section>;
}
