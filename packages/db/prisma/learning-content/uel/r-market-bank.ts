import { marketClose, rHoseClose as market } from "../market-snapshots";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";

export const marketPool = "financial-software-r-r-structures";

export function rMarketQuestion(row: BankQuestion, index: number) {
  const window = index % (market.rows.length - 1);
  const [before, after] = market.rows.slice(window, window + 2);
  if (!before || !after)
    throw new Error("Market bank needs at least two closes");
  const tickerIndex =
    Math.floor(index / (market.rows.length - 1)) % market.tickers.length;
  const ticker = market.tickers[tickerIndex]!;
  const prices = [before, after].map(([date, ...close]) => [
    date,
    ...close.map(marketClose),
  ]);
  const price = (date: number, i: number) => Number(prices[date]![i + 1]);
  const returns = market.tickers.map(
    (_, i) => 100 * (price(1, i) / price(0, i) - 1),
  );
  const i = tickerIndex;
  const j = (i + 1) % market.tickers.length;
  const used = [market.tickers[i]!, market.tickers[j]!];
  const content = ([0, 1] as const).map((lang) => {
    const vi = lang === 1;
    const local = (s: string) => (vi ? s.replace(".", ",") : s);
    const label = `|${vi ? "Phiên" : "Session"}|${market.tickers.join("|")}|`;
    const data = [
      label,
      "|---|---:|---:|---:|",
      ...prices.map(
        ([date, ...p]) => `| ${date} | ${p.map(local).join(" | ")} |`,
      ),
    ].join("\n");
    const context = vi
      ? "Bảng ghi giá đóng cửa HOSE chưa điều chỉnh (nghìn đồng/cổ phiếu). Dùng các giá đã làm tròn trong bảng."
      : "The table shows unadjusted HOSE closes (thousand VND per share). Use the rounded prices shown.";
    if (row.kind === "MATCHING") {
      const date = index < market.rows.length - 1 ? before[0] : after[0];
      const mode = Math.floor(index / (market.rows.length - 1));
      const action =
        mode >= 2
          ? vi
            ? "Ghép mỗi mã với chênh lệch giá (phiên sau trừ phiên trước), tính bằng nghìn đồng/cổ phiếu."
            : "Match each ticker to its signed price change (later minus earlier), in thousand VND per share."
          : `${vi ? "Ghép từng mã với giá đóng cửa đúng ở phiên" : "Match each ticker to its closing price on"} ${date}.`;
      return {
        prompt: `${context}\n\n${data}\n\n${action}`,
        definition: {
          pairs: market.tickers.map((t, k) => ({
            left: t,
            right: local(
              mode >= 2
                ? (price(1, k) - price(0, k)).toFixed(1)
                : prices[mode]![k + 1]!,
            ),
          })),
        },
      };
    }
    if (row.kind === "MULTIPLE_CHOICE") {
      const options = vi
        ? [
            `${ticker}: lấy giá phiên sau chia giá phiên trước, trừ 1 rồi nhân 100.`,
            `${ticker}: lấy giá phiên trước chia giá phiên sau, trừ 1 rồi nhân 100.`,
            `${ticker}: mức thay đổi giá là ${local((price(1, i) - price(0, i)).toFixed(1))} nghìn đồng mỗi cổ phiếu.`,
            `${ticker}: mức thay đổi giá tính theo nghìn đồng chính là lợi suất theo phần trăm.`,
          ]
        : [
            `${ticker}: divide the later close by the earlier close, subtract 1, then multiply by 100.`,
            `${ticker}: divide the earlier close by the later close, subtract 1, then multiply by 100.`,
            `${ticker}: the price change is ${(price(1, i) - price(0, i)).toFixed(1)} thousand VND per share.`,
            `${ticker}: the price change in thousand VND is the percentage return.`,
          ];
      const order = options.map((_, k) => (k + index) % options.length);
      return {
        prompt: `${context}\n\n${data}\n\n${vi ? "Chọn hai phát biểu đúng về biến động giá của" : "Choose two correct statements about the price move for"} ${ticker}.`,
        definition: {
          options: order.map((k) => options[k]!),
          correct: [order.indexOf(0), order.indexOf(2)].sort((a, b) => a - b),
        },
      };
    }
    const delta = Number((returns[i]! - returns[j]!).toFixed(4)).toString();
    const prompt = vi
      ? `Tính lợi suất đơn của ${used[0]} và ${used[1]} từ giá đóng cửa phiên trước đến phiên sau. Lấy lợi suất ${used[0]} trừ lợi suất ${used[1]}. Chỉ nhập số có dấu, tính theo điểm phần trăm, làm tròn kết quả cuối đến 4 chữ số thập phân.`
      : `Calculate each stock's simple close-to-close return. Subtract ${used[1]}'s return from ${used[0]}'s return, in percentage points. Enter only the signed number, rounded to four decimal places at the end.`;
    return {
      prompt: `${context}\n\n${data}\n\n${prompt}`,
      definition: { accepted: [delta, delta.replace(".", ",")] },
    };
  });
  return {
    prompt: content[0]!.prompt,
    promptVi: content[1]!.prompt,
    definition: content[0]!.definition,
    definitionVi: content[1]!.definition,
  };
}
