"use client";

import { useState } from "react";
import type { StudioLabData } from "@repo/db/prisma/learning-content/studios/model";

export function StudioLab({ data, vi }: { data: StudioLabData; vi: boolean }) {
  const [active, setActive] = useState(0);
  const [compare, setCompare] = useState(false);
  const lang = vi ? 1 : 0;
  const number = new Intl.NumberFormat(vi ? "vi-VN" : "en", {
    maximumFractionDigits: 4,
  });
  const selected = data.scenarios[active]!;
  const rows = compare ? data.scenarios : [selected];
  const min = Math.min(0, ...data.scenarios.map(({ value }) => value));
  const max = Math.max(0, ...data.scenarios.map(({ value }) => value));
  const axis = (value: number) => ((value - min) * 100) / (max - min || 1);
  return (
    <figure className="space-y-4 rounded-lg border border-learn-border bg-learn-panel px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <figcaption className="font-semibold">{data.metric[lang]}</figcaption>
        <label className="flex items-center gap-2 text-sm text-learn-muted">
          <input
            type="checkbox"
            checked={compare}
            onChange={(event) => setCompare(event.target.checked)}
            className="accent-[var(--learn-accent)]"
          />
          {vi ? "So sánh cả ba" : "Compare all three"}
        </label>
      </div>
      <div
        role="group"
        aria-label={vi ? "Chọn tình huống" : "Choose a scenario"}
        className="flex flex-wrap gap-2"
      >
        {data.scenarios.map((scenario, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className="learn-action rounded-md border border-learn-border px-3 py-2 text-sm text-learn-muted aria-pressed:border-[var(--learn-accent)] aria-pressed:text-[var(--learn-accent)]"
          >
            {scenario.label[lang]}
          </button>
        ))}
      </div>
      <dl
        aria-live="polite"
        className="grid gap-2 border-y border-learn-border py-3 sm:grid-cols-3"
      >
        {selected.inputs.map(([label, value]) => (
          <div
            key={label[0]}
            className="flex items-baseline justify-between gap-2 sm:block"
          >
            <dt className="text-sm text-learn-muted">{label[lang]}</dt>
            <dd className="font-semibold tabular-nums">
              {number.format(value)}
            </dd>
          </div>
        ))}
      </dl>
      <ul aria-live="polite" className="space-y-3">
        {rows.map(({ value, label }) => (
          <li key={label[0]} className="space-y-1">
            <div className="flex justify-between gap-3 text-sm">
              <span>{label[lang]}</span>
              <span className="font-semibold tabular-nums">
                {number.format(value)}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="relative h-3 rounded-sm bg-learn-border"
            >
              <span
                className="absolute inset-y-0 w-px bg-current opacity-50"
                style={{ left: `clamp(0px, ${axis(0)}%, calc(100% - 1px))` }}
              />
              <span
                className="absolute inset-y-0 rounded-sm bg-[var(--learn-accent)] motion-safe:transition-[left,width] motion-safe:duration-300"
                style={{
                  left: `${Math.min(axis(0), axis(value))}%`,
                  width: `${Math.abs(axis(value) - axis(0))}%`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
