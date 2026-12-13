"use client";

import { useId, useState } from "react";
import {
  observedCorrelation,
  vietnamMix,
} from "@repo/db/prisma/learning-content/financial-investment/vietnam-models";
import {
  terminalValue,
  thresholdCosts,
  type ClinicLab,
} from "@repo/db/prisma/learning-content/model-clinics/calculations";

export function ModelClinicLab({ lab, vi }: { lab: ClinicLab; vi: boolean }) {
  const id = useId();
  const [rate, setRate] = useState(9.6);
  const [growth, setGrowth] = useState(4);
  const [weight, setWeight] = useState(50);
  const [rho, setRho] = useState(Number(observedCorrelation.toFixed(4)));
  const [miss, setMiss] = useState(100_000);
  const [capacity, setCapacity] = useState(50);
  const t = (en: string, vn: string) => (vi ? vn : en);
  const n = (value: number, digits = 0) =>
    new Intl.NumberFormat(vi ? "vi-VN" : "en", {
      maximumFractionDigits: digits,
    }).format(value);
  const slider = (
    key: string,
    label: string,
    value: number,
    change: (n: number) => void,
    min: number,
    max: number,
    step: number,
    unit: string,
    digits = 0,
  ) => (
    <div className="space-y-1">
      <label className="block text-sm font-medium" htmlFor={id + key}>
        {label}: {n(value, digits)}
        {unit}
      </label>
      <input
        className="block h-7 w-full accent-[var(--learn-accent)]"
        id={id + key}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onInput={(e) => change(e.currentTarget.valueAsNumber)}
      />
    </div>
  );
  const value = terminalValue(100, rate, growth);
  const costs = thresholdCosts(20_000, miss, capacity);
  return (
    <figure className="min-w-0 space-y-4 rounded-lg border border-learn-border bg-learn-panel p-3 text-learn-text sm:p-5">
      <figcaption className="font-semibold">
        {lab === "terminal-value"
          ? t("Terminal value sensitivity", "Độ nhạy của giá trị cuối kỳ")
          : lab === "portfolio-correlation"
            ? t(
                "FPT/VCB volatility explorer",
                "Khảo sát độ biến động danh mục FPT/VCB",
              )
            : t(
                "Threshold cost and review capacity",
                "Chi phí theo ngưỡng và năng lực rà soát",
              )}
      </figcaption>
      {lab === "terminal-value" && (
        <>
          <p className="text-sm text-learn-muted">
            {t(
              "Next year's FCFF is fixed at VND 100 billion.",
              "Giữ FCFF năm kế tiếp ở mức 100 tỷ đồng.",
            )}
          </p>
          {slider("rate", "WACC", rate, setRate, 4, 16, 0.1, "%", 1)}
          {slider(
            "growth",
            t("Growth rate", "Tốc độ tăng trưởng"),
            growth,
            setGrowth,
            0,
            8,
            0.1,
            "%",
            1,
          )}
          <output className="block font-semibold">
            {value === null
              ? t(
                  "No finite terminal value: WACC must exceed growth.",
                  "Không có giá trị cuối kỳ hữu hạn: WACC phải lớn hơn tốc độ tăng trưởng.",
                )
              : t(
                  n(value) + " billion VND at the terminal date",
                  n(value) + " tỷ đồng tại thời điểm cuối kỳ",
                )}
          </output>
        </>
      )}
      {lab === "portfolio-correlation" && (
        <>
          {slider(
            "weight",
            t("FPT weight", "Tỷ trọng FPT"),
            weight,
            setWeight,
            0,
            100,
            1,
            "%",
          )}
          {slider(
            "rho",
            t("Scenario correlation", "Tương quan kịch bản"),
            rho,
            setRho,
            -1,
            1,
            0.0001,
            "",
            4,
          )}
          <div className="flex flex-wrap gap-2">
            <button
              className="rounded-md border border-learn-border px-3 py-2 text-sm hover:bg-learn-raised"
              type="button"
              onClick={() => setRho(Number(observedCorrelation.toFixed(4)))}
            >
              {t("Sample correlation", "Tương quan quan sát")}
            </button>
            <button
              className="rounded-md border border-learn-border px-3 py-2 text-sm hover:bg-learn-raised"
              type="button"
              onClick={() => setRho(0.9)}
            >
              {t("Stress: 0.90", "Kịch bản: 0,90")}
            </button>
          </div>
          <output className="block font-semibold">
            {t("Daily volatility: ", "Độ biến động ngày: ") +
              n(vietnamMix(weight / 100, rho).sd, 2) +
              "%"}
          </output>
        </>
      )}
      {lab === "threshold-cost" && (
        <>
          <p className="text-sm text-learn-muted">
            {t(
              "Each false alarm costs VND 20,000 in the simulation.",
              "Trong mô phỏng, mỗi báo động nhầm tốn 20.000 đồng.",
            )}
          </p>
          {slider(
            "miss",
            t("Cost per miss", "Chi phí mỗi lần bỏ sót"),
            miss,
            setMiss,
            0,
            200_000,
            5_000,
            t(" VND", " đồng"),
          )}
          {slider(
            "capacity",
            t("Cases staff can review", "Số đơn có thể rà soát"),
            capacity,
            setCapacity,
            0,
            100,
            1,
            "",
          )}
          <output className="block space-y-1">
            {costs.map(({ cost, flags, feasible }, index) => (
              <span className="block text-sm" key={flags}>
                <strong>
                  {index === 0
                    ? t("Higher threshold", "Ngưỡng cao")
                    : t("Lower threshold", "Ngưỡng thấp")}
                </strong>
                : {n(cost)} {t("VND", "đồng")}, {flags} {t("flags", "cảnh báo")}{" "}
                ·{" "}
                {feasible
                  ? t("within capacity", "đủ khả năng rà soát")
                  : t("over capacity", "vượt khả năng rà soát")}
              </span>
            ))}
          </output>
        </>
      )}
    </figure>
  );
}
