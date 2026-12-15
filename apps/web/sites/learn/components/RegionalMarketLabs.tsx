"use client";

import { useMemo, useState } from "react";
import { assets, countries, harForecasts, peerGap, volLoss } from "../lib/researchGallery/theses/regional-markets";

type Props = { l: 0 | 1 };
const field = "learn-input min-h-9 rounded-md px-2 text-[14px]";
const active = "bg-learn-hover text-learn-accent";
const section = "space-y-4 border-y border-learn-border py-5 text-[14px] tabular-nums";
const number = (l:number) => {
  const fmt = new Intl.NumberFormat(l ? "vi-VN" : "en",{maximumFractionDigits:3});
  return (v:number|null)=>v==null ? "—" : fmt.format(v);
};

export function CountryMatrix({l}:Props) {
  const [iso,setIso]=useState("VNM");
  const [year,setYear]=useState(2020);
  const [threshold,setThreshold]=useState(2);
  const [full,setFull]=useState(false);
  const tr=(a:string,b:string)=>l?b:a;
  const fmt=number(l);
  const row=peerGap(iso,year);
  const years=Array.from({length:30},(_,i)=>1996+i);
  return <section className={section} data-matrix>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-xl font-semibold">{tr("Credit and output · regional comparison","Tín dụng và sản lượng · so sánh khu vực")}</h2>
      <label>{tr("Alert if |z| ≥ ","Cảnh báo nếu |z| ≥ ")}<select className={field} value={threshold} onChange={e=>setThreshold(Number(e.target.value))}>{[1,1.5,2,2.5,3].map(v=><option key={v} value={v}>{fmt(v)}</option>)}</select></label>
    </div>
    <p className="leading-6 text-learn-muted">{tr("Gap = change in private credit/GDP minus change in real GDP growth, in percentage points. Each economy is scored against the other economies observed that year.","Độ lệch = thay đổi tỷ lệ tín dụng tư nhân/GDP trừ thay đổi tốc độ tăng GDP thực, tính theo điểm phần trăm. Mỗi nước được so với các nước khác có số liệu cùng năm.")}</p>
    <div className="flex flex-wrap gap-3">
      <label>{tr("Economy","Nền kinh tế")} <select className={field} value={iso} onChange={e=>setIso(e.target.value)}>{countries.map(c=><option key={c}>{c}</option>)}</select></label>
      <label>{tr("Year","Năm")} <select className={field} value={year} onChange={e=>setYear(Number(e.target.value))}>{years.map(y=><option key={y}>{y}</option>)}</select></label>
    </div>
    <label className="flex items-center gap-2 md:hidden"><input type="checkbox" checked={full} onChange={e=>setFull(e.target.checked)}/>{tr("All columns","Tất cả các cột")}</label>
    <div className="max-w-full overflow-auto">
      <table className="w-full text-right text-[13px]">
        <thead><tr>{[tr("Economy","Nước"),"z",tr("Gap","Độ lệch"),tr("Median","Trung vị"),tr("Peers","Số nước"),tr("Δ Credit/GDP","Δ Tín dụng/GDP"),tr("Δ GDP growth","Δ Tăng trưởng GDP")].map((s,i)=><th scope="col" key={s} className={"whitespace-nowrap px-1 py-2 sm:px-2 "+(!full&&i>=5?"hidden md:table-cell":"")}>{s}</th>)}</tr></thead>
        <tbody>{countries.map(c=>{
          const r=peerGap(c,year);
          return <tr key={c} className={"border-t border-learn-border "+(c===iso?active:"")}>
            <th scope="row"><button className="min-h-9 px-2 font-semibold hover:underline" onClick={()=>setIso(c)}>{c}</button></th>
            {[r.score,r.gap,r.center,r.n,r.dx,r.dy].map((v,j)=><td key={j} className={"px-1 sm:px-2 "+(!full&&j>=4?"hidden md:table-cell":"")}>{j===0&&v!=null&&Math.abs(v)>=threshold?"! ":""}{fmt(v)}</td>)}
          </tr>;
        })}</tbody>
      </table>
    </div>
    <p className="md:hidden">Δ {tr("Credit/GDP","Tín dụng/GDP")}: {fmt(row.dx)} · Δ {tr("GDP growth","Tăng trưởng GDP")}: {fmt(row.dy)}</p>
    <p aria-live="polite" className="border-l-2 border-learn-accent pl-3 font-medium">{iso} · {year} · z = {fmt(row.score)} · {row.score==null?tr("Not scored","Chưa đủ dữ liệu"):Math.abs(row.score)>=threshold?tr("Review this observation","Cần kiểm tra quan sát này"):tr("Within threshold","Trong ngưỡng")}</p>
    <div className="grid grid-cols-5 gap-1 sm:grid-cols-10">{years.map(y=>{
      const z=peerGap(iso,y).score;
      return <button key={y} aria-pressed={y===year} className={"min-h-12 rounded border text-xs "+(y===year?"border-learn-accent ":"border-learn-border ")+(z==null?"text-learn-muted":Math.abs(z)>=threshold?active:"")} onClick={()=>setYear(y)}>{y}<br/>{z==null?"—":(Math.abs(z)>=threshold?"! ":"")+fmt(z)}</button>;
    })}</div>
    <p className="text-[13px] leading-6 text-learn-muted">{tr("z = (gap − peer median) / (1.4826 × peer MAD). Dashes indicate missing changes, fewer than four peers or zero dispersion. ! marks a review, not a crisis. World Bank WDI, 11 Nov 2026, CC BY 4.0; rounded and transformed.","z = (độ lệch − trung vị nhóm đối chiếu) / (1,4826 × trung vị độ lệch tuyệt đối của nhóm). Dấu gạch chỉ dữ liệu thiếu, dưới bốn nước đối chiếu hoặc độ phân tán bằng 0. Dấu ! yêu cầu kiểm tra, không phải dự báo khủng hoảng. WDI, Ngân hàng Thế giới, 11/11/2026, CC BY 4.0; đã làm tròn và biến đổi.")} <a className="text-learn-accent underline" href="https://data.worldbank.org/indicator/FS.AST.PRVT.GD.ZS">FS.AST.PRVT.GD.ZS</a> · <a className="text-learn-accent underline" href="https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG">NY.GDP.MKTP.KD.ZG</a></p>
    <h3 className="font-semibold">{tr("Separate exercise · audit one national series","Bài tập riêng · kiểm tra chuỗi số liệu của một nước")}</h3>
  </section>;
}

export function VolatilityDesk({l}:Props){
  const [asset,setAsset]=useState(0);
  const [period,setPeriod]=useState(60);
  const [cursor,setCursor]=useState(0);
  const tests=useMemo(()=>harForecasts(asset,period),[asset,period]);
  const fmt=number(l);
  const tr=(a:string,b:string)=>l?b:a;
  const keys=["prior","har","cross"] as const;
  const labels=[tr("Yesterday","Hôm qua"),"HAR",tr("HAR + peers","HAR + tài sản khác")];
  const row=tests[cursor]!;
  const max=Math.max(...tests.flatMap(t=>[t.actual,t.har,t.cross]));
  const x=(i:number)=>8+i*584/(tests.length-1);
  const y=(a:number)=>167-a*150/max;
  const colors=["var(--learn-text)","var(--learn-code-call)","var(--learn-accent)"];
  return <section className={section} data-volatility>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex gap-1">{assets.map((a,i)=><button key={a} aria-pressed={asset===i} className={"min-h-10 rounded-md px-3 font-semibold "+(asset===i?active:"")} onClick={()=>setAsset(i)}>{a}</button>)}</div>
      <label>{tr("Training days","Số ngày huấn luyện")} <select className={field} value={period} onChange={e=>setPeriod(Number(e.target.value))}>{[30,60,90].map(n=><option key={n}>{n}</option>)}</select></label>
    </div>
    <p className="leading-6 text-learn-muted">{tr("Daily realized variance in squared percentage returns. All models predict the same 69 days from 23 April to 30 June 2025. Lower loss is better.","Phương sai thực hiện theo ngày, đơn vị là bình phương lợi suất tính bằng %. Các mô hình dự báo cùng 69 ngày từ 23/4 đến 30/6/2025. Sai số càng thấp càng tốt.")}</p>
    <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_17rem]">
      <figure className="min-w-0">
        <figcaption className="flex flex-wrap gap-x-4 font-medium">{[tr("Observed","Thực tế"),...labels.slice(1)].map((s,i)=><span key={s} style={{color:colors[i]}}>{s}</span>)}</figcaption>
        <svg viewBox="0 0 600 184" className="w-full" role="img" aria-label={tr("Realized and predicted variance","Phương sai thực tế và dự báo")}>
          {[0,0.5,1].map(v=><line key={v} x1={8} x2={592} y1={y(v*max)} y2={y(v*max)} className="stroke-learn-border"/>)}
          {(["actual","har","cross"] as const).map((k,j)=><polyline key={k} points={tests.map((t,i)=>x(i)+","+y(t[k])).join(" ")} stroke={colors[j]} strokeWidth="2" strokeDasharray={j===1?"5 3":undefined} fill="none"/>)}
          <line x1={x(cursor)} x2={x(cursor)} y1={5} y2={174} className="stroke-learn-muted" strokeDasharray="3 3"/>
          <circle cx={x(cursor)} cy={y(row.actual)} r="4" fill={colors[0]}/>
        </svg>
        <input aria-label={tr("Test day","Ngày kiểm định")} className="w-full accent-[var(--learn-accent)]" type="range" min={0} max={tests.length-1} value={cursor} onChange={e=>setCursor(Number(e.target.value))}/>
        <p>{row.day} · {tr("Observed","Thực tế")} {fmt(row.actual)} · HAR {fmt(row.har)} · {labels[2]} {fmt(row.cross)}</p>
      </figure>
      <table className="w-full self-start text-right text-[13px]">
        <thead><tr><th className="py-3 text-left">{tr("Model","Mô hình")}</th><th>MAE</th><th>QLIKE</th></tr></thead>
        <tbody>{keys.map((k,i)=>{
          const m=volLoss(tests,k);
          return <tr className="border-t border-learn-border" key={k}><th className="py-3 text-left font-medium">{labels[i]}</th><td>{fmt(m.mae)}</td><td>{fmt(m.qlike)}</td></tr>;
        })}</tbody>
      </table>
    </div>
    <p className="text-[13px] leading-6 text-learn-muted">{tr("Ridge HAR uses lagged means over 1, 5 and 22 days. The extra regressor is yesterday’s mean variance of the other two pairs. Derived from 288 open-to-close bars per UTC day, January–June 2025.","HAR dùng hồi quy Ridge với trung bình 1, 5 và 22 ngày trước. Biến bổ sung là phương sai bình quân hôm trước của hai cặp còn lại. Tính từ 288 nến mở–đóng mỗi ngày UTC, tháng 1–6/2025.")} <a href={"https://data.binance.vision/?prefix=data/spot/monthly/klines/"+assets[asset]+"USDT/5m/"} className="text-learn-accent underline">Binance · {assets[asset]}USDT</a></p>
    <h3 className="font-semibold">{tr("Separate exercise · rebuild one day from five-minute bars","Bài tập riêng · tính lại một ngày từ nến 5 phút")}</h3>
  </section>;
}
