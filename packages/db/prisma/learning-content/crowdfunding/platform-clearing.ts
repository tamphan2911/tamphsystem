import { crowdLesson, t } from "./model";

export const readingReservationExpiry = crowdLesson({
  key: "release-a-held-slot-after-confirmed-expiry",
  title: t(
    "Free a reservation without selling the slot twice",
    "Trả suất về danh sách chờ mà không bán trùng",
  ),
  concept: t(
    "A person can hold a workshop seat before the platform has collected payment. Until the original hold is closed, a spare seat on the payment report is not necessarily a seat that can be offered again.",
    "Người đăng ký có thể được giữ chỗ trước khi nền tảng thu được tiền. Nếu chưa đóng lượt giữ chỗ cũ, việc báo cáo chưa ghi nhận tiền không có nghĩa là có thể giao suất đó cho người khác.",
  ),
  method: t(
    "For each seat, record the active reservation ID and its deadline, the payment status, and whether the seat has been promised to someone else. In Foundry's test rule, a request to expire a hold does not free it. Offer the seat to the next eligible person only after the payment system confirms expiry and the booking is closed.",
    "Với mỗi suất, lưu mã giữ chỗ đang hiệu lực và hạn giữ, trạng thái thanh toán và thông tin suất đã được hứa cho người khác hay chưa. Theo quy tắc thử của Foundry, gửi yêu cầu hết hạn chưa làm suất trống. Chỉ mời người đủ điều kiện kế tiếp sau khi hệ thống thanh toán xác nhận hết hạn và đặt chỗ cũ đã được đóng.",
  ),
  worked: t(
    "The Saturday class has 12 seats: nine paid, one held by An, one held by Bao and one open. At 09:55 offer the open seat to Chi. At 10:00 An's deadline passes, but the status is still pending, so no second offer goes out. At 10:04 An's hold is confirmed expired and the booking is closed. Offer that seat to Duy. If Bao pays at 10:05 and Chi and Duy have not yet paid, the class now has ten paid and two held, not twelve paid. Do not count An's expired order as either held or paid.",
    "Lớp thứ Bảy có 12 suất: chín đã trả tiền, An giữ một, Bảo giữ một và còn một suất trống. Lúc 09:55 mời Chi nhận suất trống. Đến 10:00 đã qua hạn giữ của An nhưng giao dịch còn chờ xác nhận, nên chưa mời thêm ai. Lúc 10:04 có xác nhận hết hạn và yêu cầu đặt chỗ của An được đóng. Bây giờ mới mời Duy. Nếu Bảo trả tiền lúc 10:05 còn Chi và Duy chưa trả, lớp có mười suất đã trả và hai suất đang giữ, không phải 12 suất đã trả. Không tính đơn hết hạn của An vào nhóm nào trong hai nhóm đó.",
  ),
  variationTitle: t(
    "Payment and expiry arrive out of order",
    "Thông báo thanh toán đến trước xác nhận hết hạn",
  ),
  variation: t(
    "Replay the timeline with An's payment confirmed at 10:02 instead of an expiry at 10:04. Reconcile the hold against the confirmed payment; do not invite Duy. If a message later says the booking expired, keep its evidence for review instead of freeing the seat solely on that message.",
    "Thử lại với trường hợp thanh toán của An được xác nhận lúc 10:02, thay cho xác nhận hết hạn lúc 10:04. Đối chiếu lượt giữ chỗ với khoản đã thu và không mời Duy. Nếu sau đó lại có tin báo hết hạn, lưu cả hai thông báo để kiểm tra, không giải phóng suất chỉ dựa vào tin đến sau.",
  ),
  practice: [
    t(
      "At noon, eight of 12 seats are paid, three are actively held and one is open. Two of the holds have passed their deadlines, but only one has been confirmed expired and closed. The waitlist begins with Lan, Minh and Nga, in that order. Whom can you invite?",
      "Lúc 12 giờ, trong 12 suất đã có tám suất được trả tiền, ba suất đang giữ và một suất trống. Hai lượt giữ đã qua hạn, nhưng chỉ một lượt được xác nhận hết hạn và đã đóng. Danh sách chờ theo thứ tự là Lan, Minh và Nga. Có thể mời ai?",
    ),
    t(
      "Invite Lan and Minh for the open seat and the confirmed release. Nga stays on the waitlist. There are now eight paid and four held, including the hold still awaiting confirmation.",
      "Mời Lan và Minh nhận suất trống và suất vừa được trả lại. Nga tiếp tục chờ. Khi đó có tám suất đã trả và bốn suất giữ, kể cả suất vẫn chờ xác nhận hết hạn.",
    ),
  ],
  check: [
    t(
      "Which event permits an offer for a previously held seat?",
      "Sau sự kiện nào có thể mời người khác nhận suất từng được giữ?",
    ),
    t(
      "Confirmed expiry and closure of the original booking.",
      "Có xác nhận hết hạn và đặt chỗ cũ đã được đóng.",
    ),
    t(
      "The deadline passes while status is pending.",
      "Đã qua hạn nhưng trạng thái vẫn là chờ xác nhận.",
    ),
    t(
      "Another buyer joins the waitlist.",
      "Có người khác tham gia danh sách chờ.",
    ),
  ],
  minutes: 24,
});

export const readingBatchCutoff = crowdLesson({
  key: "bridge-gross-receipts-to-cash-at-clearing",
  title: t(
    "Reconcile gross collections to the bank deposit",
    "Đối chiếu số tiền đã thu với khoản báo Có",
  ),
  concept: t(
    "A processor may clear several orders in one deposit. The order book answers what was collected from customers. The deposit answers what the processor sent after the items assigned to that batch. Neither on its own tells you what has been paid to vendors.",
    "Đơn vị xử lý thanh toán có thể chuyển tiền của nhiều đơn trong một lần. Sổ đơn hàng cho biết đã thu của khách bao nhiêu. Khoản báo Có cho biết đơn vị xử lý thực chuyển bao nhiêu sau khi tính các khoản thuộc đợt đối soát đó. Cả hai số đều chưa cho biết đã trả cho các xưởng bao nhiêu.",
  ),
  method: t(
    "At each closing time, tie the processor batch ID to its bank reference. Start with gross receipts included in that batch; subtract refunds, processor fees and the amount newly set aside by the processor, then add any reserve released in the same batch. Keep later events in a different batch, even when they refer to an earlier order.",
    "Tại giờ chốt sổ, nối mã đợt đối soát với mã tham chiếu báo Có. Bắt đầu bằng tổng tiền thu thuộc đợt đó, trừ tiền hoàn, phí xử lý và tiền bị giữ lại trong đợt, rồi cộng tiền giữ từ trước được trả về trong đợt. Sự kiện đến sau thì ghi sang đợt khác, kể cả khi liên quan đến đơn từ trước.",
  ),
  worked: t(
    "The Wednesday batch includes customer payments of 1,200, 840 and 560, a 200 refund on a Tuesday order, 80 in processor fees, 150 newly held and 60 released from an earlier reserve. All amounts are in thousand VND. Gross receipts are 2,600. Expected deposit is 2,600 - 200 - 80 - 150 + 60 = 2,230. At 17:00 the bank shows that deposit. A second refund of 120 enters Thursday's batch. It does not change the amount that tied to the bank on Wednesday.",
    "Đợt thứ Tư có ba khoản khách trả: 1.200, 840 và 560; hoàn 200 cho một đơn thứ Ba, chịu 80 tiền phí, bị giữ lại 150 và nhận lại 60 từ khoản đã giữ trước đó. Đơn vị: nghìn đồng. Tổng thu là 2.600. Khoản dự kiến báo Có là 2.600 - 200 - 80 - 150 + 60 = 2.230. Lúc 17 giờ, ngân hàng báo Có đúng số này. Khoản hoàn thứ hai là 120, thuộc đợt thứ Năm. Không vì thế mà sửa số đã khớp với ngân hàng hôm thứ Tư.",
  ),
  variationTitle: t(
    "No deposit by closing time",
    "Đến giờ chốt vẫn chưa thấy tiền về",
  ),
  variation: t(
    "If the batch report closes but the bank has no matching deposit, show 2,230 in transit at the close. It is not available for today's payout. Check the bank reference on Thursday; do not mark the customer orders unpaid just because the transfer arrived later.",
    "Nếu báo cáo đợt đã chốt nhưng ngân hàng chưa có khoản báo Có tương ứng, ghi 2.230 đang chuyển tại thời điểm chốt. Chưa dùng số đó để trả xưởng trong ngày. Thứ Năm đối chiếu mã tham chiếu ngân hàng. Không đổi các đơn hàng thành chưa trả tiền chỉ vì tiền chuyển về sau.",
  ),
  practice: [
    t(
      "A batch lists 3,600 in receipts, 420 in refunds, 95 in fees, 180 in new reserve and 40 in released reserve. The bank entry is 2,945. Find the difference and state the check before adjusting a ledger entry.",
      "Một đợt có 3.600 tiền thu, 420 tiền hoàn, 95 tiền phí, 180 bị giữ lại và 40 được trả về. Ngân hàng báo Có 2.945. Tính chênh lệch và nêu điều cần kiểm tra trước khi sửa sổ.",
    ),
    t(
      "Expected cash is 2,945. Difference is zero; check that the bank reference and batch date identify the same deposit rather than treating identical amounts as proof.",
      "Tiền dự kiến về là 2.945. Chênh lệch bằng không; vẫn cần kiểm tra mã tham chiếu và ngày của đợt để biết đó là cùng một khoản, vì hai khoản khác nhau có thể trùng số tiền.",
    ),
  ],
  check: [
    t(
      "How is a new batch reserve treated in the cash bridge?",
      "Tiền mới bị giữ lại được tính thế nào khi đối chiếu số tiền về?",
    ),
    t(
      "Subtract it from cash in that deposit.",
      "Trừ khỏi số tiền về của đợt đó.",
    ),
    t(
      "Add it to the deposit as income.",
      "Cộng vào tiền về như một khoản thu nhập.",
    ),
    t(
      "Use it to reduce the number of customer orders.",
      "Dùng để giảm số đơn khách đã đặt.",
    ),
  ],
  minutes: 29,
});

export const readingVoucherFunding = crowdLesson({
  key: "identify-who-funds-a-reimbursed-voucher",
  title: t(
    "Trace a voucher from checkout to reimbursement",
    "Theo dõi tiền giảm giá từ lúc đặt đơn đến lúc được bù",
  ),
  concept: t(
    "A discount shown to a buyer has at least two questions behind it: who promises to fund it and when the money reaches the workshop. A workshop can receive the amount it was promised in total but still have a cash shortfall this week.",
    "Với một mã giảm giá, cần hỏi ai cam kết bù và bao giờ tiền đến tay xưởng. Cuối cùng xưởng có thể nhận đủ số tiền đã thỏa thuận mà tuần này vẫn thiếu tiền để chi.",
  ),
  method: t(
    "Write the regular price, buyer payment, agreed subsidy by party, fee billed to the vendor and actual deposit dates on one line. Treat the promised reimbursement and its receipt separately. This gives the burden specified by the offer at a fixed transaction; it does not tell you how prices or demand would change in the wider market.",
    "Ghi cùng một dòng giá thường, tiền khách trả, phần giảm mà mỗi bên nhận chịu, phí tính cho xưởng và ngày tiền thực về. Tách khoản được hứa bù khỏi khoản đã nhận. Cách này xác định phần mỗi bên chịu theo điều khoản của một đơn, không cho biết giá và nhu cầu cả thị trường sẽ biến động ra sao.",
  ),
  worked: t(
    "A class normally costs 400 thousand VND. The buyer uses a voucher and pays 340. Foundry promises to reimburse 45; the workshop bears the remaining 15. A service fee of 30 is deducted from the buyer's payment before the workshop receives it. The workshop receives 310 on Monday and 45 on Friday, for 355 total rather than the 370 it would receive without the voucher. The agreed discount is 60 = 45 + 15. For Foundry, the service fee less the reimbursement is -15 before other costs.",
    "Một buổi học có giá thường 400 nghìn đồng. Dùng mã, khách trả 340. Foundry cam kết bù 45, xưởng chịu 15 còn lại. Phí dịch vụ 30 được trừ từ tiền khách trả trước khi chuyển cho xưởng. Xưởng nhận 310 hôm thứ Hai và 45 hôm thứ Sáu, tổng cộng 355 thay vì 370 nếu không giảm giá. Khoản giảm 60 gồm 45 của Foundry và 15 của xưởng. Về phía Foundry, lấy 30 tiền phí trừ 45 tiền bù thì âm 15, chưa tính chi phí khác.",
  ),
  variationTitle: t(
    "The reimbursement misses the vendor's bill date",
    "Tiền bù về sau hạn trả tiền vật tư",
  ),
  variation: t(
    "The workshop owes 330 on Wednesday and has no other available balance. Under the voucher it is 20 short on Wednesday even though total receipts reach 355 on Friday. Moving a promised reimbursement forward can solve this timing problem without increasing the discount.",
    "Xưởng phải trả 330 hôm thứ Tư và không có sẵn khoản nào khác. Với mã giảm giá, đến thứ Tư xưởng còn thiếu 20, dù thứ Sáu sẽ nhận đủ tổng cộng 355. Chuyển ngày bù sớm hơn có thể giải quyết khoản thiếu tạm thời mà không cần tăng mức giảm giá.",
  ),
  practice: [
    t(
      "At the regular price of 500, a buyer pays 420 after a voucher. The platform reimburses 50 on Friday. Before paying the vendor on Monday, it deducts a 35 fee. What is the vendor's total, its Monday cash and its loss relative to an undiscounted sale with the same fee?",
      "Giá thường 500, khách dùng mã nên chỉ trả 420. Nền tảng bù 50 hôm thứ Sáu. Trước khi chuyển cho xưởng hôm thứ Hai, nền tảng trừ phí 35. Tổng tiền xưởng nhận là bao nhiêu, thứ Hai có bao nhiêu và xưởng chịu giảm bao nhiêu so với bán không giảm giá với cùng mức phí?",
    ),
    t(
      "Monday cash is 385, total receipts are 435, and the reduction is 465 - 435 = 30. The reimbursement explains why the vendor does not bear all 80 of the buyer's discount.",
      "Thứ Hai có 385, tổng nhận 435 và phần xưởng chịu là 465 - 435 = 30. Nhờ được bù, xưởng không phải gánh cả 80 mà khách được giảm.",
    ),
  ],
  check: [
    t(
      "Which number can a vendor use to cover a bill before reimbursement?",
      "Trước ngày được bù, xưởng dùng số nào để kiểm tra có đủ trả hóa đơn không?",
    ),
    t(
      "Cash actually received and available by the bill date.",
      "Tiền đã về và dùng được trước hạn trả.",
    ),
    t(
      "The regular price multiplied by voucher orders.",
      "Giá thường nhân số đơn dùng mã.",
    ),
    t(
      "The promised reimbursement regardless of its date.",
      "Tiền được hứa bù bất kể ngày về.",
    ),
  ],
  minutes: 26,
});

export const readingFunnelAge = crowdLesson({
  key: "compare-checkout-outcomes-at-the-same-order-age",
  title: t(
    "Compare checkout cohorts after the same wait",
    "So kết quả thanh toán sau cùng một khoảng chờ",
  ),
  concept: t(
    "The same number of orders can produce different observed settlement rates simply because one group has had less time. A fixed follow-up window distinguishes a genuine service target from the limit of the current report.",
    "Hai nhóm có cùng số đơn vẫn có thể cho tỷ lệ thực thu khác nhau chỉ vì một nhóm chưa được theo dõi đủ lâu. Chốt cùng khoảng theo dõi giúp phân biệt đơn không đạt thời hạn phục vụ với đơn chưa đủ thời gian để kết luận.",
  ),
  method: t(
    "Start the clock at an order's first eligible checkout, not at each retry. Measure settlement within 48 hours for orders that have all had 48 hours to settle. Keep the recent orders in a separate line with the count pending follow-up. Report explicit cancellation separately if the product team needs to know why an order did not settle.",
    "Bắt đầu tính giờ từ lần vào bước thanh toán đủ điều kiện đầu tiên của mỗi đơn, không đặt lại đồng hồ khi khách thử lần nữa. Đo thực thu trong 48 giờ ở nhóm đơn đã theo dõi đủ 48 giờ. Ghi riêng số đơn mới còn phải theo dõi. Nếu cần tìm nguyên nhân không thực thu, báo thêm số đơn đã xác nhận hủy.",
  ),
  worked: t(
    "At Friday noon, Monday's 80 orders have all had 48 hours. Sixty settled within 48 hours, eight more settled later, and twelve have not settled. The comparable 48-hour result is 60/80 = 75%, not 68/80. Thursday has 50 orders with 26 settled by Friday noon, but none has completed follow-up. Do not announce a fall from 75% to 52%. When Thursday's window closes, suppose 40 settled on time: Thursday then reaches 80%, five percentage points above Monday.",
    "Đến trưa thứ Sáu, cả 80 đơn hôm thứ Hai đều đã qua 48 giờ: 60 đơn thực thu trong hạn, tám đơn thu muộn hơn và 12 đơn chưa thu. Tỷ lệ trong 48 giờ là 60/80 = 75%, không phải 68/80. Thứ Năm có 50 đơn, 26 đơn đã thu tính đến trưa thứ Sáu, nhưng chưa đơn nào được theo dõi đủ 48 giờ. Chưa thể nói tỷ lệ giảm từ 75% xuống 52%. Khi theo dõi đủ, giả sử có 40 đơn thu đúng hạn: nhóm thứ Năm đạt 80%, cao hơn nhóm thứ Hai năm điểm phần trăm.",
  ),
  variationTitle: t(
    "Change the target, not just the denominator",
    "Đổi thời hạn thì phải tính lại kết quả",
  ),
  variation: t(
    "For a 24-hour target, suppose Monday had only 50 timely payments. Its 24-hour rate is 62.5%. To compare Thursday, use its per-order settlement times to calculate the same 24-hour result. Do not set a different deadline for each cohort just to use all recent observations.",
    "Nếu đặt hạn 24 giờ, giả sử thứ Hai có 50 đơn thu trong hạn đó. Tỷ lệ 24 giờ là 62,5%. Muốn so với thứ Năm, dùng giờ thực thu từng đơn và tính theo cùng hạn 24 giờ. Không đặt mỗi nhóm một hạn chỉ để tận dụng hết dữ liệu mới.",
  ),
  practice: [
    t(
      "Of 100 orders shown on a dashboard, 75 completed a 48-hour follow-up. Of those 75, 48 settled within the window, 9 settled later and 18 remain unpaid. The other 25 are still being followed. Report the 48-hour rate and the number not yet eligible for that report.",
      "Trong 100 đơn trên bảng theo dõi, 75 đơn đã được theo dõi đủ 48 giờ. Trong 75 đơn đó, 48 đơn thu trong hạn, 9 đơn thu muộn và 18 đơn chưa thu. Còn 25 đơn vẫn đang theo dõi. Báo tỷ lệ thực thu trong 48 giờ và số đơn chưa đủ điều kiện đưa vào phép tính.",
    ),
    t(
      "The comparable rate is 48/75 = 64%; the 25 still in follow-up are reported separately. Nine late payments cannot improve the rate for the original deadline.",
      "Tỷ lệ là 48/75 = 64%; ghi riêng 25 đơn chưa theo dõi đủ thời gian. Chín khoản thu muộn không làm tăng tỷ lệ đúng hạn đã đặt.",
    ),
  ],
  check: [
    t(
      "How should the 48-hour report treat an order aged 20 hours?",
      "Đơn mới được 20 giờ nên ghi thế nào trong báo cáo 48 giờ?",
    ),
    t(
      "Show it separately as not yet observed for 48 hours.",
      "Ghi riêng vào nhóm chưa theo dõi đủ 48 giờ.",
    ),
    t("Count it as failed at 48 hours.", "Tính là đã quá hạn 48 giờ."),
    t(
      "Restart follow-up each time the buyer retries.",
      "Bắt đầu lại thời gian theo dõi mỗi khi khách thử lại.",
    ),
  ],
  minutes: 26,
});

export const readingSharedInventory = crowdLesson({
  key: "budget-shared-physical-inventory-across-sales-channels",
  title: t(
    "Allocate shared inventory across two storefronts",
    "Chia lượng hàng thực có cho hai nơi nhận đơn",
  ),
  concept: t(
    "Two storefronts can advertise one workshop's kits. Even if both storefronts know the listings refer to the same workshop, they can still promise more kits than it can deliver. Set limits on commitments against the stock, not limits on how many listings can exist.",
    "Hai kênh bán có thể cùng giới thiệu bộ dụng cụ của một xưởng. Dù biết các tin đều thuộc cùng xưởng, hai kênh vẫn có thể nhận vượt số bộ xưởng giao được. Cần giới hạn số bộ đã cam kết so với hàng có thể giao, chứ không phải số tin đăng.",
  ),
  method: t(
    "Subtract paid commitments and outstanding holds from fulfillable stock. Reserve the remaining units centrally, or divide them into quotas that cannot be used twice. A transfer between channels must first reduce the sending channel's unused quota; do not transfer units held for a customer.",
    "Lấy lượng hàng có thể giao trừ số đã bán và số còn giữ chỗ. Dùng một sổ giữ chung cho phần còn lại, hoặc cấp hạn mức riêng sao cho mỗi bộ chỉ có thể được hứa một lần. Khi chuyển hạn mức, trước hết giảm phần chưa dùng ở kênh chuyển đi; không chuyển những bộ đang giữ cho khách.",
  ),
  worked: t(
    "A workshop has 48 shippable kits, 32 paid commitments and two live holds. There are 14 kits uncommitted. Give Foundry a quota of nine and the partner five. During the morning, Foundry promises six and the partner promises four. Three and one unused units remain. The partner asks for five more: Foundry can transfer two of its unused units, so the partner can take three new orders, not five. There are then 47 units committed or held and one still unallocated at Foundry.",
    "Xưởng có 48 bộ sẵn sàng giao, 32 bộ đã bán và hai bộ đang giữ. Còn 14 bộ chưa hứa giao. Cấp cho Foundry chín bộ, đối tác năm bộ. Buổi sáng, Foundry hứa giao sáu bộ, đối tác hứa giao bốn. Hạn mức chưa dùng còn lần lượt ba và một. Đối tác muốn nhận thêm năm đơn: chuyển hai bộ chưa dùng từ Foundry sang thì đối tác chỉ nhận thêm được ba đơn. Lúc đó đã bán hoặc giữ 47 bộ, còn một bộ chưa cam kết ở Foundry.",
  ),
  variationTitle: t(
    "A damaged kit changes capacity",
    "Hàng hỏng làm giảm số bộ có thể giao",
  ),
  variation: t(
    "If two kits are damaged after the transfer, fulfillable stock drops to 46 against 47 already promised or held. Stop making new offers and record a shortfall of one. Check whether a hold can expire normally or the vendor can supply a replacement; do not assume that deleting a listing cancels any existing promise.",
    "Nếu hai bộ bị hỏng sau khi chuyển hạn mức, chỉ còn 46 bộ giao được trong khi đã hứa hoặc giữ 47 bộ. Dừng nhận đơn mới và ghi nhận thiếu một bộ. Kiểm tra có lượt giữ nào sẽ hết hạn theo quy định hoặc xưởng có hàng thay thế không. Xóa tin đăng không làm mất cam kết với khách cũ.",
  ),
  practice: [
    t(
      "A second workshop starts with 30 units, 17 sold and three held. Channel A can use six of the remaining units and channel B four. A uses five, B uses two, and one original hold closes unused and returns to a central pool. Find total free stock and how much of it B may promise before receiving any transfer.",
      "Xưởng thứ hai có 30 bộ, đã bán 17, đang giữ ba. Kênh A được dùng sáu bộ còn lại, B được dùng bốn. A dùng năm, B dùng hai, và một lượt giữ cũ đã đóng, trả một bộ về kho chung. Còn bao nhiêu bộ chưa cam kết? B được hứa giao bao nhiêu bộ trong số đó nếu chưa nhận bổ sung hạn mức?",
    ),
    t(
      "Four kits are free: A has one unused unit, B has two, and one is in the central pool. B can promise only two without a transfer or new allocation.",
      "Còn bốn bộ chưa cam kết: A còn một, B còn hai, kho chung còn một. Khi chưa được chuyển hoặc cấp thêm hạn mức, B chỉ có thể hứa giao hai bộ.",
    ),
  ],
  check: [
    t(
      "Which record makes an inventory transfer auditable?",
      "Cần lưu gì để kiểm tra một lần chuyển hạn mức?",
    ),
    t(
      "A timestamped decrease and increase against the same inventory lot.",
      "Mốc giờ và số giảm, số tăng cùng tham chiếu đến một lô hàng.",
    ),
    t(
      "A new platform listing ID without any quantity.",
      "Mã tin đăng mới nhưng không có số lượng.",
    ),
    t("The combined number of page views.", "Tổng lượt xem hai trang."),
  ],
  minutes: 29,
});

export const readingVendorConcentration = crowdLesson({
  key: "measure-vendor-dependence-before-expanding-marketplace-volume",
  title: t(
    "Check whether a busier marketplace depends on one vendor",
    "Kiểm tra nền tảng có lệ thuộc vào một xưởng khi số đơn tăng",
  ),
  concept: t(
    "Serving more orders is not the same as spreading fulfillment across more vendors. If many orders rely on one workshop, a disruption at that workshop can affect a larger slice of the market. Concentration measures exposure, not the probability that a workshop will fail.",
    "Phục vụ nhiều đơn hơn không đồng nghĩa đơn được chia đều cho nhiều xưởng hơn. Nếu nhiều đơn do một xưởng đảm nhiệm, trục trặc ở xưởng đó có thể ảnh hưởng đến phần lớn hơn của thị trường. Độ tập trung cho biết mức độ lệ thuộc, không cho biết xác suất xưởng gặp sự cố.",
  ),
  method: t(
    "Group fulfilled orders by actual vendor rather than by listing ID. Compare the largest vendor's share and the sum of squared shares. Use proportions between 0 and 1, and the same geography, category and time window. If there are no fulfilled orders, neither measure is defined.",
    "Gộp đơn đã giao theo xưởng thực hiện, không gộp theo mã tin đăng. So tỷ trọng của xưởng lớn nhất và tổng bình phương các tỷ trọng. Dùng tỷ trọng từ 0 đến 1, giữ cùng địa bàn, loại hàng và khoảng thời gian. Nếu chưa giao đơn nào thì không tính được hai chỉ tiêu.",
  ),
  worked: t(
    "In week A, vendors fulfill 40, 30, 20 and 10 orders. The largest share is 40%, and the sum of squared shares is 0.40² + 0.30² + 0.20² + 0.10² = 0.30. In a comparable week B, the counts are 90, 30, 20 and 10. Total orders rise from 100 to 150; the largest share rises to 60%. The sum of squared shares is about 0.4222. Before expanding, test how many of the largest vendor's orders another vendor can actually handle, not just how many other vendors are listed.",
    "Tuần A, bốn xưởng giao lần lượt 40, 30, 20 và 10 đơn. Xưởng lớn nhất chiếm 40%; tổng bình phương tỷ trọng là 0,40² + 0,30² + 0,20² + 0,10² = 0,30. Tuần B có thể so sánh với tuần A, bốn xưởng giao 90, 30, 20 và 10 đơn. Tổng số đơn tăng từ 100 lên 150, tỷ trọng xưởng lớn nhất lên 60%, còn tổng bình phương tỷ trọng khoảng 0,4222. Trước khi mở rộng, hãy thử xem xưởng khác thực sự gánh thay được bao nhiêu đơn của xưởng lớn nhất, đừng chỉ đếm số xưởng có tin đăng.",
  ),
  variationTitle: t(
    "A second listing is not a second vendor",
    "Đăng thêm tin không làm tăng số xưởng độc lập",
  ),
  variation: t(
    "The largest vendor in week B divides its 90 orders between two listings, 60 and 30. Grouping by listing would show a misleading largest share of 40%. Grouping by vendor still shows 60%. Verify whether affiliated vendors rely on the same facility before treating them as independent backup capacity.",
    "Xưởng lớn nhất tuần B chia 90 đơn vào hai tin, một tin 60 và một tin 30. Nếu gộp theo tin thì tỷ trọng lớn nhất chỉ còn 40%, dễ gây hiểu nhầm. Gộp theo xưởng vẫn là 60%. Với các xưởng có liên kết, cần kiểm tra có dùng chung một cơ sở không trước khi coi đó là nguồn dự phòng độc lập.",
  ),
  practice: [
    t(
      "Four vendors currently handle 50, 25, 15 and 10 orders. If the largest pauses, the other three can handle at most 12, 8 and 5 orders in addition to their original work. How many of the paused vendor's orders remain uncovered, and why doesn't a count of three backups answer this question?",
      "Bốn xưởng xử lý 50, 25, 15 và 10 đơn. Nếu xưởng lớn nhất tạm dừng, ba xưởng còn lại có thể nhận thêm tối đa 12, 8 và 5 đơn ngoài phần việc cũ. Còn bao nhiêu đơn của xưởng tạm dừng chưa có ai nhận, và vì sao đếm được ba xưởng dự phòng vẫn chưa trả lời được câu hỏi?",
    ),
    t(
      "Backup covers 12 + 8 + 5 = 25, leaving 25 orders uncovered, assuming every backup slot suits the affected orders. A vendor count tells you neither spare capacity nor whether the vendors can produce the requested kits.",
      "Có thể nhận thay 12 + 8 + 5 = 25, còn 25 đơn chưa có chỗ, với giả định mọi suất dự phòng đều phù hợp với đơn bị ảnh hưởng. Số xưởng không cho biết họ còn bao nhiêu công suất hoặc có làm được đúng bộ dụng cụ khách đặt không.",
    ),
  ],
  check: [
    t(
      "Does splitting one vendor's orders across listings reduce actual dependency?",
      "Chia đơn của một xưởng sang nhiều tin có làm giảm lệ thuộc thực tế không?",
    ),
    t(
      "No. Fulfillment remains with the same vendor.",
      "Không. Đơn vẫn do cùng một xưởng thực hiện.",
    ),
    t(
      "Yes. Each listing adds an independent vendor.",
      "Có. Mỗi tin thêm một xưởng độc lập.",
    ),
    t(
      "Yes, as long as the total number of orders does not change.",
      "Có, miễn tổng số đơn không đổi.",
    ),
  ],
  minutes: 28,
});

export const readingPilotWorkload = crowdLesson({
  key: "value-operating-work-before-scaling-a-marketplace-pilot",
  title: t(
    "Price the work behind a better checkout result",
    "Tính chi phí xử lý phát sinh khi cải tiến thanh toán",
  ),
  concept: t(
    "Two flows may both meet service targets, yet one may depend on much more staff time. That work can fit today's shift but exceed the hours available when the pilot scales. Track incremental time and money separately from existing fixed overhead.",
    "Hai quy trình đều có thể đạt yêu cầu phục vụ nhưng một quy trình ngốn nhiều giờ công hơn. Hiện nay có thể xoay xở trong ca, nhưng khi mở rộng số giờ cần có thể vượt số giờ có sẵn. Theo dõi giờ công và tiền phát sinh riêng với chi phí cố định vốn đã có.",
  ),
  method: t(
    "For comparable weekly demand, convert routine and exception counts to minutes with separate handling times. Then compare both extra margin and total staff hours against a cap. Use the given hourly staffing rate only if the capacity really can be bought at that rate.",
    "Với cùng lượng đơn mỗi tuần, lấy số hồ sơ thường và hồ sơ ngoại lệ nhân với số phút xử lý tương ứng, rồi cộng lại. So cả tiền ròng tăng thêm lẫn số giờ công với giới hạn về người. Chỉ dùng mức giá thuê theo giờ cho trước nếu thực sự mua được giờ công theo mức đó.",
  ),
  worked: t(
    "Flow A generates 160 routine cases at three minutes and 20 exceptions at 18 minutes, totaling 14 hours. Flow B generates 150 routine cases and 30 exceptions, totaling 16.5 hours. After fees and other costs but before labor, A leaves 3,100 thousand VND and B leaves 3,330. At 80 thousand per paid hour, A leaves 1,980 and B leaves 2,010. With 16 staff hours available, B does not fit even though it leaves 30 more if the extra time can be bought at 80. A fits and leaves two hours unused.",
    "Quy trình A có 160 hồ sơ thường, ba phút mỗi hồ sơ, và 20 ngoại lệ, 18 phút mỗi hồ sơ, tổng 14 giờ. B có 150 hồ sơ thường và 30 ngoại lệ, tổng 16,5 giờ. Sau phí và chi phí khác, nhưng chưa trừ công xử lý, A còn 3.100 nghìn và B còn 3.330 nghìn. Nếu mỗi giờ công tốn 80 nghìn, A còn 1.980 và B còn 2.010. Khi chỉ bố trí được 16 giờ, B không chạy được dù có thể còn hơn A 30 nếu mua được số giờ bổ sung với cùng mức giá 80. A chạy được và còn dư hai giờ.",
  ),
  variationTitle: t(
    "Extra time costs more than a regular hour",
    "Giờ bổ sung đắt hơn giờ trong ca",
  ),
  variation: t(
    "Suppose the team can buy the last half-hour at a premium. B's incremental cash advantage is 30 at the standard rate. A premium greater than 60 thousand per extra hour would consume more than that over half an hour; at exactly 60 extra per hour they tie. Staffing availability and the price of that specific half-hour matter.",
    "Giả sử có thể thuê thêm nửa giờ với phụ phí. Tính theo giá thường, B còn hơn A 30 nghìn. Nếu phụ phí cao hơn 60 nghìn cho mỗi giờ bổ sung, riêng nửa giờ đã tốn thêm quá 30; đúng mức 60 thì hai phương án hòa nhau. Cần biết có người làm thêm được hay không và giá của chính nửa giờ đó.",
  ),
  practice: [
    t(
      "Return to the original 16-hour cap. A system change reduces B's handling time per exception from 18 to 16 minutes and costs 90 thousand per week. Does it now fit? Which flow leaves more money at the original staffing rate?",
      "Quay lại giới hạn 16 giờ. Một thay đổi hệ thống làm thời gian xử lý mỗi ngoại lệ của B giảm từ 18 còn 16 phút và tốn 90 nghìn mỗi tuần. Giờ B có chạy được không? Với giá giờ công ban đầu, phương án nào còn nhiều tiền hơn?",
    ),
    t(
      "B saves 30 × 2 minutes = one hour, so it now fits at 15.5 hours. It leaves 3,330 - 15.5 × 80 - 90 = 2,000 thousand. That is 20 more than A, but A keeps 1.5 more staff hours available for unexpected work.",
      "B tiết kiệm 30 × 2 phút = một giờ, nên còn 15,5 giờ và đã chạy được. Phần còn lại là 3.330 - 15,5 × 80 - 90 = 2.000 nghìn, hơn A 20 nghìn. Tuy vậy, A để dành được thêm 1,5 giờ cho việc phát sinh.",
    ),
  ],
  check: [
    t(
      "At the original times, why is B not feasible under a 16-hour cap?",
      "Với thời gian xử lý ban đầu, vì sao B không khả thi khi giới hạn 16 giờ?",
    ),
    t(
      "Its case mix requires 16.5 staff hours.",
      "Số hồ sơ thường và ngoại lệ của B cần tổng 16,5 giờ công.",
    ),
    t("It has more routine cases than A.", "B có nhiều hồ sơ thường hơn A."),
    t(
      "Its contribution after labor is negative.",
      "Sau khi trả công, khoản còn lại của B bị âm.",
    ),
  ],
  minutes: 27,
});
