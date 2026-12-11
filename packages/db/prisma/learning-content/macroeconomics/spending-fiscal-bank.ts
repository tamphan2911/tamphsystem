import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export type ReasoningPair = readonly [
  observation: Bilingual,
  inference: Bilingual,
];
export const spendingFiscalEvidence = {
  "macroeconomics-1-expenditure": [
    [
      [
        "A family spends 90% of its current take-home income but keeps half of an unexpected extra payment.",
        "Một hộ chi 90% thu nhập khả dụng hiện tại nhưng để dành một nửa khoản tiền bất ngờ nhận thêm.",
      ],
      [
        "The marginal response to that payment is 0.5. The 90% figure describes the average share.",
        "Phản ứng tiêu dùng cận biên với khoản tiền đó là 0,5. Con số 90% là tỷ phần bình quân.",
      ],
    ],
    [
      [
        "A manufacturer produces its planned quantity but sells less than expected; it can cut output at unchanged prices.",
        "Một nhà sản xuất làm đúng số lượng theo kế hoạch nhưng bán được ít hơn dự kiến; doanh nghiệp có thể giảm sản lượng mà không đổi giá.",
      ],
      [
        "Unplanned inventory accumulation signals pressure to reduce production.",
        "Tồn kho tăng ngoài kế hoạch là tín hiệu nên giảm sản lượng.",
      ],
    ],
    [
      [
        "At every income level, buyers now plan to spend 10 more. Their response to one extra unit of income is unchanged.",
        "Ở mỗi mức thu nhập, người mua dự định chi thêm 10 đơn vị. Phản ứng của họ với mỗi đơn vị thu nhập tăng thêm không đổi.",
      ],
      [
        "The planned-spending line shifts up in parallel; the change is in its intercept.",
        "Đường chi tiêu dự kiến dịch song song lên trên: tung độ gốc thay đổi.",
      ],
    ],
    [
      [
        "Demand weakens and output settles at a lower level. Firms now sell and stock exactly what they planned, though idle capacity remains.",
        "Cầu yếu đi và sản lượng ổn định ở mức thấp hơn. Doanh nghiệp bán và dự trữ đúng kế hoạch, dù vẫn còn công suất dư.",
      ],
      [
        "The economy can be in a spending equilibrium below potential.",
        "Nền kinh tế có thể đạt cân bằng chi tiêu ở dưới mức sản lượng tiềm năng.",
      ],
    ],
    [
      [
        "Two fixed-price models have the same initial spending increase. In one, households spend less of each extra unit of income.",
        "Hai mô hình giá cố định có mức tăng chi tiêu ban đầu bằng nhau. Trong một mô hình, hộ chi ít hơn từ mỗi đồng thu nhập tăng thêm.",
      ],
      [
        "That model has smaller subsequent spending rounds and a smaller multiplier.",
        "Mô hình đó có mức chi thấp hơn ở các vòng sau và số nhân nhỏ hơn.",
      ],
    ],
    [
      [
        "Households cut planned consumption. In a closed, fixed-price model without government, planned investment does not respond.",
        "Hộ cắt giảm tiêu dùng dự kiến. Trong mô hình giá cố định, không có chính phủ hay ngoại thương, đầu tư dự kiến không đổi.",
      ],
      [
        "Output falls, but equilibrium saving remains tied to unchanged investment.",
        "Sản lượng giảm, nhưng tiết kiệm cân bằng vẫn bằng mức đầu tư không đổi.",
      ],
    ],
    [
      [
        "A spending estimate assumes idle capacity, but firms already have full order books and cannot supply more at the current price.",
        "Ước tính tác động của chi tiêu giả định còn công suất dư, nhưng doanh nghiệp đã nhận kín đơn hàng và không thể cung ứng thêm ở mức giá hiện tại.",
      ],
      [
        "Do not carry the fixed-price output estimate over; prices may absorb part of the demand increase.",
        "Không áp dụng nguyên kết quả của mô hình giá cố định: một phần cầu tăng có thể làm giá tăng thay vì làm sản lượng tăng.",
      ],
    ],
    [
      [
        "At the old level of production, firms increase planned investment by exactly the amount by which households reduce planned consumption.",
        "Ở mức sản lượng cũ, doanh nghiệp tăng đầu tư dự kiến đúng bằng phần hộ giảm tiêu dùng dự kiến.",
      ],
      [
        "There is no shortfall in total planned spending at the old output from these two changes alone.",
        "Chỉ xét hai thay đổi này, tổng chi tiêu dự kiến ở mức sản lượng cũ không bị hụt.",
      ],
    ],
  ],
  "macroeconomics-1-fiscal": [
    [
      [
        "A ministry orders new lab equipment produced domestically. The order is fulfilled this quarter.",
        "Một bộ đặt mua thiết bị phòng thí nghiệm mới sản xuất trong nước. Thiết bị được giao trong quý này.",
      ],
      [
        "The purchase directly adds demand for current domestic output.",
        "Khoản chi mua trực tiếp làm tăng cầu đối với sản phẩm trong nước được sản xuất trong kỳ.",
      ],
    ],
    [
      [
        "Households receive a cash benefit of the same budget cost as a purchase. Most put the money into savings immediately.",
        "Các hộ nhận trợ cấp tiền mặt với chi phí ngân sách bằng một khoản chi mua. Phần lớn đem khoản tiền đó đi tiết kiệm ngay.",
      ],
      [
        "The transfer raises disposable income, but first-round demand depends on the portion spent.",
        "Khoản chuyển giao làm tăng thu nhập khả dụng, nhưng cầu ở vòng đầu phụ thuộc vào phần tiền được chi.",
      ],
    ],
    [
      [
        "Taxable payroll falls and unchanged benefit criteria now cover more claimants. No law or rate changes.",
        "Quỹ lương chịu thuế giảm và có thêm người đủ điều kiện nhận trợ cấp theo tiêu chí cũ. Không đổi quy định hay thuế suất.",
      ],
      [
        "The deficit can widen through automatic stabilizers without a new discretionary package.",
        "Thâm hụt có thể tăng do cơ chế ổn định tự động, dù không có gói chính sách mới.",
      ],
    ],
    [
      [
        "A government expands who qualifies for benefits while employment and pay are unchanged.",
        "Chính phủ mở rộng nhóm được nhận trợ cấp trong khi việc làm và tiền lương không đổi.",
      ],
      [
        "The eligibility rule itself changed, so this is a discretionary measure.",
        "Tiêu chí hưởng trợ cấp đã đổi, nên đây là biện pháp tài khóa chủ động.",
      ],
    ],
    [
      [
        "A country reports a smaller annual deficit, with no debt write-offs, valuation changes or other adjustments.",
        "Một nước báo thâm hụt năm nhỏ hơn, không có xóa nợ, thay đổi giá trị nợ hay điều chỉnh khác.",
      ],
      [
        "If the deficit remains positive, the outstanding debt still rises; it rises by less than it otherwise would.",
        "Nếu ngân sách vẫn thâm hụt, dư nợ vẫn tăng, chỉ tăng ít hơn so với khi thâm hụt lớn hơn.",
      ],
    ],
    [
      [
        "An already approved building project is delayed by procurement, and construction begins after output returns near potential.",
        "Một dự án đã được phê duyệt nhưng chậm vì khâu mua sắm. Công trình khởi công sau khi sản lượng quay lại gần mức tiềm năng.",
      ],
      [
        "The implementation lag can make the recession-era real-output estimate inappropriate when spending arrives.",
        "Độ trễ thực hiện có thể làm dự báo về GDP thực trong giai đoạn suy thoái không còn phù hợp khi tiền thực sự được chi.",
      ],
    ],
    [
      [
        "The marginal propensity to import rises. The response of household consumption, the tax rule and prices are unchanged.",
        "Khuynh hướng nhập khẩu cận biên tăng, còn phản ứng tiêu dùng của hộ, quy định thuế và giá giữ nguyên.",
      ],
      [
        "Less of each round returns as demand for domestic output, reducing the domestic purchases multiplier.",
        "Mỗi vòng chi tiêu tạo thêm ít cầu hơn cho sản phẩm trong nước, nên số nhân chi mua trong nước giảm.",
      ],
    ],
    [
      [
        "An analyst reuses the multiplier for a fixed tax rebate to simulate a cut to the tax rate on each additional unit of earnings.",
        "Một người dùng lại số nhân của khoản hoàn thuế cố định để mô phỏng việc giảm thuế suất đánh trên mỗi đồng thu nhập tăng thêm.",
      ],
      [
        "The two instruments are not interchangeable. The rate change affects the spending slope through disposable income.",
        "Hai công cụ không thể thay thế cho nhau. Đổi thuế suất làm đổi độ dốc đường chi tiêu thông qua thu nhập khả dụng.",
      ],
    ],
  ],
} as const satisfies Record<string, readonly ReasoningPair[]>;

export type SpendingFiscalPool = keyof typeof spendingFiscalEvidence;
export type MacroReasoningAssessment = "SECTION_REVIEW" | "MIDTERM" | "FINAL";
const offsets = { SECTION_REVIEW: 0, MIDTERM: 15, FINAL: 30 } as const;

export function spendingFiscalDifficulty(assessment: MacroReasoningAssessment) {
  return assessment === "SECTION_REVIEW" ? "HARD" : "MEDIUM";
}

export function spendingFiscalQuestions(
  sessionId: string,
  poolKey: SpendingFiscalPool,
  assessment: MacroReasoningAssessment,
): BankQuestion[] {
  return macroMatchingQuestions(
    sessionId,
    poolKey,
    assessment,
    "spending-fiscal-v1",
    spendingFiscalEvidence[poolKey],
    [
      "Match each independent observation to the conclusion it supports. Check the timing, what is held fixed, and whether a policy rule changed.",
      "Ghép từng quan sát độc lập với kết luận phù hợp. Hãy chú ý thời điểm, yếu tố nào giữ nguyên và quy định chính sách có thay đổi hay không.",
    ],
  );
}

export function macroMatchingQuestions(
  sessionId: string,
  poolKey: string,
  assessment: MacroReasoningAssessment,
  version: string,
  evidence: readonly ReasoningPair[],
  prompt: Bilingual,
): BankQuestion[] {
  const triples: [number, number, number][] = [];
  for (let a = 0; a < evidence.length; a++)
    for (let b = a + 1; b < evidence.length; b++)
      for (let c = b + 1; c < evidence.length; c++) triples.push([a, b, c]);

  return Array.from({ length: 15 }, (_, i) => {
    // 19 is coprime to the 56 triples; each assessment gets distinct sets.
    const indices = triples[((offsets[assessment] + i) * 19) % triples.length]!;
    const pairs = (lang: 0 | 1) =>
      indices.map((index) => ({
        left: evidence[index]![0][lang],
        right: evidence[index]![1][lang],
      }));
    return {
      id: `${sessionId}-${version}-${poolKey}-${indices.join("-")}`,
      poolKey,
      kind: "MATCHING",
      difficulty: spendingFiscalDifficulty(assessment),
      prompt: prompt[0],
      promptVi: prompt[1],
      definition: { pairs: pairs(0) },
      definitionVi: { pairs: pairs(1) },
    };
  });
}
