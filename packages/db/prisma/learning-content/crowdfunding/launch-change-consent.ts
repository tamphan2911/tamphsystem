import { crowdLesson, t } from "./model";

export const readingLaunchChangeConsent = crowdLesson({
  key: "reconcile-a-proposed-reward-substitution-by-backer-consent",
  title: t(
    "A proposed substitute is not an accepted change",
    "Đề xuất đổi phần thưởng chưa phải người góp đã đồng ý",
  ),
  concept: t(
    "When the promised item cannot be delivered as planned, keep the original obligation and the proposed remedy separate. Count consent only when the stated process documents it. Silence does not become acceptance in this fictional agreement. Record money reserved for unresolved cases instead of treating it as spare.",
    "Khi không giao được món đã hứa theo kế hoạch, tách nghĩa vụ ban đầu khỏi cách xử lý đề xuất. Chỉ tính đồng ý khi có ghi nhận theo quy trình. Theo thỏa thuận giả định, không phản hồi không phải đồng ý. Ghi riêng tiền phải giữ cho ca chưa xử lý, không coi là tiền dư.",
  ),
  method: t(
    "Foundry holds 30 million VND for 50 undelivered rewards. A verified substitute costs 470 thousand VND per backer. Under the fictional procedure, a backer can explicitly accept or ask for a 600-thousand refund. At the stated cutoff, 28 accept, 12 ask for refunds, and 10 do not respond. Assume each unresolved case could require the full 600; no payments have yet occurred.",
    "Foundry giữ 30 triệu đồng cho 50 phần thưởng chưa giao. Phương án thay đã xác minh tốn 470 nghìn đồng mỗi người. Theo quy trình giả định, người góp có thể xác nhận nhận món thay hoặc xin hoàn 600 nghìn. Tới mốc chốt, 28 đồng ý, 12 xin hoàn, 10 chưa phản hồi. Giả sử mỗi ca chưa rõ có thể phải hoàn đủ 600 nghìn, chưa thực hiện khoản chi nào.",
  ),
  worked: t(
    "| Status | Backers | Costs or reserves, thousand VND |\n| --- | ---: | ---: |\n| Accepted substitute | 28 | 28 × 470 = 13,160 |\n| Requested refund | 12 | 12 × 600 = 7,200 |\n| No decision | 10 | 10 × 600 = 6,000 |\n\nThe plan commits or reserves 26,360 thousand and leaves 3,640 thousand under the assumptions. This is not proof that the refund group has been paid or that every unresolved case will request a refund. If the platform changed each silence to acceptance, it would under-reserve 10 × (600 − 470) = 1,300 thousand relative to the stated policy.",
    "| Trạng thái | Người góp | Cần chi hoặc giữ (nghìn đồng) |\n| --- | ---: | ---: |\n| Đã đồng ý nhận thay | 28 | 28 × 470 = 13.160 |\n| Đã xin hoàn | 12 | 12 × 600 = 7.200 |\n| Chưa quyết định | 10 | 10 × 600 = 6.000 |\n\nKế hoạch dành để chi hoặc giữ 26.360 nghìn, còn 3.640 nghìn theo giả định. Chưa thể báo đã hoàn tiền hay mọi người chưa phản hồi chắc chắn sẽ xin hoàn. Nếu coi cả mười người im lặng đã đồng ý nhận thay, số giữ sẽ thiếu 10 × (600 − 470) = 1.300 nghìn so với quy tắc đã nêu.",
  ),
  variationTitle: t(
    "Update the plan only for the responses received",
    "Chỉ cập nhật theo phản hồi thực sự nhận được",
  ),
  variation: t(
    "Five of the ten pending backers later accept the substitute. Five remain pending. Required funds fall by five times the 130-thousand difference, or 650 thousand. Keep the earlier response log so the changed reserve is explainable; no cash moves just because responses change.",
    "Sau đó năm trong mười người đang chờ đồng ý món thay. Còn năm người chưa phản hồi. Số cần giữ giảm năm lần mức chênh 130 nghìn, tức 650 nghìn. Giữ nhật ký phản hồi cũ để giải thích vì sao dự phòng đổi; riêng phản hồi đổi chưa làm tiền chuyển đi.",
  ),
  practice: [
    t(
      "Start from the original 28/12/10 split. Three pending backers now request a refund and two accept the substitute. What is the new amount committed or reserved?",
      "Từ cơ cấu ban đầu 28/12/10, ba người chưa phản hồi nay xin hoàn và hai người đồng ý nhận thay. Số tiền dành để chi hoặc giữ mới là bao nhiêu?",
    ),
    t(
      "There are 30 accepted, 15 refunds requested and five pending. Required funds are 30 × 470 + 15 × 600 + 5 × 600 = 26,100 thousand. Moving from pending to refund does not change its 600-thousand amount.",
      "Có 30 đồng ý, 15 xin hoàn và năm chưa rõ. Số cần là 30 × 470 + 15 × 600 + 5 × 600 = 26.100 nghìn. Chuyển từ chưa rõ sang xin hoàn không đổi mức 600 nghìn của trường hợp đó.",
    ),
  ],
  check: [
    t(
      "Which evidence permits moving a backer from pending to substitute accepted in this exercise?",
      "Theo bài, chứng từ nào cho chuyển một người từ chưa rõ sang đồng ý nhận thay?",
    ),
    t(
      "Their documented acceptance of the specific substitute.",
      "Xác nhận của họ rằng đồng ý món thay cụ thể.",
    ),
    t("The cost of the substitute is lower.", "Giá món thay thấp hơn."),
    t("The backer has not replied yet.", "Người góp chưa trả lời."),
  ],
  minutes: 37,
});
