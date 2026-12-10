import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const ecosystemAccess = fintechLesson({
  key: "separate-financial-access-from-verified-use",
  title: t(
    "Workshop: Access does not mean a service can be used",
    "Thực hành: Có quyền tiếp cận chưa chắc dùng được dịch vụ",
  ),
  concept: t(
    "Financial access is the ability to obtain or reach a service under the stated conditions. Use is a separate behavior, and successful use depends on whether the service completes the intended task. Account access can coexist with incomplete adoption because of device, affordability, timing, trust or acceptance barriers. A small targeted study can diagnose a workflow but cannot estimate national financial inclusion.",
    "Tiếp cận tài chính là khả năng có hoặc tiếp cận một dịch vụ trong điều kiện xác định. Việc dùng là hành vi khác, còn dùng thành công phụ thuộc dịch vụ có hoàn tất công việc cần làm không. Có tài khoản vẫn có thể chưa dùng được vì thiết bị, chi phí, thời gian, niềm tin hay nơi chấp nhận. Khảo sát nhỏ có chủ đích giúp tìm nút thắt trong công việc, không ước lượng mức độ tiếp cận tài chính của cả nước.",
  ),
  method: t(
    "Keep the original roster and count access, attempts and verified completions separately. Use proportions within the correct group: access among eligible participants, attempts among those with access, and verified completion among attempts. Also report verified outcomes among all eligible participants when comparing the whole route. Use known barriers to suggest targeted checks, not to guess why all absent or unsuccessful people had trouble.",
    "Giữ danh sách gốc và đếm riêng tiếp cận, đã thử và hoàn tất đã xác minh. Mỗi tỷ lệ có mẫu số riêng: tiếp cận trong số đủ điều kiện, thử trong số tiếp cận được, hoàn tất trong số đã thử. Khi so cả kênh, báo thêm hoàn tất đã xác minh trong toàn bộ số đủ điều kiện. Dùng trở ngại đã biết để chọn việc cần kiểm, không đoán nguyên nhân cho mọi người vắng hay chưa thành công.",
  ),
  worked: t(
    "A supplier portal gives 10 of 12 merchants access to a new payout tool. Six try it, four complete with verified receipts. Access is 10/12, use among those with access is 6/10, and completion among attempts is 4/6. The end-to-end verified result is 4/12. A tested access channel is not the same thing as an operational solution for all 12 merchants.",
    "Cổng nhà cung cấp cấp quyền dùng công cụ nhận tiền mới cho 10 trong 12 chủ quầy. Sáu thử, bốn hoàn tất có biên nhận xác minh. Tiếp cận là 10/12, thử trong số có quyền là 6/10, hoàn tất trong số đã thử là 4/6. Kết quả xác minh từ đầu đến cuối là 4/12. Có kênh cấp quyền đã thử không có nghĩa cả 12 chủ quầy đã có cách nhận tiền hoạt động tốt.",
  ),
  variation: t(
    "A cash workaround might be less convenient but remain reliable for merchants who miss a digital cutoff. Preserve that option while studying timing. If recruitment differs across routes, do not interpret the observed difference as the effect of the interface itself.",
    "Tiền mặt có thể kém tiện nhưng vẫn đáng tin với quầy lỡ giờ chốt giao dịch số. Giữ cách đó trong lúc tìm hiểu thời điểm. Nếu hai kênh mời người khác nhau, đừng coi chênh lệch quan sát là tác động của riêng giao diện.",
  ),
  practice: [
    t(
      `Open [the access and use roster](${fintechPractice}/ecosystem-access.csv) in a spreadsheet. Every row is one eligible shop sampled for one route. Access means the route was available to use; a blank completion belongs to a shop that did not attempt. Summarize counts for each route, then compute access among eligible shops, attempt among access, verification among attempts, and verification among eligible shops. Name one barrier worth investigating for each route and one limitation of ranking routes from this targeted sample. Do not count a blank as an attempted failure.`,
      `Mở [danh sách tiếp cận và sử dụng](${fintechPractice}/ecosystem-access.csv) trong bảng tính. Mỗi dòng là một quầy đủ điều kiện được chọn cho một kênh. Tiếp cận nghĩa là quầy có thể dùng kênh; ô hoàn tất trống thuộc quầy chưa thử. Tổng hợp số đếm từng kênh rồi tính tỷ lệ tiếp cận trong số đủ điều kiện, thử trong số tiếp cận, hoàn tất xác minh trong số đã thử và hoàn tất xác minh trong số đủ điều kiện. Nêu một trở ngại cần kiểm ở mỗi kênh và giới hạn của việc xếp hạng từ mẫu có chủ đích. Không coi ô trống là đã thử rồi thất bại.`,
    ),
    t(
      "Wallet: 6 eligible, 5 with access, 3 attempts and 2 verified completions. The ratios are 5/6, 3/5, 2/3 and 2/6. Bank: 6 eligible, 4 with access, 4 attempts and 3 verified completions. The ratios are 4/6, 4/4, 3/4 and 3/6. The wallet has wider initial access here but fewer verified outcomes. Investigate cutoff or device problems in wallet cases and registration or missing confirmation in bank cases. Choice of route may reflect shop characteristics; this is not a randomized comparison or a market ranking.",
      "Ví: 6 đủ điều kiện, 5 tiếp cận, 3 thử và 2 hoàn tất xác minh. Các tỷ lệ lần lượt là 5/6, 3/5, 2/3 và 2/6. Ngân hàng: 6 đủ điều kiện, 4 tiếp cận, 4 thử và 3 hoàn tất xác minh. Các tỷ lệ là 4/6, 4/4, 3/4 và 3/6. Trong mẫu này ví có nhiều quầy tiếp cận hơn ban đầu nhưng ít kết quả đã xác minh hơn. Kiểm giờ chốt hoặc thiết bị ở ca dùng ví, và đăng ký hoặc thiếu xác nhận ở ca ngân hàng. Tuyến có thể gắn với đặc điểm quầy; đây không phải so sánh ngẫu nhiên hay xếp hạng thị trường.",
    ),
  ],
  reading: source(
    "https://www.worldbank.org/en/publication/globalfindex",
    "World Bank Global Findex: measures of financial access and use",
    t(
      "Find examples of access and use measures. Compare the population in the published research with this roster before borrowing an interpretation.",
      "Tìm chỉ số tiếp cận và chỉ số sử dụng. So phạm vi đối tượng của nghiên cứu với danh sách bài tập trước khi áp cùng cách diễn giải.",
    ),
  ),
  check: [
    t(
      "A new route gives account access to every invited shop, but none has completed the workflow. What is verified?",
      "Kênh mới cấp quyền tài khoản cho mọi quầy được mời nhưng chưa quầy nào hoàn tất công việc. Đã xác minh điều gì?",
    ),
    t(
      "Access for these shops, not successful use.",
      "Các quầy này tiếp cận được, chưa xác minh dùng thành công.",
    ),
    t("End-to-end completion at 100%.", "Hoàn tất từ đầu đến cuối 100%."),
    t(
      "The route caused all other channels to lose customers.",
      "Kênh này làm mọi kênh khác mất khách.",
    ),
  ],
  explanation: t(
    "A separate record of successful completion is required. Access records verify the entry condition, not the later outcome.",
    "Cần chứng từ riêng về hoàn tất thành công. Bản ghi tiếp cận xác minh điều kiện đầu vào, không phải kết quả sau đó.",
  ),
  minutes: 27,
  workshop: true,
});
