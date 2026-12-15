"use client";

import { useMemo, useState } from "react";
import { CountryMatrix, VolatilityDesk } from "./RegionalMarketLabs";
import { AuctionPanel, FilingPanel, HedgePanel } from "./MarketCheckPanels";
import { ExternalLink, Play, RotateCcw, Upload } from "lucide-react";
import type { LearnLanguage } from "../lib/language";
import type { Demo } from "../lib/researchGallery/theses/deep-model";
import { normalizeSpotCandles, parseDemoTable, runDemo, type DemoError, type DemoResult } from "../lib/researchGallery/theses/demo-calculations";

const labels: Record<DemoError, [string, string]> = {
  format: ["Use a header and comma- or tab-separated columns. Use a decimal point and no thousands separators.", "Dùng tiêu đề và phân cách cột bằng dấu phẩy hoặc tab. Dấu chấm cho phần thập phân, không dùng dấu tách hàng nghìn."],
  limit: ["Use up to 1,500 rows (120 KB).", "Dùng tối đa 1.500 dòng (120 KB)."],
  duplicate: ["The period or record key is duplicated.", "Kỳ hoặc mã hồ sơ bị trùng."],
  domain: ["Check missing values, units, and whether denominators are positive.", "Kiểm giá trị thiếu, đơn vị và mẫu số có dương không."],
  calendar: ["Use consecutive years, or consecutive 5-minute UTC bars from one date, as required by this analysis.", "Dùng các năm liền nhau hoặc các nến UTC 5 phút liên tiếp của một ngày, tùy bài."],
};

function Chart({ rows, format, label }: { rows: DemoResult[]; format: (n: number) => string; label: string }) {
  const points = rows.flatMap(({ value }, i) => value === null ? [] : [{ value, i }]);
  if (!points.length) return null;
  const min = Math.min(0, ...points.map(({ value }) => value)), max = Math.max(0, ...points.map(({ value }) => value));
  const x = (i: number) => 32 + 452 * i / Math.max(1, rows.length - 1);
  const y = (value: number) => 176 - 156 * ((value - min) / ((max - min) || 1));
  const lines = points.flatMap((point, i) => {
    const prior = points[i - 1];
    return prior && prior.i + 1 === point.i ? [`M${x(prior.i)},${y(prior.value)} L${x(point.i)},${y(point.value)}`] : [];
  });
  return <figure className="min-w-0 border-y border-learn-border py-3">
    <figcaption className="mb-1 text-[14px] font-medium">{label}</figcaption>
    <svg viewBox="0 0 508 190" role="img" aria-label={label} className="h-auto w-full max-w-[42rem]">
      <line x1="32" x2="484" y1={y(0)} y2={y(0)} className="stroke-learn-border" />
      <text x="1" y={y(0) - 4} className="fill-learn-muted text-[10px]">0</text>
      {max > 0 && <text x="1" y="19" className="fill-learn-muted text-[10px]">{format(max)}</text>}
      <path d={lines.join(" ")} fill="none" className="stroke-learn-accent" strokeWidth="2" />
      {points.map(({ value, i }) => <circle key={i} cx={x(i)} cy={y(value)} r={points.length > 90 ? 1 : 3} className={rows[i]?.flag ? "fill-learn-text" : "fill-learn-accent"}><title>{`${rows[i]?.key}: ${format(value)}`}</title></circle>)}
    </svg>
  </figure>;
}

export function ThesisResearchDemo({ demo, language }: { demo: Demo; language: LearnLanguage }) {
  const l = language === "vi" ? 1 : 0;
  const tr = (en: string, vi: string) => l ? vi : en;
  const initialThreshold = demo.kind === "ratio" ? 50 : demo.kind === "spread" ? 5 : 0;
  const [input, setInput] = useState(demo.sample ?? "");
  const [applied, setApplied] = useState(demo.sample ?? "");
  const [threshold, setThreshold] = useState(initialThreshold);
  const [fileError, setFileError] = useState(false);
  const [visible, setVisible] = useState(20);
  const run = useMemo(() => {
    if (!applied) return;
    const parsed = parseDemoTable(applied, demo.columns.length);
    return "rows" in parsed ? runDemo(demo.kind, parsed.rows, threshold) : parsed;
  }, [applied, demo.columns.length, demo.kind, threshold]);
  const rows = run && "results" in run ? run.results : [];
  const format = new Intl.NumberFormat(l ? "vi-VN" : "en", { maximumFractionDigits: 4 }).format;
  const thresholdMode = ["ratio", "reconcile", "spread"].includes(demo.kind);
  const secondaryLabel = demo.kind === "dupont" ? tr("Direct profit/equity (%)", "Tính trực tiếp lợi nhuận/vốn (%)") : tr("Change in GDP growth (pp)", "Chênh tăng GDP (điểm %)");
  const action = "learn-action inline-flex min-h-10 items-center gap-2 rounded-md border border-learn-border px-3 py-2 text-[14px] font-medium hover:bg-learn-hover";
  function exportResults() {
    const header = ["record", ...demo.columns.slice(1).map((col) => col[0]), "result", "secondary_result", "review"];
    const records = rows.map(({ key, values, value, secondary, flag }) =>
      [(/^[=+@-]/.test(key) ? "'" : "") + key, ...values, value, secondary, flag ? 1 : 0]);
    const csv = [header, ...records].map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `learn-${demo.kind}-results.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className="min-w-0 space-y-4">
    {demo.kind === "divergence" && <CountryMatrix l={l}/>}
    {demo.kind === "variance" && <VolatilityDesk l={l}/>}
    <div className="space-y-1 border-b border-learn-border pb-4 text-[14px] leading-6">
      <a href={demo.source.href} className="inline-flex items-center gap-2 font-medium text-learn-accent hover:underline">{demo.source.title[l]}<ExternalLink aria-hidden="true" size={14} /></a>
      <p className="text-learn-muted">{demo.status[l]}</p>
    </div>
    <form className="space-y-2" onSubmit={(event) => { event.preventDefault(); setApplied(input.trim()); setVisible(20); }}>
      <label htmlFor="research-data" className="text-[14px] font-semibold">{tr("Data table (CSV or TSV)", "Bảng dữ liệu (CSV hoặc TSV)")}</label>
      <textarea id="research-data" value={input} onChange={(event) => setInput(event.target.value)} rows={5} maxLength={120_000} spellCheck={false} className="learn-input block w-full rounded-md p-2 font-mono text-[13px]" />
      <p className="text-[13px] leading-5 text-learn-muted">{demo.columns.map((name) => name[l]).join(" · ")}. {tr("Files are processed in this browser and not uploaded.", "Tệp được xử lý trong trình duyệt, không gửi lên máy chủ.")}</p>
      <div className="flex flex-wrap gap-2">
        <button type="submit" className={action} disabled={!input.trim()}><Play aria-hidden="true" size={15} />{tr("Calculate", "Tính")}</button>
        <label className={`${action} cursor-pointer focus-within:outline focus-within:outline-learn-accent`}><Upload aria-hidden="true" size={15} />{tr("Import file", "Nhập tệp")}<input aria-label={tr("Import CSV or TSV", "Nhập CSV hoặc TSV")} type="file" accept=".csv,.tsv,.txt" className="sr-only" onChange={async (event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          if (file.size > (demo.kind === "variance" ? 500_000 : 120_000)) { setFileError(true); return; }
          setFileError(false);
          try {
            const raw = await file.text();
            const imported = demo.kind === "variance" ? normalizeSpotCandles(raw) : raw;
            if (imported.length > 120_000) { setFileError(true); return; }
            setInput(imported);
          } catch { setFileError(true); }
        }} /></label>
        {demo.sample && <button type="button" className={action} onClick={() => { setInput(demo.sample!); setApplied(demo.sample!); setThreshold(initialThreshold); setVisible(20); setFileError(false); }}><RotateCcw aria-hidden="true" size={15} />{tr("Restore observed sample", "Khôi phục mẫu thật")}</button>}
      </div>
    </form>
    {thresholdMode && <label className="flex flex-wrap items-center gap-2 text-[14px] font-medium">{tr("Review threshold", "Ngưỡng rà soát")} <input type="number" min={0} max={demo.kind === "ratio" ? 100 : undefined} step="any" value={threshold} onChange={(event) => { const n = event.target.valueAsNumber; if (Number.isFinite(n)) setThreshold(Math.min(demo.kind === "ratio" ? 100 : Infinity, Math.max(0, n))); }} className="learn-input w-24 rounded-md px-2 py-1" /> {demo.unit[l]}</label>}
    {fileError && <p role="alert" className="text-[14px]">{tr("The file could not be read or was too large.", "Không đọc được tệp hoặc tệp quá lớn.")}</p>}
    {run && "error" in run && <p role="alert" className="text-[14px]">{run.line ? `${tr("Row", "Dòng")} ${run.line}: ` : ""}{labels[run.error][l]}</p>}
    {rows.length > 0 && <>
      <p role="status" className="text-[14px] text-learn-muted">{rows.length} {tr("rows checked.", "dòng đã kiểm tra.")}{demo.kind === "variance" && rows.length !== 288 ? ` ${tr("Partial day: not a complete daily variance.", "Thiếu nến: chưa phải phương sai trọn ngày.")}` : ""}</p>
      <button type="button" className={action} onClick={exportResults}>{tr("Export results CSV", "Tải CSV kết quả")}</button>
      {demo.kind === "ratio" && <AuctionPanel rows={rows} l={l}/>}
      {demo.kind === "reconcile" && <FilingPanel rows={rows} l={l} tolerance={threshold}/>}
      {demo.kind === "spread" && <HedgePanel rows={rows} l={l}/>}
      {demo.kind !== "reconcile" && demo.kind !== "ratio" && <Chart rows={rows} format={format} label={`${demo.result[l]} (${demo.unit[l]})`} />}
      <div className="max-w-full overflow-x-auto">
        <table className="w-full text-left text-[13px] tabular-nums">
          <thead><tr className="border-b border-learn-border">{demo.columns.map((column) => <th key={column[0]} scope="col" className="px-2 py-2">{column[l]}</th>)}<th scope="col" className="px-2 py-2">{demo.result[l]}</th>{["dupont", "divergence"].includes(demo.kind) && <th scope="col" className="px-2 py-2">{secondaryLabel}</th>}{(thresholdMode || demo.kind === "divergence") && <th scope="col" className="px-2 py-2">{tr("Review", "Rà soát")}</th>}</tr></thead>
          <tbody>{rows.slice(0, visible).map((row) => <tr key={row.key} className="border-b border-learn-border"><th scope="row" className="px-2 py-2 font-medium">{row.key}</th>{[...row.values, row.value, ...(["dupont", "divergence"].includes(demo.kind) ? [row.secondary] : [])].map((n, i) => <td key={i} className="px-2 py-2">{n === null ? tr("Unavailable", "Thiếu") : format(n)}</td>)}{(thresholdMode || demo.kind === "divergence") && <td className="px-2 py-2">{row.value === null || (demo.kind === "divergence" && row.secondary === null) ? tr("Not scored", "Chưa chấm") : row.flag ? tr("Review", "Cần rà") : tr("No flag", "Không có cờ")}</td>}</tr>)}</tbody>
        </table>
      </div>
      {rows.length > visible && <button type="button" className={action} onClick={() => setVisible((n) => n + 50)}>{tr("Show more rows", "Hiện thêm dòng")}</button>}
    </>}
  </div>;
}
