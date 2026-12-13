"use client";

import { RotateCcw } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  hgiFirstTradingNotice,
  listedTradingAppendix,
  upcomTradingRules,
} from "@repo/db/prisma/learning-content/vietnam-securities-markets/trading-rule-comparison";
import type { LearnLanguage } from "../lib/language";
import {
  availableTypes,
  createBook,
  defaultScenario,
  finishPlo,
  hgiScenario,
  hgiTicket,
  markets,
  needsUncross,
  orderQueue,
  orderTypes,
  phase,
  quote,
  runAuction,
  slots,
  submitOrder,
  tickAt,
  type Market,
  type OrderType,
  type Scenario,
  type Side,
  type Slot,
  type Ticket,
} from "../lib/vietnamOrderBook";
import { VietnamOrderBookPractice } from "./VietnamOrderBookPractice";

const headingId = "vietnam-order-book-title";

export function VietnamOrderBook({ language }: { language: LearnLanguage }) {
  const vi = language === "vi";
  const t = (en: string, vn: string) => (vi ? vn : en);
  const number = new Intl.NumberFormat(vi ? "vi-VN" : "en-US");
  const n = (value?: number) =>
    value === undefined ? "—" : number.format(value);
  const id = (value: number) => "#" + value;
  const [scenario, setScenario] = useState<Scenario>(defaultScenario);
  const [book, setBook] = useState(() => createBook(defaultScenario));
  const [type, setType] = useState<OrderType>("LO");
  const [side, setSide] = useState<Side>("buy");
  const [quantity, setQuantity] = useState("400");
  const [limit, setLimit] = useState("25000");
  const [lastId, setLastId] = useState<number>();
  const [practiceId, setPracticeId] = useState<number>();
  const [practiceTicket, setPracticeTicket] = useState<Ticket>();
  const [message, setMessage] = useState("");
  const [problem, setProblem] = useState(false);
  const session = phase(scenario);
  const choices = availableTypes(session);
  const { reference, floor, ceiling, last } = quote(scenario);
  const isPlo = session === "plo-call" || session === "plo-continuous";
  const trackedId = practiceId ?? lastId;
  const current = [...book.orders, ...book.expired].find(
    (o) => o.id === trackedId,
  );
  const latestFills = book.fills.filter(
    (f) => f.buy === trackedId || f.sell === trackedId,
  );
  const filled = latestFills.reduce((sum, f) => sum + f.quantity, 0);
  const gross = latestFills.reduce((sum, f) => sum + f.quantity * f.price, 0);
  const inputClass =
    "learn-control min-w-0 w-full rounded-md border border-learn-border bg-learn-raised px-2.5 py-2 text-[14px] text-learn-text";
  const secondary =
    "learn-action inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md border border-learn-border px-3 py-1.5 text-[13px] font-medium hover:bg-learn-hover disabled:opacity-50";
  const primary =
    "learn-action inline-flex min-h-9 items-center justify-center rounded-md border border-learn-accent bg-learn-hover px-3 py-1.5 text-[13px] font-semibold text-learn-accent disabled:opacity-50";
  const phaseLabel = {
    continuous: t("Continuous matching", "Khớp lệnh liên tục"),
    opening: t("Opening auction", "Khớp định kỳ mở cửa"),
    closing: t("Closing auction", "Khớp định kỳ đóng cửa"),
    "plo-call": t("After-hours batch", "Khớp định kỳ sau giờ"),
    "plo-continuous": t("After-hours continuous", "Khớp liên tục sau giờ"),
    closed: t("Order matching closed", "Không khớp lệnh"),
  }[session];

  function load(next: Scenario, preset?: Ticket) {
    setScenario(next);
    setBook(createBook(next));
    const nextPhase = phase(next);
    setType(
      preset?.type ??
        (next.hgi
          ? hgiTicket.type
          : nextPhase === "opening"
            ? "ATO"
            : nextPhase === "closing"
              ? "ATC"
              : (availableTypes(nextPhase)[0] ?? "LO")),
    );
    setSide(preset?.side ?? "buy");
    setQuantity(
      String(
        preset?.quantity ??
          (next.hgi
            ? hgiTicket.quantity
            : nextPhase === "opening" || nextPhase === "closing"
              ? 500
              : 400),
      ),
    );
    setLimit(String(next.hgi ? hgiTicket.limit : quote(next).reference));
    setLastId(undefined);
    setPracticeId(undefined);
    setPracticeTicket(preset);
    setProblem(false);
    setMessage("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = submitOrder(scenario, book, {
      side,
      type,
      quantity: Number(quantity),
      limit: type === "LO" ? Number(limit) : undefined,
    });
    if ("error" in result) {
      setProblem(true);
      setMessage(
        {
          unsupported: t(
            `${type} is not accepted in this session.`,
            `Phiên này không nhận lệnh ${type}.`,
          ),
          quantity: t(
            "Use a multiple of 100 shares, from 100 to 500,000 in this lab.",
            "Trong bài mô phỏng, nhập bội số của 100, từ 100 đến 500.000 cổ phiếu.",
          ),
          price: t(
            "The limit must be within the price band and on a valid tick.",
            "Giá giới hạn phải nằm trong biên độ và đúng bước giá.",
          ),
          "previous-trade": t(
            "Without a regular round-lot match, there is no PLO price.",
            "Chưa có khớp lệnh lô chẵn trong phiên chính nên không có giá cho PLO.",
          ),
          "plo-scope": t(
            "This batch demo supports one order per side.",
            "Phần mô phỏng khớp định kỳ sau giờ chỉ dùng một lệnh mỗi bên.",
          ),
          "auction-tie": t(
            "This auction tie is outside the demo.",
            "Tình huống đồng hạng này nằm ngoài phạm vi mô phỏng.",
          ),
        }[result.error],
      );
      return;
    }
    setBook(result.book);
    setLastId(result.id);
    if (
      practiceTicket &&
      practiceId === undefined &&
      type === practiceTicket.type &&
      side === practiceTicket.side &&
      Number(quantity) === practiceTicket.quantity
    )
      setPracticeId(result.id);
    setProblem(false);
    setMessage(
      needsUncross(session)
        ? t(
            `Order ${id(result.id)} queued for the auction.`,
            `Lệnh ${id(result.id)} đang chờ đợt khớp định kỳ.`,
          )
        : t(
            `Order ${id(result.id)} accepted.`,
            `Đã nhận lệnh ${id(result.id)}.`,
          ),
    );
  }

  function resolve() {
    const result = runAuction(scenario, book);
    if ("error" in result) {
      setProblem(true);
      setMessage(
        t(
          "The remaining auction prices tie under the lab’s rules. Reset or change the orders.",
          "Các giá còn lại đồng hạng theo quy tắc của bài mô phỏng. Hãy đặt lại hoặc đổi lệnh.",
        ),
      );
      return;
    }
    setBook(result.book);
    setProblem(false);
    setMessage(
      result.book.clearingPrice === undefined
        ? t("No orders matched.", "Không có lệnh nào khớp.")
        : t(
            `One matching price: ${n(result.book.clearingPrice)} VND.`,
            `Giá khớp chung: ${n(result.book.clearingPrice)} đồng.`,
          ),
    );
  }

  return (
    <section
      aria-labelledby={headingId}
      className="min-w-0 space-y-4 rounded-lg border border-learn-border bg-learn-panel px-3 py-4 sm:px-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id={headingId}
          tabIndex={-1}
          className="scroll-mt-24 text-[18px] font-semibold"
        >
          {t("Interactive order book", "Sổ lệnh tương tác")}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <button
            className={secondary}
            type="button"
            onClick={() => load(hgiScenario)}
          >
            {t("Load HGI example", "Mở ví dụ HGI")}
          </button>
          <button
            className={secondary}
            type="button"
            onClick={() => load(scenario, practiceTicket)}
            title={t("Reset book", "Đặt lại sổ lệnh")}
            aria-label={t("Reset book", "Đặt lại sổ lệnh")}
          >
            <RotateCcw aria-hidden className="size-4" />
          </button>
        </div>
      </div>
      <p className="text-[14px] leading-6 text-learn-muted">
        {scenario.hgi
          ? t(
              "HGI · UPCoM · 9 November 2026. The reference, floor and ceiling come from the real first-day case. Orders and fills in this book are simulated.",
              "HGI · UPCoM · 09/11/2026. Giá tham chiếu, sàn và trần lấy từ ví dụ phiên đầu thực tế. Các lệnh và kết quả khớp trong sổ là giả định.",
            )
          : t(
              "Simulated round-lot stock orders. The HNX listed-stock board is shown as it operated before the December 2026 transfer to HOSE.",
              "Mô phỏng giao dịch cổ phiếu lô chẵn. Bảng niêm yết HNX theo cơ chế trước đợt chuyển cổ phiếu sang HOSE tháng 12/2026.",
            )}
      </p>
      <div className="grid grid-cols-2 gap-3 text-[13px]">
        <label className="grid gap-1">
          {t("Market", "Thị trường")}
          <select
            className={inputClass}
            value={scenario.market}
            onChange={(e) =>
              load({ market: e.target.value as Market, slot: scenario.slot })
            }
          >
            {markets.map((market) => (
              <option key={market}>{market}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1">
          {t("Time (Vietnam)", "Giờ Việt Nam")}
          <select
            className={inputClass}
            value={scenario.slot}
            onChange={(e) =>
              load({ market: scenario.market, slot: e.target.value as Slot })
            }
          >
            {slots.map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="border-y border-learn-border py-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]">
          <strong>{phaseLabel}</strong>
          <span className="text-learn-muted">
            {choices.length
              ? choices.join(" · ")
              : t(
                  "No orders in this lab",
                  "Không nhận lệnh trong bài mô phỏng",
                )}
          </span>
        </div>
        <p className="mt-1 text-[13px] text-learn-muted">
          {session === "continuous" &&
            t(
              "Better price first, then earlier order. A trade uses the resting order’s price.",
              "Giá tốt hơn được ưu tiên; cùng giá thì lệnh vào trước khớp trước. Giao dịch khớp ở giá của lệnh đang chờ.",
            )}
          {session === "opening" &&
            t(
              "LO and ATO wait for one opening price. Unmatched ATO shares expire; LO can carry forward.",
              "LO và ATO chờ một mức giá mở cửa chung. Phần ATO không khớp hết hiệu lực; LO có thể chuyển sang phiên tiếp theo.",
            )}
          {session === "closing" &&
            t(
              "LO and ATC wait for one closing price. Unmatched shares expire when the auction ends.",
              "LO và ATC chờ một mức giá đóng cửa chung. Phần chưa khớp hết hiệu lực khi kết thúc đợt khớp.",
            )}
          {session === "plo-call" &&
            t(
              "PLO waits for the 14:55 batch at a fixed price. Unmatched quantities can carry to the next phase.",
              "PLO chờ khớp định kỳ lúc 14:55 tại một giá cố định. Phần chưa khớp có thể chuyển sang đợt sau.",
            )}
          {session === "plo-continuous" &&
            t(
              "PLO can match immediately at the same fixed price. There is no new price discovery.",
              "PLO có thể khớp ngay tại cùng mức giá cố định. Đợt này không xác lập giá mới.",
            )}
          {session === "closed" &&
            (scenario.slot === "12:00"
              ? t(
                  "Lunch break. The matching engine is paused.",
                  "Nghỉ trưa. Hệ thống không khớp lệnh.",
                )
              : t(
                  "HOSE order matching ended at 14:45. Negotiated trades are outside this lab.",
                  "HOSE đã kết thúc khớp lệnh lúc 14:45. Bài không mô phỏng giao dịch thỏa thuận.",
                ))}
        </p>
        <dl className="mt-2 grid grid-cols-3 gap-2 text-[13px] tabular-nums">
          {[
            [t("Reference", "Tham chiếu"), reference],
            [t("Floor", "Sàn"), floor],
            [t("Ceiling", "Trần"), ceiling],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-learn-muted">{label}</dt>
              <dd>{n(Number(value))}</dd>
            </div>
          ))}
        </dl>
        {isPlo && (
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
            <span>
              {t("Fixed PLO price", "Giá cố định của PLO")}:{" "}
              <strong>{n(last)}</strong>
            </span>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={!!scenario.noRegularTrade}
                onChange={(e) =>
                  load({ ...scenario, noRegularTrade: e.target.checked })
                }
              />
              {t(
                "No regular round-lot trade",
                "Không có giao dịch lô chẵn phiên chính",
              )}
            </label>
          </div>
        )}
      </div>
      <form onSubmit={submit} className="space-y-3">
        <div className="grid grid-cols-2 gap-3 text-[13px] lg:grid-cols-4">
          <label className="grid gap-1">
            {t("Order type", "Loại lệnh")}
            <select
              className={inputClass}
              value={type}
              onChange={(e) => setType(e.target.value as OrderType)}
            >
              {orderTypes.map((kind) => (
                <option value={kind} key={kind}>
                  {kind}
                  {!choices.includes(kind)
                    ? t(" (unavailable)", " (không áp dụng)")
                    : ""}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1">
            {t("Side", "Chiều lệnh")}
            <select
              className={inputClass}
              value={side}
              onChange={(e) => setSide(e.target.value as Side)}
            >
              <option value="buy">{t("Buy", "Mua")}</option>
              <option value="sell">{t("Sell", "Bán")}</option>
            </select>
          </label>
          <label className="grid gap-1">
            {t("Shares", "Số cổ phiếu")}
            <input
              className={inputClass}
              inputMode="numeric"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </label>
          <label className="grid gap-1">
            {t("Limit (VND)", "Giá giới hạn (đồng)")}
            <input
              className={inputClass + " disabled:opacity-55"}
              inputMode="numeric"
              disabled={type !== "LO"}
              value={type === "LO" ? limit : ""}
              placeholder="—"
              onChange={(e) => setLimit(e.target.value)}
            />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className={primary} disabled={book.resolved}>
            {t("Submit order", "Đặt lệnh mô phỏng")}
          </button>
          {needsUncross(session) && (
            <button
              className={secondary}
              type="button"
              onClick={resolve}
              disabled={book.resolved || (isPlo && last === undefined)}
            >
              {t("Run matching", "Chạy khớp định kỳ")}
            </button>
          )}
          {session === "plo-call" && book.resolved && (
            <button
              className={secondary}
              type="button"
              onClick={() => {
                setScenario({ ...scenario, slot: "14:57" });
                setBook({ ...book, resolved: false });
                setProblem(false);
                setMessage("");
              }}
            >
              {t("Go to 14:57", "Chuyển sang 14:57")}
            </button>
          )}
          {session === "plo-continuous" && (
            <button
              className={secondary}
              type="button"
              disabled={book.resolved}
              onClick={() => {
                setBook(finishPlo(scenario, book));
                setProblem(false);
                setMessage(
                  t(
                    "15:00. Unfilled PLO quantities have expired.",
                    "15:00. Phần PLO chưa khớp đã hết hiệu lực.",
                  ),
                );
              }}
            >
              {t("End session at 15:00", "Kết thúc phiên lúc 15:00")}
            </button>
          )}
          {type === "LO" && (
            <span className="text-[13px] text-learn-muted">
              {t("Tick", "Bước giá")}:{" "}
              {n(tickAt(scenario.market, Number(limit) || reference))}
            </span>
          )}
        </div>
      </form>
      <div
        role="status"
        className={`min-h-5 text-[14px] ${problem ? "font-semibold text-learn-accent" : "text-learn-muted"}`}
      >
        {message}
        {current && (
          <p className="mt-1 tabular-nums">
            {id(current.id)} · {t("Filled", "Đã khớp")}: {n(filled)}/
            {n(current.quantity)} ·{" "}
            {book.expired.includes(current)
              ? t("Expired", "Hết hiệu lực")
              : t("Open", "Còn chờ")}
            : {n(current.remaining)} · {t("Gross value", "Giá trị khớp")}:{" "}
            {n(gross)}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {(["buy", "sell"] as const).map((bookSide) => {
          const queue = orderQueue(book.orders, bookSide, (o) => {
            if (o.limit !== undefined) return o.limit;
            if (o.type === "PLO") return last ?? 0;
            return bookSide === "buy" ? floor : ceiling;
          });
          return (
            <table
              key={bookSide}
              className="w-full table-fixed text-left text-[13px] tabular-nums"
            >
              <caption className="pb-2 text-left font-semibold">
                {bookSide === "buy"
                  ? t("Bids", "Lệnh mua")
                  : t("Asks", "Lệnh bán")}
              </caption>
              <thead className="border-y border-learn-border bg-learn-raised text-learn-muted">
                <tr>
                  <th scope="col" className="px-2 py-1.5">
                    {t("Order", "Lệnh")}
                  </th>
                  <th scope="col" className="px-1 py-1.5">
                    {t("Price", "Giá")}
                  </th>
                  <th scope="col" className="px-1 py-1.5 text-right">
                    {t("Open shares", "Cổ phiếu chờ")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-learn-border">
                {queue.map((order) => (
                  <tr
                    key={order.id}
                    className={order.id === trackedId ? "bg-learn-hover" : ""}
                  >
                    <td className="px-2 py-1.5">
                      {id(order.id)}{" "}
                      <span className="text-learn-muted">{order.type}</span>
                    </td>
                    <td className="px-1 py-1.5">
                      {n(order.type === "PLO" ? last : order.limit)}
                    </td>
                    <td className="px-1 py-1.5 text-right">
                      {n(order.remaining)}
                    </td>
                  </tr>
                ))}
                {!queue.length && (
                  <tr>
                    <td colSpan={3} className="px-2 py-2 text-learn-muted">
                      {t("No open orders", "Không có lệnh chờ")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          );
        })}
      </div>
      <table className="w-full table-fixed text-left text-[13px] tabular-nums">
        <caption className="pb-2 text-left font-semibold">
          {t("Executed trades", "Giao dịch đã khớp")}
        </caption>
        <thead className="border-y border-learn-border bg-learn-raised text-learn-muted">
          <tr>
            {[
              t("Buy", "Mua"),
              t("Sell", "Bán"),
              t("Price", "Giá"),
              t("Shares", "Cổ phiếu"),
            ].map((label) => (
              <th key={label} scope="col" className="px-2 py-1.5">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-learn-border">
          {book.fills.map((fill, index) => (
            <tr key={index}>
              {[
                id(fill.buy),
                id(fill.sell),
                n(fill.price),
                n(fill.quantity),
              ].map((cell, i) => (
                <td key={i} className="px-2 py-1.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
          {!book.fills.length && (
            <tr>
              <td colSpan={4} className="px-2 py-2 text-learn-muted">
                {t("No executions yet", "Chưa có giao dịch khớp")}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <details className="border-t border-learn-border pt-2 text-[14px] leading-6">
        <summary className="learn-action cursor-pointer font-semibold text-learn-accent">
          {t("Worked example: HGI", "Ví dụ có lời giải: HGI")}
        </summary>
        <p className="mt-2">
          {t(
            "Load HGI and submit the prefilled buy LO for 400 shares at 63,800 VND. Order #2 fills 100 before #3 fills 200, both at their resting price of 63,700. Order #1 arrived earlier but costs 63,900, above your limit. The remaining 100 shares stay on the bid at 63,800. The 300 shares cost 19,110,000 VND before fees.",
            "Mở ví dụ HGI rồi đặt lệnh LO mua 400 cổ phiếu ở mức 63.800 đồng đã điền sẵn. Lệnh bán #2 khớp 100 trước khi lệnh #3 khớp 200, cùng tại giá chờ 63.700 đồng. Lệnh #1 vào sớm hơn nhưng chào 63.900 đồng, vượt giá giới hạn. Còn 100 cổ phiếu chờ mua tại 63.800 đồng. Tổng tiền khớp 300 cổ phiếu là 19.110.000 đồng trước phí.",
          )}
        </p>
      </details>
      <VietnamOrderBookPractice
        language={language}
        labHeadingId={headingId}
        onLoad={(exercise) => load(exercise.scenario, exercise.ticket)}
      />
      <details className="border-t border-learn-border pt-2 text-[13px] leading-6 text-learn-muted">
        <summary className="learn-action cursor-pointer font-medium">
          {t("Model scope", "Phạm vi mô phỏng")}
        </summary>
        <p>
          {t(
            "The lab covers LO, ATO, ATC and PLO only. Each market or time selection loads a new snapshot. In the opening and closing book, unpriced orders are displayed after the priced queue; they get rule-derived prices at matching time. The lab does not guess a result when prices remain tied. The PLO batch uses one order per side and does not simulate allocation across multiple orders.",
            "Bài chỉ mô phỏng LO, ATO, ATC và PLO. Đổi thị trường hoặc giờ sẽ nạp một sổ lệnh mới. Trong phiên mở và đóng cửa, lệnh không nhập giá hiển thị sau các lệnh có giá; giá dùng để khớp được tính theo quy chế. Bài không tự chọn giá khi còn đồng hạng. Đợt PLO định kỳ dùng một lệnh mỗi bên, không mô phỏng phân bổ giữa nhiều lệnh.",
          )}
        </p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-learn-accent">
          {[
            [
              listedTradingAppendix,
              t("VNX: HOSE/HNX sessions", "VNX: Phiên giao dịch HOSE/HNX"),
            ],
            [upcomTradingRules, t("VNX: UPCoM rules", "VNX: Quy chế UPCoM")],
            [
              hgiFirstTradingNotice,
              t("HNX: HGI trading notice", "HNX: Thông báo giao dịch HGI"),
            ],
          ].map(([href, label]) => (
            <li key={href}>
              <a className="learn-action underline" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
