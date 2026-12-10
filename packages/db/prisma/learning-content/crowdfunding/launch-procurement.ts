import { crowdLesson, t } from "./model";

export const readingLaunchProcurement = crowdLesson({
  key: "compare-minimum-order-cost-with-flexible-procurement",
  title: t(
    "The cheapest unit quote can cost more for a small campaign",
    "Báo giá mỗi bộ rẻ hơn có thể làm lô nhỏ tốn hơn",
  ),
  concept: t(
    "A supplier's minimum order is a constraint on units bought, not units promised. Compare total cash commitments at the same number of paid rewards. Unused stock is not a cash saving unless you can sell it and actually receive the money.",
    "Số lượng tối thiểu của nhà cung cấp giới hạn số bộ phải mua, không phải số bộ đã hứa. So tổng tiền phải chi trên cùng số phần thưởng đã thanh toán. Hàng thừa không làm giảm tiền chi trừ khi bán được và thực thu.",
  ),
  method: t(
    "Supplier A charges 270 thousand VND per kit with a minimum of 100. Supplier B charges 315 thousand without a minimum. Both can supply at most 110 by the deadline and meet the same specification. At the decision point, there are 80 paid orders, one kit each. Ignore shipping, storage and the unknown value of surplus kits for the cash comparison.",
    "Nhà cung cấp A tính 270 nghìn đồng một bộ, đặt ít nhất 100. B tính 315 nghìn và không có mức tối thiểu. Cả hai giao tối đa 110 trước hạn, cùng quy cách. Lúc quyết định có 80 đơn đã trả, mỗi đơn một bộ. Khi so tiền chi, chưa tính giao hàng, lưu kho hay giá bán chưa biết của hàng dư.",
  ),
  worked: t(
    "| Supplier | Paid rewards | Kits purchased | Supplier cash outflow (thousand VND) | Surplus kits |\n| --- | ---: | ---: | ---: | ---: |\n| A | 80 | 100 | 27,000 | 20 |\n| B | 80 | 80 | 25,200 | 0 |\n\nB needs 1,800 thousand less even though the price per kit is higher. For demand below 100, A's total is fixed at 27,000 until the minimum is reached. To find the first quantity where A becomes cheaper, compare 315 × paid orders to 27,000. At 85, B costs 26,775; at 86, B costs 27,090. The first crossover is 86 orders, assuming no other cash costs or quote changes.",
    "| Nhà cung cấp | Đơn đã trả | Số bộ mua | Tiền trả (nghìn đồng) | Bộ dư |\n| --- | ---: | ---: | ---: | ---: |\n| A | 80 | 100 | 27.000 | 20 |\n| B | 80 | 80 | 25.200 | 0 |\n\nB cần ít hơn 1.800 nghìn dù giá một bộ cao hơn. Với nhu cầu dưới 100, tổng tiền A vẫn 27.000 vì phải đặt tối thiểu. Để tìm số đầu tiên A rẻ hơn, so 315 × số đơn đã trả với 27.000. 85 đơn thì B tốn 26.775; 86 đơn tốn 27.090. Mốc đổi phương án là 86 đơn, với điều kiện không phát sinh chi phí hay đổi báo giá.",
  ),
  variationTitle: t(
    "Confirm the quote before accepting a new funding threshold",
    "Xác nhận báo giá trước khi đổi mức gọi vốn",
  ),
  variation: t(
    "At 90 paid orders A uses 27,000 thousand and B 28,350. A needs less supplier cash but leaves ten kits. An advance payable before the campaign releases cash could still make A impractical even if its total cost is lower. Compare cash due by date as a separate constraint.",
    "Với 90 đơn đã trả, A tốn 27.000 nghìn còn B tốn 28.350. A cần ít tiền trả nhà cung cấp hơn nhưng dư mười bộ. Nếu phải đặt cọc trước khi chiến dịch chuyển tiền, A vẫn có thể không phù hợp dù tổng chi thấp hơn. So riêng số tiền đến hạn từng ngày.",
  ),
  practice: [
    t(
      "At 84 paid orders, A offers to lower its minimum to 90 at the same unit price. Compare total costs and surplus. Is that an unconditional reason to choose A?",
      "Có 84 đơn đã trả. A đề nghị hạ mức đặt tối thiểu xuống 90, giữ giá mỗi bộ. So tổng chi và số dư. Có thể chọn A ngay không cần điều kiện gì khác không?",
    ),
    t(
      "A costs 24,300 and leaves six kits. B costs 26,460 with no surplus. The cost difference favors A by 2,160 thousand, but verify the revised quote, delivery date and deposit before committing.",
      "A tốn 24.300 nghìn và dư sáu bộ. B tốn 26.460 nghìn, không dư. A ít hơn 2.160 nghìn, nhưng cần xác minh báo giá đã đổi, ngày giao và tiền cọc trước khi cam kết.",
    ),
  ],
  check: [
    t(
      "Why does A's 270-thousand quote not determine the cheaper plan at 80 paid orders?",
      "Vì sao giá 270 nghìn của A chưa đủ để chọn phương án rẻ hơn ở 80 đơn đã trả?",
    ),
    t(
      "The minimum requires paying for 100 kits, including 20 not yet sold.",
      "Phải trả tiền 100 bộ do mức tối thiểu, gồm 20 bộ chưa bán.",
    ),
    t(
      "A's deadline always forces the workshop to double production.",
      "Hạn giao của A luôn buộc xưởng sản xuất gấp đôi.",
    ),
    t(
      "The campaign's pledge goal sets the supplier's unit price.",
      "Mục tiêu cam kết quyết định giá mỗi bộ của nhà cung cấp.",
    ),
  ],
  minutes: 36,
});
