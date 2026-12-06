"use client";

import { useState } from "react";
import { useLearnLanguage } from "./LearnLanguageToggle";
import { repaymentRates, simulatedRepayment } from "../lib/researchMix";

export function ResearchMixLab() {
  const vi = useLearnLanguage() === "vi";
  const [share, setShare] = useState(70);
  const values = simulatedRepayment(share);
  const first = vi ? "Có nhắc" : "Reminder";
  const second = vi ? "Không nhắc" : "No reminder";
  const rows = repaymentRates.map((item) => ({
    label:
      item.key === "low"
        ? vi
          ? "Rủi ro thấp"
          : "Low risk"
        : vi
          ? "Rủi ro cao"
          : "High risk",
    reminder: item.reminder,
    comparison: item.comparison,
  }));
  const format = new Intl.NumberFormat(vi ? "vi-VN" : "en", {
    maximumFractionDigits: 1,
  });
  const pooled = vi ? "Toàn bộ mẫu" : "Pooled sample";
  const comparison = [
    ...rows,
    { label: pooled, reminder: values.reminder, comparison: values.comparison },
  ];
  return (
    <figure
      data-study-visual="paired-dot"
      className="space-y-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-6"
    >
      <figcaption className="text-[17px] font-semibold">
        {vi ? "Tỷ lệ trả đúng hạn theo nhóm" : "On-time repayment by group"}
      </figcaption>
      <label className="flex flex-col gap-2 text-[14px]">
        <span>
          {vi
            ? "Tỷ lệ rủi ro cao trong nhóm có nhắc"
            : "High-risk share in the reminder group"}
          : <strong>{share}%</strong>
        </span>
        <input
          className="w-full accent-learn-accent"
          type="range"
          min={10}
          max={90}
          step={5}
          value={share}
          onChange={(event) => setShare(event.currentTarget.valueAsNumber)}
        />
      </label>
      <div
        aria-hidden="true"
        className="space-y-3 border-y border-learn-border py-4"
      >
        <div className="grid grid-cols-[minmax(5.5rem,8rem)_minmax(0,1fr)] gap-3 text-[12px] text-learn-muted">
          <span />
          <div className="flex justify-between">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
        {comparison.map((row, index) => (
          <div
            key={row.label}
            className={`grid grid-cols-[minmax(5.5rem,8rem)_minmax(0,1fr)] items-center gap-3 text-[13px] ${index === 2 ? "border-t border-learn-border pt-3 font-semibold" : ""}`}
          >
            <span>{row.label}</span>
            <div className="relative h-6 bg-learn-raised/50">
              <span className="absolute left-1/2 h-full border-l border-learn-border" />
              <span
                className="absolute top-1/2 h-0.5 bg-learn-muted"
                style={{
                  left: `${Math.min(row.reminder, row.comparison)}%`,
                  width: `${Math.abs(row.reminder - row.comparison)}%`,
                }}
              />
              <span
                className="absolute top-1/2 size-3 -translate-1/2 rounded-full border border-learn-panel bg-learn-accent"
                style={{ left: `${row.reminder}%` }}
              />
              <span
                className="absolute top-1/2 size-2.5 -translate-1/2 rotate-45 border border-learn-panel bg-[var(--learn-code-call)]"
                style={{ left: `${row.comparison}%` }}
              />
            </div>
          </div>
        ))}
        <div className="flex flex-wrap gap-4 text-[13px] text-learn-muted">
          <span className="inline-flex items-center gap-2">
            <span className="size-3 rounded-full bg-learn-accent" />
            {first}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2.5 rotate-45 bg-[var(--learn-code-call)]" />
            {second}
          </span>
        </div>
      </div>
      <table className="w-full table-fixed text-left text-[14px]">
        <caption className="sr-only">
          {vi
            ? "Tỷ lệ trả đúng hạn và chênh lệch"
            : "On-time repayment rates and their differences"}
        </caption>
        <thead className="border-b border-learn-border text-learn-muted">
          <tr>
            <th scope="col" className="py-2">
              {vi ? "Phân nhóm" : "Group"}
            </th>
            <th scope="col" className="py-2 text-right">
              {first}
            </th>
            <th scope="col" className="py-2 text-right">
              {second}
            </th>
            <th scope="col" className="py-2 text-right">
              {vi ? "Chênh lệch (điểm)" : "Gap (points)"}
            </th>
          </tr>
        </thead>
        <tbody aria-live="polite">
          {comparison.map((row) => (
            <tr
              key={row.label}
              className={
                row.label === pooled
                  ? "border-t border-learn-border bg-learn-raised font-semibold"
                  : ""
              }
            >
              <th scope="row" className="py-2 font-medium">
                {row.label}
              </th>
              <td className="py-2 text-right tabular-nums">
                {format.format(row.reminder)}%
              </td>
              <td className="py-2 text-right tabular-nums">
                {format.format(row.comparison)}%
              </td>
              <td className="py-2 text-right tabular-nums">
                {row.reminder > row.comparison ? "+" : ""}
                {format.format(row.reminder - row.comparison)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="border-t border-learn-border pt-3">
        <p className="text-[14px] text-learn-muted">
          {vi
            ? "Nếu nhóm có nhắc cũng có 20% rủi ro cao:"
            : "If the reminder group also had 20% high risk:"}{" "}
          <strong className="text-learn-text">
            {format.format(values.standardizedReminder)}%
          </strong>
        </p>
      </div>
    </figure>
  );
}
