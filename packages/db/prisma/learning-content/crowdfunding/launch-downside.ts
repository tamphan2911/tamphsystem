import { crowdLesson, t } from "./model";

export const readingJointDisruption = crowdLesson({
  key: "stress-paid-demand-and-delivery-cost-in-the-same-scenario",
  title: t(
    "Test a disruption that hits collections and costs together",
    "Thử tình huống tiền thu giảm cùng lúc chi phí tăng",
  ),
  concept: t(
    "A shared disruption can change two inputs at once. A plan may survive separate tests of lower sales and higher costs but fail when both happen in the same week. Use a coherent joint scenario as well as individual checks.",
    "Cùng một sự cố có thể làm đổi hai đầu vào. Phương án vẫn đứng vững khi thử riêng ít đơn hoặc chi phí cao, nhưng có thể thiếu tiền nếu cả hai xảy ra trong cùng tuần. Hãy thử cả tình huống kết hợp có lý do rõ ràng.",
  ),
  method: t(
    "For each scenario use the paid order count, payment fees, cost per delivered order and committed fixed costs. This fiction assumes every order fits capacity and has one delivery. A transport outage can both prevent local customers from completing pickup arrangements and raise the remaining delivery cost. No probabilities are assigned.",
    "Với từng tình huống, dùng số đơn đã trả, phí thanh toán, chi phí mỗi đơn phải giao và chi cố định đã cam kết. Bài giả định xưởng đủ năng lực, mỗi đơn giao một lần. Gián đoạn vận chuyển vừa có thể khiến một số khách không hoàn tất việc nhận hàng, vừa làm các đơn còn lại tốn thêm tiền giao. Không gán xác suất cho tình huống.",
  ),
  worked: t(
    "After payment fees and kit materials, each paid order contributes 220 thousand VND before delivery. Normal delivery costs 60 and fixed costs are 11,000. With 90 orders the remainder is 90 × (220 - 60) - 11,000 = 3,400. With demand alone down to 75 orders the remainder is 1,000. If only delivery increases to 90, the remainder is 700 at 90 orders. With 75 orders and delivery at 90, the remainder is 75 × 130 - 11,000 = -1,250. Two separately survivable changes can produce a joint deficit.",
    "Sau phí thanh toán và vật liệu, mỗi đơn còn 220 nghìn đồng trước tiền giao. Giao bình thường tốn 60 và chi cố định là 11.000. Với 90 đơn còn 90 × (220 - 60) - 11.000 = 3.400. Nếu chỉ giảm còn 75 đơn thì còn 1.000. Nếu chỉ tăng tiền giao lên 90 thì 90 đơn vẫn còn 700. Nhưng nếu vừa còn 75 đơn vừa giao tốn 90, kết quả là 75 × 130 - 11.000 = -1.250. Hai thay đổi chịu được khi xét riêng có thể gây thiếu tiền khi đi cùng nhau.",
  ),
  variationTitle: t(
    "Price a contingency without assuming it restores demand",
    "Tính phương án dự phòng mà không tự tăng lại số đơn",
  ),
  variation: t(
    "A second courier can cap delivery at 75 if booked before launch at no fixed cost. At 75 orders the remainder becomes -125. The cap helps, but still needs a further 125 in confirmed savings or other funding. Do not also restore volume unless there is evidence the courier affects paid orders.",
    "Đơn vị giao khác có thể giữ chi phí ở mức 75 nếu đặt trước, không thu khoản cố định. Với 75 đơn vẫn âm 125. Giới hạn được tiền giao giúp giảm thiếu, nhưng còn cần 125 tiền tiết kiệm đã xác nhận hoặc nguồn bù khác. Không tự đưa số đơn về mức cũ nếu chưa có căn cứ việc đổi đơn vị giao làm tăng đơn đã trả.",
  ),
  practice: [
    t(
      "At 75 orders and fixed costs of 11,000, what is the highest whole-thousand delivery cost per order that avoids a deficit, keeping the pre-delivery 220 contribution?",
      "Giữ 75 đơn, chi cố định 11.000 và mỗi đơn còn 220 trước tiền giao. Chi phí giao theo nghìn đồng nguyên tối đa mỗi đơn là bao nhiêu để không âm?",
    ),
    t(
      "The limit before rounding is 220 - 11,000/75, or roughly 73.33. At 73 there is 25 left; at 74 there is a 50 shortfall. Use 73 as the whole-thousand ceiling.",
      "Mức tối đa chưa làm tròn là 220 - 11.000/75, khoảng 73,33. Giao tốn 73 thì còn 25; 74 thì thiếu 50. Mức nguyên nghìn tối đa là 73.",
    ),
  ],
  check: [
    t("Why keep a joint scenario?", "Vì sao cần giữ tình huống kết hợp?"),
    t(
      "One disruption can reduce orders while increasing the cost per delivery.",
      "Một sự cố có thể vừa làm giảm số đơn vừa tăng chi phí mỗi lần giao.",
    ),
    t(
      "It proves that the worst outcome will occur.",
      "Nó chứng minh kết quả xấu nhất sẽ xảy ra.",
    ),
    t(
      "It lets you count fixed costs only if sales grow.",
      "Nó cho phép chỉ tính chi phí cố định khi số đơn tăng.",
    ),
  ],
  minutes: 28,
});

export const readingTopContributorExposure = crowdLesson({
  key: "check-if-the-funding-trigger-depends-on-a-single-unsettled-backer",
  title: t(
    "Check whether a large pledge is carrying the funding target",
    "Kiểm tra mục tiêu có phụ thuộc vào một cam kết lớn chưa thu tiền không",
  ),
  concept: t(
    "A campaign can appear well above target while depending on a single unfinished payment. A useful stress check separates already collected money from the pending contributions that could move the campaign across the trigger.",
    "Chiến dịch có thể trông như vượt xa mục tiêu nhưng vẫn phụ thuộc vào một thanh toán lớn chưa xong. Khi thử tình huống bất lợi, nên tách tiền đã thu khỏi các khoản đang chờ có thể quyết định việc đạt hay không đạt.",
  ),
  method: t(
    "Use a fictional collection trigger of 80 million VND in cleared payments at the end of the window. Starting from the latest settlement report, add only those currently pending amounts you explicitly assume will clear by the deadline. Compare the shortfall under separate success and failure scenarios.",
    "Bài giả định chỉ đạt mục tiêu khi có 80 triệu đồng đã thanh toán lúc hết hạn. Bắt đầu từ báo cáo thực thu mới nhất, rồi chỉ cộng khoản đang chờ mà tình huống giả định sẽ về trước hạn. So phần thiếu ở từng khả năng thanh toán thành công hay không thành công.",
  ),
  worked: t(
    "Foundry reports 68 million cleared, one sponsor's 18 still pending and three smaller pending payments of 2 each. The dashboard headline is 92. If all clear, the campaign exceeds its trigger by 12. If only the small payments clear, total is 74 and the campaign is 6 short. If only the sponsor clears, total is 86. With none cleared the shortfall is 12. Report the 68 verified at the snapshot and show which pending payment determines the conclusion.",
    "Foundry báo đã thu 68 triệu, một nhà tài trợ còn chờ 18 và ba khoản nhỏ đang chờ, mỗi khoản 2. Số nổi bật trên trang là 92. Nếu về đủ thì vượt mốc 12. Nếu chỉ ba khoản nhỏ về, tổng 74 và còn thiếu 6. Nếu chỉ nhà tài trợ thanh toán, tổng 86. Nếu không khoản nào về thì thiếu 12. Báo rõ tại thời điểm chốt chỉ xác nhận 68 và chỉ ra khoản nào quyết định kết quả cuối.",
  ),
  variationTitle: t(
    "Check changes in concentration without assuming independence",
    "Kiểm tra mức phụ thuộc mà không giả sử các khoản chờ độc lập",
  ),
  variation: t(
    "If the 18 is split across three unrelated pending pledges of 6, two of those alone would cover the original 12 gap. If all use the same payment provider with a known delay, do not assume independent outcomes just because names differ. The scenarios still need evidence about timing.",
    "Nếu 18 được chia thành ba cam kết chờ của ba bên khác nhau, mỗi khoản 6, thì riêng hai khoản đã bù đủ 12 còn thiếu ban đầu. Nếu cả ba dùng cùng đơn vị thanh toán đang chậm, không tự coi kết quả độc lập chỉ vì tên khác. Vẫn cần chứng cứ về giờ tiền về.",
  ),
  practice: [
    t(
      "A second campaign needs 90. It has 75 cleared, one sponsor pending at 12 and two small pending payments of 4 each. Does clearing only the sponsor work? Give the smallest combination of listed individual payments that clears the threshold.",
      "Chiến dịch khác cần 90. Đã thu 75, nhà tài trợ còn chờ 12 và hai khoản nhỏ còn chờ 4 mỗi khoản. Chỉ thu nhà tài trợ có đủ không? Tìm tổ hợp ít khoản chờ nhất trong danh sách đủ đạt mốc.",
    ),
    t(
      "The sponsor alone gives 87, still 3 short. The sponsor plus either 4 gives 91, so two specific payments suffice. The two small payments without the sponsor give only 83.",
      "Chỉ thu nhà tài trợ thì được 87, còn thiếu 3. Thêm một trong hai khoản 4 thì được 91, nên hai khoản cụ thể đó là đủ. Nếu thiếu nhà tài trợ, hai khoản nhỏ chỉ đưa tổng lên 83.",
    ),
  ],
  check: [
    t(
      "Which amount is verified cash now in the original case?",
      "Trong ví dụ đầu, số tiền đã xác nhận thực thu là bao nhiêu?",
    ),
    t("68 million VND.", "68 triệu đồng."),
    t(
      "92 million VND because it appears in the headline.",
      "92 triệu đồng vì trang hiển thị số đó.",
    ),
    t(
      "86 million VND because the sponsor has pledged.",
      "86 triệu đồng vì nhà tài trợ đã cam kết.",
    ),
  ],
  minutes: 26,
});

export const readingStopOrContinue = crowdLesson({
  key: "separate-sunk-costs-from-future-cash-when-reviewing-a-delivery-plan",
  title: t(
    "Compare the cash still at stake in continuing or stopping",
    "So tiền còn phải thu chi nếu tiếp tục hoặc dừng",
  ),
  concept: t(
    "Costs already paid and not recoverable are the same under both choices. The decision still depends on future costs, receipts, and any obligations that remain if delivery stops. Cash arithmetic cannot override what backers are owed.",
    "Khoản đã chi và không lấy lại được giống nhau ở cả hai phương án. Quyết định vẫn phụ thuộc vào tiền sẽ chi, tiền sẽ thu và nghĩa vụ còn lại nếu dừng giao. Phép tính tiền không thay thế nghĩa vụ với người góp.",
  ),
  method: t(
    "In this fictional exercise, terms permit either completion or cancellation with full refund. Compare the cash from today onward, using the same opening balance and counting refunds against the stop option. Treat earlier costs as relevant only if one option recovers part of them.",
    "Trong bài giả định, điều khoản cho phép hoàn thành hoặc hủy và hoàn đủ tiền. So dòng tiền kể từ hôm nay, dùng cùng số dư đầu và tính khoản hoàn vào phương án dừng. Chi phí cũ chỉ ảnh hưởng nếu một phương án thu lại được một phần.",
  ),
  worked: t(
    "The workshop has 24 million VND cash, including 18 from backers, after spending 7 on tooling that cannot be sold. To continue, it must pay 16 more to deliver and owes no refund in the exercise once delivery is complete. It would end with 8. To stop, it owes 18 in refunds and 2 in closure costs; it ends with 4. Continuing leaves 4 more. The earlier tooling cost belongs in the retrospective campaign result, but subtracting it again from future cash would double count it.",
    "Xưởng còn 24 triệu đồng tiền mặt, gồm 18 thu từ người góp, sau khi đã chi 7 làm khuôn không bán lại được. Nếu tiếp tục, xưởng phải trả thêm 16 để giao; giao đủ thì bài giả định không phải hoàn tiền. Cuối cùng còn 8. Nếu dừng, phải hoàn 18 và tốn 2 để đóng, còn 4. Tiếp tục để lại nhiều hơn 4. Chi phí khuôn cũ tính khi tổng kết chiến dịch, nhưng trừ lại vào dòng tiền từ hôm nay sẽ tính hai lần.",
  ),
  variationTitle: t(
    "Supplier delay can change the future comparison",
    "Nhà cung cấp chậm có thể làm đổi phép so",
  ),
  variation: t(
    "If completing now requires another 6 for expedited delivery and that is the only change, continuing leaves 2, below 4 from stopping. That reverses the cash ranking. Verify the new quote, refund timetable and actual rights before authorizing either path.",
    "Nếu giao đủ nay cần thêm 6 tiền giao gấp và chỉ có thay đổi đó, tiếp tục còn 2, thấp hơn 4 nếu dừng. Thứ tự hai phương án đảo lại. Xác minh báo giá mới, hạn hoàn tiền và quyền lợi thực tế trước khi duyệt phương án nào.",
  ),
  practice: [
    t(
      "Start from 30 cash. Completion costs 22 more. Stopping requires 21 refunds and 2 closure costs, but a confirmed tooling resale returns 4 before closing. Which leaves more cash and by how much?",
      "Bắt đầu với 30 tiền mặt. Hoàn thành cần chi thêm 22. Dừng phải hoàn 21 và tốn 2 để đóng, nhưng đã xác nhận bán lại khuôn thu 4 trước lúc đóng. Cách nào còn nhiều tiền hơn và hơn bao nhiêu?",
    ),
    t(
      "Completion leaves 8. Stopping leaves 30 - 21 - 2 + 4 = 11, or 3 more. Include the new resale cash; do not count the full amount originally paid for the tooling as recovered.",
      "Hoàn thành còn 8. Dừng còn 30 - 21 - 2 + 4 = 11, hơn 3. Tính đúng tiền bán khuôn thực thu mới; không coi toàn bộ tiền từng trả để làm khuôn là đã lấy lại.",
    ),
  ],
  check: [
    t(
      "Why exclude unrecoverable cash already spent from the choice between paths?",
      "Vì sao không trừ khoản đã chi không lấy lại được khi so hai phương án từ hôm nay?",
    ),
    t(
      "It does not differ between the paths and is already reflected in opening cash.",
      "Hai phương án đều đã chịu khoản đó và tiền đầu kỳ đã phản ánh.",
    ),
    t(
      "It becomes a refund payable by every supplier.",
      "Khoản đó trở thành tiền mà mọi nhà cung cấp phải hoàn.",
    ),
    t(
      "Old expenses erase all obligations to backers.",
      "Chi phí cũ xóa mọi nghĩa vụ với người góp.",
    ),
  ],
  minutes: 28,
});

export const readingPackagingSteps = crowdLesson({
  key: "budget-a-packaging-step-cost-when-demand-crosses-a-carton-boundary",
  title: t(
    "Check whether one more order requires a whole new carton",
    "Kiểm tra thêm một đơn có phải mua nguyên thùng mới không",
  ),
  concept: t(
    "A cost can increase in steps instead of per order. Average cost across the whole run can hide the cash impact of the order that crosses a packaging limit.",
    "Một khoản chi có thể tăng theo bậc chứ không tăng đều theo từng đơn. Lấy chi phí bình quân cả đợt dễ che phần tiền tăng ở đúng đơn làm vượt sức chứa.",
  ),
  method: t(
    "Divide the number of kits by the capacity per carton and round up. Treat unused space as no separate income. Compare two adjacent launch caps to see how adding an order changes cash under the actual packaging terms.",
    "Chia số bộ cho số bộ chứa được trong một thùng rồi làm tròn lên. Chỗ trống không tạo khoản thu riêng. So hai mức giới hạn nhận đơn liền nhau để biết thêm một đơn làm đổi tiền ra sao theo cách tính giá thùng thực tế.",
  ),
  worked: t(
    "Cartons hold 12 individually packed kits and cost 150 thousand VND each. Forty-eight orders use four cartons, costing 600. The 49th raises the requirement to five, costing 750. It contributes 105 thousand after other order-specific costs, so it reduces the remainder by 45. If four more arrive (50 through 53), they fit the fifth carton with no extra carton charge. At 53, the five extra orders contribute 525 before carton cost, or 375 more in total than stopping at 48.",
    "Mỗi thùng chứa được 12 bộ đã đóng riêng và tốn 150 nghìn đồng. 48 đơn dùng bốn thùng, hết 600. Đơn thứ 49 làm số thùng tăng lên năm, chi phí thành 750. Đơn đó còn 105 nghìn sau các chi phí riêng khác, nên làm phần còn lại giảm 45. Nếu thêm bốn đơn nữa (từ 50 đến 53), đều vừa thùng thứ năm và không tốn thêm thùng. Ở mức 53 đơn, năm đơn tăng thêm đem lại 525 trước tiền thùng, tức còn nhiều hơn 375 so với dừng ở 48.",
  ),
  variationTitle: t(
    "Do not assume later orders will fill the unused space",
    "Không mặc định sẽ có đơn sau lấp chỗ còn trống",
  ),
  variation: t(
    "Two extra orders rather than just one contribute 210 against the 150 additional cost, leaving 60. An organizer could compare a capped plan with a clearly conditional later batch where terms allow; never treat unaccepted interest as paid volume.",
    "Nếu có hai đơn tăng thêm thay vì một thì còn 210 trước tiền thùng tăng 150, tức dư 60. Có thể so phương án giới hạn số đơn với một lô sau có điều kiện rõ ràng nếu điều khoản cho phép. Không tính người mới quan tâm thành đơn đã trả.",
  ),
  practice: [
    t(
      "At 30 orders with cartons of ten, each extra planned order leaves 70 before packaging. Each new carton costs 165. How many paid extra orders are needed to justify the fourth carton on cash alone?",
      "Đang có 30 đơn, mỗi thùng chứa mười. Mỗi đơn tăng thêm còn 70 trước tiền thùng. Thùng mới tốn 165. Nếu chỉ xét tiền, cần thêm ít nhất bao nhiêu đơn đã trả để đáng mua thùng thứ tư?",
    ),
    t(
      "Three: two leave 140, below 165; three leave 210, enough to cover the step. All three fit the fourth carton.",
      "Ba đơn: hai đơn chỉ còn 140, thấp hơn 165; ba đơn còn 210, đủ bù tiền thùng tăng thêm. Cả ba vừa thùng thứ tư.",
    ),
  ],
  check: [
    t(
      "How many 12-kit cartons are required for 36 kits?",
      "Đóng 36 bộ cần bao nhiêu thùng loại 12 bộ?",
    ),
    t(
      "Three exactly, with no need for a fourth.",
      "Đúng ba thùng, không cần thùng thứ tư.",
    ),
    t(
      "Four because you always add one after dividing.",
      "Bốn vì chia xong luôn cộng một.",
    ),
    t(
      "Two because spare capacity can be carried from any other campaign.",
      "Hai vì có thể lấy chỗ thừa của chiến dịch bất kỳ để bù.",
    ),
  ],
  minutes: 25,
});
