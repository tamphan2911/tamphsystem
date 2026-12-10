import { crowdLesson, crowdPractice, t } from "./model";

const file = crowdPractice + "/marketplace-cohorts.csv";

export const readingPlatformWorkshop = crowdLesson({
  key: "diagnose-the-marketplace-bottleneck-with-a-cohort-worksheet",
  title: t(
    "Decide which marketplace bottleneck to investigate",
    "Dùng bảng tính để chọn điểm nghẽn cần kiểm tra",
  ),
  concept: t(
    "Foundry can recruit workshops, attract backers or improve checkout. Each pilot might raise a different count. Measure project reach, backer search success, payment settlement and payout separately. Two pilots can improve settlement by different mechanisms even if they have the same number of matched orders.",
    "Foundry có thể mời thêm xưởng, thu hút người góp hoặc sửa bước thanh toán. Mỗi phương án có thể làm tăng một số đếm khác nhau. Hãy đo riêng mức dự án có người góp, mức người tìm được lựa chọn, thực thu và chuyển tiền. Hai phương án có cùng số đơn đã ghép vẫn có thể cải thiện thực thu theo hai cách khác nhau.",
  ),
  method: t(
    "Open the [marketplace pilot CSV](" +
      file +
      ") in a spreadsheet. These are four separate synthetic pilots with the same follow-up window. An eligible project is one approved and in scope; an eligible backer search is the first search per backer for an in-scope offer. A search can lead to several orders. Project and backer match counts use unique projects or searches; payment and payout counts use orders. Do not add those units.",
    "Mở [CSV các phương án thí điểm](" +
      file +
      ") trong bảng tính. Đây là bốn tình huống giả lập riêng, cùng thời gian theo dõi. Dự án đủ điều kiện là dự án đã duyệt và đúng phạm vi; lượt tìm đủ điều kiện là lượt đầu của mỗi người góp khi tìm đề nghị trong phạm vi. Một lượt tìm có thể dẫn tới nhiều đơn. Số ghép theo dự án hoặc lượt tìm tính theo từng dự án hoặc lượt tìm riêng; thực thu và chuyển tiền tính theo đơn. Không cộng các đơn vị đó.",
  ),
  worked: t(
    "After the eight input columns A–H, add four rates. In I use \`=C2/B2\` for project reach; in J, \`=E2/D2\` for backer match; in K, \`=G2/F2\` for settlement; in L, \`=H2/G2\` for payout among settled. These data have positive denominators; in an empty cohort use NA instead of 0%. Fill down and keep the raw counts visible.\n\nAt baseline, the rates are 60%, 40%, 75%, and 83.3%. More workshops gives backers 96/200 = 48% match versus 40% at baseline, but project reach falls to 12/25 = 48%. Checkout fix leaves the match counts unchanged and collects 90 of 96 matched orders instead of 72. These are pilot summaries, not proof of an isolated causal effect.",
    "Sau tám cột A–H, thêm bốn tỷ lệ. Cột I: \`=C2/B2\` cho tỷ lệ dự án ghép được; J: \`=E2/D2\` cho tỷ lệ lượt tìm ghép được; K: \`=G2/F2\` cho tỷ lệ thực thu; L: \`=H2/G2\` cho tỷ lệ đã chuyển trong nhóm thực thu. Mẫu số trong tệp đều dương; nếu nhóm rỗng thì ghi NA, không ghi 0%. Kéo công thức xuống và giữ các cột số đếm.\n\nPhương án gốc lần lượt là 60%, 40%, 75% và 83,3%. Thêm xưởng giúp tỷ lệ người tìm được dự án lên 96/200 = 48% so với 40%, nhưng tỷ lệ dự án ghép được còn 12/25 = 48%. Sửa thanh toán giữ nguyên số ghép mà thực thu 90 trên 96 đơn thay vì 72. Đây là bảng tổng hợp thí điểm, không chứng minh tác động nhân quả riêng của mỗi thay đổi.",
  ),
  variationTitle: t(
    "Better settlement does not guarantee timely payout",
    "Thực thu tốt hơn chưa chắc chuyển tiền kịp hơn",
  ),
  variation: t(
    "In checkout fix, the payout count rises from 60 to 65 but the share among settled orders falls from 60/72 to 65/90. A payment improvement has not automatically removed delays in getting money to workshops. Compare at the same cutoff, then check whether the newly settled orders are still awaiting scheduled payout.",
    "Ở phương án sửa thanh toán, số đơn đã chuyển tiền tăng từ 60 lên 65, nhưng tỷ lệ trong nhóm thực thu giảm từ 60/72 còn 65/90. Thanh toán dễ hơn chưa tự giải quyết việc tiền về xưởng chậm. So ở cùng mốc, rồi kiểm tra các đơn mới thực thu có đang chờ tới lịch chuyển không.",
  ),
  practice: [
    t(
      "If Foundry wants projects to reach more backers, compare baseline with more_backers. Report the change in project reach and backer match. Name a check before expanding the pilot.",
      "Nếu Foundry muốn nhiều dự án gặp được người góp, hãy so phương án gốc với more_backers. Nêu mức đổi của tỷ lệ dự án ghép được và tỷ lệ lượt tìm ghép được. Trước khi mở rộng cần kiểm tra gì?",
    ),
    t(
      "Project reach rises from 9/15 = 60% to 12/15 = 80%, while backer match falls from 80/200 = 40% to 96/300 = 32%. Check geographic and product compatibility and whether the added users were comparable to the baseline group.",
      "Tỷ lệ dự án ghép được tăng từ 9/15 = 60% lên 12/15 = 80%; tỷ lệ lượt tìm ghép được giảm từ 80/200 = 40% còn 96/300 = 32%. Kiểm tra độ phù hợp vùng giao và sản phẩm, cùng khả năng so sánh giữa nhóm mới và nhóm ban đầu.",
    ),
  ],
  check: [
    t(
      "Which number measures payout among settled orders in the checkout-fix pilot?",
      "Ở phương án sửa thanh toán, số nào đo tỷ lệ đã chuyển trong nhóm thực thu?",
    ),
    t(
      "65/90, using orders for both counts.",
      "65/90, cả tử số lẫn mẫu số đều tính theo đơn.",
    ),
    t(
      "65/200, dividing by eligible searches.",
      "65/200, lấy lượt tìm đủ điều kiện làm mẫu số.",
    ),
    t(
      "90/96, which measures settlement among matches.",
      "90/96, tức tỷ lệ thực thu trong nhóm đã ghép.",
    ),
  ],
  minutes: 41,
  workshop: true,
});
