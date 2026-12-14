import { createHash } from "node:crypto";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p, taxCourseId, type Text } from "./sources";

const poolKey = `${taxCourseId}-cit`;
type Choice = readonly [
  key: string,
  prompt: Text,
  correct: Text,
  ...wrong: Text[],
];

export function citLabQuestions(
  sessionId: string,
  keys: readonly string[],
): BankQuestion[] {
  if (!keys.includes("cit")) return [];
  const form = sessionId.endsWith("-midterm")
    ? 1
    : sessionId.endsWith("-final")
      ? 2
      : 0;
  const id = (key: string) =>
    createHash("sha256")
      .update(`${sessionId}:${poolKey}:clinic-v8:${key}`)
      .digest("hex")
      .slice(0, 32);
  const firstRevenue = 2025 + form;
  const lastRate = firstRevenue + 14;
  const firstHoliday = firstRevenue + 3;
  const choices: Choice[] = [
    [
      "cutoff",
      p(
        "A wholesaler using the VAT deduction method transfers goods in December 2026. The buyer pays in January. What is the ordinary CIT revenue treatment?",
        "Doanh nghiệp bán buôn tính GTGT theo phương pháp khấu trừ chuyển quyền đối với hàng hóa vào tháng 12/2026. Bên mua trả tiền tháng 1. Xác định doanh thu tính TNDN thông thường thế nào?",
      ),
      p(
        "Recognize the pre-VAT sale in the tax year of transfer.",
        "Ghi nhận giá bán chưa GTGT vào năm tính thuế có chuyển quyền.",
      ),
      p(
        "Recognize the VAT-inclusive sale in the year cash arrives.",
        "Ghi nhận giá đã gồm GTGT vào năm nhận tiền.",
      ),
      p(
        "Recognize half in each tax year because collection is later.",
        "Chia đôi doanh thu cho hai năm vì thu tiền sau.",
      ),
      p(
        "Exclude the sale unless the buyer pays in the same tax year.",
        "Không tính doanh thu nếu khách không trả tiền trong cùng năm.",
      ),
    ],
    [
      "cash-period",
      p(
        "A company in 2026 properly deducted an accepted, adequately documented but unpaid repair bill greater than VND 5m. It paid in cash in 2027 without an exception. In which period does it reverse the CIT expense?",
        "Năm 2026, doanh nghiệp đã tính vào chi phí được trừ khoản sửa chữa trên 5 triệu, đã nghiệm thu, đủ chứng từ nhưng chưa thanh toán. Năm 2027 trả bằng tiền mặt, không có ngoại lệ. Điều chỉnh giảm chi phí được trừ vào kỳ nào?",
      ),
      p(
        "The 2027 period when the cash payment is made.",
        "Kỳ 2027, khi thực tế thanh toán bằng tiền mặt.",
      ),
      p(
        "Never, because the repair has an invoice.",
        "Không điều chỉnh vì đã có hóa đơn sửa chữa.",
      ),
      p(
        "Always the 2026 period of first recognition.",
        "Luôn điều chỉnh vào kỳ 2026, thời điểm ghi nhận lần đầu.",
      ),
      p(
        "The year in which a VAT credit was first available, regardless of cash payment.",
        "Kỳ đầu đủ điều kiện khấu trừ GTGT, không xét lúc trả tiền mặt.",
      ),
    ],
    [
      "holiday-clock",
      p(
        `An eligible new project first earns revenue in ${firstRevenue}, has no income subject to tax in its first three revenue years and first earns such income in ${firstRevenue + 4}. Assume the standard 15-year preferential rate and full four-year holiday apply, no short-year election and unchanged rules. Which dates are correct?`,
        `Dự án mới đủ điều kiện có doanh thu lần đầu năm ${firstRevenue}, ba năm đầu có doanh thu đều chưa có thu nhập chịu thuế, đến ${firstRevenue + 4} mới có. Giả định áp mức ưu đãi 15 năm và miễn đủ bốn năm, không dời mốc kỳ ngắn và quy định không đổi. Cặp mốc nào đúng?`,
      ),
      p(
        `The preferential rate ends in ${lastRate}; the holiday starts in ${firstHoliday}.`,
        `Thuế suất ưu đãi kết thúc năm ${lastRate}; bắt đầu miễn từ ${firstHoliday}.`,
      ),
      p(
        `The preferential rate ends in ${lastRate + 1}; the holiday starts in ${firstRevenue + 4}.`,
        `Thuế suất ưu đãi kết thúc năm ${lastRate + 1}; bắt đầu miễn từ ${firstRevenue + 4}.`,
      ),
      p(
        `The preferential rate ends in ${lastRate}; the holiday starts in ${firstRevenue}.`,
        `Thuế suất ưu đãi kết thúc năm ${lastRate}; bắt đầu miễn từ ${firstRevenue}.`,
      ),
      p(
        `Both durations start in ${firstRevenue + 4}.`,
        `Cả hai thời hạn bắt đầu từ ${firstRevenue + 4}.`,
      ),
    ],
    [
      "method-versus-relief",
      p(
        "An established company conflates the two VND 10bn thresholds in Law 33/2026 and Decree 398/2026. Which distinction is correct?",
        "Doanh nghiệp đang hoạt động nhầm hai ngưỡng 10 tỷ đồng của Luật 33/2026 và Nghị định 398/2026. Phân biệt thế nào cho đúng?",
      ),
      p(
        "The change under Law 33 concerns the method from the 2027 tax period; Decree 398 checks actual revenue of the relevant 2026 or 2027 year for a 30% reduction of CIT payable.",
        "Luật 33 liên quan đến phương pháp từ kỳ 2027; Nghị định 398 xét doanh thu thực tế năm 2026 hoặc 2027 tương ứng để giảm 30% số TNDN phải nộp.",
      ),
      p(
        "Both automatically increase the 15% rate threshold to VND 10bn for 2026.",
        "Cả hai tự tăng ngưỡng áp 15% lên 10 tỷ từ năm 2026.",
      ),
      p(
        "Both use only previous-year revenue to reduce the current year's statutory rate by 30 percentage points.",
        "Cả hai chỉ dùng doanh thu năm trước để giảm thuế suất năm nay 30 điểm phần trăm.",
      ),
      p(
        "Both exempt all income permanently once the company is under VND 10bn.",
        "Cả hai miễn vĩnh viễn mọi khoản thu nhập khi doanh nghiệp dưới 10 tỷ.",
      ),
    ],
    [
      "restricted-loss",
      p(
        "An enterprise has an unexpired tax loss from a mining exploitation project transfer and ordinary trading profit this year, but no qualifying income from the restricted activity. How should the loss appear on the return?",
        "Doanh nghiệp có lỗ còn hạn từ chuyển nhượng dự án khai thác khoáng sản, năm nay có lãi thương mại thông thường nhưng không có thu nhập phù hợp từ hoạt động thuộc nhóm theo dõi riêng. Xử lý khoản lỗ thế nào?",
      ),
      p(
        "Track it separately for qualifying income of that activity; do not offset ordinary profit.",
        "Theo dõi riêng để chuyển vào thu nhập phù hợp của hoạt động đó; không trừ vào lãi thông thường.",
      ),
      p(
        "Deduct it from ordinary profit because its age is under five years.",
        "Trừ vào lợi nhuận thông thường vì chưa quá năm năm.",
      ),
      p(
        "Move it to a new loss year this year to restart the time limit.",
        "Ghi lại thành lỗ phát sinh năm nay để tính lại thời hạn.",
      ),
      p(
        "Erase it immediately even if its original period is still open.",
        "Xóa ngay dù vẫn còn thời hạn chuyển lỗ.",
      ),
    ],
  ];
  const draft = 480 + 50 * form;
  const exempt = 60 + 10 * form;
  const ordinary = 400 + 100 * form;
  const currentRevenue = [9.7, 10.3, 10][form]!;
  const prepays = 30 + 10 * form;
  const older = 90 + form * 10;
  const following = 140 + 10 * form;
  const projectBase = 600 + 100 * form;
  const unrelieved = 100 + 10 * form;
  const numeric: readonly [key: string, prompt: Text, answer: number][] = [
    [
      "profit-bridge",
      p(
        `Draft 2026 profit is ${draft} million VND and already includes a qualifying exempt domestic distribution of ${exempt} and bank interest of 15. An administrative fine of 12 is in booked expenses. An omitted December transfer adds taxable revenue of 65 and allowable cost of 35. A verified loss of 40 can be carried into the period. What is taxable income in million VND?`,
        `Lợi nhuận dự thảo năm 2026 là ${draft} triệu đồng, đã gồm ${exempt} lợi nhuận được chia trong nước đủ điều kiện miễn và 15 lãi ngân hàng. Chi phí đã ghi có 12 tiền phạt hành chính. Giao dịch chuyển quyền tháng 12 bị bỏ sót có doanh thu tính thuế 65 và giá vốn được trừ 35. Lỗ được chuyển vào kỳ là 40. Thu nhập tính thuế là bao nhiêu triệu đồng?`,
      ),
      draft - exempt + 12 + 65 - 35 - 40,
    ],
    [
      "rate-and-relief",
      p(
        `An independent company qualifies for the applicable revenue-based CIT rate. Prior-period revenue is VND 5bn and actual revenue for 2026, including dependent units, is ${currentRevenue}bn. Ordinary taxable income is ${ordinary} million VND. No split-entity restriction, no other incentives; ${prepays} million was prepaid. How much CIT remains due (million VND)?`,
        `Doanh nghiệp độc lập đủ điều kiện áp thuế suất theo doanh thu. Doanh thu kỳ trước 5 tỷ đồng, doanh thu thực tế 2026 kể cả đơn vị phụ thuộc ${String(currentRevenue).replace(".", ",")} tỷ. Thu nhập tính thuế thông thường ${ordinary} triệu đồng. Không thuộc ngoại lệ chia tách, không có ưu đãi khác, đã tạm nộp ${prepays} triệu. TNDN còn nộp bao nhiêu triệu đồng?`,
      ),
      ordinary * 0.17 * (currentRevenue <= 10 ? 0.7 : 1) - prepays,
    ],
    [
      "expiry",
      p(
        `Opening 2026 ordinary losses are ${older} million VND from 2021 and 75 from 2024. Use the oldest eligible loss first. Ordinary income before loss relief is 50 in 2026, zero in 2027 and ${following} in 2028. No new or restricted losses. What is 2028 taxable income in million VND?`,
        `Đầu 2026 còn lỗ thông thường ${older} triệu đồng từ 2021 và 75 từ 2024. Dùng khoản còn hạn cũ nhất trước. Thu nhập thông thường trước chuyển lỗ là 50 năm 2026, bằng 0 năm 2027 và ${following} năm 2028. Không phát sinh lỗ mới hay lỗ bị giới hạn. Thu nhập tính thuế năm 2028 là bao nhiêu triệu đồng?`,
      ),
      following - 75,
    ],
    [
      "incentive-order",
      p(
        `A company qualifies for the 2026 temporary 30% CIT reduction. A verified project has ${projectBase} million VND of taxable income in its 10% rate and 50%-off period. Other activities have already calculated CIT of ${unrelieved} million before the temporary reduction. What is combined tax after both incentives and before prepayments, in million VND?`,
        `Doanh nghiệp đủ điều kiện giảm 30% TNDN năm 2026. Dự án đủ điều kiện có ${projectBase} triệu đồng thu nhập tính thuế, đang áp 10% và giảm 50% số thuế dự án. Hoạt động khác đã tính được ${unrelieved} triệu tiền TNDN trước giảm tạm thời. Tổng thuế sau cả hai khoản giảm, trước tạm nộp, là bao nhiêu triệu đồng?`,
      ),
      (projectBase * 0.1 * 0.5 + unrelieved) * 0.7,
    ],
  ];
  return [
    {
      id: id("never-restarts"),
      poolKey,
      kind: "TRUE_FALSE",
      difficulty: "EASY",
      prompt:
        "A zero-income year within the five-year CIT loss carryforward window pauses the clock until profitable operations resume.",
      promptVi:
        "Năm không có thu nhập trong thời hạn chuyển lỗ TNDN năm năm làm thời hạn tạm dừng đến khi doanh nghiệp có lãi trở lại.",
      definition: { options: ["True", "False"], correct: [1] },
      definitionVi: { options: ["Đúng", "Sai"], correct: [1] },
    },
    ...choices.map(([key, question, correct, ...wrong], i): BankQuestion => {
      const ordered = [correct, ...wrong];
      const offset = (form + i + 1) % ordered.length;
      const options = [...ordered.slice(offset), ...ordered.slice(0, offset)];
      const answer = [options.indexOf(correct)];
      return {
        id: id(key),
        poolKey,
        kind: "SINGLE_CHOICE",
        difficulty: "MEDIUM",
        prompt: question[0],
        promptVi: question[1],
        definition: { options: options.map(([en]) => en), correct: answer },
        definitionVi: { options: options.map(([, vi]) => vi), correct: answer },
      };
    }),
    ...numeric.map(([key, prompt, result]): BankQuestion => {
      // Accept both locale separators and harmless trailing decimal zeroes.
      const exact = Number(result.toFixed(3));
      const forms = [
        ...new Set([
          String(exact),
          exact.toFixed(1),
          exact.toFixed(2),
          exact.toFixed(3),
        ]),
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
