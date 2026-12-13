"use client";

import { useId, useState, type FormEvent } from "react";
import type { LearnLanguage } from "../lib/language";
import {
  orderBookPractice,
  type OrderBookPractice,
  type Remainder,
} from "../lib/vietnamOrderBookPractice";

export function VietnamOrderBookPractice({
  language,
  onLoad,
  labHeadingId,
}: {
  language: LearnLanguage;
  onLoad: (exercise: OrderBookPractice) => void;
  labHeadingId: string;
}) {
  const lang = language === "vi" ? 1 : 0;
  const [selected, setSelected] = useState(0);
  const exercise = orderBookPractice[selected]!;
  return (
    <div className="space-y-3 border-t border-learn-border pt-4">
      <h3 className="text-[16px] font-semibold">
        {lang ? "Luyện tập ATO, ATC và PLO" : "Practice ATO, ATC and PLO"}
      </h3>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label={lang ? "Chọn tình huống" : "Select a practice scenario"}
      >
        {orderBookPractice.map(({ type }, i) => (
          <button
            key={type}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
            className={`learn-action min-h-9 rounded-md border px-3 text-[13px] font-semibold ${i === selected ? "border-learn-accent bg-learn-hover text-learn-accent" : "border-learn-border hover:bg-learn-hover"}`}
          >
            {type}
          </button>
        ))}
      </div>
      <Prediction
        key={exercise.type}
        {...{ exercise, lang, onLoad, labHeadingId }}
      />
    </div>
  );
}

function Prediction({
  exercise,
  lang,
  onLoad,
  labHeadingId,
}: {
  exercise: OrderBookPractice;
  lang: 0 | 1;
  onLoad: (exercise: OrderBookPractice) => void;
  labHeadingId: string;
}) {
  const t = (en: string, vi: string) => (lang ? vi : en);
  const n = (value: number) =>
    new Intl.NumberFormat(lang ? "vi-VN" : "en-US").format(value);
  const [price, setPrice] = useState("");
  const [filled, setFilled] = useState("");
  const [remainder, setRemainder] = useState<Remainder | "">("");
  const [feedback, setFeedback] = useState<string>();
  const feedbackId = useId();
  const isPlo = exercise.type === "PLO";
  const descriptions: Record<Remainder, string> = {
    rest: t("Rest as a regular LO", "Chuyển thành LO chờ khớp"),
    "expire-auction": t(
      "Expire after this match",
      "Hết hiệu lực sau đợt khớp",
    ),
    "carry-plo": t(
      "Stay open until 15:00",
      "Chờ khớp tiếp đến 15:00",
    ),
  };
  const field =
    "learn-control min-w-0 w-full rounded-md border border-learn-border bg-learn-raised px-2.5 py-2 text-[14px] text-learn-text";
  const button =
    "learn-action min-h-9 rounded-md border border-learn-border px-3 py-1.5 text-[13px] font-semibold hover:bg-learn-hover";
  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { answer } = exercise;
    const correct =
      Number(price) === answer.price &&
      Number(filled) === answer.filled &&
      remainder === answer.remainder;
    const revisit = [
      Number(price) !== answer.price && t("execution price", "giá khớp"),
      Number(filled) !== answer.filled &&
        t("shares filled", "số cổ phiếu đã khớp"),
      remainder !== answer.remainder && t("unfilled shares", "phần chưa khớp"),
    ]
      .filter(Boolean)
      .join(", ");
    setFeedback(
      correct
        ? t("All three predictions are correct.", "Cả ba dự đoán đều đúng.")
        : t(`Recheck: ${revisit}.`, `Xem lại: ${revisit}.`),
    );
  }
  return (
    <div className="space-y-3">
      <h4 className="text-[15px] font-semibold">
        {exercise.title[lang]} · {exercise.scenario.slot}
      </h4>
      <p className="text-[14px] leading-6 text-learn-muted">
        {exercise.setup[lang]}
      </p>
      <p className="text-[14px]">
        {isPlo
          ? t(
              "Predict the price, how many of your shares fill at 14:55, and what happens to the rest.",
              "Dự đoán giá khớp, số cổ phiếu của bạn khớp lúc 14:55 và phần chưa khớp sẽ ra sao.",
            )
          : t(
              "Predict the execution price, how many of your shares fill, and what happens to the rest.",
              "Dự đoán giá khớp, số cổ phiếu trong lệnh của bạn được khớp và phần chưa khớp sẽ ra sao.",
            )}
      </p>
      <form
        onSubmit={check}
        className="space-y-3"
        aria-describedby={feedbackId}
      >
        <div className="grid grid-cols-2 gap-3 text-[13px] lg:grid-cols-[1fr_1fr_2fr]">
          <label className="grid gap-1">
            {t("Execution price (VND)", "Giá khớp (đồng)")}
            <input
              type="number"
              inputMode="numeric"
              min={1}
              required
              className={field}
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                setFeedback(undefined);
              }}
            />
          </label>
          <label className="grid gap-1">
            {t("Shares filled", "Số cổ phiếu đã khớp")}
            <input
              type="number"
              inputMode="numeric"
              min={0}
              max={exercise.ticket.quantity}
              required
              className={field}
              value={filled}
              onChange={(e) => {
                setFilled(e.target.value);
                setFeedback(undefined);
              }}
            />
          </label>
          <label className="col-span-2 grid gap-1 lg:col-span-1">
            {t("Unfilled shares", "Phần chưa khớp")}
            <select
              required
              className={field}
              value={remainder}
              onChange={(e) => {
                setRemainder(e.target.value as Remainder | "");
                setFeedback(undefined);
              }}
            >
              <option value="">
                {t("Choose what happens", "Chọn kết quả")}
              </option>
              {(Object.keys(descriptions) as Remainder[]).map((key) => (
                <option key={key} value={key}>
                  {descriptions[key]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={button + " border-learn-accent text-learn-accent"}>
            {t("Check prediction", "Kiểm tra dự đoán")}
          </button>
          <button
            type="button"
            className={button}
            onClick={() => {
              onLoad(exercise);
              document.getElementById(labHeadingId)?.focus();
            }}
          >
            {t("Load into order book", "Nạp vào sổ lệnh")}
          </button>
        </div>
        <p id={feedbackId} role="status" className="text-[14px] font-medium">
          {feedback}
        </p>
      </form>
      {"followUp" in exercise && (
        <p className="text-[14px] leading-6 text-learn-muted">
          {exercise.followUp[lang]}
        </p>
      )}
      <details className="border-t border-learn-border pt-2 text-[14px] leading-6">
        <summary className="learn-action cursor-pointer font-semibold text-learn-accent">
          {t("Practice solution", "Lời giải tham khảo")}
        </summary>
        <p className="mt-2 font-semibold">
          {t(
            `${n(exercise.answer.filled)} of ${n(exercise.ticket.quantity)} shares at ${n(exercise.answer.price)} VND.`,
            `Khớp ${n(exercise.answer.filled)} trên ${n(exercise.ticket.quantity)} cổ phiếu tại giá ${n(exercise.answer.price)} đồng.`,
          )}
        </p>
        <p className="mt-1">{exercise.reasoning[lang]}</p>
      </details>
    </div>
  );
}
