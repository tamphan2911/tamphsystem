import { crowdLesson, t } from "./model";

export const lendingSource =
  "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_4";

export const readingLendingCash = crowdLesson({
  key: "trace-borrower-and-lender-cash-on-the-same-loan",
  title: t(
    "Trace who pays and receives cash on the same loan",
    "Theo dõi hai bên thu, chi gì trên cùng khoản vay",
  ),
  concept: t(
    "The loan balance on a contract is not always the amount the borrower can spend. A withheld origination fee reduces cash received. A servicing fee reduces the lender's receipts. The advertised coupon still describes interest on principal, not either party's net return or cost.",
    "Số tiền ghi trên hợp đồng vay không nhất thiết là số bên vay có thể chi. Phí cấp khoản vay bị trừ trước làm giảm tiền thực nhận. Phí quản lý khoản vay làm giảm tiền bên cho vay thu được. Lãi suất công bố vẫn là lãi tính trên gốc, không phải chi phí hay tỷ suất ròng của mỗi bên.",
  ),
  method: t(
    "Foundry arranges a fictional one-year workshop loan. Principal is 100 million VND; the full principal and 12 million interest are due together at the end. The platform withholds a 3 million borrower fee at disbursement and deducts a 2 million lender fee at repayment. Assume all payments happen, no taxes, no interim flows, and no guarantee.",
    "Foundry thu xếp khoản vay giả định một năm cho xưởng. Gốc là 100 triệu đồng; cuối năm trả một lần cả gốc và 12 triệu lãi. Nền tảng giữ lại 3 triệu phí bên vay lúc giải ngân và trừ 2 triệu phí bên cho vay khi thu nợ. Giả sử trả đủ, không có thuế, khoản giữa kỳ hay bảo lãnh.",
  ),
  worked: t(
    "| Party | At disbursement, million VND | At year-end, million VND |\n| --- | ---: | ---: |\n| Workshop | +97 | −112 |\n| Lender | −100 | +110 |\n| Platform | +3 | +2 |\n\nEach date balances across the three parties. The borrower's one-year cost on usable cash is (112 − 97)/97 ≈ 15.46%. The lender's net realized return is (110 − 100)/100 = 10%. The quoted rate is 12/100 = 12%. These are one-period calculations on one full year, not a general formula for loans with installments.",
    "| Bên | Lúc giải ngân, triệu đồng | Cuối năm, triệu đồng |\n| --- | ---: | ---: |\n| Xưởng | +97 | −112 |\n| Bên cho vay | −100 | +110 |\n| Nền tảng | +3 | +2 |\n\nDòng tiền của ba bên cộng lại bằng 0 ở mỗi thời điểm. Chi phí vay một năm tính trên tiền thực nhận là (112 − 97)/97 ≈ 15,46%. Tỷ suất ròng bên cho vay thực thu là (110 − 100)/100 = 10%. Lãi suất công bố là 12/100 = 12%. Đây là phép tính cho một kỳ đúng một năm, không phải công thức chung khi trả góp nhiều kỳ.",
  ),
  variationTitle: t(
    "Name who bears the repayment loss",
    "Xác định ai chịu tổn thất khi thu không đủ",
  ),
  variation: t(
    "If only 70 million is recovered and the terms charge a 2 million fee on that recovery, the lender receives 68 million and realizes −32% on the original 100. A platform collecting or servicing the loan is not necessarily promising to absorb that loss. In other contracts the fee may be waived or assessed differently.",
    "Nếu chỉ thu hồi 70 triệu và điều khoản trừ 2 triệu phí trên khoản thu hồi, bên cho vay nhận 68 triệu, tức lỗ 32% trên 100 triệu ban đầu. Nền tảng thu hộ hoặc quản lý khoản vay không có nghĩa họ cam kết gánh khoản lỗ. Hợp đồng khác có thể miễn phí hoặc tính phí theo cách khác.",
  ),
  practice: [
    t(
      "Keep the principal and interest fixed but remove the borrower's fee. Recalculate the borrower's cost and say whether the lender's result changes.",
      "Giữ gốc và lãi, bỏ phí bên vay. Tính lại chi phí vay và cho biết kết quả của bên cho vay có đổi không.",
    ),
    t(
      "The borrower now receives 100 and pays 112, so the cost is 12%. The lender still receives 110 net on 100 invested; its return remains 10%.",
      "Bên vay nhận 100 và trả 112, nên chi phí là 12%. Bên cho vay vẫn nhận ròng 110 trên 100 đã bỏ ra, nên tỷ suất vẫn là 10%.",
    ),
  ],
  check: [
    t(
      "Which denominator answers how much the loan costs per unit of usable cash to the borrower?",
      "Mẫu số nào cho biết chi phí trên mỗi đồng vốn bên vay thực nhận?",
    ),
    t(
      "97 million VND, after the upfront deduction.",
      "97 triệu đồng, sau khi trừ phí đầu kỳ.",
    ),
    t(
      "112 million VND, the repayment at maturity.",
      "112 triệu đồng, số phải trả khi đáo hạn.",
    ),
    t(
      "110 million VND, the lender's net receipt.",
      "110 triệu đồng, số bên cho vay nhận ròng.",
    ),
  ],
  further: t(
    "[Source](" +
      lendingSource +
      "): In Chapter 4, read the early description of the marketplace lending process and identify which participants supply capital and which arrange the transaction.",
    "[Source](" +
      lendingSource +
      "): Trong Chương 4 (tiếng Anh), đọc phần đầu về quy trình cho vay qua nền tảng. Chỉ rõ ai cấp vốn, ai thu xếp giao dịch.",
  ),
  minutes: 34,
});
