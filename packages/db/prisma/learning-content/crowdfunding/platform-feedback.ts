import { t } from "./model";

export const platformFeedback: Readonly<Record<string, ReturnType<typeof t>>> =
  {
    "theory-two-sided-platforms-and-intermediation": t(
      "Checkout takes place after a match. Compare how many eligible matched orders reach settlement within the same time window. More registered organizers or listings may change how many orders enter checkout, but do not show whether checkout works better.",
      "Người mua chỉ đến bước thanh toán sau khi ghép được đơn. Hãy so tỷ lệ đơn đã ghép đủ điều kiện thực thu trong cùng khoảng thời gian. Thêm nhà tổ chức hay bài đăng có thể làm tăng số đơn đến bước này, nhưng không chứng minh thanh toán tốt hơn.",
    ),
    "distinguish-crowdsourcing-funding-and-prediction": t(
      "The project needs money it can spend on production. A vote tells the organizer which design people prefer, and a prediction reflects beliefs about a later event. Neither brings in spendable funds unless there is a separate mechanism to collect them.",
      "Dự án cần tiền có thể chi cho sản xuất. Bình chọn cho biết mọi người thích bản thiết kế nào; dự đoán cho biết họ nghĩ sự kiện gì sẽ xảy ra. Cả hai không tạo ra tiền dùng được nếu không có cách thu tiền riêng.",
    ),
    "interpret-a-binary-prediction-quote-with-a-spread": t(
      "The midpoint is (100 + 140)/2 = 120 points, or 120/200 = 0.60 of the payoff. Neither side has offered to trade at 120 in this quote, and the quote alone does not establish how often the event will occur.",
      "Trung điểm là (100 + 140)/2 = 120 điểm, bằng 120/200 = 0,60 mức chi trả. Trong báo giá này chưa có bên nào chào giao dịch ở 120 điểm. Chỉ từ báo giá cũng chưa thể kết luận sự kiện xảy ra với xác suất bao nhiêu.",
    ),
    "distinguish-network-effects-from-marketplace-growth": t(
      "The change is on the organizer side, but the benefit is on the other side: backers can choose from more projects that meet their needs. Help between backers is a same-side effect; duplicate accounts do not add matching options.",
      "Thay đổi nằm ở phía nhà tổ chức, nhưng người hưởng lợi là phía còn lại: người góp có thêm dự án phù hợp để chọn. Người góp giúp nhau là tác động cùng phía; tài khoản trùng không làm tăng số lựa chọn.",
    ),
    "count-unique-open-offers-when-organizers-use-two-platforms": t(
      "The two listings refer to the same project and its output. Keep both placements if you are tracking where it appears, but group them under one verified project when counting distinct offers.",
      "Hai bài đăng cùng nói về một dự án và cùng một nguồn hàng. Giữ cả hai nếu cần biết dự án xuất hiện ở đâu, nhưng gộp theo mã dự án đã xác minh khi đếm số đề nghị khác nhau.",
    ),
    "budget-shared-physical-inventory-across-sales-channels": t(
      "One record releases units from the old channel and the other adds the same units to the new channel. A shared lot ID and timestamp let you check that the transfer neither creates extra stock nor counts one kit as available in both places.",
      "Một dòng ghi giảm số bộ dành cho kênh cũ, dòng còn lại ghi tăng đúng số đó cho kênh mới. Mã lô và thời điểm chung giúp kiểm tra việc chuyển không làm tăng tổng tồn kho và không tính một bộ ở cả hai nơi.",
    ),
    "compare-who-pays-the-platform-with-the-same-total-fee": t(
      "A 40,000 VND decrease in the workshop's fee is offset by a 40,000 increase in the backer's fee. The platform still collects the same total per settled order, but who pays changes, as do the checkout price and the workshop's net receipts.",
      "Phí bên xưởng giảm 40.000 đồng, đúng bằng phần tăng bên người góp. Nền tảng vẫn thu tổng phí như cũ trên mỗi đơn thực thu, nhưng người chịu phí thay đổi, kéo theo giá thanh toán và tiền xưởng thực nhận thay đổi.",
    ),
    "identify-who-funds-a-reimbursed-voucher": t(
      "A promised reimbursement is not yet cash. Start with what the vendor actually received, and add the reimbursement only if it reaches the vendor and becomes usable before the bill is due.",
      "Khoản hoàn bù đã hứa chưa phải là tiền trong tài khoản. Bắt đầu từ số nhà bán thực nhận; chỉ cộng khoản hoàn bù nếu tiền về và dùng được trước hạn thanh toán hóa đơn.",
    ),
    "test-marketplace-contribution-after-costs-and-failed-attempts": t(
      "The processor bills the attempt, not the outcome. Include failed and successful attempts in the fee calculation, even though some never become settled orders and others are still waiting for payout.",
      "Bên xử lý thu phí theo lượt thử, không theo kết quả. Tính cả lượt thành công lẫn lượt thất bại vào chi phí, kể cả khi một số đơn không thu được tiền và một số đơn khác còn chờ chuyển tiền.",
    ),
    "compare-marketplace-conversion-on-equivalent-cohorts": t(
      "The overall rate is a weighted average of the channel rates, with visitor shares as weights. If more visits come from the channel with the lower rate, the overall rate can fall even though neither channel got worse.",
      "Tỷ lệ chung là bình quân các tỷ lệ theo kênh, với trọng số là tỷ trọng lượt truy cập mỗi kênh. Nếu lượt truy cập dồn về kênh có tỷ lệ thấp hơn, tỷ lệ chung có thể giảm dù từng kênh vẫn giữ nguyên kết quả.",
    ),
    "compare-checkout-outcomes-at-the-same-order-age": t(
      "At 20 hours the order still has 28 hours to reach the observation cutoff. Leave it in a separate incomplete-follow-up group rather than labelling it a failure. A retry is a new event on the same order, not a new start time.",
      "Đơn mới được theo dõi 20 giờ, còn 28 giờ nữa mới đến mốc đối chiếu. Xếp riêng vào nhóm chưa đủ thời gian theo dõi, không ghi là thất bại. Lượt thử lại là sự kiện mới của cùng đơn, không làm đổi thời điểm bắt đầu.",
    ),
    "measure-compatible-matches-under-capacity": t(
      "U can use only basic; V can use either kit. Reserve the single basic slot for U and assign travel to V. Giving basic to both runs out of capacity, while giving travel to U violates compatibility.",
      "U chỉ dùng được bộ cơ bản; V dùng được cả hai loại. Dành suất cơ bản duy nhất cho U và giao bộ mang theo cho V. Cấp bộ cơ bản cho cả hai thì thiếu suất; giao bộ mang theo cho U thì không phù hợp.",
    ),
    "compare-price-time-and-equal-share-allocation": t(
      "The requests total 12 units. The early request accounts for 8/12 and the late one for 4/12, so distributing six units in that ratio gives four and two. Six and zero would follow arrival order; three and three would split equally by requester.",
      "Tổng yêu cầu là 12 đơn vị. Lệnh sớm chiếm 8/12, lệnh muộn chiếm 4/12, nên chia 6 theo tỷ lệ đó được 4 và 2. Chia 6 và 0 là ưu tiên theo thời điểm đến; chia 3 và 3 là chia đều theo người.",
    ),
    "compare-a-public-queue-rule-with-matched-opportunity": t(
      "Utilization measures how many slots are filled. It does not show who received a slot or whether the time suited them. Compare the allocations with people's acceptable and preferred slots before judging who benefited.",
      "Tỷ lệ sử dụng cho biết có bao nhiêu suất được lấp đầy, chứ không cho biết ai nhận được suất hay giờ đó có phù hợp không. Hãy đối chiếu kết quả phân suất với những giờ từng người chấp nhận hoặc ưu tiên trước khi kết luận ai được lợi.",
    ),
    "release-a-held-slot-after-confirmed-expiry": t(
      "The same seat cannot be committed to two buyers. An elapsed deadline is not proof that a pending booking closed. Check that the first booking is confirmed expired and closed, then offer the freed seat.",
      "Không thể giữ một chỗ cho hai người mua cùng lúc. Quá hạn chưa chứng minh lượt đặt đang chờ đã đóng. Xác nhận lượt đặt cũ đã hết hiệu lực và được đóng rồi mới mời người khác nhận chỗ.",
    ),
    "design-a-pilot-when-two-groups-share-marketplace-capacity": t(
      "With shared stock already fully allocated, extra matches in one group can be taken from the other group. Compare combined matches and look for displacement before assuming the pilot created new capacity or new total matches.",
      "Khi kho dùng chung đã được phân hết, nhóm này ghép thêm đơn có thể vì nhóm kia mất đơn. Hãy xem tổng số đơn ghép của cả hai và kiểm tra có sự dịch chuyển giữa nhóm hay không trước khi kết luận chương trình tạo thêm năng lực hoặc tăng số đơn ghép.",
    ),
    "measure-vendor-dependence-before-expanding-marketplace-volume": t(
      "A new listing does not add another source of supply. Add together all orders fulfilled by the same vendor: if that vendor stops shipping, every listing served by it can be affected at once.",
      "Bài đăng mới không tạo thêm nguồn hàng. Gộp tất cả đơn do cùng một nhà bán giao: nếu nhà bán đó ngừng giao, mọi bài đăng do họ phục vụ đều có thể bị ảnh hưởng cùng lúc.",
    ),
    "audit-an-order-from-match-to-settlement-and-payout": t(
      "K03 matched on day 2 and settled on day 3, so both events belong in the day-4 report. Its payout is scheduled for day 6. A future scheduled transfer is not evidence that the workshop has already received the money.",
      "K03 được ghép ngày 2 và thực thu ngày 3 nên cả hai mốc đều vào báo cáo ngày 4. Khoản chuyển cho xưởng dự kiến ngày 6. Có lịch chuyển sau này không có nghĩa là xưởng đã nhận tiền.",
    ),
    "distinguish-duplicate-payment-events-from-retries": t(
      "A copied event with the same attempt reference is the same attempt reported twice. The failed attempt and the retry have separate references and are different processing attempts on the same order.",
      "Hai dòng giống hệt và cùng mã lượt thử là một lượt được ghi hai lần. Lượt thất bại và lượt thử lại có mã riêng nên là hai lượt xử lý khác nhau của cùng một đơn hàng.",
    ),
    "bridge-gross-receipts-to-cash-at-clearing": t(
      "The processor retained the new reserve instead of depositing it. Subtract it when reconciling the current deposit. It is neither earned income nor a change to the number of orders; a future release is recorded separately.",
      "Bên xử lý giữ lại khoản dự phòng mới thay vì chuyển vào tài khoản. Trừ khoản này khi đối chiếu tiền về đợt hiện tại. Nó không phải doanh thu và không làm đổi số đơn; khi được trả lại thì ghi riêng.",
    ),
    "reconcile-payout-queue-inflows-and-capacity": t(
      "The closing count can be identical even if one queue has waited far longer. Measure time since each open item became eligible for payout; this shows how long the current backlog has been eligible but unpaid.",
      "Hai hàng chờ có thể còn cùng số hồ sơ cuối kỳ dù một bên đã chờ lâu hơn nhiều. Đo từ thời điểm từng hồ sơ đủ điều kiện chuyển tiền để biết hồ sơ tồn đã đủ điều kiện nhưng chưa được trả bao lâu.",
    ),
    "compare-platform-roles-in-reward-funding-and-marketplace-lending": t(
      "A reward pledge is a promise to support an offer; loan repayment is performance under a credit contract. Before comparing rates or totals, identify what was promised, what event actually occurred, and whether the record counts orders, transfers or money.",
      "Cam kết góp để nhận phần thưởng là lời hứa ủng hộ; trả nợ là thực hiện nghĩa vụ theo hợp đồng vay. Trước khi so tỷ lệ hay tổng tiền, xác định lời hứa, sự kiện đã xảy ra và đơn vị đang đếm: đơn hàng, lượt chuyển hay số tiền.",
    ),
    "compare-direct-matching-with-an-intermediated-market": t(
      "The platform paid 12 million and recovered 9, a loss of 3 million relative to what it paid. The face amount is not its purchase cost. Without recourse, it cannot send this loss back to the seller under the stated terms.",
      "Nền tảng trả 12 triệu và thu hồi 9 triệu, lỗ 3 triệu so với giá mua. Số tiền danh nghĩa của khoản phải thu không phải giá vốn. Theo điều khoản không truy đòi trong bài, nền tảng không bắt bên bán gánh khoản lỗ này.",
    ),
    "value-operating-work-before-scaling-a-marketplace-pilot": t(
      "Count routine and exception work at their respective handling times. These add to 16.5 staff hours for B, half an hour over the limit. Favorable contribution after labor would not create the missing staff time.",
      "Tính riêng hồ sơ thường và hồ sơ ngoại lệ theo thời gian xử lý của từng loại. Phương án B cần 16,5 giờ công, vượt giới hạn nửa giờ. Dù kết quả tài chính sau chi phí nhân công tốt, vẫn không có thêm nửa giờ để xử lý.",
    ),
    "compare-checkout-and-payout-changes-at-the-same-demand": t(
      "Settlement measures whether customer payments clear; the closing queue measures eligible payments still waiting to go out. The fast option leaves 21 waiting against a limit of 10, so its checkout improvement does not make the overall plan feasible.",
      "Tỷ lệ thực thu đo tiền khách đã thanh toán thành công; hàng chờ cuối kỳ đếm khoản đủ điều kiện nhưng chưa chuyển đi. Phương án nhanh còn 21 khoản chờ, vượt giới hạn 10, nên cải thiện thu tiền vẫn chưa đủ để phương án đạt yêu cầu.",
    ),
    "compare-processor-clearing-terms-and-payout-readiness": t(
      "Compare River's actual matched deposit with the amount eligible for payout under the schedule. It is 50,000 VND short. A positive operating contribution or a reserve held by the processor is not extra cash available for this transfer.",
      "Đối chiếu khoản thực về tài khoản của River với số đến hạn phải chuyển. River thiếu 50.000 đồng. Khoản thu còn dư sau chi phí hay tiền dự phòng do bên xử lý giữ không làm tăng số tiền sẵn để chuyển lần này.",
    ),
    "diagnose-the-marketplace-bottleneck-with-a-cohort-worksheet": t(
      "Start with the 90 settled orders. Of those, 65 have been paid out. Dividing by 200 mixes orders with searches; dividing 90 by 96 instead answers how many matched orders settled.",
      "Bắt đầu từ 90 đơn đã thực thu, trong đó có 65 đơn đã chuyển tiền. Chia cho 200 là trộn đơn hàng với lượt tìm kiếm; lấy 90 chia 96 lại trả lời tỷ lệ thực thu trong số đơn đã ghép.",
    ),
  };
