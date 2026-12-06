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
  return (
    <figure className="space-y-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-6">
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
      <table className="w-full table-fixed text-left text-[14px]">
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
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="py-2 font-medium">
                {row.label}
              </th>
              <td className="py-2 text-right tabular-nums">{row.reminder}%</td>
              <td className="py-2 text-right tabular-nums">
                {row.comparison}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div
        aria-live="polite"
        className="space-y-3 border-t border-learn-border pt-3"
      >
        <div className="text-[14px] font-semibold">
          {vi ? "Tỷ lệ gộp" : "Pooled rate"}
        </div>
        {[
          [first, values.reminder],
          [second, values.comparison],
        ].map(([label, rate], i) => (
          <div
            key={label}
            className="grid grid-cols-[minmax(5.5rem,max-content)_1fr_3.5rem] items-center gap-2 text-[14px]"
          >
            <span>{label}</span>
            <div className="h-2 rounded-sm bg-learn-hover" aria-hidden="true">
              <div
                className="h-full rounded-sm"
                style={{
                  width: `${rate}%`,
                  backgroundColor: i ? "#348ea1" : "var(--learn-accent)",
                }}
              />
            </div>
            <span className="text-right tabular-nums">
              {format.format(Number(rate))}%
            </span>
          </div>
        ))}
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
