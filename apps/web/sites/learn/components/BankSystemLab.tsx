"use client";

import { useMemo, useState } from "react";
import { Download, ExternalLink, RotateCcw } from "lucide-react";
import { annualModels, archive, bankRows, codes, commercial, groups, performance, systemTest, trainingPanel, withinEffect, type AnnualFold, type AnnualMethod } from "../lib/researchGallery/theses/bank-system";
import { GridTable, number, type Locale } from "./DepositFigures";
import { DepositLab } from "./DepositLab";

const titles = {
  prior: ["Prior growth", "Tăng trưởng năm trước"], core: ["Balance sheet", "Bảng cân đối"],
  cost: ["Add funding cost", "Thêm chi phí vốn"], interaction: ["Cost × gap", "Chi phí × chênh lệch"],
} as const;
const category = {
  SOCB: ["State-owned", "Nhà nước"], JSCB: ["Joint-stock", "Cổ phần"], FOCB: ["Foreign", "Nước ngoài"],
} as const;
const button = "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-learn-border px-3 text-[14px] font-medium hover:bg-learn-hover disabled:opacity-50";
const field = "grid gap-1.5 text-[13px] text-learn-muted";
const input = "learn-input min-h-10 rounded-md px-2 text-[14px]";
const note = "text-[14px] leading-6 text-learn-muted";
const modeLabels = [
  ["System backtest", "Dự báo toàn mẫu"], ["Bank comparisons", "So sánh ngân hàng"], ["Coverage & exclusions", "Độ phủ và mẫu loại"], ["Quarterly case", "Bài tập theo quý"],
] as const;
function download(name: string, lines: (string | number | null)[][]) {
  const url = URL.createObjectURL(new Blob([lines.map(line => line.join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function AnnualScores({ folds, l, choose, method }: { folds: AnnualFold[]; l: Locale; choose: (m: AnnualMethod) => void; method: AnnualMethod }) {
  const fmt = (n: number) => number(l, n, 3);
  return <GridTable caption={l ? "Sai số dự báo theo mô hình · điểm log" : "Forecast errors by model · log points"}
    headings={[l ? "Mô hình" : "Model", "MAE", l ? "MAE đều trọng số ngân hàng" : "Bank-weighted MAE", "RMSE", l ? "Độ chệch" : "Bias"]}
    selected={annualModels.indexOf(method)} rows={annualModels.map(m => {
      const s = performance(folds, m);
      return [<button key={m} className="cursor-pointer text-learn-accent hover:underline" onClick={() => choose(m)}>{titles[m][l]}</button>,
        ...(s ? [s.mae, s.macro, s.rmse, s.bias].map(fmt) : ["–", "–", "–", "–"])];
    })}/>;
}

export function BankSystemLab({ l }: { l: Locale }) {
  const tr = (en: string, vi: string) => l ? vi : en;
  const fmt = (v: number) => number(l, v);
  const [view, setView] = useState(0);
  const [start, setStart] = useState(2015);
  const [group, setGroup] = useState("all");
  const [bank, setBank] = useState("all");
  const [exclude, setExclude] = useState(false);
  const [trim, setTrim] = useState(false);
  const [method, setMethod] = useState<AnnualMethod>("cost");
  const [year, setYear] = useState(0);
  const panel = useMemo(() => trainingPanel(trim), [trim]);
  const within = useMemo(() => withinEffect(panel), [panel]);
  const tests = useMemo(() => systemTest(panel, exclude, start), [panel, exclude, start]);
  const cohort = tests.filter(r => group === "all" || r.group === group);
  const scored = cohort.filter(r => bank === "all" || r.bank === bank);
  const years = Array.from({ length: 2023 - start }, (_, i) => i + start);
  const detail = scored.filter(r => !year || r.target === year).sort((a,b) => b.target - a.target || a.bank.localeCompare(b.bank));
  const result = performance(scored, method);
  const byYear = years.map(y => {
    const set = scored.filter(f => f.target === y);
    const base = performance(set, "core");
    return { year: y, base, model: performance(set, method) };
  });
  const max = Math.max(1, ...byYear.flatMap(r => [r.base?.mae ?? 0, r.model?.mae ?? 0]));
  function reset() {
    setGroup("all"); setBank("all"); setStart(2015); setExclude(false); setTrim(false); setMethod("cost"); setYear(0);
  }
  return <div data-bank-system className="space-y-5">
    <p className={note}>{tr("Vietnam · 2002–2022 annual archive. Unbalanced historical panel, not a census of currently licensed banks.", "Việt Nam · dữ liệu năm 2002–2022. Số năm quan sát khác nhau giữa các ngân hàng. Đây không phải danh sách đầy đủ ngân hàng đang hoạt động.")}</p>
    <nav className="flex flex-wrap gap-x-5 border-b border-learn-border" aria-label={tr("Bank research", "Nghiên cứu ngân hàng")}>
      {modeLabels.map((title, i) => <button key={i} aria-pressed={view === i} className={`min-h-11 cursor-pointer border-b-2 text-[14px] font-medium ${view === i ? "border-learn-accent text-learn-accent" : "border-transparent text-learn-muted"}`} onClick={() => setView(i)}>{title[l]}</button>)}
    </nav>
    {view === 3 ? <><p className={note}>{tr("Separate exercise: VCB and TCB only. Quarterly percentage changes here cannot be joined to annual log changes above.", "Bài tập riêng với VCB và TCB. Không ghép tốc độ tăng theo quý tính bằng phần trăm ở đây với biến động log theo năm ở trên.")}</p><DepositLab l={l}/></> :
    view === 2 ? <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <a className={button} href={archive}><ExternalLink size={15}/>Harvard Dataverse · XLSX</a>
        <button className={button} onClick={() => download("bank-panel-v4", [["source_row","bank","year","source_group","deposits_original","deposits_parsed","equity","assets","interest_expense","status"], ...bankRows.map(r => [r.row,r.bank,r.year,r.group,r.raw,r.deposits,r.equity,r.assets,r.expense,r.reason])])}><Download size={15}/>{tr("Export audit", "Xuất bảng kiểm tra")}</button>
      </div>
      <p className={note}>{tr("Le et al. (2022), updated workbook v4, Data sheet. 667 rows less 17 VBSP policy-bank rows = 650. The MB 2022 text cell 443.605.638 is parsed as 443605638. Four assets are missing, two deposit balances exceed assets, and five costs are missing. A forecast also needs both neighbouring years. The grid shows source coverage, not eligibility for estimation.", "Le và cộng sự (2022), tệp cập nhật phiên bản 4, trang Data. Loại 17 dòng ngân hàng chính sách VBSP khỏi 667 dòng, còn 650. Ô dạng chữ 443.605.638 của MB năm 2022 được đọc là 443605638. Có bốn ô thiếu tài sản, hai dòng tiền gửi vượt tài sản và năm dòng thiếu chi phí lãi. Dự báo còn cần hai năm liền kề. Ma trận mô tả độ phủ của nguồn, không phải mẫu đã ước lượng.")}</p>
      <p className="text-[13px]">{tr("● Usable inputs   ! Review / missing field   · No row", "● Đủ biến đầu vào   ! Cần kiểm tra hoặc thiếu biến   · Không có dòng")}</p>
      <GridTable caption={tr("Bank-year coverage · select a code to inspect its tests", "Độ phủ theo năm · chọn mã để xem dự báo")}
        headings={[tr("Code", "Mã"), ...Array.from({ length:21 },(_,i) => String(2002+i))]}
        rows={codes.map(code => [<button key={code} className="cursor-pointer text-learn-accent hover:underline" onClick={() => { setGroup("all"); setBank(code); setYear(0); setView(1); }}>{code}</button>,
          ...Array.from({ length:21 },(_,i) => {
            const r = commercial.find(v => v.bank === code && v.year === i + 2002);
            return r ? <span key={i} className={r.reason === "valid" ? "text-[var(--learn-success)]" : "text-learn-accent"}>{r.reason === "valid" ? "●" : "!"}</span> : "·";
          })])}/>
    </div> : <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <label className={field}>{tr("First test year", "Năm bắt đầu thử")}<select className={input} value={start} onChange={e=>{ setStart(+e.target.value); setYear(0); }}>{[2010,2012,2015,2018,2020].map(y=><option key={y}>{y}</option>)}</select></label>
        <label className={field}>{tr("Scored group", "Nhóm chấm điểm")}<select className={input} value={group} onChange={e=>{ setGroup(e.target.value); setBank("all"); setYear(0); }}><option value="all">{tr("All groups","Tất cả nhóm")}</option>{groups.map(g=><option key={g} value={g}>{category[g][l]}</option>)}</select></label>
        <label className={field}>{tr("Scored bank", "Ngân hàng đánh giá")}<select className={input} value={bank} onChange={e=>{ setBank(e.target.value); setYear(0); }}><option value="all">{tr("All banks", "Tất cả ngân hàng")}</option>{codes.filter(c => group === "all" || commercial.some(r=>r.group===group && r.bank===c)).map(c=><option key={c}>{c}</option>)}</select></label>
        <label className={field}>{tr("Training", "Huấn luyện")}<select className={input} value={exclude ? "out":"pool"} onChange={e=>setExclude(e.target.value==="out")}><option value="pool">{tr("Pooled history", "Gộp lịch sử")}</option><option value="out">{tr("Omit test bank", "Loại ngân hàng thử")}</option></select></label>
        <label className={field}>{tr("Model", "Mô hình")}<select className={input} value={method} onChange={e=>setMethod(e.target.value as AnnualMethod)}>{annualModels.map(m=><option key={m} value={m}>{titles[m][l]}</option>)}</select></label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" checked={trim} onChange={e=>setTrim(e.target.checked)} />{tr("Exclude origins with funding cost over 40%", "Loại năm gốc có tỷ số chi phí lãi trên tiền gửi trên 40%")}</label>
        <div className="flex gap-2"><button className={button} onClick={reset}><RotateCcw size={14}/>{tr("Reset", "Đặt lại")}</button>
          <button className={button} disabled={!scored.length} onClick={() => download("bank-system-forecasts", [["bank","group","source_row","origin","target","training_n","exclude_bank","trim","actual_log_points",...annualModels], ...scored.map(f => [f.bank,f.group,f.row,f.origin,f.target,f.n,+exclude,+trim,f.actual,...annualModels.map(m=>f.predictions[m])])])}><Download size={14}/>{tr("Export test set", "Xuất mẫu thử")}</button></div>
      </div>
      <dl className="grid grid-cols-2 gap-y-3 border-y border-learn-border py-4 md:grid-cols-4" aria-live="polite">
        {[[tr("Scored banks", "Ngân hàng được chấm"), result?.banks ?? 0], [tr("Forecasts", "Dự báo"), scored.length], ["MAE", result ? fmt(result.mae) : "–"],[tr("Equal-bank MAE", "MAE bình quân ngân hàng"), result ? fmt(result.macro) : "–"]].map(([title,value])=><div key={title} className="border-l-2 border-learn-border px-3 first:border-learn-accent"><dt className="text-[13px] text-learn-muted">{title}</dt><dd className="text-[23px] font-semibold tabular-nums">{value}</dd></div>)}
      </dl>
      {!result ? <p role="status" className={note}>{tr("No eligible test rows. Check the coverage grid, try an earlier test start or select a different bank.", "Không có quan sát đủ điều kiện. Kiểm tra ma trận độ phủ, chọn năm sớm hơn hoặc ngân hàng khác.")}</p> : view === 0 ? <>
        <div className="grid items-start gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <figure className="space-y-3 rounded-lg border border-learn-border bg-learn-panel p-4">
            <figcaption className="font-semibold">{tr("Annual MAE · lower is better", "MAE từng năm · càng thấp càng tốt")}</figcaption>
            <div className="flex flex-wrap gap-4 text-[13px]"><span className="text-[var(--learn-code-call)]">{titles.core[l]}</span><span className="text-learn-accent">{titles[method][l]}</span></div>
            {byYear.map(r=><button key={r.year} className="grid min-h-7 w-full cursor-pointer grid-cols-[3rem_1fr_4rem] items-center gap-2 text-left text-[13px] tabular-nums hover:bg-learn-hover" disabled={!r.model} onClick={()=>{setYear(r.year);setView(1);}}>
              <span>{r.year}</span><span className="grid gap-1"><span className="h-1.5 bg-[var(--learn-code-call)]" style={{width:((r.base?.mae??0)*100/max).toFixed(3)+"%"}}/><span className="h-1.5 bg-learn-accent" style={{width:((r.model?.mae??0)*100/max).toFixed(3)+"%"}}/></span><span className="text-right">{r.model ? fmt(r.model.mae) : "–"}</span>
            </button>)}
            <p className={note}>{tr("Select a year to inspect individual errors. Filters change the scored group, not the training population.", "Chọn năm để xem từng sai số. Lọc ngân hàng chỉ thay mẫu chấm điểm, không đổi nhóm huấn luyện.")}</p>
          </figure>
          <div className="min-w-0 space-y-4">
            <AnnualScores l={l} folds={scored} choose={setMethod} method={method}/>
            <p className={note}>{tr("Predict 100 × ln(next deposits / deposits). MAE weights forecasts equally. Equal-bank MAE first averages within each bank, so longer histories do not dominate.", "Dự báo 100 × ln(tiền gửi năm tới / tiền gửi hiện tại). MAE cho mỗi dự báo trọng số như nhau. MAE bình quân ngân hàng tính riêng từng ngân hàng trước để chuỗi dài không lấn át.")}</p>
            <div className="border-l-2 border-learn-accent pl-4">
              <h3 className="text-[15px] font-semibold">{tr("Full panel · explanatory model", "Toàn mẫu · mô hình giải thích")}</h3>
              <p className="my-1 text-[20px] font-semibold tabular-nums">β = {within == null ? "–" : number(l, within, 3)} · n = {panel.length}</p>
              <p className={note}>{tr("Bank and year fixed effects, all years and banks. A one-point higher funding-cost proxy corresponds to β log points of next-year deposit growth, conditional on controls. Not causal or used for prediction. Only the cost exclusion changes this estimate.", "Hiệu ứng cố định ngân hàng và năm trên toàn bộ dữ liệu. Khi tỷ số chi phí lãi cao hơn một điểm phần trăm, tăng trưởng tiền gửi năm sau chênh β điểm log sau khi xét biến kiểm soát. Không suy ra nhân quả hay dùng hệ số để dự báo. Chỉ tùy chọn loại chi phí cao làm thay đổi ước lượng này.")}</p>
            </div>
          </div>
        </div>
      </> : <>
        <label className={field + " max-w-48"}>{tr("Ledger year", "Năm đối chiếu")}<select className={input} value={year} onChange={e=>setYear(+e.target.value)}><option value={0}>{tr("All years", "Tất cả năm")}</option>{years.map(y=><option key={y}>{y}</option>)}</select></label>
        <p className={note}>{tr("The year filter applies to this ledger only. Sums and downloads above cover the full selected test set.", "Bộ lọc năm chỉ áp dụng cho bảng dưới đây. Chỉ tiêu tổng hợp và tệp tải về dùng toàn bộ mẫu thử đã chọn.")}</p>
        {!detail.length ? <p>{tr("No forecasts for this year.", "Không có dự báo cho năm này.")}</p> :
          <GridTable caption={tr("Bank-year predictions · log points", "Dự báo theo ngân hàng và năm · điểm log")}
            headings={[tr("Bank", "Mã"), tr("Group","Nhóm"), tr("Year","Năm"), "n", tr("Actual","Thực tế"), titles[method][l], tr("Error","Sai số"), "Data!"]}
            rows={detail.map(f=>[f.bank,category[f.group][l],f.target,f.n,fmt(f.actual),fmt(f.predictions[method]),fmt(f.predictions[method]-f.actual),"J"+f.row])}/>}
      </>}
    </>}
  </div>;
}
