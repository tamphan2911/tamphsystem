import { createHash } from "node:crypto";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p, taxCourseId, type Text } from "./sources";

type Item = readonly [Text, Text, Text, Text, Text];
const cases: Record<string, readonly Item[]> = {
  foundations: [
    [
      p(
        "Sellers remit a specific tax of 12 per unit. The buyer price moves from 100 to 105. Who bears the tax per unit?",
        "Người bán nộp thuế tuyệt đối 12 trên mỗi đơn vị. Giá người mua trả tăng từ 100 lên 105. Mỗi bên chịu bao nhiêu trên một đơn vị?",
      ),
      p("Buyer 5; seller 7.", "Người mua 5; người bán 7."),
      p("Buyer 12; seller 0.", "Người mua 12; người bán 0."),
      p("Buyer 7; seller 5.", "Người mua 7; người bán 5."),
      p("Buyer 0; seller 12.", "Người mua 0; người bán 12."),
    ],
    [
      p(
        "The same product is sold for 60, then 100 before tax. At an illustrative 10% in both stages and full input credit, how does total credit-method VAT compare with turnover tax on each sale?",
        "Cùng một sản phẩm bán ở hai khâu với giá chưa thuế 60 rồi 100. Cùng giả định 10% và được khấu trừ đầu vào đầy đủ, tổng GTGT khấu trừ khác thuế doanh thu ở mỗi khâu thế nào?",
      ),
      p("VAT 10; turnover tax 16.", "GTGT 10; thuế doanh thu 16."),
      p("VAT 16; turnover tax 10.", "GTGT 16; thuế doanh thu 10."),
      p("Both 16.", "Cả hai bằng 16."),
      p("Both 10.", "Cả hai bằng 10."),
    ],
  ],
  customs: [
    [
      p(
        "An exercise tariff is 4% of a customs value of 250 million VND plus 3,000 VND per kg. The taxable weight is 2 tonnes. What is the compound duty?",
        "Biểu giả định quy định 4% trên trị giá hải quan 250 triệu đồng cộng 3.000 đồng/kg. Khối lượng tính thuế là 2 tấn. Thuế hỗn hợp là bao nhiêu?",
      ),
      p("16 million VND.", "16 triệu đồng."),
      p("10 million VND.", "10 triệu đồng."),
      p("6 million VND.", "6 triệu đồng."),
      p("10.006 million VND.", "10,006 triệu đồng."),
    ],
    [
      p(
        "Two records cover the same product: a qualifying transit shipment and a domestic release with a confirmed zero tariff. What is the distinction?",
        "Hai hồ sơ cùng mặt hàng: lô đi quá cảnh đủ điều kiện và lô đưa vào nội địa có thuế suất đã xác nhận là 0%. Khác nhau ở đâu?",
      ),
      p(
        "Transit is outside scope; domestic release is within scope but the tariff is zero.",
        "Hàng quá cảnh ngoài phạm vi; hàng vào nội địa thuộc phạm vi nhưng có thuế suất 0%.",
      ),
      p("Both are outside scope.", "Cả hai ngoài phạm vi."),
      p(
        "Both have zero tariffs on taxable imports.",
        "Cả hai là hàng nhập chịu thuế với thuế suất 0%.",
      ),
      p(
        "Both require an export-production exemption.",
        "Cả hai phải làm hồ sơ miễn thuế sản xuất xuất khẩu.",
      ),
    ],
  ],
  excise: [
    [
      p(
        "In December 2026 ordinary Vietnamese beer is sold for 33 million VND before VAT, already including SCT at 65%. No other component affects the base. What is gross SCT?",
        "Tháng 12/2026, bia thông thường bán với giá chưa GTGT 33 triệu đồng, đã gồm TTĐB theo mức 65%. Không có thành phần nào khác ảnh hưởng giá tính thuế. TTĐB trước khấu trừ là bao nhiêu?",
      ),
      p("13 million VND.", "13 triệu đồng."),
      p("21.45 million VND.", "21,45 triệu đồng."),
      p("20 million VND.", "20 triệu đồng."),
      p("33 million VND.", "33 triệu đồng."),
    ],
    [
      p(
        "An export trader buys three lots for export, actually exports two with evidence and diverts one for domestic sale. Who should assess SCT on the diverted lot?",
        "Doanh nghiệp thương mại mua ba lô để xuất khẩu, có đủ hồ sơ thực xuất hai lô và chuyển một lô bán trong nước. Ai xác định nghĩa vụ TTĐB đối với lô chuyển tiêu thụ?",
      ),
      p(
        "The export trader that diverted the lot.",
        "Doanh nghiệp mua để xuất khẩu rồi chuyển lô vào tiêu thụ nội địa.",
      ),
      p(
        "The overseas buyer of the other two lots.",
        "Khách nước ngoài mua hai lô còn lại.",
      ),
      p(
        "The warehouse solely because it stores the items.",
        "Đơn vị kho chỉ vì đang giữ hàng.",
      ),
      p(
        "No one because the initial contract said export.",
        "Không ai vì hợp đồng ban đầu ghi xuất khẩu.",
      ),
    ],
  ],
  vat: [
    [
      p(
        "A December 2026 manufacturer has zero-rated exports and 280 million VND of eligible export input VAT still uncredited after offset. No other refund route applies. What is the treatment?",
        "Tháng 12/2026, cơ sở sản xuất xuất khẩu đủ điều kiện 0%, còn 280 triệu đồng GTGT đầu vào xuất khẩu đủ điều kiện chưa khấu trừ sau bù trừ. Không có căn cứ hoàn nào khác. Xử lý thế nào?",
      ),
      p(
        "Keep the valid credit for carry-forward; no export refund at that balance.",
        "Chuyển số đủ điều kiện sang kỳ sau; số dư này chưa đạt ngưỡng hoàn xuất khẩu.",
      ),
      p(
        "Refund the entire amount immediately because output is zero.",
        "Hoàn toàn bộ ngay vì đầu ra bằng 0.",
      ),
      p(
        "Remove the input from the ledger permanently.",
        "Loại vĩnh viễn số thuế này khỏi sổ khấu trừ.",
      ),
      p(
        "Charge 8% output tax on the exports to recover the credit.",
        "Tính đầu ra 8% trên hàng xuất khẩu để thu lại đầu vào.",
      ),
    ],
    [
      p(
        "Which distinction matters for a credit-method supplier with documented zero-rated goods exports and separately identified non-taxable teaching?",
        "Khác biệt nào quan trọng với cơ sở khấu trừ có hàng xuất khẩu đủ mức 0% và hoạt động dạy học không chịu thuế được xác định riêng?",
      ),
      p(
        "Eligible export inputs may be credited; inputs solely for qualifying non-taxable teaching generally cannot.",
        "Đầu vào xuất khẩu đủ điều kiện có thể khấu trừ; đầu vào dùng riêng cho dạy học không chịu thuế thường không được khấu trừ.",
      ),
      p(
        "Neither activity can support any input credit because both have zero output tax.",
        "Không hoạt động nào được khấu trừ đầu vào vì đều không có thuế đầu ra.",
      ),
      p(
        "Both necessarily receive immediate refunds.",
        "Cả hai đều được hoàn ngay.",
      ),
      p(
        "Teaching inputs always offset VAT on exports.",
        "Đầu vào dạy học luôn dùng để bù thuế GTGT hàng xuất khẩu.",
      ),
    ],
  ],
  cit: [
    [
      p(
        "A business has an eligible unused ordinary loss of 70 million VND from 2021 and 60 million of adjusted ordinary income in 2026 before that loss. How much of this loss is still valid in 2027?",
        "Doanh nghiệp còn 70 triệu đồng lỗ thông thường đủ điều kiện từ năm 2021 và có 60 triệu thu nhập đã điều chỉnh trước chuyển lỗ năm 2026. Bao nhiêu trong khoản lỗ này còn được chuyển sang 2027?",
      ),
      p(
        "Zero; 10 million remains after offset but expires.",
        "Bằng 0; còn 10 triệu sau khi bù trừ nhưng đã hết hạn.",
      ),
      p(
        "10 million; the five years exclude the last year with income.",
        "10 triệu; năm có thu nhập cuối cùng không tính vào năm năm.",
      ),
      p(
        "60 million; only the offset survives.",
        "60 triệu; chỉ phần đã bù trừ được chuyển tiếp.",
      ),
      p(
        "70 million; the window begins with the first profitable year.",
        "70 triệu; thời hạn chỉ bắt đầu từ năm đầu tiên có lãi.",
      ),
    ],
    [
      p(
        "An eligible independent firm qualifies for the 17% CIT rate. Book profit is 500 million VND, including 60 million of verified exempt dividends and already deducting a 10 million non-deductible fine. No other adjustments or tax relief apply. What is the tax?",
        "Doanh nghiệp độc lập đủ điều kiện áp thuế TNDN 17%. Lợi nhuận kế toán 500 triệu đồng, gồm 60 triệu cổ tức được miễn đã xác minh và đã trừ 10 triệu tiền phạt không được trừ. Không có điều chỉnh hoặc giảm thuế khác. Thuế là bao nhiêu?",
      ),
      p("76.5 million VND.", "76,5 triệu đồng."),
      p("85 million VND.", "85 triệu đồng."),
      p("74.8 million VND.", "74,8 triệu đồng."),
      p("73.1 million VND.", "73,1 triệu đồng."),
    ],
  ],
  pit: [
    [
      p(
        "A confirmed nonresident has 200 million VND taxable wages attributable to work in Vietnam in December 2026. Payment comes from abroad; no treaty relief applies. What is Vietnam wage PIT?",
        "Một cá nhân không cư trú có 200 triệu đồng tiền lương chịu thuế cho công việc tại Việt Nam tháng 12/2026; tiền trả từ nước ngoài, không có ưu đãi hiệp định. TNCN Việt Nam trên lương là bao nhiêu?",
      ),
      p("40 million VND.", "40 triệu đồng."),
      p("Zero because payment is offshore.", "Bằng 0 vì trả từ nước ngoài."),
      p("30 million VND.", "30 triệu đồng."),
      p("10 million VND.", "10 triệu đồng."),
    ],
    [
      p(
        "A resident receives 20 million VND of taxable cash dividends and 12 million of qualifying exempt bank deposit interest. What is PIT on these receipts?",
        "Cá nhân cư trú nhận 20 triệu đồng cổ tức bằng tiền chịu thuế và 12 triệu lãi tiền gửi ngân hàng được miễn. TNCN trên hai khoản là bao nhiêu?",
      ),
      p("1 million VND.", "1 triệu đồng."),
      p("1.6 million VND.", "1,6 triệu đồng."),
      p("0.6 million VND.", "0,6 triệu đồng."),
      p("Zero on both receipts.", "Cả hai khoản đều không nộp thuế."),
    ],
  ],
};

export function taxDepthQuestions(
  sessionId: string,
  keys: readonly string[],
): BankQuestion[] {
  return keys.flatMap((key) =>
    (cases[key] ?? []).map(([prompt, answer, ...wrong], index) => {
      const poolKey = `${taxCourseId}-${key}`;
      const id = createHash("sha256")
        .update(`${sessionId}:${poolKey}:depth-v4:${index}`)
        .digest("hex")
        .slice(0, 32);
      const correct = Number.parseInt(id[0]!, 16) % 4;
      const options = [...wrong];
      options.splice(correct, 0, answer);
      return {
        id,
        poolKey,
        kind: "SINGLE_CHOICE",
        difficulty: "MEDIUM",
        prompt: prompt[0],
        promptVi: prompt[1],
        definition: {
          options: options.map((option) => option[0]),
          correct: [correct],
        },
        definitionVi: {
          options: options.map((option) => option[1]),
          correct: [correct],
        },
      };
    }),
  );
}
