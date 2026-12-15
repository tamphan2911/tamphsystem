"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import type { ReportTable } from "../lib/researchGallery/theses/report-labs/data";
import { coMovement } from "../lib/researchGallery/theses/report-labs/weekly";
import { analyse } from "../lib/researchGallery/theses/report-labs/engine";

const codes:Record<string,[string,string]>={
  tp:["Hit","Cảnh báo đúng"],fp:["False alarm","Cảnh báo nhầm"],fn:["Miss","Bỏ sót"],tn:["Correct negative","Không cảnh báo đúng"],
  qualified:["Qualified cue","Dấu hiệu ngoại trừ"],fair:["Fair presentation cue","Phản ánh trung thực"],
  check:["Review","Kiểm tra"],within:["Within tolerance","Trong ngưỡng"],hit:["Keyword","Từ khóa"],
  unsecured:["Unsecured","Không có tài sản bảo đảm"],secured:["Secured","Có tài sản bảo đảm"],
  pair:["Candidate","Ứng viên"],ex:["Ex-rights","Không hưởng quyền"],record:["Record","Đăng ký cuối cùng"],pay:["Payment","Thanh toán"],
};
const control="learn-action inline-flex min-h-10 items-center justify-center rounded-md border border-learn-border px-3 hover:bg-learn-hover disabled:opacity-40";
const pageSize=10;
export function ReportLab({id,table,modes,l}:{id:number;table:ReportTable;modes:string[];l:0|1}){
  const tr=(a:string,b:string)=>l?b:a;
  const [mode,setMode]=useState(0),[firm,setFirm]=useState(""),[page,setPage]=useState(0);
  const [pair,setPair]=useState("");
  const [order,setOrder]=useState(false);
  const all=useMemo(()=>analyse(id,table,mode),[id,table,mode]);
  const map=useMemo(()=>id===25?coMovement(table,mode):null,[id,table,mode]);
  const firms=Array.from(new Set(all.map(r=>r.issuer))).sort();
  const rows=all.filter(r=>!firm||r.issuer===firm);
  const forecast=[19,23,120].includes(id);
  const error=(i:number)=>Math.abs(rows[i]!.score-rows[i]!.reference!);
  if(order)rows.sort((a,b)=>Math.abs(b.score-(b.reference??0))-Math.abs(a.score-(a.reference??0)));
  const visible=rows.slice(page*pageSize,(page+1)*pageSize);
  const max=Math.max(1e-8,...rows.flatMap(r=>[Math.abs(r.score),Math.abs(r.reference??0)]));
  const fmt=(x:number)=>x.toLocaleString(l?"vi-VN":"en-US",{maximumFractionDigits:4});
  const reset=()=>{setPage(0);setFirm("");setMode(0);setOrder(false);setPair("");};
  const metric:Record<number,string>={
    17:"TF-IDF",18:tr("Cosine","Cosin"),19:"ROA (%)",20:"BM25",21:tr("Change / assets (%)","Thay đổi / tài sản (%)"),
    22:mode?"%":tr("USD million","Triệu USD"),23:tr("CFO · USD million","Dòng tiền · triệu USD"),
    24:tr("Drought: 1 = yes, 0 = no","Thanh khoản thấp: 1 = có, 0 = không"),25:tr("Group","Nhóm"),
    115:tr("Exception","Ngoại trừ"),116:"Jaccard",117:tr("Subjects","Nhóm nội dung"),
    118:tr("Residual · USD million","Chênh lệch · triệu USD"),119:tr("Δ · USD million","Δ · triệu USD"),
    120:tr("Days","Ngày"),121:tr("Original currency","Nguyên tệ"),122:tr("Signal","Tín hiệu"),
    123:"Jaccard",124:tr("Days from first date","Ngày từ mốc đầu"),125:"MinHash",126:tr("Cue count","Số từ khóa"),
  };
  const note:Record<number,string>={
    17:[tr("Liquidity","Thanh khoản"),tr("Operations / activity","Vận hành / hoạt động"),tr("Interest / market / FX","Lãi suất / thị trường / tỷ giá")][mode]!+" · L = "+tr("page length","độ dài trang"),
    18:tr("Block → prior year. No shared dictionary vector: omit undefined comparisons.","Đoạn hiện tại và năm trước. Bỏ cặp nếu không tính được cosin do véc-tơ rỗng."),
    19:tr("z: adverse words per 100 tokens. Three held-out years are illustrative only.","z: số từ bất lợi trên 100 từ. Ba năm kiểm thử chỉ để minh họa."),
    20:[tr("Flood / drought / disaster / climate","Lũ lụt / hạn hán / thiên tai / khí hậu"),tr("Emissions / carbon / energy / transition","Phát thải / các-bon / năng lượng / chuyển đổi"),tr("Physical then transition counts","Tần suất nhóm vật lý rồi nhóm chuyển đổi")][mode]!,
    21:tr("Δ receivables / Δ inventory in USD millions. Review signal only.","Thay đổi phải thu / tồn kho, triệu USD. Chỉ là tín hiệu để kiểm tra."),
    23:tr("Prior publication date and seasonal benchmark","Ngày công bố trước và dự báo cùng quý năm trước"),
    24:tr("Weekly close × volume index → next week · q: historical threshold. First observed week = 100. This is a proxy for traded value.","Chỉ số giá đóng cửa × khối lượng → tuần sau · q: ngưỡng lịch sử. Tuần đầu = 100. Đây là chỉ số gần đúng cho giá trị giao dịch."),
    115:tr("0: no exception cue in the extract. Always read the full opinion.","0: không thấy cụm ngoại trừ trong trích đoạn. Cần đọc toàn văn ý kiến."),
    118:tr("Assets ÷ divisor − (liabilities + parent equity). Check minority interests.","Tài sản ÷ hệ số − (nợ phải trả + vốn chủ công ty mẹ). Kiểm tra lợi ích thiểu số."),
    119:tr("Original → subsequent comparative. Check precision before flagging a restatement.","Số gốc → số so sánh. Kiểm tra làm tròn trước khi kết luận điều chỉnh."),
    121:tr("Closing / opening. Rate rows excluded; amounts are not additive across currencies.","Cuối kỳ / đầu kỳ. Loại tỷ giá; không cộng khác đồng tiền."),
    124:tr("Origin: first observed event for each issuer and distribution, not necessarily the ex-date.","Mốc đầu là ngày đầu quan sát được của từng đợt, không nhất thiết là ngày không hưởng quyền."),
    125:tr("SHA-256 prefixes identify copies. Similarity does not establish which is newer.","Tiền tố SHA-256 phân biệt bản lưu. Độ tương đồng không xác định bản nào mới hơn."),
    126:tr("#: numbers on the page, L: page length. Inspect the claim itself.","#: số lượng con số trên trang, L: độ dài trang. Cần đọc đúng phát biểu."),
  };
  return <div data-report-lab={id} className="min-w-0 space-y-4 text-[14px]">
    <div className="flex flex-wrap items-center gap-2 border-y border-learn-border py-3">
      {modes.map((m,k)=><button key={m} className={control+(mode===k?" bg-learn-raised font-semibold text-learn-accent":"")} aria-pressed={mode===k} onClick={()=>{setPage(0);setMode(k);setFirm("");setPair("");}}>{m}</button>)}
      {firms.length>1&&<select aria-label={tr("Issuer","Doanh nghiệp")} className="learn-input min-h-10 rounded-md px-2" value={firm} onChange={e=>{setFirm(e.target.value);setPage(0);setPair("");}}>
        <option value="">{tr("All issuers","Tất cả doanh nghiệp")}</option>{firms.map(f=><option key={f}>{f}</option>)}
      </select>}
      <button title={tr("Reset","Đặt lại")} aria-label={tr("Reset","Đặt lại")} className={control+" ml-auto"} onClick={reset}><RotateCcw size={16}/></button>
    </div>
    <div className="flex flex-wrap items-center gap-4">
      <strong className="text-[18px]" aria-live="polite">{rows.length} {tr("results","kết quả")}</strong>
      <span className="text-learn-accent">{metric[id]}</span>
      {forecast&&!!rows.length&&<span>MAE: {fmt(rows.reduce((s,_,i)=>s+error(i),0)/rows.length)}</span>}
      {!map&&<label className="ml-auto inline-flex items-center gap-2"><input type="checkbox" checked={order} onChange={e=>{setPage(0);setOrder(e.target.checked);}}/>{forecast?tr("Largest misses first","Sai số lớn nhất trước"):tr("Largest magnitude first","Trị tuyệt đối lớn nhất trước")}</label>}
    </div>
    {note[id]&&<p className="text-learn-muted">{note[id]}</p>}
    {id===24&&<dl className="grid grid-cols-2 gap-4 border-l-2 border-learn-accent pl-4 sm:grid-cols-4">
      {["tp","fp","fn","tn"].map(key=><div key={key}><dt className="text-learn-muted">{codes[key]![l]}</dt><dd className="text-2xl font-semibold">{rows.filter(r=>r.code===key).length}</dd></div>)}
    </dl>}
    {map&&<div className="grid min-w-0 items-start gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="overflow-x-auto">
        <table className="mx-auto w-full table-fixed text-center text-[9px] tabular-nums sm:text-[10px]"><caption className="pb-2 text-left text-[13px]">{tr("Shrunk correlation · amber: negative, teal: positive","Tương quan sau hiệu chỉnh · vàng: âm, xanh: dương")}<span aria-live="polite" className="block min-h-6 font-semibold text-learn-text">{pair}</span></caption>
          <thead><tr><th className="w-8"/>{map.groups.flat().map(j=><th key={j} className="h-10"><span className="[writing-mode:vertical-rl]">{map.symbols[j]}</span></th>)}</tr></thead>
          <tbody>{map.groups.flat().map(i=><tr key={i}><th className="pr-1">{map.symbols[i]}</th>
            {map.groups.flat().map(j=>{
              const r=map.matrix[i]![j]!,label=map.symbols[i]+" / "+map.symbols[j]+" · "+fmt(r);
              return <td key={j} className="p-px"><button className="block aspect-square w-full hover:ring-2 hover:ring-learn-accent" aria-label={label} title={label}
                style={{backgroundColor:r<0?"rgba(217,119,6,"+(-r)+")":"rgba(13,148,136,"+r+")",outline:firm===map.symbols[i]&&i===j?"2px solid currentColor":undefined}}
                onClick={()=>{setPair(label);setFirm(map.symbols[i]!);setPage(0);}}/></td>;
            })}
          </tr>)}</tbody>
        </table>
      </div>
      <div className="space-y-4">
        {map.groups.map((group,k)=><p key={k}><strong className="text-learn-accent">C{k+1} · {group.length}</strong><br/>{group.map(j=>map.symbols[j]).join(", ")}</p>)}
        {firm&&<p><strong>{firm}</strong><br/>{map.symbols.map((s,i)=>s+" "+fmt(map.matrix[map.symbols.indexOf(firm)]![i]!)).join(" · ")}</p>}
      </div>
    </div>}
    {(forecast||id===24)&&<div className="flex gap-4"><span className="text-learn-accent">{tr("Forecast","Dự báo")}</span><span className="text-teal-600 dark:text-teal-400">{tr("Observed","Thực tế")}</span></div>}
    {!map&&<ol className="divide-y divide-learn-border border-y border-learn-border">
      {visible.map((r,i)=><li key={i} className="grid min-w-0 items-center gap-x-4 gap-y-2 py-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-semibold">{r.issuer} · {r.key}
          {r.code&&<span className="rounded bg-learn-raised px-2 py-1 text-[13px] text-learn-accent">{codes[r.code]?.[l]}</span>}</div>
          <div className="mt-1 break-words text-learn-muted">{r.detail}</div>
        </div>
        <div>{[r.score,r.reference].map((v,j)=>v===undefined?null:<div key={j} className="flex items-center gap-2 tabular-nums">
          <div className="h-2 flex-1 overflow-hidden rounded-sm bg-learn-raised">
            <div style={{width:Math.min(100,100*Math.abs(v)/max)+"%"}} className={"h-full "+(j?"bg-teal-500":v<0?"bg-amber-500":"bg-learn-accent")}/>
          </div>
          <span className="min-w-24 text-right font-medium">{fmt(v)}</span>
        </div>)}</div>
      </li>)}
    </ol>}
    {!map&&rows.length>pageSize&&<div className="flex items-center justify-end gap-3">
      <button aria-label={tr("Previous","Trước")} title={tr("Previous","Trước")} className={control} disabled={!page} onClick={()=>setPage(page-1)}><ChevronLeft size={16}/></button>
      {page+1} / {Math.ceil(rows.length/pageSize)}
      <button aria-label={tr("Next","Tiếp")} title={tr("Next","Tiếp")} className={control} disabled={(page+1)*pageSize>=rows.length} onClick={()=>setPage(page+1)}><ChevronRight size={16}/></button>
    </div>}
  </div>;
}
