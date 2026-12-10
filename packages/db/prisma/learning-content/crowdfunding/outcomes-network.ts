import { crowdLesson, t } from "./model";

export const readingOutcomesNetwork = crowdLesson({
  key: "measure-shared-backer-exposure-from-verified-edges",
  title: t(
    "Map shared backers without mistaking activity for exposure",
    "Tìm nhóm người góp trùng nhau mà không nhầm lượt tương tác với tiền góp",
  ),
  concept: t(
    "A two-part network connects different kinds of entities: backers on one side, campaigns on the other. Define the edge before counting it. A verified settled contribution creates an edge here; a profile visit does not. Multiple contributions can add weight to an existing edge without creating a new connection.",
    "Mạng hai phía nối hai loại đối tượng: một bên là người góp, bên kia là chiến dịch. Trước khi đếm, hãy nói rõ điều gì tạo thành một liên kết. Trong bài này, tiền góp đã thanh toán và được xác minh mới tạo liên kết; lượt xem hồ sơ thì không. Một người góp nhiều lần có thể làm tăng số tiền trên liên kết cũ, không làm tăng số kết nối.",
  ),
  method: t(
    "Consider three synthetic campaigns, A, B and C, over the same week. Use only settled contributions by the cutoff. Deduplicate events by the provider reference before summing repeated contributions. Count a unique pair of stable backer ID and campaign ID once when measuring degree. These are fictional IDs; do not build the table with people's public handles.",
    "Xét ba chiến dịch giả định A, B và C trong cùng một tuần. Chỉ dùng khoản góp đã thanh toán tại ngày chốt. Loại các dòng trùng mã giao dịch trước khi cộng những lần góp lặp lại. Khi đếm số kết nối, mỗi cặp mã người góp và mã chiến dịch chỉ tính một lần. Dùng mã giả định, không lập bảng từ tên tài khoản công khai của người thật.",
  ),
  worked: t(
    "| Backer | A (million VND) | B (million VND) | C (million VND) |\n| --- | ---: | ---: | ---: |\n| P | 3 | 1 | 0 |\n| Q | 2 | 0 | 0 |\n| R | 0 | 3 | 2 |\n| S | 0 | 0 | 4 |\n\nA, B and C each have two unique backers. A and B share P; B and C share R; A and C share none. For A and B the shared-backer share among unique backers across the pair is 1 / 3. The money from P is 3 / 5 = 60% of A's total and 1 / 4 = 25% of B's. The same number of backers and the same overlap do not imply equal dependence. Do not infer that P influences anyone or that removing P would have the same effect as subtracting past contributions.",
    "| Người góp | A (triệu đồng) | B (triệu đồng) | C (triệu đồng) |\n| --- | ---: | ---: | ---: |\n| P | 3 | 1 | 0 |\n| Q | 2 | 0 | 0 |\n| R | 0 | 3 | 2 |\n| S | 0 | 0 | 4 |\n\nA, B và C đều có hai người góp khác nhau. A và B có chung P; B và C có chung R; A và C không có người góp chung. Khi gộp danh sách A và B, một trong ba người góp cho cả hai, tỷ lệ 1 / 3. P góp 3 / 5 = 60% tổng tiền của A nhưng chỉ 1 / 4 = 25% của B. Số người góp bằng nhau và mức trùng như nhau không có nghĩa mức phụ thuộc bằng nhau. Không suy rằng P gây ảnh hưởng đến ai hoặc nếu P rời đi thì tiền tương lai giảm đúng bằng khoản P từng góp.",
  ),
  variationTitle: t(
    "Count a new connection only when it actually exists",
    "Chỉ đếm thêm khi thực sự có người góp mới",
  ),
  variation: t(
    "If P settles a new distinct payment of 2 million to A, A still has two backers and the overlap is still 1 / 3. P's money share in A becomes 5 / 7, about 71.4%. If a later import repeats the same provider reference instead, neither count nor money should change.",
    "Nếu P thanh toán thêm một khoản riêng 2 triệu cho A, A vẫn có hai người góp và tỷ lệ trùng với B vẫn là 1 / 3. Tỷ trọng tiền của P ở A tăng lên 5 / 7, khoảng 71,4%. Nếu bản nhập sau chỉ lặp lại cùng mã giao dịch, cả số người lẫn số tiền đều không đổi.",
  ),
  practice: [
    t(
      "Starting from the original table, S now settles 1 million for B. Recompute B's degree and B–C overlap among unique backers of the pair. Would a mere visit from S have the same effect?",
      "Từ bảng ban đầu, S vừa thanh toán 1 triệu cho B. Tính lại số người góp cho B và tỷ lệ người góp chung B–C trên danh sách gộp. Nếu S chỉ ghé xem trang thì kết quả có đổi như vậy không?",
    ),
    t(
      "B gains a third backer. B has P, R and S; C has R and S; there are two shared backers out of three unique people across the pair. A page visit does not create an edge under the defined rule.",
      "B tăng lên ba người góp: P, R, S; C có R và S. Hai người góp chung trên ba người khác nhau ở cả hai chiến dịch, tỷ lệ 2 / 3. Một lượt xem trang không tạo liên kết theo định nghĩa đã chọn.",
    ),
  ],
  check: [
    t(
      "What changes if the same backer makes a second valid payment to a campaign they already backed?",
      "Điều gì thay đổi nếu một người thanh toán khoản thứ hai cho chiến dịch mình từng góp?",
    ),
    t(
      "Money on the existing connection increases, but the count of distinct connections does not.",
      "Tiền trên liên kết cũ tăng, còn số kết nối khác nhau không đổi.",
    ),
    t(
      "The number of unique backers increases by one.",
      "Số người góp khác nhau tăng thêm một.",
    ),
    t(
      "The two campaigns that share this person are proven to affect one another.",
      "Có thể khẳng định hai chiến dịch cùng có người này ảnh hưởng lẫn nhau.",
    ),
  ],
  minutes: 34,
});
