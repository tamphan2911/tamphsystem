import { crowdLesson, t } from "./model";

export const readingLendingPacing = crowdLesson({
  key: "separate-interest-rate-from-fee-and-payment-frequency",
  title: t(
    "Compare loan offers on the cash the borrower can use",
    "So đề nghị vay trên số tiền bên vay thực sự dùng được",
  ),
  concept: t(
    "Compare equal usable cash, and include all dated cash flows. Dividing total interest by face principal can be misleading when a fee is withheld or loans mature at different times. Annualizing a single period assumes that the same effective cost repeats; it does not make renewal available.",
    "Hãy so trên cùng số tiền thực nhận và tính mọi khoản thu, chi theo ngày. Lấy tổng lãi chia gốc hợp đồng có thể gây hiểu sai khi bị giữ phí hoặc kỳ hạn khác nhau. Quy đổi một kỳ lên năm giả định chi phí hiệu dụng lặp lại; không bảo đảm được vay tiếp.",
  ),
  method: t(
    "A workshop needs exactly 96 million VND for six months. Offer A advances 100 million face amount but withholds 4 million. It asks for one repayment of 105 million at month 6. Offer B advances exactly 96 with no fee and asks for 103 million at month 6. There are no other payments. The six-month cost is (repayment − amount usable) divided by amount usable. Use (1 + six-month cost)² − 1 only as an annualized comparison, with two equal half-year periods.",
    "Xưởng cần đúng 96 triệu đồng trong sáu tháng. A ghi gốc 100 triệu nhưng giữ phí 4 triệu, yêu cầu trả một lần 105 triệu ở tháng 6. B cấp đúng 96 triệu không phí, yêu cầu trả 103 triệu ở tháng 6. Không có khoản khác. Chi phí sáu tháng bằng (số phải trả trừ số thực nhận) chia số thực nhận. Chỉ dùng (1 + chi phí sáu tháng)² − 1 để so quy năm, giả định hai kỳ nửa năm giống nhau.",
  ),
  worked: t(
    "| Offer | Usable now (million VND) | Payment in six months | Cost per six months | Annualized cost |\n| --- | ---: | ---: | ---: | ---: |\n| A | 96 | 105 | 9 / 96 = 9.375% | ≈ 19.63% |\n| B | 96 | 103 | 7 / 96 ≈ 7.29% | ≈ 15.12% |\n\nA shows only 5 million over its face principal, but the borrower loses the withheld 4 at the start. B costs 2 million less on equal usable proceeds and dates. Annualized rates give the same ordering, but no borrower has been promised a second half-year contract.",
    "| Phương án | Thực nhận ngay (triệu đồng) | Trả sau sáu tháng | Chi phí sáu tháng | Chi phí quy năm |\n| --- | ---: | ---: | ---: | ---: |\n| A | 96 | 105 | 9 / 96 = 9,375% | ≈ 19,63% |\n| B | 96 | 103 | 7 / 96 ≈ 7,29% | ≈ 15,12% |\n\nNếu nhìn trên gốc hợp đồng, A chỉ trả thêm 5 triệu, nhưng bên vay bị giữ 4 triệu lúc đầu. B rẻ hơn 2 triệu khi thực nhận và ngày trả giống nhau. Quy đổi theo năm cho cùng thứ tự, nhưng không bên nào cam kết sẽ cho vay kỳ sáu tháng thứ hai.",
  ),
  variationTitle: t(
    "Do not try the single-payment formula on installments",
    "Không dùng công thức một lần trả cho khoản trả góp",
  ),
  variation: t(
    "If B instead asks for 20 million in month 3 and 83 million in month 6, its total repayment is unchanged. It demands cash sooner, which changes the economic cost and the cash coverage needed. For a rate comparison, discount or solve for a rate using each dated payment; for affordability, compare cash on both dates.",
    "Nếu B đòi 20 triệu ở tháng 3 và 83 triệu ở tháng 6 thì tổng trả không đổi, nhưng phải có tiền sớm hơn. Điều đó đổi chi phí kinh tế và số tiền cần từng kỳ. Để so tỷ suất, chiết khấu hoặc tìm tỷ suất theo từng ngày trả; để xem có trả nổi không, đối chiếu tiền tại cả hai hạn.",
  ),
  practice: [
    t(
      "A lender offers 80 million face value, charges 2 million upfront from the advance, and requires 84 million in six months. Find usable cash and its six-month effective cost. What would you need for an equal-proceeds comparison?",
      "Bên cho vay ghi gốc 80 triệu, giữ 2 triệu ngay khi giải ngân và đòi 84 triệu sau sáu tháng. Tính thực nhận và chi phí hiệu dụng sáu tháng. Cần gì để so trên cùng số thực nhận?",
    ),
    t(
      "The borrower gets 78 and pays 84. Cost is 6 / 78 ≈ 7.69% over six months. Ask for another quote with 78 million usable and comparable dates, or explicitly account for remaining cash needs.",
      "Bên vay nhận 78 và trả 84. Chi phí là 6 / 78 ≈ 7,69% trong sáu tháng. Xin đề nghị khác có cùng 78 triệu thực nhận và hạn tương đương, hoặc tính rõ phần vốn còn thiếu.",
    ),
  ],
  check: [
    t(
      "What denominator measures a six-month cost on usable cash for offer A?",
      "Mẫu số nào dùng để tính chi phí sáu tháng trên tiền thực nhận của A?",
    ),
    t(
      "96 million actually disbursed after the withheld fee.",
      "96 triệu giải ngân thực tế sau phí bị giữ.",
    ),
    t("The face amount of 100 million.", "Gốc ghi trên hợp đồng 100 triệu."),
    t("The full repayment of 105 million.", "Tổng phải trả 105 triệu."),
  ],
  minutes: 39,
});
