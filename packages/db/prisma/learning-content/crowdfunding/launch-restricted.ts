import { crowdLesson, t } from "./model";

export const readingLaunchRestricted = crowdLesson({
  key: "separate-earmarked-support-from-usable-cash",
  title: t(
    "An earmarked contribution is not general spending money",
    "Khoản góp có mục đích riêng không phải tiền chi tùy ý",
  ),
  concept: t(
    "A project can have enough cash overall but too little for a particular bill. Read each contributor's promise or restriction, label money by permitted use, and match it to the bill it can pay. This exercise assumes the fictional stated terms and ignores any separate legal or reporting obligations.",
    "Dự án có thể đủ tiền tính chung mà vẫn thiếu tiền cho một hóa đơn cụ thể. Đọc điều khoản của từng khoản góp, đánh dấu tiền được dùng vào việc gì rồi ghép với khoản chi phù hợp. Bài này chỉ áp dụng điều khoản giả định đã nêu, chưa xét các nghĩa vụ pháp lý hoặc báo cáo riêng.",
  ),
  method: t(
    "The cooperative has 30 million VND in flexible support and 24 million accepted for training materials only. It plans to spend 18 million on those materials and 36 million on tooling. Both bills arrive the same day. No other cash movements or permissions are expected.",
    "Hợp tác xã có 30 triệu đồng được dùng linh hoạt và 24 triệu đã nhận với điều kiện chỉ mua tài liệu và vật tư đào tạo. Cần chi 18 triệu cho vật tư đó và 36 triệu làm khuôn. Hai hóa đơn đến hạn cùng ngày. Không dự kiến có thêm tiền hoặc được đổi mục đích chi.",
  ),
  worked: t(
    "| Use | Need, million VND | Eligible money before payment | Result |\n| --- | ---: | ---: | --- |\n| Training materials | 18 | 24 earmarked | Pay 18; retain 6 for the same purpose |\n| Tooling | 36 | 30 flexible | Short 6; remaining earmarked money is not eligible |\n\nThe combined cash and bills are both 54, so a one-line total incorrectly suggests the launch is funded. Track the two balances and defer or source flexible cash for tooling. Do not assume the donor has agreed to repurpose the other 6 merely because enough material was purchased.",
    "| Khoản chi | Cần trả (triệu đồng) | Tiền được phép dùng trước khi chi | Kết quả |\n| --- | ---: | ---: | --- |\n| Vật tư đào tạo | 18 | 24 dành riêng | Trả 18; còn 6 vẫn dành cho mục đích đó |\n| Làm khuôn | 36 | 30 dùng linh hoạt | Thiếu 6; không dùng được tiền dành riêng còn dư |\n\nTổng tiền mặt và tổng hóa đơn đều là 54, nên nếu chỉ nhìn số tổng sẽ tưởng đã đủ vốn. Theo dõi hai số dư riêng và hoãn hoặc tìm tiền linh hoạt cho khoản làm khuôn. Đã mua đủ vật tư không có nghĩa người góp đồng ý đổi mục đích của 6 triệu còn lại.",
  ),
  variationTitle: t(
    "A revised permission changes which money is usable",
    "Có chấp thuận mới thì phần tiền dùng được mới thay đổi",
  ),
  variation: t(
    "If the terms permit a revision and the donor documents consent to move 4 million from the unspent earmarked balance to tooling, record the revised permission before moving it. Tooling now has 34 million available and is still short 2; training retains 2 after its bill.",
    "Nếu điều khoản cho phép đổi và người góp xác nhận cho dùng 4 triệu chưa chi vào việc làm khuôn, ghi lại chấp thuận trước khi chuyển mục đích. Khoản làm khuôn có 34 triệu, vẫn thiếu 2; vật tư đào tạo còn 2 sau khi thanh toán.",
  ),
  practice: [
    t(
      "In a different case, 22 million is flexible and 15 million is earmarked for safety supplies. Supplies cost 12 and venue rental costs 24. Report total budget balance, earmarked amount remaining, and venue shortfall.",
      "Tình huống khác có 22 triệu dùng linh hoạt và 15 triệu dành riêng cho vật tư an toàn. Vật tư tốn 12 triệu và thuê địa điểm tốn 24 triệu. Tính chênh tổng, số dư tiền dành riêng và khoản thiếu tiền thuê.",
    ),
    t(
      "The total appears to have 1 million left (37 − 36). Supplies leave 3 million earmarked. The rental still lacks 2 million because only the 22 flexible million can pay it.",
      "Tính chung tưởng còn 1 triệu (37 − 36). Sau khi mua vật tư vẫn còn 3 triệu dành riêng. Tiền thuê vẫn thiếu 2 triệu vì chỉ có 22 triệu dùng linh hoạt để trả.",
    ),
  ],
  check: [
    t(
      "Which figure answers whether the tooling invoice can be paid?",
      "Dùng số nào để biết có trả được hóa đơn làm khuôn không?",
    ),
    t(
      "The money available for tooling under the stated terms at its due date.",
      "Số tiền được dùng để làm khuôn theo điều khoản tại ngày đến hạn.",
    ),
    t(
      "The sum of every pledged amount, regardless of its terms.",
      "Tổng mọi khoản cam kết, không xét điều khoản.",
    ),
    t(
      "The campaign's total lifetime page views.",
      "Tổng lượt xem trang từ đầu chiến dịch.",
    ),
  ],
  minutes: 32,
});
