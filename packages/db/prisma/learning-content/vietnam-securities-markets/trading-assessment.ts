import { createHash } from "node:crypto";
import {
  type BankQuestion,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  objectiveQuestion,
  type ExamKind,
  type ExamText,
} from "../objective-exams";
import { p } from "../textbook-path/model";
import { marketModuleId } from "./model";

export const tradingPool = marketModuleId("trading");
const amounts = [
  new Intl.NumberFormat("en-US"),
  new Intl.NumberFormat("vi-VN"),
];
const en = (n: number) => amounts[0]!.format(n);
const vi = (n: number) => amounts[1]!.format(n);
type Fill = [price: number, shares: number];
type Answer = { fills: Fill[]; remainder: ExamText };
type Case = { prompt: ExamText; right: Answer; wrong: Answer };
const expires = (n: number) =>
  p(
    `The remaining ${en(n)} shares expire at the auction.`,
    `${vi(n)} cổ phiếu còn lại hết hiệu lực sau đợt khớp.`,
  );
const stays = (n: number, price: number) =>
  p(
    `${en(n)} shares stay on the book at ${en(price)} VND.`,
    `${vi(n)} cổ phiếu vẫn chờ khớp ở ${vi(price)} đồng.`,
  );
const oneFill = (price: number, shares: number): Fill[] => [[price, shares]];

export const tradingScenarios = {
  LO(n: number): Case {
    const buy = n % 2 === 0;
    const k = Math.floor(n / 2);
    const limit = 25_000 + (k % 5) * 100;
    const first = limit + (buy ? -200 : 200);
    const second = first + (buy ? 100 : -100);
    const outside = limit + (buy ? 100 : -100);
    const a = 100 * (1 + (k % 3));
    const b = 100 * (2 + (k % 4));
    const open = 100 * (1 + (k % 2));
    const total = a + b + open;
    return {
      prompt: p(
        `At 10:00 on UPCoM, the only ${buy ? "asks" : "bids"} are ${en(a)} shares at ${en(first)}, ${en(b)} at ${en(second)} and ${en(open)} at ${en(outside)} VND. What happens to your ${buy ? "buy" : "sell"} LO for ${en(total)} shares at ${en(limit)} VND? Assume all orders are valid and the book does not otherwise change.`,
        `Lúc 10:00 trên UPCoM, bên ${buy ? "bán" : "mua"} chỉ có ${vi(a)} cổ phiếu ở ${vi(first)} đồng, ${vi(b)} ở ${vi(second)} đồng và ${vi(open)} ở ${vi(outside)} đồng. Lệnh LO ${buy ? "mua" : "bán"} ${vi(total)} cổ phiếu giá ${vi(limit)} đồng của bạn khớp thế nào? Giả sử mọi lệnh hợp lệ và sổ lệnh không có thay đổi nào khác.`,
      ),
      right: {
        fills: [
          [first, a],
          [second, b],
        ],
        remainder: stays(open, limit),
      },
      wrong: {
        fills: oneFill(limit, a + b),
        remainder: p(
          `The unmatched ${en(open)} shares expire immediately.`,
          `${vi(open)} cổ phiếu chưa khớp hết hiệu lực ngay.`,
        ),
      },
    };
  },
  ATO(n: number): Case {
    const buy = n % 2 === 0;
    const k = Math.floor(n / 2);
    const reference = 25_000;
    const near = reference + (buy ? 100 : -100);
    const far = reference + (buy ? 200 : -200);
    const first = 100 * (1 + (k % 5));
    const second = 100 * (2 + (k % 3));
    const open = 100 * (1 + (k % 4));
    return {
      prompt: p(
        `At the HOSE opening auction, the reference price is 25,000 VND. The book contains only two ${buy ? "sell" : "buy"} LOs: ${en(first)} shares at ${en(near)} VND and ${en(second)} at ${en(far)} VND. You enter a ${buy ? "buy" : "sell"} ATO for ${en(first + second + open)} shares. Predict the opening outcome for your order.`,
        `Trong phiên định kỳ mở cửa HOSE, giá tham chiếu là 25.000 đồng. Sổ lệnh chỉ có hai lệnh LO ${buy ? "bán" : "mua"}: ${vi(first)} cổ phiếu ở ${vi(near)} đồng và ${vi(second)} ở ${vi(far)} đồng. Bạn đặt lệnh ATO ${buy ? "mua" : "bán"} ${vi(first + second + open)} cổ phiếu. Dự đoán kết quả của lệnh khi khớp mở cửa.`,
      ),
      right: { fills: oneFill(far, first + second), remainder: expires(open) },
      wrong: {
        fills: [
          [near, first],
          [far, second],
        ],
        remainder: stays(open, far),
      },
    };
  },
  ATC(n: number): Case {
    const buy = n % 2 === 0;
    const k = Math.floor(n / 2);
    const reference = n >= 38 ? 26_000 : 25_000;
    const edge = (reference * (buy ? 110 : 90)) / 100;
    const earlier = 100 * (1 + (k % 4));
    const available = earlier + 100 * (1 + (k % 5));
    const requested = available + 100;
    const filled = available - earlier;
    const remainder = requested - filled;
    const direction = buy ? "buy" : "sell";
    return {
      prompt: p(
        `At the closing auction on the pre-transfer HNX listed board, an earlier ${direction} LO for ${en(earlier)} shares sits at the ${buy ? "ceiling" : "floor"} of ${en(edge)} VND. A single opposing LO for ${en(available)} shares is at the same price. You enter a ${direction} ATC for ${en(requested)} shares. No other orders arrive. What happens to your ATC?`,
        `Trong phiên định kỳ đóng cửa trên bảng niêm yết HNX trước đợt chuyển sàn, một lệnh LO ${buy ? "mua" : "bán"} ${vi(earlier)} cổ phiếu đã vào trước ở giá ${buy ? "trần" : "sàn"} ${vi(edge)} đồng. Chỉ có một lệnh LO đối ứng ${vi(available)} cổ phiếu cùng giá. Bạn đặt lệnh ATC ${buy ? "mua" : "bán"} ${vi(requested)} cổ phiếu. Không có lệnh nào khác vào sổ. Lệnh ATC của bạn khớp thế nào?`,
      ),
      right: { fills: oneFill(edge, filled), remainder: expires(remainder) },
      wrong: {
        fills: oneFill(edge, available),
        remainder: p(
          `The remaining ${en(remainder)} shares roll into the PLO session.`,
          `${vi(remainder)} cổ phiếu còn lại được chuyển sang phiên PLO.`,
        ),
      },
    };
  },
  PLO(n: number): Case {
    const buy = n % 2 === 0;
    const k = Math.floor(n / 2);
    const last = 25_000;
    const batch = 100 * (1 + (k % 4));
    const later = 100 * (1 + (k % 3));
    const expires = 100 * (1 + (k % 5));
    return {
      prompt: p(
        `On the pre-transfer HNX listed board, the last regular round-lot trade was 25,000 VND. Your ${buy ? "buy" : "sell"} PLO for ${en(batch + later + expires)} shares enters at 14:50. The only opposing PLO in the 14:55 batch is for ${en(batch)} shares; another opposing PLO for ${en(later)} shares arrives at 14:57. No other orders arrive before 15:00. Predict the total fill and the remaining shares.`,
        `Trên bảng niêm yết HNX trước đợt chuyển sàn, giá khớp lô chẵn cuối phiên chính là 25.000 đồng. Bạn đặt lệnh PLO ${buy ? "mua" : "bán"} ${vi(batch + later + expires)} cổ phiếu lúc 14:50. Đợt khớp lúc 14:55 chỉ có một lệnh PLO đối ứng ${vi(batch)} cổ phiếu; lúc 14:57 có thêm một lệnh đối ứng ${vi(later)} cổ phiếu. Không có lệnh nào khác trước 15:00. Dự đoán tổng lượng khớp và phần còn lại.`,
      ),
      right: {
        fills: oneFill(last, batch + later),
        remainder: p(
          `After the batch, ${en(later + expires)} shares stay eligible; ${en(expires)} expire at 15:00.`,
          `Sau đợt định kỳ, ${vi(later + expires)} cổ phiếu tiếp tục chờ khớp; ${vi(expires)} hết hiệu lực lúc 15:00.`,
        ),
      },
      wrong: {
        fills: oneFill(last, batch),
        remainder: p(
          `All ${en(later + expires)} unfilled shares expire at 14:55.`,
          `Toàn bộ ${vi(later + expires)} cổ phiếu chưa khớp hết hiệu lực lúc 14:55.`,
        ),
      },
    };
  },
} as const;

type TradingOrder = keyof typeof tradingScenarios;
const orders = Object.keys(tradingScenarios) as TradingOrder[];
function question(type: TradingOrder, n: number, quiz: boolean): BankQuestion {
  const { prompt, right, wrong } = tradingScenarios[type](n);
  const fills = (rows: Fill[]) =>
    p(
      rows
        .map(([price, shares]) => `${en(shares)} shares at ${en(price)} VND`)
        .join("; ") + ".",
      rows
        .map(([price, shares]) => `${vi(shares)} cổ phiếu ở ${vi(price)} đồng`)
        .join("; ") + ".",
    );
  if (quiz && (type === "LO" || type === "ATC")) {
    const joint = (result: Fill[], remainder: ExamText) => {
      const [en, vi] = fills(result);
      return p(`${en} ${remainder[0]}`, `${vi} ${remainder[1]}`);
    };
    return objectiveQuestion(
      `${type}-${n}`,
      "SINGLE_CHOICE",
      type === "LO" ? "MEDIUM" : "HARD",
      prompt,
      [joint(right.fills, right.remainder)],
      [
        joint(wrong.fills, right.remainder),
        joint(right.fills, wrong.remainder),
        joint(wrong.fills, wrong.remainder),
      ],
      n % 4,
    );
  }
  const choose = p(
    "Choose two statements: one describes the execution price and quantity, and one describes the unfilled shares.",
    "Chọn hai nhận định: một về giá và lượng khớp, một về phần cổ phiếu chưa khớp.",
  );
  return objectiveQuestion(
    `${type}-${n}`,
    "MULTIPLE_CHOICE",
    quiz && type === "ATO" ? "MEDIUM" : "HARD",
    p(`${prompt[0]}\n\n${choose[0]}`, `${prompt[1]}\n\n${choose[1]}`),
    [fills(right.fills), right.remainder],
    [fills(wrong.fills), wrong.remainder],
    n % 4,
  );
}

export function tradingAssessmentQuestions(sessionId: string, kind: ExamKind) {
  const quiz = kind === "SECTION_REVIEW";
  const offset = kind === "MIDTERM" ? 26 : kind === "FINAL" ? 38 : 0;
  return orders.flatMap((type) =>
    Array.from({ length: quiz && type === "LO" ? 20 : 10 }, (_, i) => {
      const row = question(type, offset + i, quiz);
      return {
        ...row,
        poolKey: tradingPool,
        id: createHash("sha256")
          .update(`${sessionId}:order-scenario-v1:${row.id}`)
          .digest("hex")
          .slice(0, 32),
      };
    }),
  );
}

// Slots are scoped to the existing trading module; other units and exam lengths stay put.
export function tradingAssessmentBlueprint(blueprint: Rule[], kind: ExamKind) {
  if (kind !== "SECTION_REVIEW") return blueprint;
  if (
    blueprint.some(
      (rule) =>
        rule.poolKey === tradingPool &&
        rule.kind === "SINGLE_CHOICE" &&
        rule.difficulty === "HARD",
    )
  )
    return blueprint;
  const stock = blueprint.filter(
    (rule) =>
      rule.poolKey === tradingPool &&
      rule.difficulty === "HARD" &&
      rule.kind === "MULTIPLE_CHOICE",
  );
  if (stock.length !== 1 || stock[0]!.count !== 3)
    throw new Error(
      "The trading review must have three application slots before upgrade.",
    );
  return blueprint.flatMap((rule): Rule[] =>
    rule.poolKey === tradingPool &&
    rule.difficulty === "HARD" &&
    rule.kind === "MULTIPLE_CHOICE"
      ? [
          { ...rule, kind: "MULTIPLE_CHOICE", difficulty: "MEDIUM", count: 1 },
          { ...rule, kind: "SINGLE_CHOICE", count: 1 },
          { ...rule, count: 1 },
        ]
      : [rule],
  );
}

export function replacesTradingSlot(
  row: Pick<BankQuestion, "poolKey" | "difficulty" | "kind">,
  kind: ExamKind,
) {
  if (row.poolKey !== tradingPool) return false;
  if (row.kind === "MULTIPLE_CHOICE" && row.difficulty === "HARD") return true;
  return (
    kind === "SECTION_REVIEW" &&
    ((row.kind === "SINGLE_CHOICE" &&
      (row.difficulty === "MEDIUM" || row.difficulty === "HARD")) ||
      (row.kind === "MULTIPLE_CHOICE" && row.difficulty === "MEDIUM"))
  );
}
