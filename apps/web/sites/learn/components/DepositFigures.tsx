import type { ReactNode } from "react";
import { models, scores, type Fold, type Model } from "../lib/researchGallery/theses/deposit-model";

export type Locale = 0 | 1;
export const names = {
  seasonal: ["Seasonal", "Cùng kỳ"],
  history: ["Ridge · history", "Ridge · lịch sử"],
  pressure: ["Ridge · funding", "Ridge · nguồn vốn"],
  mix: ["Ridge · CASA", "Ridge · CASA"],
  interaction: ["Ridge · interaction", "Ridge · tương tác"],
  boost: ["Boosted stumps", "Cây tăng cường"],
} as const;
export const features = [
  ["Same quarter last year", "Cùng quý năm trước"],
  ["Last growth", "Tăng trưởng quý trước"],
  ["Deposits / assets", "Tiền gửi / tài sản"],
  ["Growth gap", "Chênh lệch tăng trưởng"],
  ["CASA", "CASA"],
  ["CASA × gap¹", "CASA × chênh lệch¹"],
] as const;

export function number(l: Locale, value: number, digits = 2) {
  return value.toLocaleString(l ? "vi-VN" : "en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function InteractionPlot({ folds, l }: { folds: Fold[]; l: Locale }) {
  const differences = folds.map(f => Math.abs(f.predictions.mix - f.actual) - Math.abs(f.predictions.interaction - f.actual));
  const range = Math.max(...differences.map(Math.abs)) || 1;
  return <figure className="space-y-2 text-[13px] tabular-nums">
    <div className="grid grid-cols-[4rem_4rem_1fr_4rem] text-learn-muted">
      <span>{l ? "Quý" : "Quarter"}</span><span>P</span>
      <span className="flex justify-center gap-3"><span>{l ? "Kém hơn" : "Worse"}</span><span>0</span><span>{l ? "Tốt hơn" : "Better"}</span></span>
      <span className="text-right">Δ</span>
    </div>
    {folds.map((f, i) => {
      const d = differences[i]!;
      const width = 50 * Math.abs(d) / range;
      return <div key={f.target} className="grid grid-cols-[4rem_4rem_1fr_4rem] items-center">
        <span>{f.target}</span><span>{number(l, f.x[3]!)}</span>
        <div className="relative h-3" aria-hidden>
          <span className="absolute -inset-y-1 left-1/2 border-l border-learn-muted"/>
          <span className="absolute inset-y-0" style={{ width: width + "%", left: (d < 0 ? 50 - width : 50) + "%", background: d < 0 ? "var(--learn-accent)" : "var(--learn-code-call)" }}/>
        </div>
        <span className="text-right">{number(l, d, 3)}</span>
      </div>;
    })}
    <figcaption className="mt-3 leading-5 text-learn-muted">{l ? "P là chênh lệch tăng trưởng quý trước. Δ là sai số tuyệt đối của Ridge có CASA trừ sai số tuyệt đối khi thêm tương tác (điểm phần trăm). Thanh bên phải cho biết quý dự báo tốt hơn." : "P is the preceding growth gap. Δ is absolute error with CASA minus absolute error with the interaction (percentage points). Bars to the right indicate an improvement."}</figcaption>
  </figure>;
}

export function GridTable({ headings, rows, caption, selected }: {
  headings: string[]; rows: ReactNode[][]; caption: string; selected?: number;
}) {
  return <div className="min-w-0 overflow-x-auto">
    <table className="w-full text-right text-[13px] leading-5 tabular-nums">
      <caption className="pb-2 text-left text-[14px] font-semibold">{caption}</caption>
      <thead className="bg-learn-raised text-learn-muted"><tr>{headings.map(h => <th key={h} scope="col" className="px-3 py-2 font-medium first:text-left">{h}</th>)}</tr></thead>
      <tbody>{rows.map(([label, ...cells], i) => <tr key={i} className={`border-b border-learn-border ${selected === i ? "bg-learn-hover" : ""}`}>
        <th scope="row" className="whitespace-nowrap px-3 py-2 text-left font-medium">{label}</th>
        {cells.map((v, j) => <td key={j} className="px-3 py-2">{v}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

export function Performance({ folds, l, model, select }: { folds: Fold[]; l: Locale; model?: Model; select?: (m: Model) => void }) {
  const metrics = models.map(m => scores(folds, m));
  const max = Math.max(...metrics.map(s => s.mae)) || 1;
  return <GridTable caption={l ? "Sai số ngoài mẫu (điểm phần trăm)" : "Out-of-sample error (percentage points)"}
    headings={[l ? "Mô hình" : "Model", "MAE", "RMSE", l ? "Độ chệch" : "Bias"]}
    selected={model && models.indexOf(model)}
    rows={models.map((m, i) => {
      const score = metrics[i]!;
      return [
        select ? <button type="button" className="cursor-pointer py-0.5 text-left hover:underline" aria-pressed={model === m} onClick={() => select(m)}>{names[m][l]}</button> : names[m][l],
        <span key="bar" className="flex items-center justify-end gap-2"><span aria-hidden className="hidden h-1.5 w-20 bg-learn-border sm:block"><span className="block h-full bg-learn-accent" style={{ width: score.mae * 100 / max + "%" }} /></span>{number(l, score.mae, 3)}</span>,
        number(l, score.rmse, 3), number(l, score.bias, 3),
      ];
    })} />;
}

export function ForecastPlot({ folds, model, l, focus, select }: {
  folds: Fold[]; model: Model; l: Locale; focus?: Fold; select?: (q: string) => void;
}) {
  const series = [
    { label: l ? "Thực tế" : "Actual", color: "var(--learn-code-call)", values: folds.map(f => f.actual), dash: undefined },
    { label: names.seasonal[l], color: "var(--learn-muted)", values: folds.map(f => f.predictions.seasonal), dash: "6 5" },
    ...(model === "seasonal" ? [] : [{ label: names[model][l], color: "var(--learn-accent)", values: folds.map(f => f.predictions[model]), dash: undefined }]),
  ];
  const all = series.flatMap(s => s.values);
  const interval = Math.max(1, Math.ceil((Math.max(...all, 0) - Math.min(...all, 0)) / 5));
  const bottom = Math.floor(Math.min(0, ...all) / interval) * interval;
  const top = Math.ceil(Math.max(0, ...all) / interval) * interval || (bottom < 0 ? 0 : interval);
  const x = (i: number) => folds.length === 1 ? 318 : 57 + 521 * i / (folds.length - 1);
  const y = (v: number) => 225 - (v - bottom) * 204 / (top - bottom);
  return <figure className="min-w-0">
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">{series.map(s => <span key={s.label} className="inline-flex items-center gap-2">
      <span className="w-5 border-t-[3px]" style={{ borderColor: s.color, borderStyle: s.dash ? "dashed" : "solid" }}/>{s.label}
    </span>)}</div>
    <svg role="img" aria-label={l ? "Tăng trưởng tiền gửi theo quý: thực tế và dự báo (%)" : "Quarterly deposit growth: actual and predicted (%)"} viewBox="0 0 620 266" className="h-auto w-full">
      {Array.from({ length: Math.round((top - bottom) / interval) + 1 }, (_, i) => bottom + i * interval).map(v => <g key={v}>
        <line x1="52" x2="588" y1={y(v)} y2={y(v)} stroke={v ? "var(--learn-border)" : "var(--learn-muted)"} />
        <text x="43" y={y(v) + 5} textAnchor="end" className="fill-learn-muted text-[14px]">{v}%</text>
      </g>)}
      {focus && <line x1={x(folds.indexOf(focus))} x2={x(folds.indexOf(focus))} y1={10} y2={234} className="stroke-learn-accent" strokeDasharray="3 4" />}
      {series.map(s => <g key={s.label}>
        <polyline points={s.values.map((v, i) => x(i) + "," + y(v)).join(" ")} strokeWidth="2.8" stroke={s.color} strokeDasharray={s.dash} fill="none"/>
        {s.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} fill={s.color} r={focus === folds[i] ? 5 : 3.3}><title>{s.label + ": " + number(l, v) + "%"}</title></circle>)}
      </g>)}
      {folds.map((f, i) => <g key={f.target}>
        {(folds.length <= 8 || i % 2 === 1) && <text x={x(i)} y={253} textAnchor="middle" className="fill-learn-muted text-[14px]">{f.target}</text>}
        {select && <rect x={x(i) - 260 / folds.length} y="0" width={520 / folds.length} height={258} fill="transparent" className="cursor-pointer" onClick={() => select(f.target)}>
          <title>{[f.target, ...series.map(s => s.label + ": " + number(l, s.values[i]!) + "%")].join(" · ")}</title>
        </rect>}
      </g>)}
    </svg>
  </figure>;
}
