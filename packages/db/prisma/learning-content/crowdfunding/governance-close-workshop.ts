import { crowdLesson, crowdPractice, t } from "./model";

export const eventCutoffFile =
  crowdPractice + "/event-cutoff-reconciliation.csv";

export const readingGovernanceCloseWorkshop = crowdLesson({
  key: "reproduce-then-correct-a-close-with-late-records",
  title: t(
    "Rebuild the ledger at a cutoff without rewriting history",
    "Dựng lại số dư tại mốc chốt mà không xóa lịch sử",
  ),
  concept: t(
    "Distinguish when money moved from when the ledger learned about it. A historical report should be reproducible using data available at publication. A later restatement can correct the same event window without importing future movements. Keep both reports and log what changed.",
    "Phân biệt lúc tiền thực sự chuyển với lúc sổ nhận được thông tin. Báo cáo cũ phải dựng lại được bằng dữ liệu có lúc công bố. Bản sửa về sau có thể cập nhật cùng khoảng sự kiện mà không đưa khoản phát sinh sau mốc vào. Giữ cả hai bản và ghi lý do thay đổi.",
  ),
  method: t(
    "Open the [event cutoff CSV](" +
      eventCutoffFile +
      "). Times are integer hours on one fictional day; amounts are positive in million VND, and opening cash is 30 million before the first event. Event time says when the provider movement happened, and recorded time says when the feed received it. A pending return is informational and has zero cash effect. Exact copies with the same event ID count once; if fields disagree for a repeated ID, flag it rather than choosing silently. Nothing else affects cash.",
    "Mở [CSV đối chiếu sự kiện theo mốc chốt](" +
      eventCutoffFile +
      "). Thời gian là giờ nguyên trong một ngày giả định, số tiền dương tính bằng triệu đồng. Trước sự kiện đầu tiên có 30 triệu. Giờ sự kiện là lúc phát sinh ở bên thanh toán; giờ ghi nhận là lúc dữ liệu về. Thông báo chờ trả tiền không đổi số dư. Dòng trùng hệt cùng mã chỉ tính một lần; nếu cùng mã mà các trường khác nhau, đánh dấu để kiểm tra, không tự chọn bỏ. Không có dòng tiền nào khác.",
  ),
  worked: t(
    "Keep the original tab unchanged. In a copy remove exact duplicates across columns A–E, then check that every event ID is unique. Give collections and posted returns a positive cash sign, refunds and payouts a negative sign, and pending returns zero. For a report of events through hour 15 published at 15, filter both event_hour and recorded_hour to <=15. The signed entries are +65, −26, 0, −7 and −4. Cash is 30 + 28 = 58. For the corrected hour-15 report prepared at 18, keep event_hour <=15 but allow recorded_hour <=18. Add R001 +26 once and C002 +12, giving 96. P002 happened at 18, outside the event window. A separate hour-18 report includes P002 −20 and ends at 76.",
    "Giữ trang dữ liệu gốc. Trên bản sao, bỏ dòng trùng hệt theo cột A–E rồi kiểm tra mỗi mã sự kiện chỉ còn một lần. Thu tiền và khoản trả về đã ghi tăng mang dấu dương; hoàn tiền và chuyển tiền mang dấu âm; chờ trả về ghi tác động 0. Báo cáo đến giờ 15 lập lúc 15 lọc cả event_hour lẫn recorded_hour <=15. Các khoản có dấu là +65, −26, 0, −7 và −4. Số dư 30 + 28 = 58. Bản sửa cho giờ 15 lập lúc 18 vẫn lọc event_hour <=15 nhưng cho recorded_hour <=18. Cộng R001 +26 một lần và C002 +12, số dư 96. P002 xảy ra lúc 18, ngoài phạm vi sự kiện đang xét. Báo cáo riêng đến giờ 18 tính P002 −20, còn 76.",
  ),
  variationTitle: t(
    "Show the bridge from published to corrected",
    "Trình bày từng khoản làm số cũ đổi sang số đã sửa",
  ),
  variation: t(
    "Label +38 million as late-recorded evidence about the existing window, not new post-cutoff cash. Reconcile the separate later snapshot as another result. If the hour-15 report informed an earlier payout decision, retain that decision and the data it used; do not overwrite it with hindsight.",
    "Ghi +38 triệu là chứng từ ghi muộn về khoảng thời gian cũ, không phải tiền mới phát sinh sau mốc. Đối chiếu bản chụp ở giờ sau như một kết quả riêng. Nếu báo cáo giờ 15 làm căn cứ duyệt khoản chuyển trước đây, giữ cả quyết định lẫn dữ liệu lúc đó; không ghi đè bằng thông tin biết sau.",
  ),
  practice: [
    t(
      "On another copy, change only when C002 is recorded from hour 17 to hour 14. Submit the new originally available hour-15 balance, corrected hour-15 balance, and the smaller correction bridge. State which decision records should remain unchanged.",
      "Trên bản sao khác, chỉ sửa giờ ghi nhận C002 từ 17 thành 14. Nộp số dư có thể biết lúc 15 sau thay đổi, số dư giờ 15 đã sửa và phần chênh nhỏ hơn giữa hai bản. Nêu hồ sơ quyết định nào phải giữ nguyên.",
    ),
    t(
      "The original-window balance known at 15 rises from 58 to 70. The corrected balance remains 96, so only R001 explains the new +26 bridge. The hypothetical sensitivity does not change what the actual earlier decision was based on.",
      "Số dư biết lúc 15 tăng từ 58 lên 70. Số đã sửa vẫn 96 nên chỉ R001 giải thích chênh +26. Kịch bản giả định không đổi chứng từ vốn được dùng cho quyết định thật trước đó.",
    ),
  ],
  check: [
    t(
      "Which item belongs in the corrected hour-15 report but not the version originally published at 15?",
      "Khoản nào thuộc bản sửa cho giờ 15 nhưng chưa có trong bản công bố lúc 15?",
    ),
    t(
      "R001, which happened by 15 but was recorded at 16.",
      "R001 phát sinh trước mốc 15 nhưng ghi nhận lúc 16.",
    ),
    t("P002, which did not happen until 18.", "P002 tới giờ 18 mới phát sinh."),
    t(
      "A second cash movement from the exact repeat of R001.",
      "Khoản cộng lần hai từ dòng R001 lặp nguyên.",
    ),
  ],
  minutes: 45,
  workshop: true,
});
