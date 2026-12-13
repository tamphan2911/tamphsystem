"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import {
  couponPrice,
  fptBars,
  fptExDate,
  priceIndicators,
  vietnamSecuritiesSources,
} from "@repo/db/prisma/learning-content/securities-analysis/vietnam-data";

const modes = ["candles", "trend", "volatility", "momentum"] as const;
type Mode = (typeof modes)[number];
export type SecuritiesLab = Mode | "bond" | "valuation";
const fpt = priceIndicators(fptBars);
const width = 700;
const left = 54;
const right = 12;
const paint = [
  "var(--learn-accent)",
  "var(--learn-code-call)",
  "var(--learn-success)",
];
const border = "var(--learn-border)";
const muted = "var(--learn-muted)";
const workbook =
  "block h-10 w-full rounded-md border border-learn-border bg-learn-raised px-2 text-[14px] text-learn-text";

function Lab({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="min-w-0 space-y-3 rounded-lg border border-learn-border bg-learn-panel p-3 sm:p-5">
      <figcaption className="text-[16px] font-semibold text-learn-text">
        {title}
      </figcaption>
      {children}
    </figure>
  );
}

function path(
  values: readonly (number | null)[],
  x: (i: number) => number,
  y: (v: number) => number,
) {
  let penDown = false;
  return values
    .map((v, i) => {
      if (v == null) {
        penDown = false;
        return "";
      }
      const point =
        (penDown ? "L" : "M") + x(i).toFixed(1) + "," + y(v).toFixed(1);
      penDown = true;
      return point;
    })
    .join(" ");
}

function Axis({
  lo,
  hi,
  y,
  format,
}: {
  lo: number;
  hi: number;
  y: (v: number) => number;
  format: (v: number) => string;
}) {
  return [lo, lo + (hi - lo) / 2, hi].map((v) => (
    <g key={v}>
      <line x1={left} x2={width - right} y1={y(v)} y2={y(v)} stroke={border} />
      <text
        x={left - 4}
        y={y(v) + 4}
        textAnchor="end"
        fill={muted}
        fontSize="15"
      >
        {format(v)}
      </text>
    </g>
  ));
}

function StockChart({ initial, vi }: { initial: Mode; vi: boolean }) {
  const [mode, setMode] = useState(initial);
  const [line, setLine] = useState(false);
  const [period, setPeriod] = useState("all");
  const [picked, setPicked] = useState(
    fptBars.findIndex((b) => b.day === "2025-05-27"),
  );
  const uid = useId();
  const display = (en: string, vn: string) => (vi ? vn : en);
  const nf = new Intl.NumberFormat(vi ? "vi-VN" : "en", {
    maximumFractionDigits: 2,
  });
  const entries = fptBars
    .map((bar, i) => ({ ...bar, i }))
    .filter(({ day }) => period === "all" || day.startsWith(period));
  const row = entries.find((bar) => bar.i === picked) ?? entries[0]!;
  const index = entries.indexOf(row);
  const x = (i: number) =>
    left + ((i + 0.5) * (width - left - right)) / entries.length;
  const lx = x(index);
  const rawTop = Math.max(
    ...entries.map((r) =>
      Math.max(r.high, mode === "volatility" ? (fpt.upper[r.i] ?? 0) : 0),
    ),
  );
  const rawBottom = Math.min(
    ...entries.map((r) =>
      Math.min(
        r.low,
        mode === "volatility" ? (fpt.lower[r.i] ?? r.low) : r.low,
      ),
    ),
  );
  const lo = Math.floor((rawBottom - 1) / 5) * 5;
  const hi = Math.ceil((rawTop + 1) / 5) * 5;
  const y = (v: number) => 168 - ((v - lo) * 138) / (hi - lo);
  const values = (series: readonly (number | null)[]) =>
    entries.map((r) => series[r.i] ?? null);
  const ex = entries.findIndex((bar) => bar.day === fptExDate);
  const close = entries.map((r) => r.close);
  const volMax =
    Math.ceil(Math.max(...entries.map((r) => r.volume)) / 1e6 / 5) * 5;
  const under = (value: number, min: number, max: number) =>
    266 - ((value - min) * 63) / Math.max(max - min, 0.001);
  const atrMax = Math.ceil(Math.max(1, ...values(fpt.atr).map((v) => v ?? 0)));
  const momentum = [...values(fpt.macd), ...values(fpt.signal)].filter(
    (n): n is number => n != null,
  );
  const margin = Math.max(1, Math.ceil(Math.max(0, ...momentum.map(Math.abs))));
  const actualX = (
    series: readonly (number | null)[],
    scale: (v: number) => number,
    tone: number,
    dashed = false,
  ) => (
    <path
      d={path(series, x, scale)}
      fill="none"
      stroke={paint[tone]}
      strokeWidth="1.75"
      strokeDasharray={dashed ? "5 3" : undefined}
    />
  );
  const levels = (i: number, side: "high" | "low") =>
    i < 10
      ? null
      : Math[side === "high" ? "max" : "min"](
          ...fptBars.slice(i - 10, i).map((r) => r[side]),
        );
  const label = {
    candles: display(
      "Candles and matched volume",
      "Nến và khối lượng khớp lệnh",
    ),
    trend: display(
      "Trend and prior 10-session levels",
      "Xu hướng và vùng giá 10 phiên trước",
    ),
    volatility: display(
      "Moving averages, bands and ATR",
      "Đường trung bình, dải và ATR",
    ),
    momentum: display("RSI and MACD", "RSI và MACD"),
  };
  const height = mode === "momentum" ? 386 : 298;
  const indicators =
    mode === "trend"
      ? ([
          [
            display("Prior 10 high", "Đỉnh 10 phiên trước"),
            levels(row.i, "high"),
          ],
          [display("Prior 10 low", "Đáy 10 phiên trước"), levels(row.i, "low")],
        ] as const)
      : mode === "volatility"
        ? ([
            ["SMA(20)", fpt.sma20[row.i]],
            ["EMA(20)", fpt.ema20[row.i]],
            ["ATR(14)", fpt.atr[row.i]],
          ] as const)
        : mode === "momentum"
          ? ([
              ["RSI(14)", fpt.rsi[row.i]],
              ["MACD", fpt.macd[row.i]],
              [display("Signal", "Tín hiệu"), fpt.signal[row.i]],
            ] as const)
          : [];
  const date = (iso: string) =>
    vi ? iso.slice(8) + "/" + iso.slice(5, 7) : iso.slice(5);
  return (
    <Lab title={"FPT (HOSE) · " + label[mode]}>
      <div className="grid gap-2 sm:grid-cols-3">
        <label className="text-[13px] text-learn-muted">
          {display("Chart", "Đồ thị")}
          <select
            aria-label={display("Chart", "Đồ thị")}
            className={workbook}
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            {modes.map((name) => (
              <option value={name} key={name}>
                {label[name]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-[13px] text-learn-muted">
          {display("Period", "Giai đoạn")}
          <select
            aria-label={display("Period", "Giai đoạn")}
            className={workbook}
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="all">
              {display("All 90 sessions", "Cả 90 phiên")}
            </option>
            {[2, 3, 4, 5, 6].map((month) => (
              <option key={month} value={"2025-0" + month}>
                {display("Month ", "Tháng ") + month + "/2025"}
              </option>
            ))}
          </select>
        </label>
        <label className="text-[13px] text-learn-muted">
          {display("Price style", "Cách hiển thị giá")}
          <select
            aria-label={display("Price style", "Cách hiển thị giá")}
            className={workbook}
            value={line ? "line" : "candle"}
            onChange={(e) => setLine(e.target.value === "line")}
          >
            <option value="candle">
              {display("OHLC candles", "Nến OHLC")}
            </option>
            <option value="line">
              {display("Closing line", "Đường giá đóng cửa")}
            </option>
          </select>
        </label>
      </div>
      <svg
        viewBox={"0 0 " + width + " " + height}
        className="block h-auto w-full"
        role="img"
        aria-labelledby={uid}
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          const pos =
            (((event.clientX - box.left) * width) / box.width - left) /
            (width - left - right);
          setPicked(
            entries[
              Math.min(
                entries.length - 1,
                Math.max(0, Math.floor(pos * entries.length)),
              )
            ]!.i,
          );
        }}
      >
        <title id={uid}>{label[mode] + " · FPT 2025"}</title>
        <text x={left} y="16" fill={muted} fontSize="15">
          {display("Price (thousand VND/share)", "Giá (nghìn đồng/cổ phiếu)")}
        </text>
        <Axis lo={lo} hi={hi} y={y} format={nf.format} />
        {line
          ? actualX(close, y, 0)
          : entries.map((bar, i) => {
              const rising = bar.close >= bar.open;
              const color = rising
                ? "var(--learn-success)"
                : "var(--learn-code-call)";
              const candle = Math.min(
                9,
                ((width - left - right) / entries.length) * 0.64,
              );
              return (
                <g key={bar.day} stroke={color}>
                  <line x1={x(i)} x2={x(i)} y1={y(bar.high)} y2={y(bar.low)} />
                  <rect
                    x={x(i) - candle / 2}
                    width={candle}
                    y={y(Math.max(bar.close, bar.open))}
                    height={Math.max(1, Math.abs(y(bar.close) - y(bar.open)))}
                    fill={rising ? "var(--learn-panel)" : color}
                  />
                </g>
              );
            })}
        {mode === "trend" && (
          <>
            {actualX(
              entries.map(({ i }) => levels(i, "high")),
              y,
              1,
              true,
            )}
            {actualX(
              entries.map(({ i }) => levels(i, "low")),
              y,
              2,
              true,
            )}
          </>
        )}
        {mode === "volatility" && (
          <>
            {actualX(values(fpt.sma20), y, 0)}
            {actualX(values(fpt.ema20), y, 1, true)}
            {actualX(values(fpt.upper), y, 2, true)}
            {actualX(values(fpt.lower), y, 2, true)}
          </>
        )}
        {ex >= 0 && (
          <line
            x1={x(ex)}
            x2={x(ex)}
            y1="30"
            y2="170"
            stroke={paint[1]}
            strokeDasharray="3 3"
          />
        )}
        <line
          x1={lx}
          x2={lx}
          y1="24"
          y2={height - 21}
          stroke={muted}
          strokeDasharray="2 3"
        />
        {mode === "momentum" ? (
          <>
            <text x={left} y="194" fill={muted} fontSize="15">
              RSI (14)
            </text>
            {[30, 70].map((v) => (
              <g key={v}>
                <line
                  x1={left}
                  x2={width - right}
                  y1={under(v, 0, 100)}
                  y2={under(v, 0, 100)}
                  stroke={border}
                />
                <text
                  x={left - 5}
                  y={under(v, 0, 100) + 4}
                  fill={muted}
                  textAnchor="end"
                  fontSize="15"
                >
                  {v}
                </text>
              </g>
            ))}
            {actualX(values(fpt.rsi), (v) => under(v, 0, 100), 0)}
            <text x={left} y="289" fill={muted} fontSize="15">
              MACD (12, 26, 9)
            </text>
            <line
              x1={left}
              x2={width - right}
              y1="328"
              y2="328"
              stroke={border}
            />
            {entries.map(({ i }, slot) => {
              const m = fpt.macd[i],
                s = fpt.signal[i];
              if (m == null || s == null) return null;
              const level = ((m - s) * 26) / margin;
              return (
                <rect
                  key={i}
                  x={x(slot) - 1.5}
                  y={328 - Math.max(0, level)}
                  width="3"
                  height={Math.abs(level)}
                  fill={muted}
                  opacity=".4"
                />
              );
            })}
            {actualX(values(fpt.macd), (v) => 328 - (v * 26) / margin, 0)}
            {actualX(
              values(fpt.signal),
              (v) => 328 - (v * 26) / margin,
              1,
              true,
            )}
          </>
        ) : mode === "volatility" ? (
          <>
            <text x={left} y="195" fill={muted} fontSize="15">
              {display("ATR (14), thousand VND", "ATR (14), nghìn đồng")}
            </text>
            <Axis
              lo={0}
              hi={atrMax}
              y={(v) => under(v, 0, atrMax)}
              format={nf.format}
            />
            {actualX(values(fpt.atr), (v) => under(v, 0, atrMax), 1)}
          </>
        ) : (
          <>
            <text x={left} y="195" fill={muted} fontSize="15">
              {display(
                "Matched volume (million shares)",
                "Khối lượng khớp (triệu cổ phiếu)",
              )}
            </text>
            <Axis
              lo={0}
              hi={volMax}
              y={(v) => under(v, 0, volMax)}
              format={nf.format}
            />
            {entries.map((bar, i) => (
              <line
                key={bar.day}
                x1={x(i)}
                x2={x(i)}
                y1="266"
                y2={under(bar.volume / 1e6, 0, volMax)}
                stroke={i === index ? paint[1] : paint[0]}
                strokeWidth={Math.min(
                  8,
                  ((width - left - right) / entries.length) * 0.7,
                )}
              />
            ))}
          </>
        )}
        {[0, 1, 2, 3, 4].map((step) => {
          const i = Math.round(((entries.length - 1) * step) / 4);
          return (
            <text
              key={step}
              x={x(i)}
              y={height - 4}
              textAnchor={step === 0 ? "start" : step === 4 ? "end" : "middle"}
              fill={muted}
              fontSize="15"
            >
              {date(entries[i]!.day)}
            </text>
          );
        })}
      </svg>
      <p className="text-[13px] text-learn-muted">
        {mode === "trend"
          ? display(
              "Dashed lines: highest high and lowest low across the prior 10 sessions.",
              "Nét đứt: đỉnh cao nhất và đáy thấp nhất của 10 phiên trước.",
            )
          : mode === "volatility"
            ? display(
                "Solid SMA; dashed EMA and upper/lower Bollinger bands. ATR appears below.",
                "SMA nét liền; EMA và hai biên Bollinger nét đứt. ATR ở bên dưới.",
              )
            : mode === "momentum"
              ? display(
                  "MACD: solid line. Signal: dashed line. Histogram: MACD minus signal.",
                  "MACD: nét liền. Tín hiệu: nét đứt. Cột: MACD trừ tín hiệu.",
                )
              : display(
                  "Hollow candles close at or above the open; filled candles close below.",
                  "Nến rỗng đóng bằng hoặc cao hơn giá mở; nến đặc đóng thấp hơn.",
                )}
      </p>
      <label className="block text-[13px] text-learn-muted">
        {display("Inspect session", "Xem từng phiên")}{" "}
        <strong>{row.day}</strong>
        <input
          type="range"
          min="0"
          max={entries.length - 1}
          value={index}
          onChange={(e) => setPicked(entries[Number(e.target.value)]!.i)}
          className="block w-full accent-learn-accent"
        />
      </label>
      <dl className="grid grid-cols-3 gap-x-4 gap-y-2 text-[13px] sm:grid-cols-5">
        {[
          [display("Open", "Mở"), row.open],
          [display("High", "Cao"), row.high],
          [display("Low", "Thấp"), row.low],
          [display("Close", "Đóng"), row.close],
          [display("Matched shares", "CP khớp"), row.volume],
          ...indicators,
        ].map(([name, value]) => (
          <div key={name}>
            <dt className="text-learn-muted">{name}</dt>
            <dd className="font-semibold tabular-nums">
              {typeof value === "number"
                ? nf.format(value)
                : display("Not ready", "Chưa đủ phiên")}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-[13px] text-learn-muted">
        <a
          href={vietnamSecuritiesSources.prices}
          className="text-learn-accent underline"
        >
          CafeF
        </a>
        {display(
          " · Unadjusted prices, not total returns. Dotted marker: 12 June, ex-dividend.",
          " · Giá chưa điều chỉnh, không phải tổng tỷ suất. Vạch chấm: ngày không hưởng quyền 12/6.",
        )}
      </p>
    </Lab>
  );
}

function DiscountChart({
  variant,
  vi,
}: {
  variant: "bond" | "valuation";
  vi: boolean;
}) {
  const bond = variant === "bond";
  const base = bond ? 2.83 : 11;
  const [rate, setRate] = useState(base);
  const [term, setTerm] = useState(10);
  const [growth, setGrowth] = useState(4);
  const t = (english: string, vietnamese: string) =>
    vi ? vietnamese : english;
  const format = new Intl.NumberFormat(vi ? "vi-VN" : "en", {
    maximumFractionDigits: 2,
  }).format;
  const x0 = bond ? 1 : 8,
    x1 = bond ? 7 : 16;
  const price = (r: number) =>
    bond
      ? couponPrice(r / 100, term)
      : [7, 7.7, 8.47].reduce(
          (v, f, i) => v + f / (1 + r / 100) ** (i + 1),
          0,
        ) +
        (8.47 * (1 + growth / 100)) / ((r - growth) / 100) / (1 + r / 100) ** 3;
  const lo = Math.floor(price(x1) / 10) * 10,
    hi = Math.ceil(price(x0) / 10) * 10;
  const x = (step: number) =>
    left + ((step - x0) * (width - right - left)) / (x1 - x0);
  const y = (v: number) => 174 - ((v - lo) * 146) / Math.max(hi - lo, 1);
  const curve = Array.from({ length: 31 }, (_, i) => x0 + (i * (x1 - x0)) / 30);
  const value = price(rate);
  const xLabel = bond ? t("Yield (%)", "Lợi suất (%)") : "WACC (%)";
  const yLabel = bond
    ? t("Price per 100 face", "Giá trên mệnh giá 100")
    : t("Operating value (trillion VND)", "Giá trị hoạt động (nghìn tỷ đồng)");
  return (
    <Lab
      title={
        bond
          ? t("Bond price and yield", "Giá và lợi suất trái phiếu")
          : t("FCFF sensitivity", "Độ nhạy của định giá FCFF")
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-[13px] text-learn-muted">
          {xLabel}: <strong>{format(rate)}%</strong>
          <input
            type="range"
            min={x0}
            max={x1}
            step=".01"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="block w-full accent-learn-accent"
          />
        </label>
        {bond ? (
          <label className="block text-[13px] text-learn-muted">
            {t("Years to maturity", "Số năm đến đáo hạn")}:{" "}
            <strong>{term}</strong>
            <input
              type="range"
              min="2"
              max="20"
              step="1"
              value={term}
              onChange={(e) => setTerm(Number(e.target.value))}
              className="block w-full accent-learn-accent"
            />
          </label>
        ) : (
          <label className="block text-[13px] text-learn-muted">
            {t("Terminal growth (%)", "Tăng trưởng dài hạn (%)")}:{" "}
            <strong>{format(growth)}%</strong>
            <input
              type="range"
              min="1"
              max="6"
              step=".25"
              value={growth}
              onChange={(e) => setGrowth(Number(e.target.value))}
              className="block w-full accent-learn-accent"
            />
          </label>
        )}
      </div>
      <svg
        viewBox="0 0 700 206"
        role="img"
        aria-label={yLabel + " / " + xLabel}
        className="block w-full"
      >
        <text x={left} y="17" fill={muted} fontSize="16">
          {yLabel}
        </text>
        <Axis lo={lo} hi={hi} y={y} format={format} />
        <polyline
          points={curve.map((r) => x(r) + "," + y(price(r))).join(" ")}
          fill="none"
          stroke={paint[0]}
          strokeWidth="2"
        />
        <circle cx={x(rate)} cy={y(value)} r="5" fill={paint[1]} />
        {[x0, (x0 + x1) / 2, x1].map((r) => (
          <text
            key={r}
            x={x(r)}
            y="192"
            fill={muted}
            textAnchor="middle"
            fontSize="15"
          >
            {format(r)}%
          </text>
        ))}
      </svg>
      <output className="block text-[15px] font-semibold tabular-nums">
        {yLabel}: {format(value)}
      </output>
    </Lab>
  );
}

export function SecuritiesMarketLab({
  lab,
  vi,
}: {
  lab: SecuritiesLab;
  vi: boolean;
}) {
  return lab === "bond" || lab === "valuation" ? (
    <DiscountChart variant={lab} vi={vi} />
  ) : (
    <StockChart initial={lab} vi={vi} />
  );
}
