import { crowdLesson, t } from "./model";

export const policySource =
  "https://thedocs.worldbank.org/en/doc/300711529868962964-0160022017/original/2pmMarch8ImpactEvaluationinPractice.pdf#page=159";

export const readingOutcomesPolicy = crowdLesson({
  key: "compare-a-platform-pilot-against-a-counterfactual",
  title: t(
    "Did the onboarding change improve campaign funding?",
    "Đổi cách hướng dẫn mở chiến dịch có giúp huy động vốn tốt hơn không?",
  ),
  concept: t(
    "A prediction can help prioritize review; it cannot say what a policy would change. To evaluate an onboarding checklist, compare changes over time against a comparison group and make the missing counterfactual explicit. The comparison is credible only if changes in outcomes without the intervention would have been similar.",
    "Dự báo có thể giúp ưu tiên hồ sơ cần xem, nhưng không cho biết một chính sách sẽ làm thay đổi điều gì. Để đánh giá danh sách hướng dẫn mở chiến dịch, hãy so mức thay đổi theo thời gian với nhóm đối chiếu rồi chỉ rõ kết quả nào không quan sát được. Phép so chỉ đáng tin nếu khi không có can thiệp, kết quả hai nhóm sẽ thay đổi gần giống nhau.",
  ),
  method: t(
    "Foundry pilots a checklist in the East region, while West keeps its previous process. Define success as reaching the target with settled pledges when the funding window closes. Each cell has 50 eligible closed campaigns, with identical observation rules. No region is assigned at random. The outcome is a share of launches, not a sum of VND.",
    "Foundry thử danh sách hướng dẫn ở khu Đông; khu Tây giữ quy trình cũ. Một chiến dịch đạt nếu tiền góp đã thanh toán đủ mục tiêu lúc hết hạn gọi vốn. Mỗi ô có 50 chiến dịch đủ điều kiện đã đóng, dùng cùng quy tắc quan sát. Không khu nào được chọn ngẫu nhiên. Chỉ tiêu là tỷ lệ chiến dịch đạt, không phải tổng tiền đồng.",
  ),
  worked: t(
    "| Region | Earlier pre-period | Last pre-period | After rollout |\n| --- | ---: | ---: | ---: |\n| East (pilot) | 16 / 50 (32%) | 20 / 50 (40%) | 28 / 50 (56%) |\n| West (comparison) | 21 / 50 (42%) | 25 / 50 (50%) | 28 / 50 (56%) |\n\nBoth regions increased by 8 percentage points between the two pre-periods. After rollout East rises 16 points and West rises 6 points. The difference in these changes is 16 - 6 = 10 percentage points. Under parallel trends, West's 6-point lift is the benchmark for East without rollout, implying 46% instead of 56%. In a two-period table, a linear model with region, time, and their interaction returns this same 10-point contrast. An interaction coefficient does not make the assumption true.",
    "| Khu vực | Kỳ trước xa hơn | Kỳ ngay trước triển khai | Sau triển khai |\n| --- | ---: | ---: | ---: |\n| Đông (thử nghiệm) | 16 / 50 (32%) | 20 / 50 (40%) | 28 / 50 (56%) |\n| Tây (đối chiếu) | 21 / 50 (42%) | 25 / 50 (50%) | 28 / 50 (56%) |\n\nGiữa hai kỳ trước, cả hai khu đều tăng 8 điểm phần trăm. Sau triển khai, khu Đông tăng 16 điểm và khu Tây tăng 6 điểm. Chênh lệch của hai mức thay đổi là 16 - 6 = 10 điểm phần trăm. Nếu chấp nhận giả định xu hướng song song, lấy mức tăng 6 điểm ở khu Tây làm chuẩn cho khu Đông khi không triển khai: khi đó khu Đông sẽ đạt 46% thay vì 56%. Trong bảng hai kỳ, mô hình tuyến tính với biến khu vực, thời kỳ và biến tương tác cho cùng mức chênh 10 điểm. Có hệ số tương tác không làm cho giả định tự nhiên đúng.",
  ),
  variationTitle: t(
    "Find a reason the comparison may break",
    "Tìm yếu tố có thể làm nhóm đối chiếu không còn phù hợp",
  ),
  variation: t(
    "A local trade fair began in East in the rollout week and recruited better-prepared workshops. The earlier trends cannot rule out that later shock. Check campaign mix and timing; seek another comparison region or a staggered trial. Do not claim a known effect by just adding the fair to a regression when it always occurs with the intervention in the observed data.",
    "Một hội chợ bắt đầu ở khu Đông đúng tuần triển khai và thu hút các xưởng chuẩn bị tốt hơn. Xu hướng trước đó không bác bỏ được tác động của sự kiện xảy ra về sau. Kiểm tra thành phần chiến dịch và thời điểm; tìm thêm khu đối chiếu hoặc thử triển khai lệch thời điểm. Không khẳng định đã tách được tác động bằng cách thêm biến hội chợ vào hồi quy nếu trong dữ liệu, hội chợ luôn xảy ra cùng can thiệp.",
  ),
  practice: [
    t(
      "A second location improves from 35% to 52%, and its comparison goes from 45% to 53%. Calculate the difference in changes. What result would you want from an earlier period, and what would that not prove?",
      "Một khu khác tăng từ 35% lên 52%; khu đối chiếu tăng từ 45% lên 53%. Tính chênh lệch của hai mức thay đổi. Bạn muốn thấy kết quả thế nào ở kỳ trước nữa, và kết quả đó không chứng minh được điều gì?",
    ),
    t(
      "The contrast is (52 - 35) - (53 - 45) = 9 percentage points. Similar changes before the trial would be reassuring. They would not prove similar counterfactual trends during the trial or rule out changes to who launched campaigns.",
      "So sánh cho (52 - 35) - (53 - 45) = 9 điểm phần trăm. Nếu hai khu thay đổi gần giống nhau trước thử nghiệm thì nhóm đối chiếu có vẻ hợp lý hơn. Điều đó không chứng minh trong kỳ thử, nếu không can thiệp, hai khu vẫn cùng xu hướng, cũng không loại trừ thay đổi về nhóm mở chiến dịch.",
    ),
  ],
  check: [
    t(
      "What does the East counterfactual refer to?",
      "Kết quả đối chứng giả định của khu Đông là kết quả nào?",
    ),
    t(
      "East's outcome in the same period if the checklist had not been introduced.",
      "Kết quả khu Đông trong cùng kỳ nếu không đưa danh sách hướng dẫn vào.",
    ),
    t(
      "The observed post-period outcome in West with no adjustments.",
      "Kết quả quan sát được ở khu Tây sau triển khai, không điều chỉnh gì.",
    ),
    t(
      "The number of East campaigns funded before rollout.",
      "Số chiến dịch khu Đông đạt mục tiêu trước triển khai.",
    ),
  ],
  further: t(
    "Read the opening of [Chapter 7: Difference-in-Differences](" +
      policySource +
      ") and identify the two changes used to construct a comparison.",
    "Đọc phần mở đầu [Chương 7: Phương pháp chênh lệch trong chênh lệch](" +
      policySource +
      ") và xác định hai mức thay đổi được dùng để so sánh.",
  ),
  minutes: 38,
});
