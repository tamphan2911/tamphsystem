"use client";

import { useId, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  economicsModels,
  type EconomicsModel,
  type EconomicsModelKey,
} from "../lib/economicsModels";
import { useLearnLanguage, useLearnTranslator } from "./LearnLanguageToggle";

const colors = [
  "var(--learn-code-call)",
  "var(--learn-accent)",
  "var(--learn-success)",
];

export function EconomicsLab({ modelKey }: { modelKey: EconomicsModelKey }) {
  const id = useId();
  const lang = useLearnLanguage() === "vi" ? 1 : 0;
  const t = useLearnTranslator();
  const model: EconomicsModel = economicsModels[modelKey];
  const [min, max, initial, step = 1] = model.slider;
  const [value, setValue] = useState<number>(initial);
  const { point, curves, paths = [], vertical, values } = model.sample(value);
  const baseline = model.sample(initial);
  const shifted = baseline.curves.filter(
    ([, intercept, slope], i) =>
      curves[i]?.[1] !== intercept || curves[i]?.[2] !== slope,
  );
  const shiftedVertical =
    baseline.vertical && baseline.vertical[1] !== vertical?.[1]
      ? baseline.vertical
      : undefined;
  const legend = [
    ...curves.map(([label]) => label),
    ...paths.map(([label]) => label),
    ...(vertical ? [vertical[0]] : []),
  ];
  const [maxX, maxY] = model.range;
  const first = curves[0];
  const feasible =
    model.shadeFeasible && first && first[2] < 0
      ? [first[1], -first[1] / first[2]]
      : undefined;
  const square = modelKey === "keynesian-cross" || modelKey === "fiscal-cross";
  const [plotWidth, plotHeight] = square ? [300, 300] : [420, 196];
  const x = (num: number) => 44 + (plotWidth * num) / maxX;
  const y = (num: number) => 26 + plotHeight - (plotHeight * num) / maxY;
  const format = new Intl.NumberFormat(lang ? "vi-VN" : "en", {
    maximumFractionDigits: 2,
  });
  return (
    <figure className="rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-6">
      <figcaption id={id + "-title"} className="text-[17px] font-semibold">
        {model.title[lang]}
      </figcaption>
      <div className="my-4 flex flex-wrap items-end gap-3">
        <label className="flex min-w-0 flex-1 flex-col gap-2 text-[14px]">
          <span>
            {model.control[lang]}:{" "}
            <span className="font-semibold tabular-nums">
              {format.format(value)}
            </span>
          </span>
          <input
            className="w-full accent-learn-accent"
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(event) => setValue(event.currentTarget.valueAsNumber)}
          />
        </label>
        <button
          type="button"
          onClick={() => setValue(initial)}
          title={t("Reset model")}
          aria-label={t("Reset model")}
          className="learn-action grid size-9 place-items-center rounded-md border border-learn-border hover:bg-learn-hover"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
        </button>
      </div>
      {modelKey === "deflator" ? (
        <table
          data-study-visual="price-valuation"
          className="w-full table-fixed text-left text-[14px] leading-6"
        >
          <caption className="pb-3 text-left text-learn-muted">
            {lang
              ? "Giữ sản lượng ở 60 đơn vị. Chỉ đổi giá hiện hành; giá gốc luôn bằng 2."
              : "Hold production at 60 units. Change only the current price; the base price stays at 2."}
          </caption>
          <thead className="border-b border-learn-border text-learn-muted">
            <tr>
              <th scope="col" className="w-[47%] py-2">
                {lang ? "Cách định giá" : "Valuation"}
              </th>
              <th scope="col" className="py-2">
                {lang ? "Lượng × giá" : "Quantity × price"}
              </th>
              <th scope="col" className="w-[20%] py-2 text-right">
                {lang ? "Giá trị" : "Value"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-learn-border" aria-live="polite">
            <tr>
              <th scope="row" className="py-3 pr-2 font-medium">
                {lang ? "Danh nghĩa" : "Nominal"}
              </th>
              <td>60 × {format.format(value)}</td>
              <td className="text-right font-semibold tabular-nums">
                {format.format(60 * value)}
              </td>
            </tr>
            <tr>
              <th scope="row" className="py-3 pr-2 font-medium">
                {lang ? "Thực" : "Real"}
              </th>
              <td>60 × 2</td>
              <td className="text-right font-semibold tabular-nums">120</td>
            </tr>
          </tbody>
        </table>
      ) : (
        <>
          <div className={square ? "mx-auto w-full max-w-[30rem]" : undefined}>
            <div className="text-[13px] text-learn-muted">
              {model.axes[1][lang]}
            </div>
            <svg
              viewBox={`0 0 ${plotWidth + 68} ${plotHeight + 56}`}
              className="block w-full"
              role="img"
              aria-labelledby={id + "-title"}
            >
              <defs>
                <clipPath id={id + "-clip"}>
                  <rect
                    x={x(0)}
                    y={y(maxY)}
                    width={plotWidth}
                    height={plotHeight}
                  />
                </clipPath>
              </defs>
              {[0, 1, 2, 3, 4].map((i) => {
                const xi = (maxX * i) / 4;
                const yi = (maxY * i) / 4;
                return (
                  <g key={i} className="fill-learn-muted" fontSize={17}>
                    <path
                      d={`M ${x(xi)} ${y(0)} V ${y(maxY)} M ${x(0)} ${y(yi)} H ${x(maxX)}`}
                      className="stroke-learn-border"
                      fill="none"
                    />
                    <text x={x(xi)} y={y(0) + 23} textAnchor="middle">
                      {format.format(xi)}
                    </text>
                    {i > 0 && (
                      <text x={x(0) - 6} y={y(yi) + 5} textAnchor="end">
                        {format.format(yi)}
                      </text>
                    )}
                  </g>
                );
              })}
              <g clipPath={`url(#${id}-clip)`}>
                {feasible && (
                  <path
                    d={`M ${x(0)} ${y(0)} V ${y(feasible[0]!)} L ${x(feasible[1]!)} ${y(0)} Z`}
                    fill={colors[0]}
                    fillOpacity="0.12"
                  />
                )}
                {modelKey !== "goods-market-is" &&
                  shifted.map(([label, intercept, slope]) => (
                    <line
                      key={label[0]}
                      x1={x(0)}
                      y1={y(intercept)}
                      x2={x(maxX)}
                      y2={y(intercept + slope * maxX)}
                      stroke="var(--learn-muted)"
                      strokeDasharray="3 6"
                      strokeWidth={2}
                    />
                  ))}
                {shiftedVertical && (
                  <line
                    x1={x(shiftedVertical[1])}
                    x2={x(shiftedVertical[1])}
                    y1={y(0)}
                    y2={y(maxY)}
                    stroke="var(--learn-muted)"
                    strokeDasharray="3 6"
                    strokeWidth={2}
                  />
                )}
                {curves.map(([label, a, b], i) => (
                  <line
                    key={label[0]}
                    x1={x(0)}
                    y1={y(a)}
                    x2={x(maxX)}
                    y2={y(a + b * maxX)}
                    stroke={colors[i]}
                    strokeWidth={3}
                    strokeDasharray={i === 1 ? "9 4" : undefined}
                  />
                ))}
                {paths.map(([label, points], i) => (
                  <polyline
                    key={label[0]}
                    points={points.map(([a, b]) => `${x(a)},${y(b)}`).join(" ")}
                    fill="none"
                    stroke={colors[(curves.length + i) % colors.length]}
                    strokeWidth={3}
                  />
                ))}
                {vertical && (
                  <line
                    x1={x(vertical[1])}
                    x2={x(vertical[1])}
                    y1={y(0)}
                    y2={y(maxY)}
                    stroke={colors[(curves.length + paths.length) % colors.length]}
                    strokeWidth={3}
                    strokeDasharray="9 4"
                  />
                )}
                {model.referencePoints?.map(({ label, at: [a, b] }) => (
                  <g key={label} className="fill-learn-text" aria-hidden="true">
                    <circle
                      cx={x(a)}
                      cy={y(b)}
                      r={4}
                      className="stroke-learn-panel"
                      strokeWidth={1.5}
                    />
                    <text
                      x={x(a) + 8}
                      y={y(b) - 3}
                      fontSize="17"
                      className="stroke-learn-panel [paint-order:stroke]"
                      strokeWidth={3}
                    >
                      {label}
                    </text>
                  </g>
                ))}
                {baseline.point && value !== initial && (
                  <circle
                    cx={x(baseline.point[0])}
                    cy={y(baseline.point[1])}
                    r={5}
                    fill="var(--learn-panel)"
                    stroke="var(--learn-muted)"
                    strokeWidth={2}
                  />
                )}
                {point && (
                  <>
                    <path
                      d={`M ${x(point[0])} ${y(0)} V ${y(point[1])} H ${x(0)}`}
                      className="stroke-learn-muted"
                      strokeDasharray="4 5"
                      fill="none"
                    />
                    <circle
                      cx={x(point[0])}
                      cy={y(point[1])}
                      r={5}
                      className="fill-learn-text"
                    />
                  </>
                )}
              </g>
            </svg>
            <div className="text-right text-[13px] text-learn-muted">
              {model.axes[0][lang]}
            </div>
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-learn-muted">
            {legend.map((label, i) => (
              <li className="flex items-center gap-2" key={label[0]}>
                <span
                  aria-hidden="true"
                  className="w-5 border-t-2"
                  style={{
                    borderColor: colors[i],
                    borderStyle: i === 1 ? "dashed" : "solid",
                  }}
                />
                {label[lang]}
              </li>
            ))}
            {value !== initial &&
              (baseline.point || shifted.length || shiftedVertical) && (
                <li className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="w-5 border-t-2 border-dotted border-learn-muted"
                  />
                  {lang ? "Vị trí ban đầu" : "Starting position"}
                </li>
              )}
            {feasible && (
              <li className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-5"
                  style={{ backgroundColor: colors[0], opacity: 0.24 }}
                />
                {lang ? "Các giỏ hàng mua được" : "Affordable bundles"}
              </li>
            )}
          </ul>
        </>
      )}
      <dl
        aria-live="polite"
        className="mt-4 grid gap-2 border-t border-learn-border pt-3 sm:grid-cols-2"
      >
        {values
          .filter((_, index) => modelKey !== "deflator" || index === 2)
          .map(([label, num]) => (
            <div
              key={label[0]}
              className="flex items-baseline gap-2 text-[14px]"
            >
              <dt className="text-learn-muted">{label[lang]}</dt>
              <dd className="font-semibold tabular-nums">
                {format.format(num)}
              </dd>
            </div>
          ))}
      </dl>
    </figure>
  );
}
