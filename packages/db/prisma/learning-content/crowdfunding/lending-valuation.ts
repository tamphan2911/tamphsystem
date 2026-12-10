import { crowdLesson, t } from "./model";

export const readingLendingValuation = crowdLesson({
  key: "derive-ownership-from-a-new-share-issue-not-a-marketing-number",
  title: t(
    "An equity raise changes the ownership denominator",
    "Gọi vốn bằng cổ phần làm đổi mẫu số sở hữu",
  ),
  concept: t(
    "A pre-money valuation is the implied value of old shares at the negotiated issue price. A post-money figure adds cash raised in a primary issue if the new shares have the same economic rights. It is not sale proceeds for current holders, and a secondary sale moves cash to the seller rather than the company.",
    "Định giá trước gọi vốn là giá trị hàm ý của cổ phần cũ theo giá phát hành đã thỏa thuận. Nếu cổ phần mới có cùng quyền kinh tế, định giá sau gọi vốn cộng thêm số tiền công ty nhận từ phát hành mới. Đó không phải tiền bán mà cổ đông cũ đã nhận. Khi mua lại cổ phần cũ, tiền vào người bán chứ không vào công ty.",
  ),
  method: t(
    "A workshop with 1,000 ordinary shares, all held by its founder, offers 250 newly issued shares at 400 thousand VND each. All share rights are identical and transaction costs are zero. No prior shares change hands. Count the shares outstanding after the issue before calculating ownership.",
    "Xưởng có 1.000 cổ phần phổ thông đều thuộc người sáng lập. Công ty chào phát hành thêm 250 cổ phần với giá 400 nghìn đồng mỗi cổ phần. Mọi cổ phần có quyền như nhau và không tính phí giao dịch. Không ai bán cổ phần cũ. Đếm tổng cổ phần sau phát hành trước khi tính tỷ lệ sở hữu.",
  ),
  worked: t(
    "| Quantity | Result |\n| --- | ---: |\n| Implied pre-money value | 1,000 × 0.4 = 400 million VND |\n| New cash to company | 250 × 0.4 = 100 million VND |\n| Implied post-money value | 1,250 × 0.4 = 500 million VND |\n| Founder and new investors | 1,000 / 1,250 = 80%; 250 / 1,250 = 20% |\n\nThe founder's share count is unchanged but the stake falls from 100% to 80%. The 500 million is an implied value at the negotiated price, not a promise that the company can be sold tomorrow for that amount. Do not mistake 250 / 1,000 = 25% for the new investors' post-issue stake.",
    "| Chỉ tiêu | Kết quả |\n| --- | ---: |\n| Giá trị hàm ý trước gọi vốn | 1.000 × 0,4 = 400 triệu đồng |\n| Tiền mới vào công ty | 250 × 0,4 = 100 triệu đồng |\n| Giá trị hàm ý sau gọi vốn | 1.250 × 0,4 = 500 triệu đồng |\n| Nhà sáng lập và nhà đầu tư mới | 1.000 / 1.250 = 80%; 250 / 1.250 = 20% |\n\nNhà sáng lập giữ nguyên số cổ phần nhưng tỷ lệ giảm từ 100% xuống 80%. 500 triệu là giá trị hàm ý tại mức giá thỏa thuận, không bảo đảm ngày mai bán được công ty với số tiền đó. Không lấy 250 / 1.000 = 25% làm tỷ lệ sở hữu sau phát hành.",
  ),
  variationTitle: t(
    "Trace who gets the money in a secondary sale",
    "Xem ai nhận tiền khi bán cổ phần đang lưu hành",
  ),
  variation: t(
    "If the founder instead sells 250 of the original shares at the same price, the company gets no new cash. The founder receives 100 million and keeps 750 of the same 1,000 shares, or 75%. The investors now have 25%. The proceeds and ownership both differ despite the same price and quantity.",
    "Nếu thay vì phát hành, nhà sáng lập bán 250 cổ phần cũ với cùng giá, công ty không nhận vốn mới. Nhà sáng lập thu 100 triệu và còn 750 trên tổng vẫn là 1.000, tức 75%. Nhà đầu tư có 25%. Cùng giá và số cổ phần mua nhưng tiền vào khác nơi, tỷ lệ sở hữu cũng khác.",
  ),
  practice: [
    t(
      "Use the original 1,000 shares and issue price again. Investors buy 200 new shares and 50 existing shares from the founder. Where does the money go, and what shares do the founder and investors own at close?",
      "Vẫn 1.000 cổ phần ban đầu và cùng giá. Nhà đầu tư mua 200 cổ phần mới và 50 cổ phần cũ từ nhà sáng lập. Tiền vào đâu, và tỷ lệ sở hữu hai bên sau giao dịch là bao nhiêu?",
    ),
    t(
      "The company receives 80 million and the founder receives 20. There are 1,200 shares after issue. The founder keeps 950 / 1,200 ≈ 79.17%; investors own 250 / 1,200 ≈ 20.83%. Do not add the founder's 20 million to financing available to the workshop.",
      "Công ty nhận 80 triệu, nhà sáng lập nhận 20 triệu. Sau phát hành có 1.200 cổ phần. Nhà sáng lập giữ 950 / 1.200 ≈ 79,17%; nhà đầu tư nắm 250 / 1.200 ≈ 20,83%. Không cộng 20 triệu của nhà sáng lập vào tiền xưởng huy động được.",
    ),
  ],
  check: [
    t(
      "Which transaction brings cash into the company?",
      "Giao dịch nào đưa tiền vào công ty?",
    ),
    t(
      "Sale of the shares newly issued by the company.",
      "Bán cổ phần do công ty phát hành mới.",
    ),
    t(
      "An investor buying existing shares from the founder.",
      "Nhà đầu tư mua cổ phần cũ của nhà sáng lập.",
    ),
    t(
      "The company changing its quoted valuation without a transaction.",
      "Công ty đổi giá trị công bố mà không có giao dịch.",
    ),
  ],
  minutes: 40,
});
