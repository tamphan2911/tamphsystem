"use client";
import {useMemo,useState} from "react";
import {Download} from "lucide-react";
import {bankSeries,balanceNames,type BankRow,type Balance} from "../lib/researchGallery/theses/concentration";

const measures=["hhi","cr3","cr4","cr5","gini"] as const;
const control="learn-input rounded-md px-3 min-h-10 max-w-full";
const section="border-t border-learn-border py-5 space-y-4";
const head="text-[19px] font-semibold";
const keys=Object.keys(balanceNames) as Balance[];
export function BankObservatory({rows,l}:{rows:BankRow[];l:0|1}){
  const tr=(a:string,b:string)=>l?b:a;
  const [matched,setMatched]=useState(false);
  const [key,setKey]=useState<Balance>("loan");
  const [metric,setMetric]=useState<typeof measures[number]>("hhi");
  const [year,setYear]=useState(2022);
  const [pair,setPair]=useState(["BIDV","CTG"]);
  const history=useMemo(()=>bankSeries(rows,matched),[rows,matched]);
  const sample=history.find(r=>r.year===year)??history.at(-1)!;
  const stats=sample[key], banks=stats.ranked;
  const first=banks.find(r=>r.bank===pair[0])??banks[0]!;
  const second=banks.find(r=>r.bank===pair[1]&&r!==first)??banks.find(r=>r!==first)!;
  const delta=2*first.share*second.share;
  const fmt=(v:number,d=2)=>v.toLocaleString(l?"vi-VN":"en-US",{maximumFractionDigits:d});
  const display=(v:number,m=metric)=>fmt(v,m==="gini"?4:2)+(m.startsWith("cr")?"%":"");
  const colors=["var(--learn-accent)","#0d9488","#b98528"];
  const high=Math.max(...history.flatMap(s=>keys.map(k=>s[k][metric])))*1.05||1;
  const x=(i:number)=>42+592*i/(history.length-1);
  const y=(v:number)=>208-185*v/high;
  const change=(idx:number,value:string)=>setPair(idx===0?[value,second.bank]:[first.bank,value]);
  const names={SOCB:tr("State-owned","Quốc doanh"),JSCB:tr("Joint-stock","Cổ phần"),FOCB:tr("Foreign-owned","Vốn nước ngoài")};
  const ownership=Object.entries(names).map(([type,label])=>{
    const group=banks.filter(r=>r.type===type);
    return {type,label,count:group.length,share:group.reduce((s,r)=>s+r.share,0)};
  });
  const exportRows=[
    ["Vietnam bank concentration","Le et al. Dataverse v4","7677329",matched?"fixed":"available"],
    ["year","balance","banks",...measures],
    ...history.flatMap(s=>keys.map(k=>[s.year,k,s[k].n,...measures.map(m=>s[k][m])])),
    ["year","balance","bank","type","VND million","share %"],
    ...banks.map(b=>[year,key,b.bank,b.type,b.amount,b.share]),
    ["hypothetical only","bank A","bank B","delta HHI","post HHI"],
    [year,first.bank,second.bank,delta,stats.hhi+delta],
  ];
  return <section data-observatory className="space-y-5 text-[14px]">
    <div className="flex flex-wrap items-end gap-4">
      <label className="grid gap-1">{tr("Balance","Chỉ tiêu")}<select className={control} value={key} onChange={e=>setKey(e.target.value as Balance)}>
        {keys.map(k=><option key={k} value={k}>{balanceNames[k][l]}</option>)}</select></label>
      <label className="grid gap-1">{tr("Year","Năm")}<select className={control} value={year} onChange={e=>setYear(+e.target.value)}>
        {history.map(s=><option key={s.year}>{s.year}</option>)}</select></label>
      <label className="flex items-center min-h-10 gap-2"><input type="checkbox" checked={matched} onChange={e=>setMatched(e.target.checked)}/>{tr("Same banks every year","Cùng nhóm ngân hàng qua các năm")}</label>
      <a download={"VN-"+key+"-"+year+".csv"} className="learn-action inline-flex items-center gap-2 min-h-10 text-learn-accent md:ml-auto" href={"data:text/csv;charset=utf-8,"+encodeURIComponent("\uFEFF"+exportRows.map(r=>r.join(",")).join("\r\n"))}><Download size={16}/>{tr("Analysis report","Báo cáo phân tích")} · CSV</a>
    </div>
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
      {measures.map(m=><button key={m} type="button" aria-pressed={metric===m} className="rounded-md border border-learn-border p-3 text-left text-learn-muted hover:bg-learn-hover aria-pressed:border-learn-accent aria-pressed:text-learn-accent" onClick={()=>setMetric(m)}>
        {m.toUpperCase()}<b className="block text-[16px] tabular-nums sm:text-[21px]">{display(stats[m],m)}</b></button>)}
    </div>
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
      <figure className={section}>
        <h2 className={head}>{tr("Concentration over time","Mức độ tập trung qua các năm")} · {metric.toUpperCase()}</h2>
        <div className="flex flex-wrap gap-x-6 gap-y-1">{keys.map((k,i)=><span key={k} className="inline-flex items-center gap-2"><i className="size-2.5 rounded-full" style={{background:colors[i]}}/>{balanceNames[k][l]} {display(sample[k][metric])}</span>)}</div>
        <svg viewBox="0 0 658 238" className="w-full" role="img" aria-label={metric.toUpperCase()+" 2004–2022"}>
          {[0,.25,.5,.75,1].map(f=><g key={f}><path d={"M42 "+y(high*f)+" H634"} stroke="currentColor" opacity=".13"/><text x="37" y={y(high*f)+4} fill="currentColor" textAnchor="end" fontSize="12">{fmt(high*f,metric==="gini"?2:0)}</text></g>)}
          {keys.map((k,j)=><polyline key={k} points={history.map((s,i)=>x(i)+","+y(s[k][metric])).join(" ")} fill="none" stroke={colors[j]} strokeWidth={k===key?3:2} strokeDasharray={["","7 4","2 3"][j]}/>)}
          {history.map((s,i)=><g key={s.year}>
            {s.year===year&&<line x1={x(i)} x2={x(i)} y1="15" y2="208" stroke="currentColor" opacity=".45"/>}
            {i%3===0&&<text x={x(i)} y="230" textAnchor="middle" fill="currentColor" fontSize="14">{s.year}</text>}
            {keys.map((k,j)=><circle key={k} cx={x(i)} cy={y(s[k][metric])} r={s.year===year?5:2.5} fill={colors[j]}/>)}
            <rect x={x(i)-16} y="10" width="32" height="200" fill="transparent" className="cursor-pointer" onClick={()=>setYear(s.year)}><title>{s.year+" · "+display(s[key][metric])+" · n="+s.banks.length}</title></rect>
          </g>)}
        </svg>
        <figcaption className="text-learn-muted">{year} · {stats.n} {tr("banks. Shares use observed balances, not national totals. Only years with at least 15 eligible banks enter the comparison.","ngân hàng. Mẫu số là tổng số dư trong mẫu, không phải toàn hệ thống. Chỉ xét năm có ít nhất 15 ngân hàng trước khi cố định nhóm.")}</figcaption>
      </figure>
      <section className={section}>
        <h2 className={head}>{tr("Ownership mix","Cơ cấu sở hữu")} · {year}</h2>
        {ownership.map(o=><div key={o.type}>
          <div className="flex justify-between gap-3"><span>{o.label} ({o.count})</span><b>{fmt(o.share)}%</b></div>
          <div className="mt-1 h-2 bg-learn-hover"><div className="h-full bg-learn-accent" style={{width:o.share+"%"}}/></div>
        </div>)}
        <p className="text-learn-muted">{tr("Archive classifications. A group with no observations is unrepresented, not absent from the market.","Phân loại theo bộ dữ liệu gốc. Nhóm không có quan sát không đồng nghĩa với việc không có mặt trên thị trường.")}</p>
        <p>{tr("Loan HHI minus deposit HHI","HHI dư nợ trừ HHI tiền gửi")}: <b>{fmt(sample.loan.hhi-sample.dep.hhi)}</b>. {tr("A negative gap means deposits are more concentrated.","Nếu chênh lệch âm, tiền gửi tập trung hơn dư nợ.")}</p>
      </section>
    </div>
    <section className={section}>
      <h2 className={head}>{tr("Merger counterfactual","Giả định sáp nhập")} · {balanceNames[key][l]}</h2>
      <div className="flex flex-wrap items-center gap-3">{[first,second].map((b,i)=><label key={i} className="flex items-center gap-2">
        {i?"B":"A"}<select className={control} value={b.bank} onChange={e=>change(i,e.target.value)}>
          {banks.map(r=><option key={r.bank} value={r.bank} disabled={r===(i?first:second)}>{r.bank} · {fmt(r.share)}%</option>)}
        </select></label>)}
        <strong className="text-[17px]">HHI: {fmt(stats.hhi)} + {fmt(delta)} = {fmt(stats.hhi+delta)}</strong>
      </div>
      <p className="text-learn-muted">{tr("Combine two balances only. The increase equals twice the product of their percentage shares. No deposit flight, repricing or change in the denominator. This is not a historical deal.","Chỉ cộng số dư hai ngân hàng. HHI tăng bằng hai lần tích hai thị phần tính theo phần trăm. Giả sử không rút tiền, không đổi giá và giữ nguyên tổng số dư. Đây không phải giao dịch đã xảy ra.")}</p>
    </section>
    <section className={section}>
      <h2 className={head}>{tr("Share ranking","Xếp hạng thị phần")} · {year} · {balanceNames[key][l]}</h2>
      <div className="max-h-80 overflow-auto"><table className="w-full min-w-[460px] text-right tabular-nums">
        <thead className="sticky top-0 bg-learn-panel"><tr>{["#",tr("Bank","Ngân hàng"),tr("VND million","Triệu đồng"),"%","HHI"].map(label=><th key={label} className="p-2">{label}</th>)}</tr></thead>
        <tbody>{banks.map((r,i)=><tr key={r.bank} className="border-t border-learn-border"><td>{i+1}</td><th className="p-2">{r.bank}</th><td>{fmt(r.amount)}</td><td>{fmt(r.share)}</td><td className="p-2">{fmt(r.share**2)}</td></tr>)}</tbody>
      </table></div>
    </section>
  </section>;
}
