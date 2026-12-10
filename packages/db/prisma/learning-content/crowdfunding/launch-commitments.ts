import { crowdLesson, t } from "./model";

export const readingPaidAddOns = crowdLesson({
  key: "budget-a-paid-add-on-using-its-own-cost-and-capacity",
  title: t(
    "Decide how many paid add-ons the workshop can offer",
    "Tính số gói mua thêm mà xưởng phục vụ được",
  ),
  concept: t(
    "A paid add-on can provide extra cash while consuming a different scarce resource from the main reward. Check its own incremental costs and the ability to deliver it on top of commitments already made.",
    "Gói mua thêm đem lại tiền nhưng có thể tốn loại nguồn lực khác với phần thưởng chính. Cần tính phần chi tăng thêm và xem xưởng có làm được gói này ngoài những việc đã nhận hay không.",
  ),
  method: t(
    "Keep all existing kit commitments. For the optional engraving, deduct the platform fee and the extra materials per upgrade. Count available engraver minutes after existing work. Assume the same engraving time for every upgrade and no other changed costs.",
    "Giữ nguyên cam kết giao bộ dụng cụ. Với khắc tên tùy chọn, trừ phí nền tảng và tiền vật liệu tăng thêm cho mỗi lượt. Tính số phút máy khắc còn rảnh sau các việc đã nhận. Giả sử mỗi lượt khắc mất cùng thời gian và không phát sinh chi phí khác.",
  ),
  worked: t(
    "Of 80 paid kit orders, 32 want engraving. The customer pays 90 thousand VND for it, the payment fee is 5% and extra materials are 22. Each engraving needs eight minutes. The shop has 200 engraver minutes free, so it can accept at most 25 upgrades. Incremental cash after fee and materials is 90 × 0.95 - 22 = 63.5 per upgrade, or 1,587.5 thousand on 25. Accepting all 32 would exceed capacity by 56 minutes, even though the per-upgrade remainder is positive.",
    "Trong 80 đơn đã trả, có 32 người muốn khắc tên. Khách trả thêm 90 nghìn đồng, phí thanh toán là 5% và vật liệu tăng thêm 22 nghìn. Mỗi lượt cần tám phút. Xưởng còn 200 phút máy khắc, nên nhận tối đa 25 lượt. Trừ phí và vật liệu, mỗi lượt còn 90 × 0,95 - 22 = 63,5 nghìn; 25 lượt còn 1.587,5 nghìn. Nhận cả 32 lượt sẽ thiếu 56 phút, dù từng lượt vẫn còn tiền sau các chi phí đã nêu.",
  ),
  variationTitle: t(
    "Extra capacity has a price",
    "Có thể thuê thêm giờ nhưng phải trả tiền",
  ),
  variation: t(
    "A trusted partner can do seven additional engravings for 540 thousand in total, in addition to the original per-upgrade costs. Seven add-ons contribute only 444.5 before that fixed payment. Taking all seven would lower the cash surplus by 95.5, even if the partner can meet the deadline.",
    "Một đối tác có thể khắc thêm bảy lượt với giá trọn gói 540 nghìn, ngoài các chi phí mỗi lượt đã nêu. Bảy lượt chỉ đem lại 444,5 nghìn trước khoản thuê. Nhận cả bảy làm giảm phần tiền còn lại 95,5 nghìn, kể cả khi đối tác giao kịp.",
  ),
  practice: [
    t(
      "New terms set the add-on at 100, fees at 4%, materials at 24, and six minutes per item. The station has 150 free minutes and 28 requests. What count can be confirmed, and how much cash does it leave before staff costs?",
      "Điều khoản mới: giá gói thêm 100, phí 4%, vật liệu 24, mỗi lượt sáu phút. Máy còn 150 phút, có 28 người muốn mua. Có thể xác nhận bao nhiêu lượt, và còn bao nhiêu tiền trước chi phí nhân công?",
    ),
    t(
      "Confirm no more than 25. The amount left per accepted request is 100 × 0.96 - 24 = 72, for 1,800 thousand. Leave three requests unconfirmed until there is capacity.",
      "Xác nhận tối đa 25 lượt. Mỗi lượt còn 100 × 0,96 - 24 = 72 nghìn, tổng 1.800 nghìn. Chưa xác nhận ba lượt còn lại khi chưa có thêm năng lực.",
    ),
  ],
  check: [
    t(
      "What directly limits the number of add-ons here?",
      "Yếu tố nào trực tiếp giới hạn số gói mua thêm trong bài?",
    ),
    t(
      "Engraver time left after existing commitments.",
      "Thời gian máy khắc còn rảnh sau các việc đã nhận.",
    ),
    t(
      "The campaign's total number of page visits.",
      "Tổng lượt xem trang chiến dịch.",
    ),
    t(
      "The amount collected for kits before add-ons.",
      "Số tiền thu cho bộ dụng cụ trước khi bán thêm.",
    ),
  ],
  minutes: 27,
});

export const readingStretchCommitment = crowdLesson({
  key: "size-a-stretch-reward-that-also-applies-to-early-backers",
  title: t(
    "Budget a stretch reward for everyone who qualifies",
    "Tính chi phí mốc mở rộng cho toàn bộ người được hưởng",
  ),
  concept: t(
    "A stretch reward can apply to people who committed before the new target was met. Testing it only against orders added after the threshold can understate the obligation. Separate new revenue from newly triggered cost.",
    "Phần thưởng mở rộng có thể áp dụng cả cho người đã góp trước khi đạt mốc mới. Chỉ tính các đơn sau mốc dễ làm thiếu chi phí phải chịu. Cần tách số thu tăng thêm khỏi khoản chi phát sinh khi chạm mốc.",
  ),
  method: t(
    "Foundry's fictional terms promise an extra pouch to every paid kit order once the stretch target is met. Assume each order contains one kit. Count the earlier and new orders, then compare the new orders' contribution after original costs with the total pouch cost. The figures are campaign planning scenarios, not demand predictions.",
    "Điều khoản giả định của Foundry hứa tặng thêm túi cho mọi đơn bộ dụng cụ đã trả tiền nếu đạt mốc mở rộng. Mỗi đơn có một bộ. Cộng đơn cũ với đơn mới rồi so phần còn lại từ đơn mới sau chi phí gốc với tổng tiền túi. Các số dùng để lập kế hoạch, không phải dự báo nhu cầu.",
  ),
  worked: t(
    "There are 75 existing orders and 25 more at the milestone. The latter contribute another 5,000 thousand VND after fees and the original kit and shipping costs. Each pouch costs 62 thousand to buy and pack; existing shipping costs do not change. The promise costs (75 + 25) × 62 = 6,200. Reaching the target reduces cash left by 1,200 despite the increase in orders. Costing only the last 25 would budget just 1,550, missing the 4,650 needed for earlier orders.",
    "Đã có 75 đơn, cần thêm 25 đơn để chạm mốc. Sau phí, tiền bộ dụng cụ và chi phí giao hàng ban đầu, 25 đơn mới còn 5.000 nghìn đồng. Mỗi túi tốn 62 nghìn để mua và đóng gói; tiền giao không đổi. Lời hứa tốn (75 + 25) × 62 = 6.200. Chạm mốc làm tiền còn lại giảm 1.200 dù có thêm đơn. Nếu chỉ tính 25 đơn cuối sẽ dự trù 1.550, bỏ sót 4.650 cần cho đơn cũ.",
  ),
  variationTitle: t(
    "Find the maximum cost before announcing the promise",
    "Tính mức chi tối đa trước khi công bố cam kết",
  ),
  variation: t(
    "If the new contribution is 5,000 and 100 orders qualify, the pouch can cost at most 50 per order to avoid reducing the remainder. Obtain a quote that covers packing and the required volume; a price for a sample is not enough.",
    "Nếu phần còn từ đơn mới là 5.000 và 100 đơn được hưởng, giá mỗi túi tối đa là 50 để phần còn lại không giảm. Cần báo giá gồm đóng gói và đúng số lượng; giá một túi mẫu chưa đủ.",
  ),
  practice: [
    t(
      "Another campaign has 64 existing paid orders and 16 new ones at its stretch milestone. Each new order leaves 180 thousand after original costs. What is the maximum total and per-item spend for an upgrade promised to all 80?",
      "Chiến dịch khác có 64 đơn cũ đã trả và 16 đơn mới ở mốc mở rộng. Mỗi đơn mới còn 180 nghìn sau chi phí gốc. Có thể chi tối đa bao nhiêu cho nâng cấp đã hứa với cả 80 đơn, tính cả tổng và từng món?",
    ),
    t(
      "The maximum is 16 × 180 = 2,880 thousand total, or 36 per item. This is a budget ceiling, not evidence a supplier can deliver at that price.",
      "Tối đa 16 × 180 = 2.880 nghìn cho cả đợt, tức 36 nghìn mỗi món. Đây là giới hạn ngân sách, không phải bằng chứng có nhà cung cấp giao được với giá đó.",
    ),
  ],
  check: [
    t(
      "What determines the number of extra items to budget?",
      "Dựa vào đâu để tính số món thêm cần dự trù?",
    ),
    t(
      "The eligibility terms, including earlier orders when covered.",
      "Điều kiện được nhận, gồm đơn cũ nếu cam kết áp dụng cho họ.",
    ),
    t(
      "Only how many orders arrive after crossing the target.",
      "Chỉ số đơn đến sau khi vượt mốc.",
    ),
    t(
      "Only the first production run's unsold stock.",
      "Chỉ lượng tồn chưa bán của lô đầu.",
    ),
  ],
  minutes: 27,
});

export const readingSupplierCredit = crowdLesson({
  key: "separate-supplier-credit-from-a-refund-available-for-campaign-bills",
  title: t(
    "Separate a supplier credit from cash available now",
    "Phân biệt khoản được trừ công nợ với tiền mặt có thể dùng ngay",
  ),
  concept: t(
    "A supplier can agree to credit an order without transferring money back to the workshop. The credit reduces the specific bill it can be applied to. It does not increase cash on the day it is issued.",
    "Nhà cung cấp có thể chấp nhận giảm công nợ mà không chuyển tiền lại cho xưởng. Khoản giảm chỉ bớt số phải trả trên hóa đơn được áp dụng, không làm số dư tiền tăng vào ngày xác nhận.",
  ),
  method: t(
    "Separate a confirmed credit tied to a later invoice from a cash refund. Put its effect on the date and invoice named in the agreement. Compare whether the workshop can fund intervening bills under each scenario.",
    "Tách khoản giảm được xác nhận cho hóa đơn sau khỏi tiền hoàn thực nhận. Ghi tác động vào đúng ngày và hóa đơn theo thỏa thuận. So khả năng xưởng chi trả các khoản đến hạn trước đó trong từng trường hợp.",
  ),
  worked: t(
    "A supplier grants a 4 million VND credit on a day-12 bill of 18. The workshop has 6 in cash on day 5 and must pay its delivery partner 8 on day 7. On day 7 the gap is still 2 even though the day-12 bill drops to 14. If the supplier instead deposits a cash refund of 4 on day 6 and does not reduce the invoice, the workshop has 10 just before the 8 bill, so it keeps 2 afterward. Total nominal benefit from the supplier is 4 in both cases, but it solves the day-7 gap only when cash arrives early.",
    "Nhà cung cấp đồng ý giảm 4 triệu đồng trên hóa đơn 18 triệu đến hạn ngày 12. Ngày 5 xưởng có 6 triệu tiền mặt, phải trả đơn vị giao hàng 8 vào ngày 7. Ngày 7 vẫn thiếu 2 dù hóa đơn ngày 12 đã giảm còn 14. Nếu thay vào đó nhà cung cấp hoàn tiền 4 vào ngày 6 và không giảm hóa đơn, xưởng có 10 trước khi trả 8, trả xong còn 2. Tổng lợi ích danh nghĩa từ nhà cung cấp đều là 4, nhưng chỉ tiền về sớm mới bù được phần thiếu ngày 7.",
  ),
  variationTitle: t(
    "An unusable credit has no cash-flow effect in this scenario",
    "Khoản giảm chưa dùng được thì chưa làm đổi dòng tiền",
  ),
  variation: t(
    "If credit requires another purchase and the workshop cancels that purchase, do not subtract the credit from unrelated spending. Record the unresolved claim and any restrictions, and see whether another remedy can be agreed.",
    "Nếu chỉ được giảm khi mua lần nữa mà xưởng hủy lần mua đó, đừng trừ khoản giảm vào chi phí không liên quan. Ghi rõ yêu cầu chưa giải quyết cùng điều kiện sử dụng rồi xem có thể thỏa thuận cách xử lý khác không.",
  ),
  practice: [
    t(
      "With 10 cash today, the workshop owes 12 tomorrow and an unrelated 9 next week. The supplier to be paid next week offers a credit of 3 against its invoice only. What changes tomorrow, and what changes next week?",
      "Hôm nay xưởng có 10 tiền mặt, ngày mai phải trả 12 và tuần sau có hóa đơn khác 9. Nhà cung cấp của hóa đơn tuần sau đồng ý giảm 3, chỉ trên hóa đơn đó. Ngày mai đổi gì, tuần sau đổi gì?",
    ),
    t(
      "Tomorrow remains 2 short. The next-week invoice changes from 9 to 6, provided the agreed credit applies. Do not add 3 to today's cash.",
      "Ngày mai vẫn thiếu 2. Hóa đơn tuần sau từ 9 còn 6 nếu khoản giảm áp dụng như đã thỏa thuận. Không cộng 3 vào tiền hôm nay.",
    ),
  ],
  check: [
    t(
      "Where does a credit against a named invoice enter the calendar?",
      "Khoản giảm cho một hóa đơn cụ thể ghi ở đâu trong lịch thu chi?",
    ),
    t(
      "As a smaller outgoing payment for that invoice.",
      "Ghi số chi cho đúng hóa đơn đó thấp đi.",
    ),
    t(
      "As a bank receipt on the date the supplier approved it.",
      "Ghi tiền ngân hàng về vào ngày nhà cung cấp duyệt.",
    ),
    t(
      "As an increase in money pledged by backers.",
      "Ghi tăng số tiền người góp cam kết.",
    ),
  ],
  minutes: 25,
});
