"use client";

import { useId, useState, type ReactNode } from "react";
import {
  Check,
  ChevronRight,
  CircleAlert,
  ClipboardCheck,
  FileText,
  Minus,
  ReceiptText,
} from "lucide-react";
import {
  auditSales,
  classifyAlerts,
  marketTax,
  paymentBalance,
  paymentDecision,
  paymentExamples,
  paymentReserve,
  reserveValue,
} from "../lib/useCaseModels";
import { memoClaims, researchStages } from "../lib/useCaseEvidence";
import type { LearnLanguage } from "../lib/language";

type LocaleProps = { language: LearnLanguage };
const label = (language: LearnLanguage) => (en: string, vi: string) =>
  language === "vi" ? vi : en;
const number = (language: LearnLanguage) =>
  new Intl.NumberFormat(language === "vi" ? "vi-VN" : "en", {
    maximumFractionDigits: 2,
  }).format;

const panel = "min-w-0 rounded-lg border border-learn-border bg-learn-panel";
const muted = "text-[14px] leading-6 text-learn-muted";
const optionClass =
  "learn-action min-h-10 rounded-md border border-learn-border px-3 py-2 text-[14px] hover:bg-learn-hover aria-pressed:border-learn-accent aria-pressed:bg-learn-hover aria-pressed:text-learn-accent";

function Metric({ name, value }: { name: string; value: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-[13px] leading-5 text-learn-muted">{name}</dt>
      <dd className="mt-1 text-[23px] font-semibold leading-tight tabular-nums">
        {value}
      </dd>
    </div>
  );
}

function Slider({
  name,
  min,
  max,
  value,
  step = 1,
  display,
  onChange,
}: {
  name: string;
  min: number;
  max: number;
  value: number;
  step?: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block min-w-0">
      <span className="flex flex-wrap items-baseline justify-between gap-x-3 text-[14px]">
        <span>{name}</span>
        <span className="font-semibold tabular-nums text-learn-accent">
          {display}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        step={step}
        aria-label={name}
        aria-valuetext={display}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        className="mt-1 h-8 w-full cursor-pointer accent-[var(--learn-accent)]"
      />
    </label>
  );
}

function ValueBar({
  name,
  value,
  max,
  display,
  alternate,
}: {
  name: string;
  value: number;
  max: number;
  display: string;
  alternate?: boolean;
}) {
  return (
    <div>
      <div className="mb-1.5 flex flex-wrap justify-between gap-x-2 text-[14px]">
        <span>{name}</span>
        <span className="font-semibold tabular-nums">{display}</span>
      </div>
      <div
        aria-hidden="true"
        className="h-3 overflow-hidden rounded-sm bg-learn-raised"
      >
        <div
          className={`h-full rounded-sm motion-safe:transition-[width] motion-safe:duration-300 ${alternate ? "bg-[var(--learn-success)]" : "bg-learn-accent"}`}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
    </div>
  );
}

export function SalesAudit({ language }: LocaleProps) {
  const l = label(language);
  const n = number(language);
  const [clean, setClean] = useState(false);
  const { rows, amounts, total, count } = auditSales(clean);
  const category = {
    subscription: l("Subscriptions", "Gói thuê bao"),
    service: l("Services", "Dịch vụ"),
  };
  return (
    <div className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-learn-border p-4 sm:px-6">
        <h2 className="flex items-center gap-2 text-[17px] font-semibold">
          <ReceiptText
            aria-hidden="true"
            className="size-5 text-learn-accent"
          />
          {l("Order ledger", "Sổ đơn hàng")}
        </h2>
        <label className="flex min-h-10 cursor-pointer items-center gap-2 text-[14px]">
          <input
            type="checkbox"
            checked={clean}
            onChange={(event) => setClean(event.target.checked)}
            className="size-4 accent-[var(--learn-accent)]"
          />
          {l("Exclude confirmed duplicate", "Loại dòng trùng đã xác nhận")}
        </label>
      </div>
      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0 p-3 sm:px-6">
          <table className="w-full table-fixed text-left text-[13px] leading-5 sm:text-[14px]">
            <caption className="sr-only">
              {l(
                "Order amounts in thousands of đồng",
                "Giá trị đơn tính bằng nghìn đồng",
              )}
            </caption>
            <thead className="text-learn-muted">
              <tr>
                <th scope="col" className="w-[25%] py-3">
                  {l("Order", "Mã đơn")}
                </th>
                <th scope="col" className="w-[35%] py-3">
                  {l("Category", "Nhóm")}
                </th>
                <th scope="col" className="w-[27%] py-3 text-right">
                  {l("Thousand ₫", "Nghìn ₫")}
                </th>
                <th scope="col" className="w-[13%] py-3">
                  <span className="sr-only">
                    {l("Audit status", "Trạng thái")}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-learn-border border-y border-learn-border">
              {rows.map((row, index) => (
                <tr
                  key={`${row.id}-${index}`}
                  className={row.duplicate ? "bg-learn-hover" : ""}
                >
                  <th
                    scope="row"
                    className={`py-3 font-medium ${row.excluded ? "line-through" : ""}`}
                  >
                    {row.id}
                  </th>
                  <td className="py-3 pr-1">{category[row.category]}</td>
                  <td
                    className={`py-3 text-right tabular-nums ${row.excluded ? "line-through" : ""}`}
                  >
                    {n(row.amount)}
                  </td>
                  <td className="py-3 pl-2">
                    {row.duplicate &&
                      (row.excluded ? (
                        <Minus
                          className="size-4 text-learn-muted"
                          aria-label={l("Excluded", "Đã loại")}
                          role="img"
                        />
                      ) : (
                        <CircleAlert
                          className="size-4 text-learn-accent"
                          aria-label={l("Duplicate", "Bị trùng")}
                          role="img"
                        />
                      ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="py-3 text-[13px] leading-5 text-learn-muted">
            {l(
              "Order LH-101 appears twice because the export was retried. The second copy does not represent a sale.",
              "Đơn LH-101 xuất hiện hai lần do xuất dữ liệu lại. Bản sao thứ hai không phải là một giao dịch bán hàng.",
            )}
          </p>
        </div>
        <aside
          className="space-y-5 border-t border-learn-border bg-learn-bg/50 p-4 sm:px-6 lg:border-l lg:border-t-0"
          aria-live="polite"
        >
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            <Metric
              name={l(
                "Reported sales (thousand ₫)",
                "Doanh thu báo cáo (nghìn ₫)",
              )}
              value={n(total)}
            />
            <Metric
              name={l("Rows counted", "Số dòng được tính")}
              value={count}
            />
          </dl>
          <div className="space-y-4 border-t border-learn-border pt-4">
            <ValueBar
              name={category.subscription}
              value={amounts.subscription}
              max={4000}
              display={n(amounts.subscription)}
            />
            <ValueBar
              name={category.service}
              value={amounts.service}
              max={4000}
              display={n(amounts.service)}
              alternate
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

export function ResearchDesk({ language }: LocaleProps) {
  const l = label(language);
  const lang = language === "vi" ? 1 : 0;
  const [active, setActive] = useState(0);
  const current = researchStages[active]!;
  return (
    <div className="grid min-w-0 gap-5 md:grid-cols-[13rem_minmax(0,1fr)]">
      <ol
        aria-label={l("Proposal stages", "Các bước lập đề xuất")}
        className="grid content-start gap-2 sm:grid-cols-2 md:grid-cols-1"
      >
        {researchStages.map(({ name }, index) => (
          <li key={name[0]}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={`${optionClass} flex w-full items-center gap-3 text-left`}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-learn-raised tabular-nums">
                {index + 1}
              </span>
              <span className="min-w-0 flex-1">{name[lang]}</span>
              <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
            </button>
          </li>
        ))}
      </ol>
      <article
        className={`${panel} relative overflow-hidden p-5 sm:p-8`}
        aria-live="polite"
      >
        <div className="flex items-center gap-2 text-[13px] font-semibold text-learn-accent">
          <FileText aria-hidden="true" className="size-4" />
          {l("Proposal draft", "Bản đề xuất nghiên cứu")}
        </div>
        <h2 className="mt-4 text-[21px] font-semibold leading-snug sm:text-[25px]">
          {current.title[lang]}
        </h2>
        <p className="mt-3 text-[16px] leading-7">{current.body[lang]}</p>
        <div className="mt-6 border-l-2 border-learn-accent pl-4">
          <h3 className="text-[14px] font-semibold">
            {l("What to document", "Điều cần ghi lại")}
          </h3>
          <p className={`mt-1 ${muted}`}>{current.evidence[lang]}</p>
        </div>
      </article>
    </div>
  );
}

export function EvidenceReview({ language }: LocaleProps) {
  const l = label(language);
  const lang = language === "vi" ? 1 : 0;
  const [active, setActive] = useState(0);
  const selected = memoClaims[active]!;
  return (
    <div
      className={`${panel} grid overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]`}
    >
      <div className="min-w-0 border-b border-learn-border p-4 md:border-b-0 md:border-r sm:p-6">
        <h2 className="text-[17px] font-semibold">
          {l("Draft memo", "Bản ghi nháp")}
        </h2>
        <ol className="mt-4 space-y-2">
          {memoClaims.map(({ claim }, index) => (
            <li key={claim[0]}>
              <button
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className={`${optionClass} flex w-full items-start gap-3 p-3 text-left leading-6`}
              >
                <span className="shrink-0 font-semibold tabular-nums text-learn-muted">
                  {index + 1}.
                </span>
                {claim[lang]}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="min-w-0 bg-learn-bg/50 p-4 sm:p-6" aria-live="polite">
        <h2 className="flex items-center gap-2 text-[17px] font-semibold">
          <ClipboardCheck
            aria-hidden="true"
            className="size-5 text-learn-accent"
          />
          {l("Evidence review", "Đối chiếu bằng chứng")}
        </h2>
        <p
          className={`mt-4 flex items-center gap-2 text-[14px] font-semibold ${active === 0 ? "text-[var(--learn-success)]" : "text-learn-accent"}`}
        >
          {active === 0 ? (
            <Check aria-hidden="true" className="size-4" />
          ) : (
            <CircleAlert aria-hidden="true" className="size-4" />
          )}
          {selected.verdict[lang]}
        </p>
        <blockquote className="mt-3 border-l-2 border-learn-border pl-3 text-[15px] leading-6">
          {selected.source[lang]}
        </blockquote>
        <h3 className="mt-5 text-[14px] font-semibold">
          {l("Revised wording", "Cách viết lại")}
        </h3>
        <p className={`mt-1 ${muted}`}>{selected.revision[lang]}</p>
      </div>
    </div>
  );
}

export function RuleTrace({ language }: LocaleProps) {
  const l = label(language);
  const n = number(language);
  const [amount, setAmount] = useState<number>(paymentExamples[0]);
  const state = paymentDecision(amount);
  const remaining = paymentBalance - amount;
  const result = {
    invalid: l("Invalid amount", "Số tiền không hợp lệ"),
    below: l("Below the reserve", "Dưới mức dự phòng"),
    allow: l("Payment allowed", "Có thể thanh toán"),
  }[state];
  return (
    <section className={`${panel} p-4 sm:p-6`}>
      <h2 className="text-[17px] font-semibold">
        {l("Transaction trace", "Theo dõi giao dịch")}
      </h2>
      <div
        role="group"
        aria-label={l("Payment amount", "Số tiền thanh toán")}
        className="mt-4 flex flex-wrap gap-2"
      >
        {paymentExamples.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={amount === value}
            className={optionClass}
            onClick={() => setAmount(value)}
          >
            {n(value)}
          </button>
        ))}
      </div>
      <div className="mt-5" aria-live="polite">
        <dl className="grid grid-cols-2 gap-4 border-y border-learn-border py-4">
          <Metric
            name={l("Starting balance", "Số dư đầu")}
            value={n(paymentBalance)}
          />
          <Metric
            name={l("Balance if paid", "Số dư nếu thanh toán")}
            value={state === "invalid" ? "—" : n(remaining)}
          />
        </dl>
        <p
          className={`mt-4 font-semibold ${state === "allow" ? "text-[var(--learn-success)]" : "text-learn-accent"}`}
        >
          {result}
        </p>
        <p className={`mt-2 ${muted}`}>
          {state === "invalid"
            ? l(
                "The first condition rejects zero and negative payments.",
                "Điều kiện đầu loại khoản thanh toán bằng không hoặc âm.",
              )
            : state === "below"
              ? l(
                  `${n(remaining)} is less than the required ${paymentReserve}.`,
                  `${n(remaining)} thấp hơn mức tối thiểu ${paymentReserve}.`,
                )
              : l(
                  `${n(remaining)} meets the ${paymentReserve}-unit minimum.`,
                  `${n(remaining)} đạt mức tối thiểu ${paymentReserve} đơn vị.`,
                )}
        </p>
      </div>
    </section>
  );
}

export function SavingsModel({ language }: LocaleProps) {
  const l = label(language);
  const n = number(language);
  const [years, setYears] = useState(5);
  const [deposit, setDeposit] = useState(12);
  const [rate, setRate] = useState(6);
  const cases = [
    { title: l("Lower return", "Sinh lợi thấp"), rate: Math.max(0, rate - 2) },
    { title: l("Base case", "Kịch bản cơ sở"), rate },
    { title: l("Higher return", "Sinh lợi cao"), rate: rate + 2 },
  ].map((scenario) => ({
    ...scenario,
    value: reserveValue(20, deposit, years, scenario.rate),
  }));
  const base = cases[1]!;
  const max = Math.max(100, ...cases.map(({ value }) => value));
  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div className={`${panel} p-5 sm:p-7`} aria-live="polite">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-learn-border pb-4">
          <div>
            <h2 className="text-[17px] font-semibold">
              {l("Projected reserve", "Quỹ dự phòng dự kiến")}
            </h2>
            <p className="mt-2 text-[30px] font-semibold leading-none tabular-nums text-learn-accent">
              {n(base.value)}{" "}
              <span className="text-[16px]">{l("million ₫", "triệu ₫")}</span>
            </p>
          </div>
          <dl>
            <Metric
              name={l("Total contributed", "Tổng vốn góp")}
              value={`${n(20 + deposit * years)} ${l("million", "triệu")}`}
            />
          </dl>
        </div>
        <div className="mt-5 space-y-4">
          {cases.map(({ title, rate: scenarioRate, value }, i) => (
            <ValueBar
              key={title}
              name={`${title} · ${n(scenarioRate)}%`}
              value={value}
              max={max}
              display={`${n(value)} ${l("million ₫", "triệu ₫")}`}
              alternate={i !== 1}
            />
          ))}
        </div>
        <p className={`mt-5 ${muted}`}>
          {l(
            "Starts with 20 million ₫. Contributions are made at the end of each year. No fees, tax, or inflation are included.",
            "Vốn ban đầu 20 triệu ₫. Góp thêm vào cuối mỗi năm. Chưa tính phí, thuế hoặc lạm phát.",
          )}
        </p>
      </div>
      <fieldset className="min-w-0 space-y-4 border-t border-learn-border px-1 py-4 lg:border-l lg:border-t-0 lg:pl-5">
        <legend className="px-1 text-[14px] font-semibold">
          {l("Planning assumptions", "Giả định kế hoạch")}
        </legend>
        <Slider
          name={l("Years", "Số năm")}
          min={1}
          max={10}
          value={years}
          display={n(years)}
          onChange={setYears}
        />
        <Slider
          name={l("Year-end contribution", "Vốn góp cuối năm")}
          min={0}
          max={30}
          value={deposit}
          display={`${n(deposit)} ${l("million ₫", "triệu ₫")}`}
          onChange={setDeposit}
        />
        <Slider
          name={l("Base annual return", "Tỷ suất năm cơ sở")}
          min={2}
          max={10}
          value={rate}
          display={`${n(rate)}%`}
          onChange={setRate}
        />
      </fieldset>
    </div>
  );
}

const chartX = (q: number) => 54 + 4.7 * q;
const chartY = (price: number) => 240 - 1.7 * price;

export function TaxMarket({ language }: LocaleProps) {
  const l = label(language);
  const n = number(language);
  const titleId = useId();
  const [tax, setTax] = useState(15);
  const [slope, setSlope] = useState(1);
  const market = marketTax(tax, slope);
  const supplyEnd = (shift: number) => Math.min(80, (120 - 20 - shift) / slope);
  return (
    <div className="grid min-w-0 gap-5 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_19rem]">
      <figure className={`${panel} p-4 sm:p-6`}>
        <figcaption className="text-[17px] font-semibold">
          {l("Market equilibrium", "Cân bằng thị trường")}
        </figcaption>
        <svg
          data-market-chart
          viewBox="0 0 455 270"
          role="img"
          aria-labelledby={titleId}
          className="mx-auto mt-3 block w-full max-w-[590px] text-learn-muted"
        >
          <title id={titleId}>
            {l(
              "Supply, demand, and the tax wedge",
              "Cung, cầu và chênh lệch giá do thuế",
            )}
          </title>
          {[0, 30, 60, 90, 120].map((p) => (
            <g key={p}>
              <line
                x1={54}
                x2={430}
                y1={chartY(p)}
                y2={chartY(p)}
                stroke="var(--learn-border)"
              />
              <text
                x={46}
                y={chartY(p) + 4}
                textAnchor="end"
                fill="currentColor"
                fontSize={13}
              >
                {p}
              </text>
            </g>
          ))}
          {[20, 40, 60, 80].map((q) => (
            <text
              key={q}
              x={chartX(q)}
              y={258}
              textAnchor="middle"
              fill="currentColor"
              fontSize={13}
            >
              {q}
            </text>
          ))}
          <path d="M54 36 V240 H430" fill="none" stroke="currentColor" />
          <line
            x1={54}
            y1={chartY(100)}
            x2={430}
            y2={chartY(20)}
            stroke="var(--learn-code-call)"
            strokeWidth={3}
          />
          {[0, tax].map((shift, i) => (
            <line
              key={i}
              x1={54}
              y1={chartY(20 + shift)}
              x2={chartX(supplyEnd(shift))}
              y2={chartY(20 + shift + slope * supplyEnd(shift))}
              stroke={i ? "var(--learn-accent)" : "var(--learn-success)"}
              strokeWidth={3}
              strokeDasharray={i ? "6 4" : undefined}
            />
          ))}
          <line
            x1={chartX(market.quantity)}
            x2={chartX(market.quantity)}
            y1={chartY(market.buyerPrice)}
            y2={240}
            stroke="currentColor"
            strokeDasharray="3 4"
          />
          <line
            x1={chartX(market.quantity)}
            x2={chartX(market.quantity)}
            y1={chartY(market.buyerPrice)}
            y2={chartY(market.sellerPrice)}
            stroke="var(--learn-accent)"
            strokeWidth={5}
          />
          <circle
            cx={chartX(market.quantityBefore)}
            cy={chartY(market.priceBefore)}
            r={5}
            stroke="var(--learn-success)"
            strokeWidth={2}
            fill="var(--learn-panel)"
          />
          <circle
            cx={chartX(market.quantity)}
            cy={chartY(market.buyerPrice)}
            r={5}
            fill="var(--learn-accent)"
          />
          <circle
            cx={chartX(market.quantity)}
            cy={chartY(market.sellerPrice)}
            r={4}
            fill="var(--learn-accent)"
          />
        </svg>
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] text-learn-muted">
          <li className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-[var(--learn-code-call)]" />
            {l("Demand", "Cầu")}
          </li>
          <li className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-[var(--learn-success)]" />
            {l("Supply", "Cung")}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-4 border-t-2 border-dashed border-learn-accent" />
            {l("Supply + tax", "Cung + thuế")}
          </li>
        </ul>
        <p className="mt-3 text-center text-[12px] text-learn-muted">
          {l(
            "Horizontal: quantity · Vertical: price per unit",
            "Trục ngang: sản lượng · Trục đứng: giá mỗi đơn vị",
          )}
        </p>
      </figure>
      <div className="space-y-4">
        <Slider
          name={l("Tax per unit", "Thuế mỗi đơn vị")}
          min={0}
          max={30}
          value={tax}
          display={n(tax)}
          onChange={setTax}
        />
        <fieldset className="flex min-w-0 flex-wrap gap-2">
          <legend className="mb-2 text-[14px]">
            {l("Supply slope", "Độ dốc cung")}
          </legend>
          {[0.5, 1, 2].map((s, i) => (
            <button
              key={s}
              type="button"
              aria-pressed={slope === s}
              className={optionClass}
              onClick={() => setSlope(s)}
            >
              {
                [
                  l("Flatter", "Thoải hơn"),
                  l("Baseline", "Cơ sở"),
                  l("Steeper", "Dốc hơn"),
                ][i]
              }
            </button>
          ))}
        </fieldset>
        <dl
          className="grid grid-cols-2 gap-3 border-y border-learn-border py-4"
          aria-live="polite"
        >
          <Metric
            name={l("Buyer price", "Giá bên mua trả")}
            value={n(market.buyerPrice)}
          />
          <Metric
            name={l("Seller receives", "Bên bán nhận")}
            value={n(market.sellerPrice)}
          />
          <Metric
            name={l("Quantity traded", "Lượng giao dịch")}
            value={n(market.quantity)}
          />
          <Metric
            name={l("Pre-tax price", "Giá trước thuế")}
            value={n(market.priceBefore)}
          />
        </dl>
        <p className={muted} aria-live="polite">
          {l(
            `Per unit, buyers bear ${n(market.buyerBurden)} and sellers bear ${n(market.sellerBurden)}.`,
            `Trên mỗi đơn vị, người mua chịu ${n(market.buyerBurden)} và người bán chịu ${n(market.sellerBurden)}.`,
          )}
        </p>
      </div>
    </div>
  );
}

export function AlertThreshold({ language }: LocaleProps) {
  const l = label(language);
  const n = number(language);
  const [threshold, setThreshold] = useState(55);
  const result = classifyAlerts(threshold / 100);
  return (
    <div className="grid min-w-0 gap-5 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_19rem]">
      <section className={`${panel} p-4 sm:p-6`} aria-live="polite">
        <h2 className="text-[17px] font-semibold">
          {l("Review outcomes", "Kết quả kiểm tra")}
        </h2>
        <table className="mt-4 w-full table-fixed border-collapse text-left text-[13px] leading-5 sm:text-[14px]">
          <caption className="sr-only">
            {l(
              "Decision by confirmed result",
              "Quyết định theo kết quả xác nhận",
            )}
          </caption>
          <thead className="text-learn-muted">
            <tr>
              <th scope="col" className="w-[32%] pb-2">
                {l("Decision", "Quyết định")}
              </th>
              <th scope="col" className="pb-2 pr-2">
                {l("Issue confirmed", "Có vấn đề")}
              </th>
              <th scope="col" className="pb-2">
                {l("No issue", "Không có vấn đề")}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-learn-border">
              <th scope="row" className="pr-2 font-medium">
                {l("Review", "Kiểm tra")}
              </th>
              <td className="bg-[var(--learn-success-bg)] p-2 sm:p-4">
                <strong className="block text-[24px] leading-none tabular-nums">
                  {result.truePositive}
                </strong>
                {l("Detected", "Phát hiện")}
              </td>
              <td className="bg-[var(--learn-warning-bg)] p-2 sm:p-4">
                <strong className="block text-[24px] leading-none tabular-nums">
                  {result.falsePositive}
                </strong>
                {l("False alarms", "Cảnh báo nhầm")}
              </td>
            </tr>
            <tr className="border-y border-learn-border">
              <th scope="row" className="pr-2 font-medium">
                {l("Skip", "Bỏ qua")}
              </th>
              <td className="bg-[var(--learn-error-bg)] p-2 sm:p-4">
                <strong className="block text-[24px] leading-none tabular-nums">
                  {result.falseNegative}
                </strong>
                {l("Missed", "Bỏ sót")}
              </td>
              <td className="bg-learn-raised p-2 sm:p-4">
                <strong className="block text-[24px] leading-none tabular-nums">
                  {result.trueNegative}
                </strong>
                {l("Correctly skipped", "Bỏ qua đúng")}
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <div className="space-y-4">
        <Slider
          name={l("Review threshold", "Ngưỡng kiểm tra")}
          min={10}
          max={95}
          step={1}
          value={threshold}
          display={n(threshold / 100)}
          onChange={setThreshold}
        />
        <dl
          className="grid grid-cols-2 gap-3 border-y border-learn-border py-4"
          aria-live="polite"
        >
          <Metric
            name={l("Sent to review", "Chuyển kiểm tra")}
            value={`${result.reviewed} / 12`}
          />
          <Metric
            name={l("Missed issues", "Vấn đề bỏ sót")}
            value={`${result.falseNegative} / 5`}
          />
        </dl>
        <p className={muted}>
          {l(
            "Scores at or above the threshold go to review. A score here orders the records; it is not necessarily a calibrated probability.",
            "Bản ghi có điểm bằng hoặc cao hơn ngưỡng được chuyển kiểm tra. Điểm dùng để xếp thứ tự, không nhất thiết là xác suất đã hiệu chỉnh.",
          )}
        </p>
      </div>
    </div>
  );
}
