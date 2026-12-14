import { createHash } from "node:crypto";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p, taxCourseId, type Text } from "./sources";

const poolKey = `${taxCourseId}-vat`;
const cases: readonly {
  key: string;
  prompt: Text;
  right: Text[];
  wrong: Text[];
}[] = [
  {
    key: "zero-rating",
    prompt: p(
      "A manufacturer exports desks with the contract, customs declaration and noncash payment. A separate business provides qualifying non-taxable teaching. Which two treatments distinguish these activities?",
      "Cơ sở sản xuất xuất khẩu bàn, có hợp đồng, tờ khai hải quan và chứng từ thanh toán không dùng tiền mặt. Cơ sở khác dạy học thuộc đối tượng không chịu thuế. Chọn hai cách xử lý cho thấy sự khác biệt.",
    ),
    right: [
      p(
        "The qualifying export is taxable at 0%; its eligible input can be deducted.",
        "Hàng xuất đủ điều kiện chịu 0%; đầu vào đủ điều kiện được khấu trừ.",
      ),
      p(
        "Qualifying teaching is non-taxable; input used solely for it is generally not deductible.",
        "Dạy học thuộc diện không chịu thuế; đầu vào dùng riêng thường không được khấu trừ.",
      ),
    ],
    wrong: [
      p(
        "Both are zero-rated because neither produces output tax.",
        "Cả hai đều áp 0% vì không phát sinh thuế đầu ra.",
      ),
      p(
        "The overseas customer's address alone makes any service zero-rated.",
        "Chỉ cần địa chỉ khách ở nước ngoài thì mọi dịch vụ đều áp 0%.",
      ),
    ],
  },
  {
    key: "returned-goods",
    prompt: p(
      "A VAT invoice issued and correctly reported in November 2026 covers a sale with no errors. The buyer returns part of the goods in December. The seller issues and the buyer receives the adjustment in December. How do they report this return?",
      "Hóa đơn bán hàng lập tháng 11/2026 đúng và đã kê khai đúng. Tháng 12, khách trả lại một phần hàng. Bên bán lập và bên mua nhận hóa đơn điều chỉnh trong tháng 12. Hai bên kê khai phần trả lại thế nào?",
    ),
    right: [
      p(
        "Seller reports in the period of issue and buyer in the period of receipt: both December here.",
        "Bên bán theo kỳ lập, bên mua theo kỳ nhận: trong bài này đều là tháng 12.",
      ),
    ],
    wrong: [
      p(
        "Both supplement November as if the first invoice was wrong.",
        "Cả hai khai bổ sung tháng 11 như khi hóa đơn gốc lập sai.",
      ),
      p(
        "The seller reports in November, and the buyer does nothing.",
        "Bên bán khai vào tháng 11, bên mua không xử lý.",
      ),
      p(
        "No invoice adjustment is needed as long as the refund was issued by bank transfer.",
        "Không cần điều chỉnh hóa đơn nếu đã chuyển khoản trả tiền khách.",
      ),
    ],
  },
  {
    key: "invoice-at-issue",
    prompt: p(
      "After filing November 2026 an ordinary B2B seller realizes listed steel was billed at 8% rather than 10%. Another invoice has only a wrong buyer address, with the tax ID and all other data correct. Select both appropriate actions.",
      "Sau khi nộp tờ khai tháng 11/2026, bên bán phát hiện hóa đơn B2B ghi 8% thay vì 10% cho thép thuộc danh mục loại trừ. Hóa đơn khác chỉ sai địa chỉ người mua, mã số thuế và nội dung khác đều đúng. Chọn hai cách xử lý phù hợp.",
    ),
    right: [
      p(
        "Document and correct the steel invoice; supplement the filed November return.",
        "Lập hồ sơ sửa hóa đơn thép và khai bổ sung tờ khai tháng 11 đã nộp.",
      ),
      p(
        "Notify the buyer and authority of the address-only error; no new invoice for that invoice.",
        "Thông báo lỗi địa chỉ cho bên mua và cơ quan thuế; không lập hóa đơn mới chỉ vì lỗi đó.",
      ),
    ],
    wrong: [
      p(
        "Keep the steel invoice unchanged and report all of the missing tax as December output.",
        "Giữ nguyên hóa đơn thép và kê toàn bộ phần thuế thiếu thành thuế đầu ra tháng 12.",
      ),
      p(
        "Replace both invoices and leave the filed declaration unchanged.",
        "Thay thế cả hai hóa đơn nhưng giữ nguyên tờ khai đã nộp.",
      ),
    ],
  },
  {
    key: "purchase-by-day",
    prompt: p(
      "Two valid invoices fully concern taxable activity. From one supplier on one day, their gross amounts are VND 2.5m and 2.5m. Both are paid in cash with no statutory exception. What happens to the input deduction?",
      "Hai hóa đơn hợp lệ đều phục vụ riêng hoạt động chịu thuế. Cùng nhà cung cấp, cùng ngày, tổng thanh toán từng hóa đơn là 2,5 triệu đồng. Cả hai trả tiền mặt, không có ngoại lệ. Thuế đầu vào được khấu trừ thế nào?",
    ),
    right: [
      p(
        "Neither qualifies: the aggregate reaches VND 5m and requires noncash evidence.",
        "Cả hai không đủ điều kiện: cộng lại vừa đủ 5 triệu, phải có chứng từ thanh toán không dùng tiền mặt.",
      ),
    ],
    wrong: [
      p(
        "Both qualify because neither invoice alone is VND 5m.",
        "Cả hai hóa đơn được khấu trừ vì từng hóa đơn chưa tới 5 triệu.",
      ),
      p(
        "Both qualify because the rule applies only above VND 5m, not at VND 5m.",
        "Cả hai được khấu trừ vì chỉ trên 5 triệu mới phải chuyển khoản.",
      ),
      p(
        "Only the first qualifies because it was issued first.",
        "Chỉ hóa đơn đầu tiên được khấu trừ vì lập trước.",
      ),
    ],
  },
  {
    key: "refund-route",
    prompt: p(
      "Four consecutive quarters leave VND 320m of eligible uncredited VAT. Who can qualify under the 5% activity refund route, assuming other conditions are met?",
      "Sau bốn quý liên tục còn 320 triệu đồng thuế đầu vào đủ điều kiện chưa khấu trừ hết. Đơn vị nào có thể thuộc diện hoàn cho hoạt động chịu 5%, nếu đã đáp ứng các điều kiện khác?",
    ),
    right: [
      p(
        "A plant whose only sales are the qualifying 5% fertilizer it produces.",
        "Nhà máy chỉ bán phân bón do chính mình sản xuất, đủ điều kiện áp dụng 5%.",
      ),
    ],
    wrong: [
      p(
        "A wholesaler only reselling 5% fertilizer it purchased.",
        "Nhà bán buôn chỉ mua phân bón chịu 5% về bán lại.",
      ),
      p(
        "A business with only eligible 8% desk sales.",
        "Doanh nghiệp chỉ bán bàn làm việc đủ điều kiện 8%.",
      ),
      p(
        "A business with only non-taxable teaching turnover.",
        "Doanh nghiệp chỉ có doanh thu dạy học không chịu thuế.",
      ),
    ],
  },
];

export function vatLabQuestions(
  sessionId: string,
  keys: readonly string[],
): BankQuestion[] {
  if (!keys.includes("vat")) return [];
  const id = (key: string) =>
    createHash("sha256")
      .update(`${sessionId}:${poolKey}:clinic-v7:${key}`)
      .digest("hex")
      .slice(0, 32);
  const form = sessionId.endsWith("-midterm")
    ? 1
    : sessionId.endsWith("-final")
      ? 2
      : 0;
  const desks = 150 + 25 * form;
  const fullVat = 4 + 2 * form;
  const exports = 2_600 + 200 * form;
  const eligibleExport = form === 1 ? 340 : 350 + 20 * form;
  const project = 400 + 15 * form;
  const payable = 100 + 5 * form;
  const numeric: readonly [string, Text, number][] = [
    [
      "mixed-output",
      p(
        `In December 2026 a deduction-method business records separately priced supplies: eligible desks ${desks}, excluded steel 90, qualifying fertilizer 120, qualified exports 300 and non-taxable teaching 50. Figures are in million VND before VAT. What is total output VAT in million VND?`,
        `Tháng 12/2026, doanh nghiệp áp dụng phương pháp khấu trừ, hạch toán riêng doanh thu (triệu đồng chưa thuế): bàn gỗ được giảm ${desks}, thép không được giảm 90, phân bón đủ điều kiện 120, xuất khẩu đủ điều kiện 300, dạy học không chịu thuế 50. Tổng GTGT đầu ra bao nhiêu triệu đồng?`,
      ),
      desks * 0.08 + 90 * 0.1 + 120 * 0.05,
    ],
    [
      "deferred",
      p(
        `A taxable-use deferred purchase had a valid input deduction of ${fullVat} million VND before maturity. Only 25% of the gross amount has qualifying payment evidence at the contractual due date. What input VAT amount must be reversed in the due period, in million VND? Report the reduction as a positive number.`,
        `Khoản mua trả chậm dùng riêng cho hoạt động chịu thuế có ${fullVat} triệu đồng GTGT đã khấu trừ hợp lệ trước hạn. Đến hạn theo hợp đồng, chỉ 25% tổng giá thanh toán có chứng từ hợp lệ. Kỳ đến hạn phải điều chỉnh giảm bao nhiêu triệu tiền thuế GTGT đầu vào? Nhập số tiền giảm dưới dạng số dương.`,
      ),
      fullVat * 0.75,
    ],
    [
      "export-refund",
      p(
        `Over the refund period an exporter has ${exports} million VND of qualifying export turnover. Export input after tracing and allocating is ${eligibleExport} million VND, and net domestic VAT payable is 50 million. Assuming the other requirements are met, what is the maximum export refund in million VND?`,
        `Trong kỳ hoàn, doanh thu xuất khẩu đủ điều kiện là ${exports} triệu đồng. Thuế đầu vào của xuất khẩu sau hạch toán và phân bổ là ${eligibleExport} triệu, thuế nội địa còn phải nộp 50 triệu. Nếu đáp ứng các điều kiện khác, số hoàn xuất khẩu tối đa là bao nhiêu triệu đồng?`,
      ),
      eligibleExport - 50 >= 300
        ? Math.min(eligibleExport - 50, exports * 0.1)
        : 0,
    ],
    [
      "project-refund",
      p(
        `A qualifying new fixed-asset project has ${project} million VND of eligible input VAT. Ongoing operations have ${payable} million VAT payable to offset. The applicant has fully contributed registered capital, files on time and meets other conditions. What project refund, in million VND, passes the threshold?`,
        `Dự án mới hình thành tài sản cố định có ${project} triệu đồng thuế đầu vào đủ điều kiện. Hoạt động đang thực hiện còn phải nộp ${payable} triệu tiền GTGT để bù trừ. Đã góp đủ vốn điều lệ, nộp đúng hạn và đáp ứng các điều kiện khác. Số thuế dự án đủ ngưỡng để hoàn là bao nhiêu triệu đồng?`,
      ),
      project - payable,
    ],
  ];
  return [
    {
      id: id("reexport"),
      poolKey,
      kind: "TRUE_FALSE",
      difficulty: "EASY",
      prompt:
        "Article 29 treats imported materials used to make export products the same as finished goods imported then exported unchanged: both are excluded from the export VAT refund just because they were imported.",
      promptVi:
        "Theo Điều 29, nguyên liệu nhập khẩu để sản xuất hàng xuất được xử lý giống thành phẩm nhập rồi xuất nguyên trạng: cả hai bị loại khỏi diện hoàn GTGT chỉ vì có nguồn gốc nhập khẩu.",
      definition: { options: ["True", "False"], correct: [1] },
      definitionVi: { options: ["Đúng", "Sai"], correct: [1] },
    },
    ...cases.map(({ key, prompt, right, wrong }, i): BankQuestion => {
      const examPair = form > 0 && right.length === 2;
      const pair = (a: Text, b: Text) =>
        p(`${a[0]} ${b[0]}`, `${a[1]} ${b[1]}`);
      const tagged = examPair
        ? [
            { entry: pair(right[0]!, right[1]!), right: true },
            { entry: pair(right[0]!, wrong[0]!), right: false },
            { entry: pair(right[1]!, wrong[1]!), right: false },
            { entry: pair(wrong[0]!, wrong[1]!), right: false },
          ]
        : [
            ...right.map((entry) => ({ entry, right: true })),
            ...wrong.map((entry) => ({ entry, right: false })),
          ];
      const offset = (i + form + 1) % tagged.length;
      const options = [...tagged.slice(offset), ...tagged.slice(0, offset)];
      const correct = options.flatMap((option, j) => (option.right ? [j] : []));
      return {
        id: id(key),
        poolKey,
        kind:
          !examPair && right.length > 1 ? "MULTIPLE_CHOICE" : "SINGLE_CHOICE",
        difficulty: "MEDIUM",
        prompt: examPair
          ? prompt[0] + " Choose the option containing the correct pair."
          : prompt[0],
        promptVi: examPair
          ? prompt[1] + " Chọn phương án có cả hai ý đúng."
          : prompt[1],
        definition: { options: options.map(({ entry }) => entry[0]), correct },
        definitionVi: {
          options: options.map(({ entry }) => entry[1]),
          correct,
        },
      };
    }),
    ...numeric.map(([key, prompt, result]): BankQuestion => {
      const answer = Number(result.toFixed(2)).toString();
      const definition = {
        grading: "exact" as const,
        accepted: [...new Set([answer, answer.replace(".", ",")])],
      };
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
