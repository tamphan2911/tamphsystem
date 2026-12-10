import { crowdLesson, t } from "./model";

export const readingOutcomesNetworkProjection = crowdLesson({
  key: "measure-how-one-large-backer-changes-a-project-network",
  title: t(
    "One active backer can make unrelated projects look connected",
    "Một người góp nhiều nơi có thể làm các dự án trông như liên kết",
  ),
  concept: t(
    "A campaign-to-campaign projection creates a link when two campaigns share a backer. A broadly active account can create many projected pairs even if their organizers never interact. Inspect which backer produced each pair and check how sensitive your conclusion is to a single account.",
    "Khi dựng mạng giữa các chiến dịch, hai dự án có liên kết nếu chung người góp. Một tài khoản góp rộng có thể tạo nhiều cặp dù các bên tổ chức chưa từng liên hệ. Xem ai tạo ra từng cặp và kết luận có đổi nhiều không nếu xét riêng một tài khoản.",
  ),
  method: t(
    "At the same cutoff, backer X has verified settled contributions to campaigns A, B, C and D. Backer Y contributes to A and B; Z contributes to C only. Each backer-campaign pair counts once regardless of payment count. A projected link's weight is the number of distinct shared backers, not the amount of money.",
    "Tại cùng mốc, người góp X có khoản đã thanh toán được xác minh cho A, B, C, D. Y góp A và B; Z chỉ góp C. Mỗi cặp người góp và chiến dịch tính một lần, bất kể số lần trả tiền. Trọng số liên kết giữa hai chiến dịch là số người góp chung khác nhau, không phải số tiền.",
  ),
  worked: t(
    "X creates six candidate pairs: AB, AC, AD, BC, BD, CD. Y adds another shared backer to AB, not a seventh pair. Z creates no pair because Z backs only one campaign. Thus there are six linked pairs with weights 2 for AB and 1 for each of the others; total weights sum to seven. Removing X in a sensitivity check leaves only AB, weight 1. This describes dependence on X in the projection, not whether X caused other people to contribute.",
    "X tạo sáu cặp: AB, AC, AD, BC, BD, CD. Y thêm một người góp chung cho AB, không tạo cặp thứ bảy. Z chỉ góp một dự án nên không tạo cặp. Vậy có sáu cặp có liên kết: AB nặng 2, năm cặp còn lại mỗi cặp 1; tổng trọng số là 7. Thử bỏ X thì chỉ còn AB với trọng số 1. Kết quả cho biết mạng phụ thuộc X đến đâu, không cho biết X có khiến người khác góp tiền hay không.",
  ),
  variationTitle: t(
    "A higher shared-backer threshold answers a different question",
    "Đặt ngưỡng người góp chung cao hơn là đổi câu hỏi",
  ),
  variation: t(
    "Keep all records but require at least two shared backers to show a link. Only AB remains, now with weight 2. This differs from removing X, which leaves AB at weight 1. Report which definition you used: different rules can produce the same line on a diagram but a different interpretation.",
    "Giữ mọi bản ghi nhưng chỉ vẽ liên kết nếu có ít nhất hai người góp chung. Chỉ còn AB, với trọng số 2. Cách này khác bỏ X, khi đó AB có trọng số 1. Nêu rõ định nghĩa đang dùng: hai quy tắc có thể cho cùng đường nối nhưng ý nghĩa khác.",
  ),
  practice: [
    t(
      "A new backer W contributes to B, C and D with confirmed distinct campaign links. With X included, identify which pairs now have at least two shared backers. Then remove X and count all remaining linked pairs.",
      "Người góp mới W có liên kết đã xác minh với B, C, D. Nếu vẫn tính X, cặp nào nay có ít nhất hai người góp chung? Sau đó bỏ X và đếm tất cả cặp còn nối.",
    ),
    t(
      "With X included, AB, BC, BD and CD reach two. Removing X leaves AB from Y and BC, BD, CD from W: four pairs, each with weight 1.",
      "Có X thì AB, BC, BD, CD đạt hai người. Bỏ X thì còn AB từ Y và BC, BD, CD từ W: bốn cặp, mỗi cặp trọng số 1.",
    ),
  ],
  check: [
    t(
      "Why can six linked pairs arise from only one backer?",
      "Vì sao chỉ một người góp có thể tạo sáu cặp liên kết?",
    ),
    t(
      "That person backs four campaigns, and every distinct pair among the four then shares them.",
      "Người đó góp bốn chiến dịch, nên mọi cặp khác nhau trong bốn đều có chung người này.",
    ),
    t(
      "Every payment creates a new campaign.",
      "Mỗi khoản thanh toán tạo một chiến dịch mới.",
    ),
    t(
      "The campaign organizers must have worked together six times.",
      "Các bên tổ chức chắc chắn làm việc chung sáu lần.",
    ),
  ],
  minutes: 37,
});
