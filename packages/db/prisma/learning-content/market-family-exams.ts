import type { BankQuestion } from "../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  derivativeBsmId,
  derivativeHedgingId,
  derivativeMechanicsId,
  derivativeOptionsId,
  derivativeSwapsId,
} from "./derivatives-analysis/textbook";
import {
  derivativesExamId,
  derivativesExamPools,
} from "./derivatives-analysis/exams";
import {
  securitiesExamId,
  securitiesExamPools,
} from "./securities-analysis/exams";
import { securityComparativesId } from "./securities-analysis/textbook";
import {
  objectiveBlueprint,
  objectiveQuestion,
  trueFalse,
  type ExamText,
  type ObjectivePool,
} from "./objective-exams";
import { p } from "./textbook-path/model";

export const marketFamilyExamKinds = ["MIDTERM", "FINAL"] as const;
export type MarketFamily = "securities" | "derivatives";
type Exam = (typeof marketFamilyExamKinds)[number];

const technicalChecks: readonly (readonly [ExamText, boolean])[] = [
  [
    p(
      "Use a dividend-adjusted series to compare total returns across ex-dividend dates, after confirming the vendor's method.",
      "Dùng chuỗi giá điều chỉnh cổ tức để so sánh tổng lợi suất qua ngày giao dịch không hưởng quyền, sau khi kiểm tra cách điều chỉnh của nhà cung cấp.",
    ),
    true,
  ],
  [
    p(
      "A pivot that needs two later bars can be confirmed at the pivot bar itself.",
      "Có thể xác nhận điểm xoay ngay tại nến của nó dù quy tắc cần thêm hai nến sau.",
    ),
    false,
  ],
  [
    p(
      "A simple moving average gives equal weight to each bar in its window.",
      "Trung bình động đơn giản cho các nến trong cửa sổ trọng số bằng nhau.",
    ),
    true,
  ],
  [
    p(
      "An exponential moving average weights the oldest bar more heavily than the newest one.",
      "Trung bình động hàm mũ cho nến cũ nhất trọng số lớn hơn nến mới nhất.",
    ),
    false,
  ],
  [
    p(
      "A price breakout with rising volume can support a signal without guaranteeing continuation.",
      "Giá vượt vùng cản với khối lượng tăng có thể củng cố tín hiệu nhưng không bảo đảm xu hướng tiếp diễn.",
    ),
    true,
  ],
  [
    p(
      "RSI above 70 establishes that the issuer's intrinsic value is below market price.",
      "RSI trên 70 chứng minh giá trị nội tại thấp hơn thị giá.",
    ),
    false,
  ],
  [
    p(
      "A Bollinger Band can widen as rolling price dispersion increases.",
      "Dải Bollinger có thể mở rộng khi độ phân tán giá trong cửa sổ tăng.",
    ),
    true,
  ],
  [
    p(
      "Two indicators derived from the same price series always supply independent evidence.",
      "Hai chỉ báo tính từ cùng chuỗi giá luôn cung cấp bằng chứng độc lập.",
    ),
    false,
  ],
  [
    p(
      "A backtest that enters before the closing-price signal can actually be observed uses future information.",
      "Kiểm định đặt lệnh trước khi thực sự quan sát được tín hiệu giá đóng cửa đã dùng thông tin tương lai.",
    ),
    true,
  ],
  [
    p(
      "A support zone guarantees execution at its displayed boundary even if the next opening price gaps down.",
      "Vùng hỗ trợ bảo đảm khớp tại ranh giới vẽ trên đồ thị, kể cả khi phiên sau mở cửa thấp hơn hẳn.",
    ),
    false,
  ],
  [
    p(
      "A report can compare a trading signal with a fundamental valuation while keeping their time horizons separate.",
      "Báo cáo có thể đối chiếu tín hiệu giao dịch với định giá cơ bản nhưng vẫn tách riêng thời hạn của hai phân tích.",
    ),
    true,
  ],
  [
    p(
      "Trading fees and bid–ask spreads can turn a positive gross backtest return into a negative net return.",
      "Phí và chênh lệch mua–bán có thể biến lợi suất kiểm định dương trước chi phí thành âm sau chi phí.",
    ),
    true,
  ],
];
const hnxChecks: readonly (readonly [ExamText, boolean])[] = [
  [
    p(
      "A long VN30 futures position has positive daily variation when the applicable settlement quote rises, before costs.",
      "Vị thế mua hợp đồng tương lai VN30 có lãi biến động trong ngày khi giá thanh toán tăng, trước chi phí.",
    ),
    true,
  ],
  [
    p(
      "A VN30 futures buyer becomes a shareholder in all of the constituent companies.",
      "Người mua hợp đồng tương lai VN30 trở thành cổ đông của tất cả doanh nghiệp trong rổ.",
    ),
    false,
  ],
  [
    p(
      "At 1,250 points the notional of one VN30 futures contract is VND 125 million using a multiplier of VND 100,000.",
      "Tại 1.250 điểm, một hợp đồng tương lai VN30 có giá trị danh nghĩa 125 triệu đồng với hệ số nhân 100.000 đồng.",
    ),
    true,
  ],
  [
    p(
      "Notional is the amount of initial margin a broker always requires for one VN30 futures contract.",
      "Giá trị danh nghĩa chính là tiền ký quỹ ban đầu mà công ty chứng khoán luôn yêu cầu cho một hợp đồng VN30.",
    ),
    false,
  ],
  [
    p(
      "For two short VN30 contracts, a 3-point price increase produces a VND 600,000 variation loss before charges.",
      "Với hai hợp đồng VN30 bên bán, giá tăng 3 điểm gây lỗ biến động 600.000 đồng trước phí.",
    ),
    true,
  ],
  [
    p(
      "Final settlement of a VN30 futures contract delivers the component stocks to the long holder.",
      "Thanh toán cuối cùng của hợp đồng tương lai VN30 giao cổ phiếu thành phần cho bên mua.",
    ),
    false,
  ],
  [
    p(
      "A short futures position can use cash before unrealized gains on its hedged stocks can be realized.",
      "Vị thế bán hợp đồng tương lai có thể cần tiền trước khi hiện thực hóa lãi từ cổ phiếu được phòng hộ.",
    ),
    true,
  ],
  [
    p(
      "VN30 and VN100 futures are interchangeable for a hedge merely because both refer to Vietnamese equities.",
      "Có thể thay thế hợp đồng tương lai VN30 bằng VN100 trong mọi phòng hộ chỉ vì cả hai dùng cổ phiếu Việt Nam.",
    ),
    false,
  ],
  [
    p(
      "A change of 1.5 points is VND 150,000 per VN30 contract when the multiplier is VND 100,000 per point.",
      "Biến động 1,5 điểm tương đương 150.000 đồng mỗi hợp đồng VN30 với hệ số 100.000 đồng mỗi điểm.",
    ),
    true,
  ],
  [
    p(
      "An original launch notice is sufficient proof of today's final settlement formula even if a newer official specification exists.",
      "Thông báo lúc khai trương đủ chứng minh công thức thanh toán cuối hiện hành kể cả khi có đặc tả chính thức mới hơn.",
    ),
    false,
  ],
  [
    p(
      "Different expiries on the same underlying may trade at different prices even at the same time.",
      "Hai kỳ đáo hạn trên cùng tài sản cơ sở có thể giao dịch ở mức giá khác nhau tại cùng thời điểm.",
    ),
    true,
  ],
  [
    p(
      "Closing a futures position undoes all of its previous marked gains or losses.",
      "Đóng vị thế hợp đồng tương lai làm mất hiệu lực mọi khoản lãi lỗ đã ghi nhận trước đó.",
    ),
    false,
  ],
];

function numericAlternatives(answer: ExamText): ExamText[] | undefined {
  const en = answer[0].match(/^(.*: )(-?\d+(?:\.\d+)?)(%?)$/);
  const vi = answer[1].match(/^(.*: )(-?\d+(?:,\d+)?)(%?)$/);
  if (!en || !vi) return;
  const number = Number(en[2]);
  const digits = (en[2]!.split(".")[1] ?? "").length;
  const step = Math.max(
    10 ** -digits,
    Math.round(Math.abs(number) * 0.08 * 10 ** digits) / 10 ** digits,
  );
  return [-1, 1, 2].map((shift) => {
    const value = (number + shift * step).toFixed(digits);
    return p(en[1] + value + en[3], vi[1] + value.replace(".", ",") + vi[3]);
  });
}

function convertedMedium(pool: ObjectivePool): BankQuestion[] {
  const unique = new Map<string, { fact: ExamText; answer: ExamText }>();
  for (const question of pool.questions) {
    if (question.kind !== "MATCHING") continue;
    question.definition.pairs?.forEach((pair, i) => {
      const vi = question.definitionVi?.pairs?.[i];
      if (vi)
        unique.set(pair.left, {
          fact: p(pair.left, vi.left),
          answer: p(pair.right, vi.right),
        });
    });
  }
  const cards = [...unique.values()];
  const context = p(
    "Which interpretation or next step is supported?",
    "Cách diễn giải hoặc bước xử lý nào phù hợp?",
  );
  return cards.map(({ fact, answer }, i) => {
    const seenEn = new Set([answer[0]]);
    const seenVi = new Set([answer[1]]);
    const wrong =
      numericAlternatives(answer) ??
      cards
        .slice(i + 1)
        .concat(cards.slice(0, i))
        .flatMap(({ answer: candidate }) => {
          if (seenEn.has(candidate[0]) || seenVi.has(candidate[1])) return [];
          seenEn.add(candidate[0]);
          seenVi.add(candidate[1]);
          return [candidate];
        })
        .slice(0, 3);
    return objectiveQuestion(
      "interpret-" + i,
      "SINGLE_CHOICE",
      "MEDIUM",
      p(fact[0] + "\n\n" + context[0], fact[1] + "\n\n" + context[1]),
      [answer],
      wrong,
      i % 4,
    );
  });
}

function workedMedium(id: string, offset: number): BankQuestion[] {
  const scenarios = {
    [derivativeHedgingId]: (n: number) => {
      const notional = 100 + 10 * n;
      return [
        p(
          `Portfolio value VND ${3 * notional} million, beta 1.2, target beta 0.2, contract notional VND ${notional} million. Under the linear beta hedge, what trade meets the target?`,
          `Danh mục ${3 * notional} triệu đồng, beta 1,2, beta mục tiêu 0,2; giá trị danh nghĩa mỗi hợp đồng ${notional} triệu đồng. Theo công thức phòng hộ beta tuyến tính, cần giao dịch gì?`,
        ),
        p("Sell three contracts", "Bán ba hợp đồng"),
        p("Buy three contracts", "Mua ba hợp đồng"),
        p("Sell four contracts", "Bán bốn hợp đồng"),
        p("Sell two contracts", "Bán hai hợp đồng"),
      ] as const;
    },
    [derivativeSwapsId]: (n: number) => {
      const size = 4 * n;
      return [
        p(
          `You pay 5% fixed and receive 6% floating on VND ${size} billion. The accrual fraction is 0.25; net the two legs on payment day. What is your signed cash receipt in VND million?`,
          `Bạn trả cố định 5% và nhận thả nổi 6% trên danh nghĩa ${size} tỷ đồng. Tỷ phần năm 0,25, bù trừ hai nhánh vào ngày trả. Khoản nhận ròng có dấu là bao nhiêu triệu đồng?`,
        ),
        p(`+${10 * n}`, `+${10 * n}`),
        p(`−${10 * n}`, `−${10 * n}`),
        p(`+${40 * n}`, `+${40 * n}`),
        p(`+${60 * n}`, `+${60 * n}`),
      ] as const;
    },
    [derivativeOptionsId]: (n: number) => {
      const strike = 100 + 2 * n;
      return [
        p(
          `A European call with strike ${strike} cost 6 per unit. The stock is ${strike + 4} at expiry. What is the long holder’s profit per unit, ignoring financing and costs other than premium?`,
          `Quyền mua châu Âu có giá thực hiện ${strike}, phí 6 mỗi đơn vị. Cổ phiếu có giá ${strike + 4} khi đáo hạn. Lãi lỗ của bên mua là bao nhiêu mỗi đơn vị, bỏ qua tài trợ và chi phí ngoài phí quyền?`,
        ),
        p("−2", "−2"),
        p("+4", "+4"),
        p("−6", "−6"),
        p("+2", "+2"),
      ] as const;
    },
    [derivativeBsmId]: (n: number) => {
      const move = 2 * n;
      const expected = -0.5 * move;
      return [
        p(
          `A model reports a call delta of +0.50 at the starting spot. Spot falls ${move} units, all else fixed. What does the first-order estimate alone give for the per-option value change?`,
          `Mô hình cho delta quyền mua +0,50 tại giá cơ sở ban đầu. Giá cơ sở giảm ${move} đơn vị, giữ đầu vào khác. Riêng xấp xỉ bậc một cho giá quyền thay đổi bao nhiêu trên mỗi đơn vị?`,
        ),
        p(String(expected), String(expected)),
        p(`+${n}`, `+${n}`),
        p(String(-move), String(-move)),
        p("0", "0"),
      ] as const;
    },
  };
  const make = scenarios[id];
  if (!make) return [];
  return Array.from({ length: 10 }, (_, i) => {
    const [prompt, correct, ...wrong] = make(1 + i + offset);
    return objectiveQuestion(
      "worked-" + i,
      "SINGLE_CHOICE",
      "MEDIUM",
      prompt,
      [correct],
      wrong,
      i % 4,
    );
  });
}

export function marketFamilyPools(
  family: MarketFamily,
  kind: Exam,
): ObjectivePool[] {
  const pools =
    family === "securities"
      ? securitiesExamPools(kind)
      : derivativesExamPools(kind);
  return pools.map((pool) => {
    const checks =
      pool.id === securityComparativesId
        ? technicalChecks
        : pool.id === derivativeMechanicsId
          ? hnxChecks
          : [];
    return {
      id: pool.id,
      questions: [
        ...pool.questions.filter(({ kind }) => kind !== "MATCHING"),
        ...convertedMedium(pool),
        ...workedMedium(pool.id, kind === "FINAL" ? 10 : 0),
        ...checks.map(([prompt, answer], i) =>
          trueFalse("concept-" + i, prompt, answer),
        ),
      ],
    };
  });
}

export function marketFamilyExam(family: MarketFamily, kind: Exam) {
  const id =
    family === "securities" ? securitiesExamId(kind) : derivativesExamId(kind);
  return {
    id,
    ...objectiveBlueprint(id, marketFamilyPools(family, kind), kind),
  };
}
