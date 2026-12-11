import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p } from "../textbook-path/model";
import { cumulativeClaims } from "./cumulative-reasoning";
import {
  competitionClaims,
  monopolyClaims,
} from "./market-structure-reasoning";
import { factorClaims, strategicClaims } from "./strategic-factor-reasoning";

type Claim = readonly [ReturnType<typeof p>, ReturnType<typeof p>];
const production: readonly Claim[] = [
  [
    p(
      "Extra workers still raise total output, but by a smaller amount each time; machines and methods are unchanged.",
      "Tuyển thêm từng người vẫn làm tổng sản lượng tăng, nhưng mức tăng nhỏ dần; thiết bị và cách sản xuất không đổi.",
    ),
    p(
      "Marginal product of labor is positive but diminishing.",
      "Sản phẩm cận biên của lao động vẫn dương nhưng giảm dần.",
    ),
  ],
  [
    p(
      "Output rises after hiring, while output per worker falls.",
      "Sau khi tuyển người, tổng sản lượng tăng nhưng sản lượng bình quân mỗi người giảm.",
    ),
    p(
      "The latest labor increment produces less per worker than the previous average.",
      "Phần lao động tăng thêm tạo ít sản lượng trên mỗi người hơn mức bình quân trước đó.",
    ),
  ],
  [
    p(
      "With the method unchanged, a firm doubles every input and output exactly doubles.",
      "Giữ nguyên cách sản xuất, doanh nghiệp gấp đôi mọi đầu vào và sản lượng cũng gấp đúng hai lần.",
    ),
    p(
      "The observation shows constant returns to scale for this comparison.",
      "Kết quả cho thấy hiệu suất theo quy mô không đổi trong phép so sánh này.",
    ),
  ],
  [
    p(
      "With the same technology, labor doubles but machine time rises by only half.",
      "Với cùng công nghệ, lao động tăng gấp đôi nhưng giờ máy chỉ tăng thêm một nửa.",
    ),
    p(
      "Input proportions changed, so the output comparison cannot classify returns to scale.",
      "Tỷ lệ giữa các đầu vào đã đổi, nên không thể dùng kết quả sản lượng để phân loại hiệu suất theo quy mô.",
    ),
  ],
  [
    p(
      "Two feasible recipes make the same amount, but use inputs in different proportions.",
      "Hai cách phối hợp đầu vào cùng làm ra một mức sản lượng nhưng dùng đầu vào theo tỷ lệ khác nhau.",
    ),
    p(
      "The bundles can share an isoquant while lying on different isocost lines.",
      "Hai tổ hợp có thể cùng nằm trên một đường đồng lượng nhưng ở hai đường đồng phí khác nhau.",
    ),
  ],
  [
    p(
      "The wage rises while the spending limit, rental rate, and technology are unchanged.",
      "Tiền công tăng trong khi giới hạn chi phí, giá thuê vốn và công nghệ không đổi.",
    ),
    p(
      "The isocost line pivots; the set of combinations that can make the target output does not change.",
      "Đường đồng phí xoay; tập hợp các tổ hợp tạo được sản lượng mục tiêu vẫn không đổi.",
    ),
  ],
  [
    p(
      "A machine can operate only with one assigned worker; adding an unmatched machine or worker does not increase output.",
      "Mỗi máy cần đúng một người vận hành; thêm máy mà không thêm người hoặc ngược lại đều không tăng sản lượng.",
    ),
    p(
      "Compare feasible matched pairs at the kink rather than impose a smooth tangency.",
      "Xét các cặp máy và người tại điểm gấp khúc, không áp điều kiện tiếp xúc trơn.",
    ),
  ],
  [
    p(
      "Replacing a production method lets the firm make the target with fewer units of both inputs.",
      "Đổi phương pháp sản xuất giúp doanh nghiệp đạt sản lượng mục tiêu với ít đầu vào hơn ở cả hai loại.",
    ),
    p(
      "The technology changed. This is not a proportional expansion under one fixed technology.",
      "Công nghệ đã thay đổi. Đây không phải tăng mọi đầu vào theo cùng tỷ lệ với công nghệ giữ nguyên.",
    ),
  ],
];

const costs: readonly Claim[] = [
  [
    p(
      "An unavoidable fee increases, but costs that vary with output are unchanged.",
      "Một khoản phí không thể tránh tăng lên, còn các chi phí thay đổi theo sản lượng thì giữ nguyên.",
    ),
    p(
      "Average total cost increases at each positive output; marginal cost stays the same.",
      "Tổng chi phí bình quân tăng ở mỗi mức sản lượng dương; chi phí cận biên không đổi.",
    ),
  ],
  [
    p(
      "The owner works without drawing a salary and turns down paid work elsewhere.",
      "Chủ doanh nghiệp tự làm mà không nhận lương, đồng thời từ chối một công việc có trả lương ở nơi khác.",
    ),
    p(
      "Forgone pay is an implicit cost that can reduce economic profit without changing recorded expenses.",
      "Tiền lương bị bỏ qua là chi phí ẩn: làm giảm lợi nhuận kinh tế dù chi phí ghi sổ không đổi.",
    ),
  ],
  [
    p(
      "A renovation has been paid for and has no resale or refund value. The firm is choosing the next output level.",
      "Doanh nghiệp đã trả tiền cải tạo và không thể bán lại hay nhận hoàn tiền. Nay doanh nghiệp chọn mức sản lượng tiếp theo.",
    ),
    p(
      "The payment is sunk for this decision and does not distinguish the available outputs.",
      "Khoản đã trả là chi phí chìm đối với quyết định này và không làm các mức sản lượng khác nhau về chi phí tăng thêm.",
    ),
  ],
  [
    p(
      "For a small increase in output, the additional cost per unit is below the current average total cost.",
      "Khi tăng sản lượng một lượng rất nhỏ, chi phí trên mỗi đơn vị làm thêm thấp hơn tổng chi phí bình quân hiện tại.",
    ),
    p(
      "Average total cost falls locally; total cost can still rise.",
      "Tổng chi phí bình quân giảm quanh mức đang xét, dù tổng chi phí vẫn có thể tăng.",
    ),
  ],
  [
    p(
      "At a specified positive output, three plants are feasible and each has a different cost.",
      "Tại một mức sản lượng dương đã định, ba nhà xưởng đều có thể sản xuất nhưng chi phí khác nhau.",
    ),
    p(
      "Choose the lowest cost at that same output, not the lowest average cost each plant can reach at different outputs.",
      "Chọn chi phí thấp nhất ở cùng sản lượng, không so mức chi phí bình quân thấp nhất của từng xưởng tại các sản lượng khác nhau.",
    ),
  ],
  [
    p(
      "The firm keeps the same least-cost plant as output rises, but minimum cost per unit falls.",
      "Khi sản lượng tăng, nhà xưởng rẻ nhất không đổi nhưng chi phí tối thiểu trên mỗi đơn vị giảm.",
    ),
    p(
      "There are economies of scale over the comparison even without a plant switch.",
      "Có tính kinh tế theo quy mô trong khoảng so sánh dù không đổi xưởng.",
    ),
  ],
  [
    p(
      "Marginal revenue is zero at an interior revenue maximum, but marginal cost is positive there.",
      "Doanh thu cận biên bằng 0 tại điểm tối đa doanh thu nằm trong miền khả thi, nhưng chi phí cận biên tại đó dương.",
    ),
    p(
      "Profit is falling at that output; the revenue maximum is not an interior profit maximum.",
      "Lợi nhuận đang giảm tại mức sản lượng đó; điểm tối đa doanh thu không phải điểm tối đa lợi nhuận nội biên.",
    ),
  ],
  [
    p(
      "Marginal revenue is above marginal cost throughout the feasible interval, and all fixed costs are payable at every output.",
      "Doanh thu cận biên lớn hơn chi phí cận biên trong cả khoảng sản lượng khả thi. Mọi khoản cố định phải trả ở mọi mức sản lượng.",
    ),
    p(
      "The largest feasible output is optimal within that interval even though MR never equals MC there.",
      "Mức sản lượng khả thi cao nhất cho lợi nhuận lớn nhất trong khoảng đó dù MR không bằng MC tại bất kỳ điểm nào trong khoảng.",
    ),
  ],
];

export const firmPools = {
  "microeconomics-production": production,
  "microeconomics-costs": costs,
  "microeconomics-competition": competitionClaims,
  "microeconomics-monopoly": monopolyClaims,
  "microeconomics-imperfect": strategicClaims,
  "microeconomics-factors": factorClaims,
  "microeconomics-review": cumulativeClaims,
} as const;

export type FirmPool = keyof typeof firmPools;
export type FirmAssessment = "SECTION_REVIEW" | "MIDTERM" | "FINAL";

const formats = {
  SECTION_REVIEW: { offset: 0, count: 18, difficulty: "HARD" },
  MIDTERM: { offset: 18, count: 12, difficulty: "MEDIUM" },
  FINAL: { offset: 30, count: 12, difficulty: "MEDIUM" },
} as const;

export function firmReasoningDifficulty(
  pool: FirmPool,
  assessment: FirmAssessment,
) {
  if (
    (pool === "microeconomics-competition" &&
      assessment !== "SECTION_REVIEW") ||
    (pool === "microeconomics-monopoly" && assessment === "MIDTERM") ||
    ((pool === "microeconomics-factors" || pool === "microeconomics-review") &&
      assessment === "FINAL")
  )
    return "HARD";
  return formats[assessment].difficulty;
}

export function firmReasoningQuestions(
  sessionId: string,
  poolKey: FirmPool,
  assessment: FirmAssessment,
): BankQuestion[] {
  const cases = firmPools[poolKey];
  const { count, offset } = formats[assessment];
  const difficulty = firmReasoningDifficulty(poolKey, assessment);
  const combinations: (readonly [number, number, number])[] = [];
  for (let a = 0; a < cases.length; a++)
    for (let b = a + 1; b < cases.length; b++)
      for (let c = b + 1; c < cases.length; c++)
        combinations.push([a, b, c] as const);

  // Interleave the triples so each assessment samples all concepts, without
  // using the same set of three claims in the review and either exam.
  const selected = Array.from(
    { length: count },
    (_, i) => combinations[((offset + i) * 19) % combinations.length]!,
  );
  return selected.map((indices) => {
    const pairs = (lang: 0 | 1) =>
      indices.map((index) => {
        const [claim, result] = cases[index]!;
        return { left: claim[lang], right: result[lang] };
      });
    return {
      id: `${sessionId}-firm-reasoning-v1-${poolKey}-${indices.join("-")}`,
      poolKey,
      kind: "MATCHING",
      difficulty,
      prompt:
        "Match each independent observation to the conclusion it supports. Check what was held fixed and what the decision is about.",
      promptVi:
        "Ghép từng quan sát độc lập với kết luận phù hợp. Chú ý yếu tố nào được giữ nguyên và quyết định đang xét là gì.",
      definition: { pairs: pairs(0) },
      definitionVi: { pairs: pairs(1) },
    };
  });
}
