import { crowdLesson, t } from "./model";

export const readingLaunchMatchingGrant = crowdLesson({
  key: "calculate-a-capped-match-on-eligible-cleared-funds",
  title: t(
    "A sponsor match can raise committed funding without paying today's bill",
    "Tiền đối ứng giúp tăng vốn nhưng chưa chắc trả được hóa đơn hôm nay",
  ),
  concept: t(
    "A matching commitment has a base, a multiplier, a cap and a payment date. Do not apply a multiplier to all campaign activity if only certain contributions qualify. Record matched funding separately from the sponsor cash that is actually available to spend.",
    "Cam kết đối ứng có căn cứ tính, tỷ lệ đối ứng, mức trần và ngày trả. Không nhân toàn bộ tiền chiến dịch nếu chỉ một số khoản góp đủ điều kiện. Ghi riêng số bên tài trợ cam kết và tiền tài trợ thực sự có thể dùng.",
  ),
  method: t(
    "A fictional sponsor adds 0.5 VND for each 1 VND in eligible settled contributions, capped at 12 million VND. At close the workshop has 28 million cleared, of which 22 are eligible. The provider holds a separate 4 million of pledges not yet cleared. The sponsor pays after verifying the report on day 10. The workshop has a 32-million supplier invoice due on day 8 and can use all 28 million cleared by then.",
    "Bên tài trợ giả định góp 0,5 đồng cho mỗi 1 đồng đã thực thu đủ điều kiện, tối đa 12 triệu đồng. Lúc chốt xưởng thu 28 triệu, trong đó 22 đủ điều kiện. Còn 4 triệu cam kết riêng chưa thanh toán xong. Bên tài trợ trả sau khi xác minh báo cáo vào ngày 10. Hóa đơn nhà cung cấp 32 triệu đến hạn ngày 8, khi xưởng dùng được toàn bộ 28 triệu đã thu.",
  ),
  worked: t(
    "The match is the smaller of 22 × 0.5 = 11 and the 12-million cap, so verified project funding would be 28 + 11 = 39 million if the sponsor confirms. The day-8 supplier gap is still 32 − 28 = 4 million, because the sponsor pays on day 10. Neither the separate 4 million pending pledges nor the later sponsor payment belongs in day-8 cash.",
    "Tiền đối ứng bằng số nhỏ hơn giữa 22 × 0,5 = 11 và trần 12 triệu. Nếu được bên tài trợ xác nhận, tổng vốn dự án là 28 + 11 = 39 triệu. Ngày 8 vẫn thiếu 32 − 28 = 4 triệu trả nhà cung cấp vì bên tài trợ trả ngày 10. Không tính 4 triệu cam kết đang chờ hoặc tiền tài trợ về sau vào tiền ngày 8.",
  ),
  variationTitle: t(
    "The cap limits added match, not cleared pledges",
    "Trần chỉ giới hạn tiền đối ứng, không giới hạn tiền đã thu",
  ),
  variation: t(
    "If four additional eligible million clear within the window, eligible cash is 26, and the formula gives 13 before the cap. The sponsor commitment is 12, only one more than before. Cleared campaign funds increase by the full four, independently of the sponsor cap.",
    "Nếu thực thu thêm bốn triệu đủ điều kiện trong thời gian thu, căn cứ thành 26, tính ra 13 trước khi áp trần. Bên tài trợ cam kết 12, chỉ tăng một triệu. Tiền chiến dịch thực thu vẫn tăng đủ bốn triệu, không phụ thuộc trần đối ứng.",
  ),
  practice: [
    t(
      "Another sponsor matches the same half of eligible receipts up to 10 million. Settled cash is 30, of which 24 is eligible. Its payment arrives one day before a 42-million invoice. Calculate the available amount and remaining gap.",
      "Một bên khác cũng đối ứng một nửa tiền đủ điều kiện, tối đa 10 triệu. Đã thu 30 triệu, trong đó đủ điều kiện 24. Tiền tài trợ về trước hạn hóa đơn 42 triệu một ngày. Tính số dùng được và số còn thiếu.",
    ),
    t(
      "The calculated match of 12 is capped at 10. If payment is confirmed, 40 is available by the due date, still 2 million short.",
      "Tính ra 12 nhưng áp trần còn 10. Nếu xác nhận đã nhận tiền, tới hạn dùng được 40 triệu, vẫn thiếu 2 triệu.",
    ),
  ],
  check: [
    t(
      "When does an eligible match help pay the day-8 invoice in the worked case?",
      "Khi nào tiền đối ứng đủ điều kiện giúp trả hóa đơn ngày 8 trong ví dụ?",
    ),
    t(
      "Only if usable sponsor cash is available by that due date or another verified bridge covers the gap.",
      "Chỉ khi tiền tài trợ dùng được trước hạn hoặc có nguồn bù thiếu khác đã xác minh.",
    ),
    t(
      "As soon as the sponsor is mentioned on the page.",
      "Ngay khi tên bên tài trợ xuất hiện trên trang.",
    ),
    t(
      "When the campaign counts all pledges as paid.",
      "Khi chiến dịch tính mọi cam kết là đã trả.",
    ),
  ],
  minutes: 35,
});
