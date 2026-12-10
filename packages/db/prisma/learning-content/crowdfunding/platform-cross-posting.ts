import { crowdLesson, t } from "./model";

export const readingPlatformCrossPosting = crowdLesson({
  key: "count-unique-open-offers-when-organizers-use-two-platforms",
  title: t(
    "More listings do not always mean more available projects",
    "Thêm tin đăng chưa chắc có thêm dự án để chọn",
  ),
  concept: t(
    "An organizer can list the same project on several platforms. The sum of listing counts then measures placements, not unique available projects. Use a common window, match reliable identifiers, and make uncertain matches visible rather than assuming that similar names identify the same project.",
    "Một bên tổ chức có thể đăng cùng dự án lên nhiều nền tảng. Cộng số tin cho biết số lần xuất hiện, không phải số dự án khác nhau đang mở. Hãy lấy cùng thời điểm, đối chiếu bằng mã đáng tin, và báo cặp chưa xác minh thay vì coi tên giống nhau là cùng dự án.",
  ),
  method: t(
    "At Friday close Foundry has 36 active projects and a partner has 28. A verified crosswalk identifies 12 unique projects active in both. There is one live placement per project within each site, and an active listing is eligible for new contributions at the same cutoff. Do not include a closed campaign merely because its old page remains visible.",
    "Cuối thứ Sáu Foundry có 36 dự án đang nhận góp, đối tác có 28. Bảng đối chiếu đã xác minh có 12 dự án cùng mở ở cả hai. Mỗi nơi chỉ có một tin đang mở cho mỗi dự án. Chỉ tính nơi còn nhận góp mới tại cùng mốc, không tính chiến dịch đã đóng dù trang cũ vẫn xem được.",
  ),
  worked: t(
    "| Quantity at the cutoff | Calculation | Count |\n| --- | --- | ---: |\n| Placements | 36 + 28 | 64 |\n| Foundry only | 36 − 12 | 24 |\n| Partner only | 28 − 12 | 16 |\n| Available on both | Verified crosswalk | 12 |\n| Unique open projects | 24 + 16 + 12 | 52 |\n\nIf a search tool that previously covered only Foundry adds the partner, its potential distinct supply rises by 16, not 28. That calculation does not tell you how many additional requests qualify or whether the same production inventory can honor overlapping orders.",
    "| Chỉ tiêu tại mốc chốt | Cách tính | Số lượng |\n| --- | --- | ---: |\n| Lượt đăng | 36 + 28 | 64 |\n| Chỉ có ở Foundry | 36 − 12 | 24 |\n| Chỉ có ở đối tác | 28 − 12 | 16 |\n| Có ở cả hai | Bảng đối chiếu đã xác minh | 12 |\n| Dự án đang mở khác nhau | 24 + 16 + 12 | 52 |\n\nNếu công cụ tìm kiếm vốn chỉ có Foundry nay thêm đối tác, số dự án khác nhau có thể tìm tăng thêm 16, không phải 28. Phép tính không cho biết có thêm bao nhiêu yêu cầu đủ điều kiện hoặc lượng hàng dùng chung có đáp ứng được các đơn trùng thời điểm không.",
  ),
  variationTitle: t(
    "Keep uncertain matches separate",
    "Ghi riêng các cặp chưa đối chiếu chắc chắn",
  ),
  variation: t(
    "Three further one-to-one candidate overlaps are not verified, and assume there are no other possible overlaps. Unique projects are between 49 if all three match and 52 if none do. Do not select a convenient point estimate until owner, campaign dates and product identifiers have been checked.",
    "Còn ba cặp nghi trùng một-một chưa xác minh, giả sử không có khả năng trùng nào khác. Số dự án khác nhau nằm từ 49 nếu cả ba cặp trùng đến 52 nếu không cặp nào trùng. Đừng chọn một con số đẹp khi chưa kiểm tra chủ dự án, ngày chiến dịch và mã sản phẩm.",
  ),
  practice: [
    t(
      "At the next cutoff Foundry has 40 and the partner has 32. Twenty are confirmed overlaps and two additional disjoint pairs may match. Compute bounds for unique projects and for partner-only additions to Foundry coverage.",
      "Mốc sau Foundry có 40, đối tác 32. Xác nhận trùng 20, còn hai cặp riêng có thể trùng. Tính khoảng số dự án khác nhau và khoảng số dự án chỉ ở đối tác bổ sung cho Foundry.",
    ),
    t(
      "Unique projects range from 50 to 52. Partner-only additions range from 10 to 12. Keep the uncertain two pairs in the audit, not as confirmed duplicates.",
      "Có từ 50 đến 52 dự án khác nhau. Phần chỉ đối tác bổ sung từ 10 đến 12. Lưu hai cặp chưa chắc trong hồ sơ, không ghi là trùng đã xác minh.",
    ),
  ],
  check: [
    t(
      "If the two platforms report the same verified project as active, how does it count in combined unique supply?",
      "Một dự án đã xác minh đang mở trên cả hai nền tảng được tính thế nào vào nguồn cung gộp không trùng?",
    ),
    t(
      "Once, even though it occupies two placements.",
      "Một lần, dù có hai lượt đăng.",
    ),
    t(
      "Twice, as two independent production stocks.",
      "Hai lần, như hai kho sản xuất độc lập.",
    ),
    t(
      "Never, because only single-platform projects are active.",
      "Không tính vì chỉ dự án một nền tảng mới đang mở.",
    ),
  ],
  minutes: 36,
});
