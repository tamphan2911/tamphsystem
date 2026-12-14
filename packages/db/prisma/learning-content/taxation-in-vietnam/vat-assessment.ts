import { createHash } from "node:crypto";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p, taxCourseId, type Text } from "./sources";

type Choice = readonly [
  prompt: Text,
  correct: Text,
  ...distractors: [Text, Text, Text],
];

const concepts = [
  [
    p(
      "On ordinary domestic goods, the seller can always wait for payment to issue an e-invoice after ownership has passed.",
      "Khi bán hàng trong nước thông thường, bên bán luôn được chờ khách trả tiền rồi mới lập hóa đơn dù đã chuyển quyền sở hữu.",
    ),
    false,
  ],
  [
    p(
      "A genuine refundable security deposit and a part-payment of the service fee can have different e-invoice timing.",
      "Tiền đặt cọc bảo đảm được hoàn trả và khoản trả trước tiền dịch vụ có thể dẫn đến thời điểm lập hóa đơn khác nhau.",
    ),
    true,
  ],
  [
    p(
      "The VND 5 million payment test uses the amount before VAT.",
      "Khi xét ngưỡng thanh toán 5 triệu đồng, dùng giá chưa thuế GTGT.",
    ),
    false,
  ],
  [
    p(
      "Depositing cash into a supplier's bank account is not qualifying non-cash evidence for ordinary input deduction.",
      "Bên mua nộp tiền mặt vào tài khoản nhà cung cấp không phải chứng từ thanh toán không dùng tiền mặt hợp lệ để khấu trừ đầu vào thông thường.",
    ),
    true,
  ],
  [
    p(
      "For purchases attributable solely to taxable sales, always apply the same sales ratio as for common inputs.",
      "Với khoản mua dùng riêng cho hoạt động chịu thuế, luôn áp dụng cùng tỷ lệ doanh thu như với đầu vào dùng chung.",
    ),
    false,
  ],
  [
    p(
      "A qualifying transfer received after an overdue deferred purchase was removed from the credit schedule can affect deduction in the period with the new evidence.",
      "Với khoản mua trả chậm đã điều chỉnh giảm thuế đầu vào khi quá hạn, chứng từ chuyển khoản hợp lệ có sau đó có thể làm thay đổi số khấu trừ trong kỳ có chứng từ.",
    ),
    true,
  ],
] as const;

const applied: Choice[] = [
  [
    p(
      "A coded December 2026 B2B invoice for hot-rolled steel bars (Annex I, group 241006) used 8% instead of 10%. Neither party has filed. Which action is appropriate?",
      "Hóa đơn có mã giữa hai doanh nghiệp tháng 12/2026 ghi thép thanh cán nóng (nhóm 241006 Phụ lục I) ở mức 8% thay vì 10%. Hai bên chưa kê khai. Xử lý thế nào?",
    ),
    p(
      "Agree the error in writing, then issue an adjustment or replacement referring to the original.",
      "Lập văn bản thỏa thuận sai sót rồi lập hóa đơn điều chỉnh hoặc thay thế có dẫn chiếu hóa đơn gốc.",
    ),
    p(
      "Only notify the buyer, because the tax ID is correct.",
      "Chỉ thông báo bên mua vì mã số thuế đúng.",
    ),
    p(
      "Keep 8% if the buyer approves the invoice.",
      "Giữ 8% nếu bên mua đồng ý.",
    ),
    p(
      "Edit the sent invoice directly without a correction record.",
      "Sửa trực tiếp hóa đơn đã gửi mà không lập hồ sơ sửa sai.",
    ),
  ],
  [
    p(
      "An ordinary coded B2B invoice misspelled the buyer's street name. Tax ID, goods, amount, VAT rate and all other information are correct. What should the seller do?",
      "Hóa đơn có mã thông thường giữa hai doanh nghiệp sai tên đường của bên mua. Mã số thuế, hàng hóa, số tiền, thuế suất và mọi thông tin khác đều đúng. Bên bán làm gì?",
    ),
    p(
      "Notify the buyer, submit Form 04/SS-HĐĐT, and do not reissue.",
      "Thông báo bên mua, gửi Mẫu 04/SS-HĐĐT và không lập lại.",
    ),
    p(
      "Issue a replacement as though the rate were wrong.",
      "Lập hóa đơn thay thế như khi sai thuế suất.",
    ),
    p(
      "Issue a zero-value adjustment without notifying either party.",
      "Lập hóa đơn điều chỉnh 0 đồng, không cần thông báo.",
    ),
    p(
      "Use the date of customer payment to issue a new original.",
      "Dùng ngày khách trả tiền để lập một hóa đơn gốc mới.",
    ),
  ],
  [
    p(
      "All amounts include VAT. Both purchases are ordinary and paid in cash: 3.24 million and 2.16 million VND from the same supplier on the same day. What should the buyer check?",
      "Có hai khoản mua thông thường đã gồm GTGT: 3,24 triệu và 2,16 triệu, cùng người bán, cùng ngày, đều trả tiền mặt. Bên mua cần kiểm tra thế nào?",
    ),
    p(
      "Group the purchases: 5.40 million meets the threshold, so the non-cash evidence requirement blocks both deductions.",
      "Cộng hai khoản mua: 5,40 triệu đạt ngưỡng, nên thiếu chứng từ thanh toán không dùng tiền mặt thì không khấu trừ cả hai.",
    ),
    p(
      "Approve both separately because no single invoice reaches 5 million.",
      "Khấu trừ riêng cả hai vì từng hóa đơn dưới 5 triệu.",
    ),
    p(
      "Approve only the first invoice because it came first.",
      "Khấu trừ hóa đơn đầu vì phát sinh trước.",
    ),
    p(
      "Compare only the sum of VAT amounts with 5 million.",
      "Chỉ so tổng tiền thuế GTGT với ngưỡng 5 triệu.",
    ),
  ],
  [
    p(
      "An eligible 10%-normally-rated desk and a listed hot-rolled steel bar are delivered and invoiced together on 29 December 2026. Both are paid for in January. What determines the rates under the credit method?",
      "Bàn gỗ thường chịu 10% và đã xác định đủ điều kiện giảm; thép thanh cán nóng thuộc danh mục loại trừ. Hai mặt hàng được giao, chuyển quyền và lập hóa đơn ngày 29/12/2026, trả tiền tháng 1. Xác định thuế suất thế nào theo phương pháp khấu trừ?",
    ),
    p(
      "Use the December transfer/invoice facts: 8% for the desk and 10% for the bar.",
      "Căn cứ việc chuyển quyền và lập hóa đơn tháng 12: bàn 8%, thép 10%.",
    ),
    p(
      "Use December but apply 8% across the whole invoice.",
      "Căn cứ tháng 12 nhưng áp 8% cho cả hóa đơn.",
    ),
    p(
      "Use the January collection date for both rate decisions.",
      "Dùng ngày thu tiền tháng 1 để xác định thuế suất cả hai.",
    ),
    p(
      "Use the lower rate for the steel whenever both goods move together.",
      "Áp mức thấp hơn cho thép nếu hai mặt hàng được giao cùng lúc.",
    ),
  ],
  [
    p(
      "An individual business uses the turnover-based direct method. Its standard percentage for the eligible sale of goods is 1%. What applies during relief?",
      "Hộ kinh doanh tính thuế trực tiếp theo tỷ lệ trên doanh thu. Tỷ lệ thông thường của hoạt động bán hàng đủ điều kiện là 1%. Trong thời hạn giảm thuế, áp dụng thế nào?",
    ),
    p(
      "Reduce its percentage to 0.8% of turnover.",
      "Giảm tỷ lệ tính thuế còn 0,8% trên doanh thu.",
    ),
    p(
      "Apply the credit-method rate of 8% to turnover.",
      "Áp thuế suất 8% của phương pháp khấu trừ trên doanh thu.",
    ),
    p(
      "Reduce its percentage to 0.2% of turnover.",
      "Giảm tỷ lệ tính thuế còn 0,2% trên doanh thu.",
    ),
    p(
      "Keep the 1% and deduct all purchase VAT.",
      "Giữ tỷ lệ 1% và trừ toàn bộ thuế GTGT mua vào.",
    ),
  ],
];

const sequence: Choice = [
  p(
    "A monthly filer claims eligible VAT in November on a documented deferred purchase due in December. It misses the due date and obtains qualifying transfer evidence in January. Assume unchanged deduction rules. Which sequence is correct?",
    "Doanh nghiệp khai theo tháng đã khấu trừ trong tháng 11 đối với khoản mua trả chậm đủ hồ sơ, đến hạn tháng 12. Doanh nghiệp trả quá hạn và có chứng từ chuyển khoản hợp lệ tháng 1. Giả sử quy định không đổi. Trình tự nào đúng?",
  ),
  p(
    "Claim in November, reduce in December, and reclaim in January.",
    "Khấu trừ tháng 11, điều chỉnh giảm tháng 12, khấu trừ lại tháng 1.",
  ),
  p(
    "Claim in November and January without reducing in December.",
    "Khấu trừ tháng 11 và tháng 1, không điều chỉnh tháng 12.",
  ),
  p(
    "Claim in November and make no further entries.",
    "Khấu trừ tháng 11 và không ghi nhận gì thêm.",
  ),
  p(
    "Reduce in December and deny the credit permanently.",
    "Điều chỉnh giảm tháng 12 và không được khấu trừ lại.",
  ),
];

const textNumber = (value: number): Text =>
  p(value.toFixed(2), value.toFixed(2).replace(".", ","));

function serviceCase(i: number): Choice {
  const fee = 24 + i * 2;
  const advance = 5 + i;
  const pair = (a: number, b: number): Text =>
    p(
      textNumber(a)[0] + " / " + textNumber(b)[0],
      textNumber(a)[1] + " / " + textNumber(b)[1],
    );
  return [
    p(
      `A December 2026 office cleaning contract eligible for 8% has a pre-tax fee of ${fee} million VND. The company collects an advance against the fee with a pre-tax base of ${advance} million on 8 December, then completes the work on 12 December. There are no other advances or special rules. What VAT is invoiced on the two dates, in order (million VND)?`,
      `Tháng 12/2026, hợp đồng vệ sinh văn phòng đủ điều kiện áp 8% có giá chưa thuế ${fee} triệu. Ngày 08/12, bên bán thu trước một phần tiền dịch vụ tương ứng ${advance} triệu chưa thuế, rồi hoàn thành ngày 12/12. Không có khoản thu trước nào khác hay quy định đặc thù. Tiền thuế GTGT lần lượt lập ở hai ngày là bao nhiêu (triệu đồng)?`,
    ),
    pair(advance * 0.08, (fee - advance) * 0.08),
    pair(0, fee * 0.08),
    pair(advance * 0.08, fee * 0.08),
    pair(advance * 0.1, (fee - advance) * 0.1),
  ];
}

function allocationCase(i: number): Choice {
  const taxable = 80 + 20 * i;
  const nonTaxable = 200 - taxable;
  const common = 3 + i;
  return [
    p(
      `A credit-method training provider has ${taxable} million VND taxable rental revenue and ${nonTaxable} million qualifying non-taxable tuition. VAT inputs are 2 million solely for rental, 1 million solely for tuition, and ${common} million unseparated common cost. All invoices and transfers are valid; there are no other revenues. How much VAT is deductible (million VND)?`,
      `Đơn vị đào tạo tính theo phương pháp khấu trừ có ${taxable} triệu doanh thu cho thuê chịu thuế và ${nonTaxable} triệu học phí không chịu thuế. Thuế GTGT đầu vào là 2 triệu dùng riêng cho khu cho thuê, 1 triệu dùng riêng cho dạy nghề và ${common} triệu dùng chung không hạch toán riêng được. Hóa đơn và chuyển khoản đều hợp lệ, không có doanh thu khác. Khấu trừ được bao nhiêu (triệu đồng)?`,
    ),
    textNumber(2 + (common * taxable) / 200),
    textNumber(((3 + common) * taxable) / 200),
    textNumber(2 + common),
    textNumber((common * taxable) / 200),
  ];
}

export function vatDepthQuestions(sessionId: string): BankQuestion[] {
  const poolKey = `${taxCourseId}-vat`;
  const id = (part: string) =>
    createHash("sha256")
      .update(`${sessionId}:${poolKey}:depth-v2:${part}`)
      .digest("hex")
      .slice(0, 32);
  const choice = (
    [prompt, answer, ...wrong]: Choice,
    i: number,
    difficulty: "MEDIUM" | "HARD",
  ): BankQuestion => {
    const correct = (i + Number(difficulty === "HARD")) % 4;
    const options = [...wrong];
    options.splice(correct, 0, answer);
    return {
      id: id(`${difficulty}-${i}`),
      poolKey,
      kind: "SINGLE_CHOICE",
      difficulty,
      prompt: prompt[0],
      promptVi: prompt[1],
      definition: { options: options.map(([en]) => en), correct: [correct] },
      definitionVi: {
        options: options.map(([, vi]) => vi),
        correct: [correct],
      },
    };
  };
  return [
    ...concepts.map(([prompt, truth], i): BankQuestion => ({
      id: id(`easy-${i}`),
      poolKey,
      kind: "TRUE_FALSE",
      difficulty: "EASY",
      prompt: prompt[0],
      promptVi: prompt[1],
      definition: { options: ["True", "False"], correct: [truth ? 0 : 1] },
      definitionVi: { options: ["Đúng", "Sai"], correct: [truth ? 0 : 1] },
    })),
    ...[...applied, ...Array.from({ length: 4 }, (_, i) => serviceCase(i))].map(
      (item, i) => choice(item, i, "MEDIUM"),
    ),
    ...[
      sequence,
      ...Array.from({ length: 6 }, (_, i) => allocationCase(i)),
    ].map((item, i) => choice(item, i, "HARD")),
  ];
}
