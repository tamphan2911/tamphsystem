import { createHash } from "node:crypto";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p, taxCourseId, type Text } from "./sources";

const poolKey = `${taxCourseId}-excise`;
const choices = [
  {
    difficulty: "MEDIUM",
    prompt: p(
      "A brewery transfers ownership of one beer shipment on 30 December 2026 and is paid in January. A second sale transfers on 4 January 2027. Which rates apply to the two shipments?",
      "Cơ sở bia chuyển quyền sở hữu lô thứ nhất ngày 30/12/2026, thu tiền tháng 1. Lô thứ hai chuyển quyền ngày 04/01/2027. Áp mức nào cho hai lô?",
    ),
    right: [p("65% then 70%.", "65% rồi 70%.")],
    wrong: [
      p(
        "70% for both because both are paid in January.",
        "70% cho cả hai vì cùng thu tiền tháng 1.",
      ),
      p(
        "65% for both because only production date matters.",
        "65% cho cả hai vì chỉ xét ngày sản xuất.",
      ),
      p("70% then 65%.", "70% rồi 65%."),
    ],
  },
  {
    difficulty: "MEDIUM",
    prompt: p(
      "For a December 2026 import of in-scope goods, which two statements about the SCT base and import VAT are correct?",
      "Với hàng nhập tháng 12/2026 thuộc diện chịu thuế, chọn hai nhận định đúng về giá tính TTĐB và GTGT nhập khẩu.",
    ),
    right: [
      p(
        "Include verified additional import duty actually due in the SCT base.",
        "Cộng thuế nhập khẩu bổ sung thực tế phải nộp vào giá tính TTĐB.",
      ),
      p(
        "Include import SCT in the import VAT base under the VAT rule.",
        "Đưa TTĐB khâu nhập vào giá tính GTGT nhập khẩu theo luật GTGT.",
      ),
    ],
    wrong: [
      p(
        "Add import duty that was legally waived.",
        "Cộng cả thuế nhập khẩu được miễn.",
      ),
      p(
        "Divide the accepted customs value by 1 plus the SCT rate to determine the import base.",
        "Chia trị giá hải quan cho 1 cộng thuế suất TTĐB để tính giá khâu nhập.",
      ),
    ],
  },
  {
    difficulty: "MEDIUM",
    prompt: p(
      "A golf facility earns separately recorded fees for golf and on-course caddies, plus unrelated hotel room receipts. Which amounts belong to the golf SCT base?",
      "Cơ sở gôn theo dõi riêng phí chơi gôn, phí người hỗ trợ trên sân và tiền phòng khách sạn không liên quan. Khoản nào vào giá tính TTĐB của gôn?",
    ),
    right: [
      p(
        "Golf fees and the on-course caddy fees, not the separately recorded hotel receipts.",
        "Phí chơi gôn và phí người hỗ trợ trên sân, không gồm tiền phòng khách sạn tách riêng.",
      ),
    ],
    wrong: [
      p("Golf fees only.", "Chỉ phí chơi gôn."),
      p(
        "Hotel and caddy receipts only.",
        "Chỉ tiền khách sạn và phí người hỗ trợ.",
      ),
      p(
        "All three because one company earns them.",
        "Cả ba vì cùng một doanh nghiệp thu.",
      ),
    ],
  },
  {
    difficulty: "MEDIUM",
    prompt: p(
      "Which two claims about production input SCT have documentary and quantity support under the ordinary rules?",
      "Hai khoản xử lý TTĐB nguyên liệu nào có căn cứ chứng từ và số lượng theo quy tắc thông thường?",
    ),
    right: [
      p(
        "A deduction on taxed material traced to taxable output sold domestically, within the norm and with complete evidence.",
        "Khấu trừ nguyên liệu đã nộp thuế, truy được tới hàng chịu thuế đã bán nội địa, trong định mức và đủ chứng từ.",
      ),
      p(
        "A claim to refund SCT paid on qualifying imported material traced to goods actually exported abroad.",
        "Đề nghị hoàn TTĐB đã nộp của nguyên liệu nhập khẩu đủ điều kiện, truy được tới hàng thực xuất ra nước ngoài.",
      ),
    ],
    wrong: [
      p(
        "A refund for future exports based solely on dispatch to the warehouse.",
        "Hoàn cho hàng dự kiến xuất chỉ vì đã giao tới kho.",
      ),
      p(
        "Both an export refund and a domestic deduction on the same material.",
        "Vừa hoàn do thực xuất vừa khấu trừ nội địa cho cùng lượng nguyên liệu.",
      ),
    ],
  },
  {
    difficulty: "HARD",
    prompt: p(
      "An importer can document 42 million VND of paid border SCT tied to goods actually resold. Gross domestic SCT on those goods is 35 million. What should it record on the domestic SCT calculation?",
      "Nhà nhập khẩu chứng minh 42 triệu đồng TTĐB khâu nhập gắn với hàng thực bán lại. TTĐB trước khấu trừ ở khâu bán là 35 triệu. Ghi thế nào trên bảng TTĐB nội địa?",
    ),
    right: [
      p(
        "Deduct 35, pay zero on those sales, and do not claim an automatic refund of 7.",
        "Khấu trừ 35, không nộp thêm cho số hàng đã bán, không tự xin hoàn 7.",
      ),
    ],
    wrong: [
      p(
        "Deduct 42 and reduce SCT on unrelated taxable services by 7.",
        "Khấu trừ 42 và dùng 7 bù TTĐB của dịch vụ khác.",
      ),
      p(
        "Ignore the import payment and pay 35.",
        "Bỏ qua thuế khâu nhập và nộp 35.",
      ),
      p(
        "Deduct 35 and treat the 7 as a VAT credit.",
        "Khấu trừ 35 và ghi 7 là GTGT đầu vào.",
      ),
    ],
  },
  {
    difficulty: "HARD",
    prompt: p(
      "An exporter buys beer from a domestic manufacturer for export. It actually exports 50 cases with complete evidence, but sells another 16 locally. Who assesses SCT on the diverted quantity?",
      "Đơn vị xuất khẩu mua bia từ cơ sở sản xuất trong nước để xuất. Đã thực xuất 50 két đủ hồ sơ nhưng bán 16 két trong nước. Ai xác định TTĐB đối với phần chuyển tiêu thụ?",
    ),
    right: [
      p(
        "The exporter for the 16 locally sold cases.",
        "Đơn vị xuất khẩu đối với 16 két bán nội địa.",
      ),
    ],
    wrong: [
      p("The exporter for all 66 cases.", "Đơn vị xuất khẩu cho cả 66 két."),
      p(
        "The local retailer for the 50 exported cases.",
        "Bên bán lẻ trong nước cho 50 két đã xuất.",
      ),
      p(
        "Neither party because the original order was for export.",
        "Không bên nào vì đơn hàng ban đầu để xuất khẩu.",
      ),
    ],
  },
] as const;

export function exciseLabQuestions(
  sessionId: string,
  keys: readonly string[],
): BankQuestion[] {
  if (!keys.includes("excise")) return [];
  const id = (suffix: string) =>
    createHash("sha256")
      .update(`${sessionId}:${poolKey}:clinic-v6:${suffix}`)
      .digest("hex")
      .slice(0, 32);
  const form = sessionId.endsWith("-midterm")
    ? 1
    : sessionId.endsWith("-final")
      ? 2
      : 0;
  const beforeTax = (4 + form) * 50;
  const purchased = (4 + form) * 100;
  const grossReceipts = (4 + form) * 67.5;
  const sold = 200 + form * 50;
  const units = 1000 + 200 * form;
  const amount = 50 + form * 10;
  const numeric: readonly [Text, number][] = [
    [
      p(
        `In December 2026 the customs value of beer is ${beforeTax} million VND. Ordinary duty due is 10 million after a 5 million reduction; additional import duty due is 20 million. SCT is 65%. What is the SCT at import, in million VND?`,
        `Tháng 12/2026, trị giá hải quan của bia là ${beforeTax} triệu đồng. Thuế nhập khẩu phải nộp 10 triệu sau giảm 5 triệu; thuế nhập khẩu bổ sung phải nộp 20 triệu. TTĐB 65%. TTĐB khâu nhập bao nhiêu triệu đồng?`,
      ),
      (beforeTax + 30) * 0.65,
    ],
    [
      p(
        `In December 2026 a producer imports ${purchased} uniform L with paid SCT of ${purchased / 10} million VND. It sells ${sold} qualifying finished units of 15% ABV liquor; receipts are ${grossReceipts} million before VAT including SCT at 35%. Each sold unit uses 1.2 L; the deduction limit is 1 L/unit. Other inputs and evidence issues are absent. What is net SCT payable in million VND?`,
        `Tháng 12/2026, cơ sở nhập ${purchased} lít đồng nhất, đã nộp ${purchased / 10} triệu đồng TTĐB. Bán ${sold} sản phẩm rượu 15 độ chịu thuế; thu ${String(grossReceipts).replace(".", ",")} triệu chưa GTGT đã gồm TTĐB 35%. Mỗi sản phẩm đã bán dùng 1,2 lít, giới hạn khấu trừ 1 lít/sản phẩm. Không có đầu vào hay vướng mắc chứng từ khác. Còn phải nộp bao nhiêu triệu đồng TTĐB?`,
      ),
      (grossReceipts / 1.35) * 0.35 - sold * 0.1,
    ],
    [
      p(
        `SCT of ${amount} million VND was paid evenly on ${units} imported units. Of that lot, ${units * 0.4} were used for actual qualifying exports and ${units * 0.2} for taxable domestic sales. The rest is in stock. All documentary conditions are met. What amount can be claimed as an export refund (million VND)?`,
        `Đã nộp ${amount} triệu đồng TTĐB, phân bổ đều cho ${units} đơn vị nguyên liệu nhập. Trong lô này, ${units * 0.4} dùng cho hàng thực xuất đủ điều kiện, ${units * 0.2} cho hàng chịu thuế đã bán nội địa; phần còn lại tồn kho. Chứng từ đầy đủ. Số đề nghị hoàn do thực xuất là bao nhiêu triệu đồng?`,
      ),
      amount * 0.4,
    ],
  ];
  return [
    {
      id: id("gasoline"),
      poolKey,
      kind: "TRUE_FALSE",
      difficulty: "EASY",
      prompt:
        "For a covered gasoline sale on 14 December 2026, the 0% SCT result under the temporary resolution means the gasoline has been removed from the SCT law's list.",
      promptVi:
        "Với giao dịch bán xăng thuộc diện áp dụng ngày 14/12/2026, mức TTĐB tạm thời 0% có nghĩa xăng đã bị loại khỏi danh mục của luật.",
      definition: { options: ["True", "False"], correct: [1] },
      definitionVi: { options: ["Đúng", "Sai"], correct: [1] },
    },
    ...choices.map(({ prompt, right, wrong, difficulty }, i): BankQuestion => {
      const tagged = [
        ...right.map((entry) => ({ entry, correct: true })),
        ...wrong.map((entry) => ({ entry, correct: false })),
      ];
      const offset = (i + form + 1) % tagged.length;
      const options = [...tagged.slice(offset), ...tagged.slice(0, offset)];
      const correct = options.flatMap((item, j) => (item.correct ? [j] : []));
      return {
        id: id(`choice-${i}`),
        poolKey,
        difficulty,
        kind: right.length === 1 ? "SINGLE_CHOICE" : "MULTIPLE_CHOICE",
        prompt: prompt[0],
        promptVi: prompt[1],
        definition: { options: options.map(({ entry }) => entry[0]), correct },
        definitionVi: {
          options: options.map(({ entry }) => entry[1]),
          correct,
        },
      };
    }),
    ...numeric.map(([prompt, result], i): BankQuestion => {
      const answer = Number(result.toFixed(2)).toString();
      const key = {
        grading: "exact" as const,
        accepted: [...new Set([answer, answer.replace(".", ",")])],
      };
      return {
        id: id(`number-${i}`),
        poolKey,
        kind: "SHORT_ANSWER",
        difficulty: "HARD",
        prompt: prompt[0] + " Enter only the number.",
        promptVi: prompt[1] + " Chỉ nhập số.",
        definition: key,
        definitionVi: key,
      };
    }),
  ];
}
