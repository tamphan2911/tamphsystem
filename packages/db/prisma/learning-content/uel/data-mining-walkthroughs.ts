import { independentPractice } from "../reading-structure";
import { p } from "./data-mining-inherited-types";
import type { Text } from "./types";

type Comparison = readonly [task: Text, solution: Text];

const comparisons: Record<string, Comparison> = {
  workflow: [
    p(
      "Select Reference case, then Change one input. The team reviews 60 cases in both. On paper or in a spreadsheet, compute the confirmed cases per 100 reviews and subtract the comparison rate. Next select New reporting period and decide whether the largest raw count necessarily gives the largest improvement.",
      "Chọn Trường hợp chuẩn rồi Đổi một đầu vào. Cả hai cùng rà 60 hồ sơ. Trên giấy hoặc bảng tính, quy số ca xác nhận về mỗi 100 lượt xem và trừ tỷ lệ đối chứng. Sau đó chọn Kỳ báo cáo mới và xét liệu số ca xác nhận lớn nhất có luôn cho mức cải thiện lớn nhất không.",
    ),
    p(
      "18/60 gives 30%, 15 points above baseline. 24/60 gives 40%, 25 points above baseline. The new period has 22/80=27.5%, 13.5 points above its baseline. Report the review budget next to the rate. Positive lift is a ranking result, not evidence of the effect of calling.",
      "18/60 cho 30%, cao hơn đối chứng 15 điểm. 24/60 cho 40%, cao hơn 25 điểm. Kỳ mới có 22/80=27,5%, cao hơn đối chứng của kỳ đó 13,5 điểm. Ghi số lượt được xem cạnh tỷ lệ. Chênh lệch dương cho thấy xếp hạng tốt hơn, không chứng minh hiệu quả gọi nhắc.",
    ),
  ],
  preparation: [
    p(
      "Compare waits of 33 and 21 minutes with training mean 25 and standard deviation 4. Record distance from the mean in minutes and the signed standardized score. Compare with 47 minutes in a period whose reference was frozen separately at 34 and 5.",
      "So hai lượt chờ 33 và 21 phút với trung bình huấn luyện 25 và độ lệch chuẩn 4. Ghi độ lệch theo phút và điểm chuẩn hóa có dấu. So với 47 phút ở kỳ có mốc tham chiếu riêng đã chốt: trung bình 34, độ lệch chuẩn 5.",
    ),
    p(
      "The signed minute differences are +8 and −4; standardized scores +2 and −1. For the third case it is (47−34)/5=2.6. Compare only the signs or standardized locations relative to the declared reference; do not confuse 2.6 with minutes or a probability.",
      "Độ lệch lần lượt +8 và −4 phút; điểm chuẩn hóa +2 và −1. Trường hợp ba là (47−34)/5=2,6. Chỉ so vị trí tương đối theo mốc đã ghi; 2,6 không phải số phút hay xác suất.",
    ),
  ],
  visualization: [
    p(
      "In the first two cases 40 of 80 observations occupy a bin, but the bin spans 10 or 20 minutes. Write a two-row comparison of width, height and area. Check the new period's proportion before comparing its height.",
      "Trong hai tình huống đầu, 40/80 lượt nằm trong một khoảng rộng 10 hoặc 20 phút. Lập hai dòng so độ rộng, chiều cao và diện tích. Ở kỳ mới, kiểm tra tỷ trọng trước khi so chiều cao.",
    ),
    p(
      "Both areas are 0.5. Heights are 0.05 and 0.025 per minute. In the third case, 90/240=0.375, and the height is 0.375/15=0.025. The second and third heights match, but their areas differ.",
      "Hai diện tích đều 0,5. Chiều cao lần lượt 0,05 và 0,025 trên mỗi phút. Trường hợp ba có 90/240=0,375, nên chiều cao 0,375/15=0,025. Chiều cao hai cột sau giống nhau nhưng diện tích khác nhau.",
    ),
  ],
  features: [
    p(
      "The first model saves some error cost but has a feature fee. Compare all three net savings, keeping every number in thousand VND. Calculate the maximum fee the first case can pay without losing money.",
      "Mô hình đầu giảm chi phí lỗi nhưng mất phí dữ liệu. So ba số tiết kiệm ròng, giữ đơn vị nghìn đồng. Tính mức phí tối đa ở trường hợp đầu để không lỗ.",
    ),
    p(
      "Net savings: 125−93−19=13; 125−93−35=−3; 144−112−16=16. The first case breaks even at a fee of 32. Compare costs on the same cases and confirm the feature arrives before scoring.",
      "Tiết kiệm ròng: 125−93−19=13; 125−93−35=−3; 144−112−16=16. Trường hợp đầu hòa vốn ở phí 32. So chi phí trên cùng hồ sơ và kiểm tra biến có trước lúc chấm.",
    ),
  ],
  similarity: [
    p(
      "Keep the feature gaps at 3 and 4 but increase the balance weight from 1 to 2. Compare the two squared distances and identify which term changes. Then use the third case to check that the balance gap is squared before multiplying by its weight.",
      "Giữ độ lệch hai biến là 3 và 4, tăng trọng số số dư từ 1 lên 2. So hai khoảng cách bình phương và chỉ ra số hạng thay đổi. Sang tình huống ba, kiểm tra bạn đã bình phương chênh số dư trước khi nhân trọng số.",
    ),
    p(
      "The activity contribution stays 9. Balance contributes 16 and then 32. Totals are 25 and 41. For the third case, 2²+3×6²=112. Bigger distance does not by itself tell you which other candidate will now be nearest.",
      "Phần hoạt động giữ 9. Phần số dư tăng từ 16 lên 32; tổng là 25 và 41. Trường hợp ba: 2²+3×6²=112. Khoảng cách tăng chưa cho biết láng giềng nào khác sẽ gần nhất.",
    ),
  ],
  generalization: [
    p(
      "The original model has training loss 3 and validation loss 17. Compare the simpler model's validation loss of 12 versus 19 across the first two cases. Report the original gap and the improvement separately for each case.",
      "Mô hình ban đầu có sai số huấn luyện 3 và kiểm định 17. So hai tình huống khi mô hình đơn giản có sai số kiểm định 12 hoặc 19. Ghi riêng chênh lệch gốc và mức thay đổi kiểm định.",
    ),
    p(
      "The original gap is 17−3=14 in both. Simpler model gains are 17−12=5 and 17−19=−2. One improves and the other worsens. No simpler-model training loss was supplied, so do not claim its generalization gap narrowed.",
      "Chênh lệch gốc đều là 17−3=14. Mức cải thiện là 17−12=5 và 17−19=−2. Một trường hợp giảm sai số, một trường hợp tăng. Không có sai số huấn luyện của mô hình đơn giản nên chưa kết luận chênh lệch của nó hẹp hơn.",
    ),
  ],
  evaluation: [
    p(
      "False alerts cost one unit each. Calculate how much the total falls when misses change from eight to five and a miss costs six. Then use the third case to explain why fewer false alerts need not mean less cost.",
      "Cảnh báo nhầm tốn một đơn vị. Tính tổng chi phí giảm bao nhiêu khi số ca bỏ sót từ tám còn năm và mỗi ca tốn sáu. Dùng tình huống ba để giải thích vì sao ít cảnh báo nhầm hơn chưa chắc ít tốn hơn.",
    ),
    p(
      "Totals are 30+8×6=78 and 30+5×6=60; the three avoided misses save 18 units. The third case costs 19+14×4=75 even with fewer false alerts than the second. Verify total alerts separately before judging staffing.",
      "Hai tổng là 30+8×6=78 và 30+5×6=60; giảm ba ca bỏ sót tiết kiệm 18. Trường hợp ba tốn 19+14×4=75 dù cảnh báo nhầm ít hơn tình huống hai. Phải kiểm tra tổng cảnh báo riêng khi xét số người xử lý.",
    ),
  ],
  web: [
    p(
      "The first two exports both show 29 completion rows and 120 eligible visits. Compare the corrected rates after removing five versus nine verified retries. Then report the third rate and state the assumption about completions per visit.",
      "Hai tệp đầu đều hiện 29 dòng hoàn tất và 120 lượt đủ điều kiện. So tỷ lệ sau khi bỏ năm hoặc chín dòng gửi lại đã xác nhận. Tính tỷ lệ thứ ba và nêu giả định về số lần hoàn tất trong mỗi lượt.",
    ),
    p(
      "Rates are 24/120=20%, 20/120≈16.7%, and 38/160=23.75%. The calculation assumes each genuine completion belongs to a different eligible visit. If several real events come from one visit, count unique completed visits instead.",
      "Tỷ lệ là 24/120=20%, 20/120≈16,7% và 38/160=23,75%. Phép tính giả định mỗi sự kiện hoàn tất thật thuộc một lượt đủ điều kiện khác nhau. Nếu một lượt có nhiều sự kiện thật, phải đếm theo mã lượt hoàn tất khác nhau.",
    ),
  ],
  text: [
    p(
      "Hold the word count at three and training size at 120; change the number of documents containing the term from 8 to 45. Compare 3×[1+ln(121/9)] and 3×[1+ln(121/46)]. This lab uses a smoothed convention, unlike the unsmoothed exercise in this section.",
      "Giữ số lần xuất hiện ở ba, kích thước tập huấn luyện 120; thay số tài liệu chứa từ từ 8 thành 45. So 3×[1+ln(121/9)] và 3×[1+ln(121/46)]. Bài tương tác dùng công thức làm trơn, khác bài thực hành không làm trơn trong chương.",
    ),
    p(
      "The weights are about 10.80 and 5.90. When every training document contains the word, the smoothed rule here leaves a weight equal to the word count; the unsmoothed rule in the earlier exercise gives zero. Always record exactly which convention was used.",
      "Hai trọng số khoảng 10,80 và 5,90. Nếu từ có trong mọi tài liệu, công thức làm trơn ở đây cho trọng số bằng số lần xuất hiện; công thức không làm trơn ở bài trước cho 0. Luôn ghi rõ quy ước đang dùng.",
    ),
  ],
};

const synthesis = {
  title: p(
    "Synthesis: freeze and audit a return-review rule",
    "Tổng hợp: chốt và kiểm tra quy tắc rà soát đơn trả",
  ),
  setup: p(
    "The retailer can review at most four of each batch of twelve orders. There is one row per checkout order. Scores were computed at checkout from a previously fitted model; the final column indicates returns within 14 days. Outcomes in both files are mature. A false alert costs one illustrative unit; a missed return costs three. Review does not necessarily prevent a return.",
    "Cửa hàng chỉ xem được tối đa bốn trong mỗi đợt 12 đơn. Mỗi dòng là một đơn tại thời điểm khách đặt. Điểm do mô hình đã huấn luyện trước tạo lúc đặt; cột cuối ghi đơn có bị trả trong 14 ngày không. Cả hai tệp đều đã đủ thời gian theo dõi. Cảnh báo nhầm tốn một đơn vị minh họa; bỏ sót đơn trả tốn ba. Việc xem hồ sơ chưa chắc ngăn được đơn trả.",
  ),
  task: p(
    "Start with [March validation scores](/course-materials/practice/data-mining/release-validation.csv). On a spreadsheet, compare score ≥ 0.80, 0.70 and 0.60. For each, report TP, FP, FN, TN, reviews and cost. Choose the lowest-cost rule that fits capacity, and record it before opening the next link.\n\nOpen [April test scores](/course-materials/practice/data-mining/release-test.csv). Apply only your frozen rule. Compare with never flagging on the same orders. Write a short recommendation with the capacity check, cost and denominator. Explain how you would develop a revised rule and collect new independent evidence.",
    "Bắt đầu với [điểm kiểm định tháng 3](/course-materials/practice/data-mining/release-validation.csv). Trên bảng tính, so điểm ≥ 0,80; 0,70 và 0,60. Mỗi ngưỡng ghi đúng dương, cảnh báo nhầm, bỏ sót, đúng âm, số lượt xem và chi phí. Chọn phương án chi phí thấp nhất trong giới hạn và ghi lại trước khi mở liên kết sau.\n\nMở [điểm kiểm tra tháng 4](/course-materials/practice/data-mining/release-test.csv). Chỉ áp quy tắc đã chốt. So với cách không cảnh báo trên cùng đơn. Viết đề xuất ngắn có kiểm tra giới hạn, chi phí và mẫu số. Nêu cách xây quy tắc mới và thu thập bằng chứng độc lập.",
  ),
  answer: p(
    "March 0.80: (1,1,4,6), two reviews, cost 13. At 0.70: (3,1,2,6), four reviews, cost 7. At 0.60: (3,3,2,4), six reviews, cost 9. Freeze 0.70. April: (2,3,2,5), five reviews, cost 9; never flagging costs 12 but catches none. Do not release the frozen rule because it exceeds capacity by one. Develop a capacity-aware rule with a tie policy without selecting it on April; check it on further unopened orders after the 14-day window closes.",
    "Tháng 3, 0,80 cho (1;1;4;6), xem hai đơn, tốn 13. Mức 0,70 cho (3;1;2;6), xem bốn đơn, tốn 7. Mức 0,60 cho (3;3;2;4), xem sáu đơn, tốn 9. Chốt 0,70. Tháng 4 được (2;3;2;5), xem năm đơn, tốn 9. Không cảnh báo tốn 12 và không tìm được đơn trả. Không triển khai quy tắc đã chốt vì vượt giới hạn một đơn. Xây quy tắc có giới hạn và cách xử lý hòa mà không chọn trên tháng 4; kiểm tra lại khi đủ 14 ngày trên đợt mới chưa dùng.",
  ),
  check: {
    prompt:
      "The frozen rule flags five later orders, but capacity is four. What should you recommend?",
    promptVi:
      "Quy tắc đã chốt báo năm đơn ở kỳ sau, nhưng chỉ xử lý được bốn. Nên đề xuất gì?",
    options: [
      "Do not launch as-is; develop a constrained rule and test on a fresh cohort.",
      "Drop one true positive from reporting, then launch.",
      "Choose a new threshold on this test and call the resulting score independent.",
    ],
    optionsVi: [
      "Chưa triển khai; xây quy tắc có giới hạn và kiểm tra trên đợt mới.",
      "Bỏ một cảnh báo đúng khỏi báo cáo rồi triển khai.",
      "Chọn lại ngưỡng trên tập kiểm tra này và coi điểm mới là độc lập.",
    ],
    correct: 0,
  },
};

export function miningWalkthroughUpdates() {
  const comparisonsUpdates = Object.entries(comparisons).map(
    ([key, comparison]) => {
      const body = (lang: 0 | 1) =>
        [
          lang
            ? "## Dự đoán trước khi đổi đầu vào"
            : "## Predict before changing an input",
          comparison[0][lang],
          "*" +
            (lang
              ? "Dữ liệu giả lập dùng để thực hành."
              : "Synthetic practice data.") +
            "*",
          "::study-lab uel-mining-" + key,
          independentPractice(
            [
              p(
                "Compare the results to your calculation and explain which input drove the difference.",
                "So với phép tính của bạn và giải thích đầu vào nào làm kết quả đổi.",
              ),
              comparison[1],
            ],
            lang,
          ),
        ].join("\n\n");
      return {
        id: `data-mining-${key}-uel-mining-${key}-lab`,
        content: body(0),
        contentVi: body(1),
        estimatedMinutes: 12,
      };
    },
  );
  const body = (lang: 0 | 1) =>
    [
      lang ? "## Tình huống quyết định" : "## The release decision",
      synthesis.setup[lang],
      independentPractice([synthesis.task, synthesis.answer], lang),
    ].join("\n\n");
  return [
    ...comparisonsUpdates,
    {
      id: "data-mining-text-release-a-return-review-rule",
      title: synthesis.title[0],
      titleVi: synthesis.title[1],
      content: body(0),
      contentVi: body(1),
      estimatedMinutes: 35,
      completionCheck: synthesis.check,
    },
  ];
}
