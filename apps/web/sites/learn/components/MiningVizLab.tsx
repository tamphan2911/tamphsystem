"use client";

import { useId, useMemo, useState } from "react";
import {
  bikeCsv,
  histogramPlot,
  scatterPlot,
  weatherLabels,
} from "@repo/db/prisma/learning-content/mining-depth/bike";
import { LearnPlot } from "./LearnPlot";

export function MiningVizLab({
  mode,
  lang,
}: {
  mode: "histogram" | "scatter";
  lang: 0 | 1;
}) {
  const id = useId();
  const [year, setYear] = useState<"all" | "2011" | "2012">("2012");
  const [width, setWidth] = useState<500 | 1000 | 2000>(2000);
  const [density, setDensity] = useState(false);
  const [weather, setWeather] = useState<0 | 1 | 2 | 3>(0);
  const histogram = mode === "histogram";
  const result = useMemo(
    () =>
      histogram
        ? histogramPlot(year, width, density)
        : scatterPlot(year, weather),
    [histogram, year, width, density, weather],
  );
  const t = (en: string, vi: string) => (lang ? vi : en);
  const fmt = new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
    maximumFractionDigits: 2,
  }).format;
  const control =
    "mt-1 block h-10 w-full rounded-md border border-learn-border bg-learn-raised px-2 text-sm text-learn-text";

  return (
    <figure
      className="min-w-0 space-y-4 rounded-lg border border-learn-border bg-learn-panel p-3 sm:p-5"
      data-mining-viz={mode}
    >
      <figcaption className="font-semibold">
        {histogram
          ? t("Interactive rental histogram", "Histogram lượt thuê tương tác")
          : t(
              "Interactive rental scatterplot",
              "Đồ thị phân tán lượt thuê tương tác",
            )}
      </figcaption>
      <div
        className={
          histogram ? "grid gap-2 sm:grid-cols-3" : "grid gap-2 sm:grid-cols-2"
        }
      >
        <label htmlFor={id + "-year"} className="min-w-0 text-sm font-medium">
          {t("Year", "Năm")}
          <select
            id={id + "-year"}
            value={year}
            onChange={(event) => {
              const next = event.currentTarget.value;
              if (next === "all" || next === "2011" || next === "2012")
                setYear(next);
            }}
            className={control}
          >
            <option value="all">{t("Both years", "Cả hai năm")}</option>
            <option value="2011">2011</option>
            <option value="2012">2012</option>
          </select>
        </label>
        {histogram ? (
          <>
            <label
              htmlFor={id + "-width"}
              className="min-w-0 text-sm font-medium"
            >
              {t("Bin width (rentals)", "Độ rộng khoảng (lượt)")}
              <select
                id={id + "-width"}
                value={width}
                onChange={(event) => {
                  const next = Number(event.currentTarget.value);
                  if (next === 500 || next === 1000 || next === 2000)
                    setWidth(next);
                }}
                className={control}
              >
                {[500, 1000, 2000].map((n) => (
                  <option key={n} value={n}>
                    {fmt(n)}
                  </option>
                ))}
              </select>
            </label>
            <label
              htmlFor={id + "-measure"}
              className="min-w-0 text-sm font-medium"
            >
              {t("Vertical measure", "Đại lượng trên trục đứng")}
              <select
                id={id + "-measure"}
                value={density ? "density" : "count"}
                onChange={(event) =>
                  setDensity(event.currentTarget.value === "density")
                }
                className={control}
              >
                <option value="count">{t("Day count", "Số ngày")}</option>
                <option value="density">
                  {t("Frequency density", "Mật độ tần số")}
                </option>
              </select>
            </label>
          </>
        ) : (
          <label
            htmlFor={id + "-weather"}
            className="min-w-0 text-sm font-medium"
          >
            {t("Weather category", "Nhóm thời tiết")}
            <select
              id={id + "-weather"}
              value={weather}
              onChange={(event) => {
                const next = Number(event.currentTarget.value);
                if (next === 0 || next === 1 || next === 2 || next === 3)
                  setWeather(next);
              }}
              className={control}
            >
              <option value={0}>
                {t("All weather groups", "Mọi nhóm thời tiết")}
              </option>
              {weatherLabels.map((label, i) => (
                <option key={label[0]} value={i + 1}>
                  {label[lang]}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <output className="block text-sm text-learn-muted">
        {t("Observed days", "Số ngày quan sát")}: {fmt(result.n)}
        {"r" in result && result.r !== null && " · Pearson r: " + fmt(result.r)}
      </output>
      <LearnPlot data={result.plot} lang={lang} format={fmt} />
      <a
        className="text-sm underline underline-offset-2"
        href={bikeCsv}
        download
      >
        {t("Download the data (CSV)", "Tải dữ liệu (CSV)")}
      </a>
    </figure>
  );
}
