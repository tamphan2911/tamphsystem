import { crowdLesson, t } from "./model";

export const readingPlatformSettlement = crowdLesson({
  key: "audit-an-order-from-match-to-settlement-and-payout",
  title: t(
    "Trace a match through payment and payout",
    "Theo dõi một lượt ghép qua thanh toán và chuyển tiền",
  ),
  concept: t(
    "A match reserves a compatible slot. A payment authorization can temporarily confirm funds are available, but a payment may still fail before settlement. Settlement means funds have cleared in this teaching ledger. Payout is a separate transfer to the workshop. Keep these stages distinct when measuring marketplace performance.",
    "Ghép thành công nghĩa là giữ được một suất phù hợp. Bước xác nhận thanh toán có thể tạm giữ hoặc xác nhận đủ tiền, nhưng giao dịch vẫn có thể lỗi trước khi hoàn tất. Trong sổ giả định của bài, thực thu nghĩa là khoản tiền đã về phía nền tảng. Chuyển tiền cho xưởng là bước riêng. Cần tách các bước khi đo kết quả của nền tảng.",
  ),
  method: t(
    "Foundry checks three matched orders at the end of day 4. Each order is for one kit. There are no fees or partial payments in this fixture. Keep one row per order, count retries separately as processing work, and decide eligibility using only events at or before the cutoff.",
    "Foundry kiểm tra ba đơn đã ghép vào cuối ngày 4. Mỗi đơn một bộ dụng cụ. Bài không có phí hay thanh toán từng phần. Giữ một dòng mỗi đơn, đếm lượt thử lại riêng nếu cần đo khối lượng xử lý, và chỉ dùng sự kiện đã xảy ra đến hết ngày 4.",
  ),
  worked: t(
    "| Order | Timeline | State at end of day 4 |\n| --- | --- | --- |\n| K01 | Matched day 1; settled day 2; paid out day 4 | Settled and paid out |\n| K02 | Matched day 1; authorized then failed day 2; retry settles day 5 | Not settled yet |\n| K03 | Matched day 2; settled day 3; payout scheduled day 6 | Settled, not paid out |\n\nThree orders have a match, two have settled and only one has paid out. The settlement share among the three matched orders is 2/3. The payout share among the two settled is 1/2. A retry does not add an order to either denominator.",
    "| Đơn | Các mốc chính | Trạng thái cuối ngày 4 |\n| --- | --- | --- |\n| K01 | Ghép ngày 1; thực thu ngày 2; chuyển cho xưởng ngày 4 | Đã thu và đã chuyển |\n| K02 | Ghép ngày 1; xác nhận rồi lỗi ngày 2; thử lại và thu được ngày 5 | Chưa thực thu |\n| K03 | Ghép ngày 2; thực thu ngày 3; dự kiến chuyển cho xưởng ngày 6 | Đã thu, chưa chuyển |\n\nBa đơn được ghép, hai đơn thực thu và chỉ một đơn đã chuyển tiền cho xưởng. Tỷ lệ thực thu trong nhóm đã ghép là 2/3. Tỷ lệ đã chuyển trong nhóm thực thu là 1/2. Thử thanh toán lại không làm tăng số đơn ở mẫu số nào.",
  ),
  variationTitle: t(
    "Distinguish future events from corrections",
    "Phân biệt sự kiện xảy ra sau mốc với việc sửa dữ liệu",
  ),
  variation: t(
    "Day 5 settlement for K02 belongs in a later snapshot, not in the day 4 result. If the day 4 file was missing a valid settlement that actually occurred on day 3, that would instead be a correction to what you know about the earlier cutoff. Retain the cutoff and label corrected data separately when comparing published metrics.",
    "Khoản thu K02 ngày 5 thuộc bản chụp sau, không tính vào số ngày 4. Nếu tệp ngày 4 bị thiếu khoản đã thực thu từ ngày 3 thì khác: đó là sửa thông tin về mốc cũ. Khi so các số đã công bố, giữ rõ mốc thời gian và ghi riêng bản dữ liệu đã sửa.",
  ),
  practice: [
    t(
      "Update to the end of day 5. Keep K03 scheduled for day 6 and do not assume a payout for K02. What are the two shares now?",
      "Cập nhật tới hết ngày 5. K03 vẫn dự kiến chuyển ngày 6, không tự giả định K02 đã chuyển. Hai tỷ lệ bây giờ là bao nhiêu?",
    ),
    t(
      "Settlement among matches becomes 3/3. Payout among settled becomes 1/3. That lower payout share does not mean a payout was reversed; the denominator grew.",
      "Tỷ lệ thực thu trong nhóm đã ghép thành 3/3. Tỷ lệ đã chuyển trong nhóm thực thu thành 1/3. Tỷ lệ chuyển giảm không có nghĩa có khoản bị thu hồi; mẫu số đã tăng.",
    ),
  ],
  check: [
    t(
      "At the day 4 cutoff, where does K03 belong?",
      "Tại mốc cuối ngày 4, K03 thuộc nhóm nào?",
    ),
    t(
      "Matched and settled, but not yet paid out.",
      "Đã ghép và thực thu, nhưng chưa chuyển cho xưởng.",
    ),
    t("Matched and authorized only.", "Mới ghép và xác nhận thanh toán."),
    t(
      "Paid out because a payout date was scheduled.",
      "Đã chuyển vì có ngày dự kiến.",
    ),
  ],
  minutes: 34,
});
