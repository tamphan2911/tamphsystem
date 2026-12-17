import { useState } from "react";

type RecordRow = Record<string, string>;
type Props = {
  records: RecordRow[];
  id: number;
  mode: number;
  l: 0 | 1;
  cohort: string;
};

function comparable(row: RecordRow) {
  return Number(row.openingVND) > 0 && Number.isFinite(Number(row.closingVND));
}

export function ReportEvidence({ records, id, mode, l, cohort }: Props) {
  const [index, setIndex] = useState(0);
  const bank = id === 291 || id === 319;
  const tr = (en: string, vi: string) => l ? vi : en;
  const fmt = (n: number, digits = 2) =>
    n.toLocaleString(l ? "vi-VN" : "en-US", { maximumFractionDigits: digits });
  const rows = records.filter(r => !cohort || (r.bank ?? r.issuer) === cohort);
  const row = rows[index];
  if (!row) return null;

  const cutoff = [.5, .9, 1][mode]!;
  const ratio = (r: RecordRow) => Number(r.closingVND) / Number(r.openingVND);
  const eligible = bank ? rows : rows.filter(comparable);
  const label = bank ? "deployed" : "switch";
  const group = eligible.filter(r => r[label] === row[label]);
  const hits = group.filter(r => bank
    ? Number(r.futurePct) < Number(r.costPct)
    : ratio(r) >= cutoff).length;
  const amount = (value?: string) => Number.isFinite(Number(value))
    ? fmt(Number(value)) + " VND" : tr("Not reported", "Không có số liệu");
  const cues = [
    ["rollout", tr("Rollout verb", "Động từ triển khai")],
    ["named", tr("Named service", "Tên dịch vụ")],
    ["intent", tr("Intent", "Kế hoạch")],
    ["execution", tr("Execution", "Thực hiện")],
  ] as const;
  const type = bank
    ? row.deployed === "1" ? tr("Live service", "Đã vận hành") : tr("Use not established", "Chưa đủ bằng chứng vận hành")
    : row.switch === "1" ? tr("Auditor changed", "Đổi công ty kiểm toán") : tr("Same auditor", "Giữ công ty kiểm toán");
  const note = l ? row.noteVi : row.noteEn;
  const delta = Number(row.futurePct) - Number(row.costPct);
  const metrics = bank ? [
    [tr("Operating cost / assets", "Chi phí hoạt động / tài sản"), fmt(Number(row.costPct), 4) + "%"],
    [tr("Following year", "Năm kế tiếp"), fmt(Number(row.futurePct), 4) + "%"],
    [tr("Change (percentage points)", "Chênh lệch (điểm phần trăm)"), (delta > 0 ? "+" : "") + fmt(delta, 4)],
  ] : [
    [tr("Opening", "Đầu kỳ"), amount(row.openingVND)],
    [tr("Closing", "Cuối kỳ"), amount(row.closingVND)],
    [tr("Closing / opening", "Cuối kỳ / đầu kỳ"), comparable(row)
      ? fmt(100 * ratio(row)) + "% · " + (ratio(row) >= cutoff ? tr("Meets", "Đạt") : tr("Below", "Dưới")) + " " + cutoff * 100 + "%"
      : tr("Excluded", "Không tính")],
  ];
  return <section data-evidence={id} className="space-y-3 border-y border-learn-border py-4">
    <label className="flex flex-wrap items-center gap-3 font-medium">
      {tr("Report evidence", "Đối chiếu báo cáo")}
      <select className="min-w-0 max-w-full rounded-md border border-learn-border bg-learn-raised p-2 font-normal"
        value={index} onChange={e => setIndex(Number(e.target.value))}>
        {rows.map((r, i) => <option key={i} value={i}>
          {bank ? r.bank : r.issuer + " · " + r.counterparty} · {r.year} · PDF {r.page ?? r.pdfPage}
        </option>)}
      </select>
    </label>
    <div className="flex flex-wrap items-center gap-2">
      <strong className="text-learn-accent">{type}</strong>
      {bank ? cues.map(([key, name]) =>
        <span key={key} className="rounded border border-learn-border px-2 py-1 text-xs">
          {name}: {row[key]}
        </span>) : <span>{row.previousAuditor} ({Number(row.year) - 1}) · {row.auditor} ({row.year})</span>}
    </div>
    {note && <p>{note}</p>}
    {bank && <p className="text-[13px] text-learn-muted">
      {tr("Cost source", "Nguồn số liệu chi phí")}: {row.costSource === "HV"
        ? "Harvard Dataverse · 7677329"
        : row.costSource + " · " + tr("Assets", "Tài sản") + " PDF " + row.assetsLocator + " · " +
          tr("Expense", "Chi phí") + " PDF " + row.expenseLocator}
    </p>}
    {row.sourceUrl && <a className="inline-block text-learn-accent underline underline-offset-4"
      href={row.sourceUrl} target="_blank" rel="noopener noreferrer">
      {bank ? tr("Open cost statement", "Xem báo cáo chi phí") : tr("Open public note", "Xem thuyết minh công khai")}
      {" · PDF "}{row.sourceUrl.split("#page=")[1]}
    </a>}
    <dl className="grid gap-3 sm:grid-cols-3" aria-live="polite">
      {metrics.map(([title, value]) => <div key={title} className="min-w-0">
        <dt className="text-[13px] text-learn-muted">{title}</dt>
        <dd className="break-words font-medium tabular-nums">{value}</dd>
      </div>)}
    </dl>
    <p className="text-[13px] leading-6 text-learn-muted">
      {tr("Observed in this selection", "Số liệu thực tế trong mẫu đang chọn")} · {type}: {hits}/{group.length}{" "}
      {bank ? tr("with a lower ratio next year", "có tỷ lệ thấp hơn vào năm sau")
        : tr("at or above the threshold", "đạt hoặc vượt ngưỡng") + ". " +
          tr("Excluded across both groups", "Số dòng bị loại ở cả hai nhóm") + ": " + (rows.length - eligible.length)}.
      {" "}{tr("These are raw counts, not model predictions.", "Đây là số đếm thực tế, không phải dự báo của mô hình.")}
    </p>
  </section>;
}
