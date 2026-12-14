import { createHash } from "node:crypto";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p, taxCourseId, type Text } from "./sources";

const poolKey = `${taxCourseId}-pit`;
type Choice = [
  key: string,
  prompt: Text,
  right: readonly Text[],
  wrong: readonly Text[],
];

export function pitLabQuestions(
  sessionId: string,
  keys: readonly string[],
): BankQuestion[] {
  if (!keys.includes("pit")) return [];
  const form = sessionId.endsWith("-midterm")
    ? 1
    : sessionId.endsWith("-final")
      ? 2
      : 0;
  const id = (key: string) =>
    createHash("sha256")
      .update(`${sessionId}:${poolKey}:clinic-v9:${key}`)
      .digest("hex")
      .slice(0, 32);
  const days = 130 + 5 * form;
  const later = 65 - 2 * form;
  const choices: Choice[] = [
    [
      "first-period",
      p(
        `A person first arrives in Vietnam on 1 September 2026, spends ${days - 20} unique days there by year-end and ${later + 20} more by 31 August 2027, with no independent abode test. Which first annual wage tax period applies?`,
        `Cá nhân đến Việt Nam lần đầu ngày 01/09/2026, có mặt ${days - 20} ngày tính đến cuối năm và thêm ${later + 20} ngày đến 31/08/2027; không có căn cứ nơi ở riêng. Dùng kỳ tính thuế lương năm đầu nào?`,
      ),
      [
        p(
          "Resident; first period is September 2026 through August 2027.",
          "Cư trú; kỳ đầu là tháng 09/2026 đến hết tháng 08/2027.",
        ),
      ],
      [
        p(
          "Nonresident throughout because calendar 2026 has fewer than 183 days.",
          "Không cư trú trong cả giai đoạn vì năm 2026 chưa đủ 183 ngày.",
        ),
        p(
          "Resident; first period covers all of calendar year 2026.",
          "Cư trú; kỳ đầu gồm cả năm dương lịch 2026.",
        ),
        p(
          "Resident; first period is calendar year 2027 only.",
          "Cư trú; kỳ đầu chỉ là năm dương lịch 2027.",
        ),
      ],
    ],
    [
      "eligibility",
      p(
        "A resident has a properly registered adult student who meets the relationship and study tests and earns exactly VND 3m/month on average from all sources. The resident also wants to claim eligible medical expenses at finalization. Which two statements are correct?",
        "Cá nhân cư trú có con đã thành niên đang đi học đáp ứng điều kiện về quan hệ và học tập, đã đăng ký đúng hạn, bình quân thu nhập từ mọi nguồn đúng 3 triệu/tháng. Cá nhân cũng muốn giảm trừ chi phí y tế hợp lệ khi quyết toán. Chọn hai nhận định đúng.",
      ),
      [
        p(
          "Exactly VND 3m meets the dependant income ceiling for this category.",
          "Đúng 3 triệu đồng vẫn đáp ứng giới hạn thu nhập của nhóm người phụ thuộc này.",
        ),
        p(
          "Claiming the Article 49 medical deduction requires direct finalization.",
          "Yêu cầu giảm trừ chi y tế theo Điều 49 thì phải tự quyết toán.",
        ),
      ],
      [
        p(
          "Exactly VND 3m fails an exclusive income ceiling.",
          "Đúng 3 triệu đồng vượt điều kiện vì ngưỡng không tính trường hợp bằng.",
        ),
        p(
          "The employer must handle the medical claim through authorization.",
          "Bắt buộc ủy quyền cho đơn vị trả lương xét giảm trừ y tế.",
        ),
      ],
    ],
    [
      "short-contract",
      p(
        "A resident receives two ordinary short-contract wage payments in November 2026, VND 4.8m and VND 5m. No opt-in for withholding below the threshold and no valid commitment. What does the payer withhold?",
        "Cá nhân cư trú nhận hai lần lương hợp đồng ngắn trong tháng 11/2026: 4,8 và 5 triệu đồng. Không yêu cầu khấu trừ dưới ngưỡng, không có cam kết hợp lệ. Đơn vị trả giữ bao nhiêu?",
      ),
      [
        p(
          "VND 0 on the first and 0.5m on the second.",
          "Lần đầu không giữ, lần sau giữ 0,5 triệu đồng.",
        ),
      ],
      [
        p(
          "10% on both because total monthly pay exceeds VND 5m.",
          "Giữ 10% cả hai vì tổng trong tháng vượt 5 triệu.",
        ),
        p(
          "Nothing on either because neither payment exceeds VND 5m.",
          "Không giữ khoản nào vì không khoản nào cao hơn 5 triệu.",
        ),
        p(
          "Only the portion of a payment exceeding VND 5m is subject to the 10% withholding.",
          "Chỉ khấu trừ 10% trên phần tiền trả vượt 5 triệu.",
        ),
      ],
    ],
    [
      "outside-pay",
      p(
        "A worker qualifies to exclude occasional wage income properly withheld at 10% and authorizes her main employer. How is the withholding from the occasional income booked in this annual wage settlement?",
        "Người lao động đủ điều kiện không quyết toán khoản vãng lai đã khấu trừ đúng 10% và ủy quyền đơn vị chính. Phần thuế đã giữ trên khoản vãng lai xử lý thế nào trong tờ khai quyết toán này?",
      ),
      [
        p(
          "Leave both the occasional income and its withholding out of this settlement.",
          "Để cả khoản thu vãng lai và số đã khấu trừ của khoản này ngoài quyết toán.",
        ),
      ],
      [
        p(
          "Leave its income out but subtract its withholding from the main salary liability.",
          "Không khai thu nhập vãng lai nhưng trừ số đã khấu trừ vào thuế lương chính.",
        ),
        p(
          "Include the occasional income but never credit its withholding.",
          "Khai thu nhập vãng lai nhưng không bao giờ đối chiếu số đã giữ.",
        ),
        p(
          "Reclassify the occasional income as rental revenue.",
          "Chuyển khoản vãng lai thành doanh thu cho thuê.",
        ),
      ],
    ],
    [
      "transfer-versus-investment",
      p(
        "A resident sells ordinary listed shares below their cost and also receives qualifying personal bank-deposit interest. Which two statements correctly separate these events?",
        "Cá nhân cư trú bán cổ phiếu niêm yết thông thường dưới giá mua và nhận lãi tiền gửi cá nhân tại ngân hàng đủ điều kiện. Chọn hai nhận định phân biệt đúng hai khoản.",
      ),
      [
        p(
          "Securities PIT applies at 0.1% of transfer price even with a loss.",
          "Thuế chứng khoán vẫn bằng 0,1% giá chuyển nhượng dù giao dịch bị lỗ.",
        ),
        p(
          "Qualifying deposit interest is exempt.",
          "Lãi tiền gửi đủ điều kiện được miễn.",
        ),
      ],
      [
        p(
          "The sale has zero PIT because it realized a trading loss.",
          "Bán cổ phiếu không có thuế vì giao dịch bị lỗ.",
        ),
        p(
          "The bank interest is treated as ordinary interest on a private loan to a company.",
          "Lãi tiền gửi tính như lãi cá nhân cho công ty vay.",
        ),
      ],
    ],
  ];
  const wage = 660 + 30 * form;
  const held = 25 + 2 * form;
  const homeDays = 160 + 20 * form;
  const homeValue = 2_500 + 250 * form;
  const rent = 450 + 100 * form;
  const vnWages = 200 + 40 * form;
  const numeric: readonly [string, Text, number][] = [
    [
      "annual-deductions",
      p(
        `A full-year resident's 2026 taxable wages before deductions are ${wage} million VND. Eligible insurance is 30; an on-time registered dependant qualifies for five months; own documented eligible medical expenses are 25 and qualifying tuition is 27. No third-party payments and no other deductions. Payroll withheld ${held}. What wage PIT remains payable, in million VND?`,
        `Cá nhân cư trú đủ năm 2026 có tiền lương chịu thuế trước giảm trừ ${wage} triệu đồng; bảo hiểm đủ điều kiện 30; một người phụ thuộc đăng ký đúng hạn đủ điều kiện năm tháng; chi khám chữa bệnh hợp lệ 25 và học phí đủ điều kiện 27. Không được chi trả thay, không có giảm trừ khác. Đã giữ ${held} triệu. Còn phải nộp bao nhiêu triệu thuế lương?`,
      ),
      30 + (wage - 30 - 186 - 5 * 6.2 - 23 - 24 - 360) * 0.2 - held,
    ],
    [
      "rental-relief",
      p(
        `A resident's two ordinary non-lodging leases in 2026 produce total annual amounts of 850 and ${rent} million VND. No other business turnover, and all conditions for the temporary 30% PIT reduction are met. What is rental PIT after relief in million VND? Exclude VAT.`,
        `Cá nhân cư trú năm 2026 có hai hợp đồng cho thuê không phải lưu trú, doanh thu trong năm là 850 và ${rent} triệu đồng. Không có doanh thu kinh doanh khác, đủ điều kiện giảm 30% TNCN. Thuế TNCN cho thuê sau giảm là bao nhiêu triệu đồng? Không tính GTGT.`,
      ),
      (850 + rent - 1000) * 0.05 * 0.7,
    ],
    [
      "sole-home",
      p(
        `A resident sells the whole of her only existing home in Vietnam to an unrelated buyer after documented ownership of ${homeDays} days in December 2026. Statutory transfer price is ${homeValue} million VND. All sole-home conditions except the holding period have been verified. What is PIT on this sale in million VND?`,
        `Tháng 12/2026, cá nhân cư trú bán toàn bộ căn nhà ở hiện hữu duy nhất tại Việt Nam cho người ngoài diện miễn theo quan hệ gia đình, đã có quyền sở hữu ${homeDays} ngày. Giá tính thuế đã xác định là ${homeValue} triệu đồng. Đã xác minh mọi điều kiện nhà ở duy nhất trừ số ngày nắm giữ. Thuế TNCN giao dịch này là bao nhiêu triệu đồng?`,
      ),
      homeDays >= 183 ? 0 : homeValue * 0.02,
    ],
    [
      "nonresident-source",
      p(
        `A confirmed nonresident with no treaty relief earns ${vnWages} million VND for work physically performed in Vietnam and a separate 90 for work performed entirely abroad, all paid to an overseas account. What is the ordinary Vietnam wage PIT in million VND?`,
        `Cá nhân xác định không cư trú và không hưởng ưu đãi hiệp định có ${vnWages} triệu đồng tiền lương cho công việc thực hiện tại Việt Nam, và 90 triệu riêng cho công việc hoàn toàn ở nước ngoài; đều nhận vào tài khoản nước ngoài. Thuế lương thông thường tại Việt Nam là bao nhiêu triệu đồng?`,
      ),
      vnWages * 0.2,
    ],
  ];
  return [
    {
      id: id("per-payment"),
      poolKey,
      kind: "TRUE_FALSE",
      difficulty: "EASY",
      prompt:
        "A resident short-contract payment below VND 5m can still be included as employment income at annual finalization even if the payer did not withhold 10%.",
      promptVi:
        "Khoản lương hợp đồng ngắn của cá nhân cư trú dưới 5 triệu mỗi lần vẫn có thể phải tính vào thu nhập khi quyết toán dù bên trả không khấu trừ 10%.",
      definition: { options: ["True", "False"], correct: [0] },
      definitionVi: { options: ["Đúng", "Sai"], correct: [0] },
    },
    ...choices.map(([key, question, right, wrong], i): BankQuestion => {
      const tagged = [
        ...right.map((entry) => ({ entry, valid: true })),
        ...wrong.map((entry) => ({ entry, valid: false })),
      ];
      const offset = (form + i + 1) % tagged.length;
      const options = [...tagged.slice(offset), ...tagged.slice(0, offset)];
      const correct = options.flatMap(({ valid }, j) => (valid ? [j] : []));
      return {
        id: id(key),
        poolKey,
        kind: right.length === 1 ? "SINGLE_CHOICE" : "MULTIPLE_CHOICE",
        difficulty: "MEDIUM",
        prompt: question[0],
        promptVi: question[1],
        definition: { options: options.map(({ entry }) => entry[0]), correct },
        definitionVi: {
          options: options.map(({ entry }) => entry[1]),
          correct,
        },
      };
    }),
    ...numeric.map(([key, prompt, result]): BankQuestion => {
      const exact = Number(result.toFixed(2));
      const forms = [
        ...new Set([String(exact), exact.toFixed(1), exact.toFixed(2)]),
      ].filter((value) => Number(value) === exact);
      const accepted = [
        ...new Set(forms.flatMap((value) => [value, value.replace(".", ",")])),
      ];
      const definition = { grading: "exact" as const, accepted };
      return {
        id: id(key),
        poolKey,
        kind: "SHORT_ANSWER",
        difficulty: "HARD",
        prompt: prompt[0] + " Enter only the number.",
        promptVi: prompt[1] + " Chỉ nhập số.",
        definition,
        definitionVi: definition,
      };
    }),
  ];
}
