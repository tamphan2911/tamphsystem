import type { ReadingPractice } from "../reading-structure";
import { p } from "./module-kit";

export const dataAudit = {
  overview: {
    lab: "There are 42 usable records among 50 eligible records. Predict what happens to coverage if the denominator grows but the usable count remains unchanged. Do not infer an outcome rate from coverage.",
    labVi: "Có 42 hồ sơ dùng được trong 50 hồ sơ đủ điều kiện. Dự đoán độ bao phủ thay đổi thế nào khi mẫu số tăng còn số hồ sơ dùng được giữ nguyên. Không dùng độ bao phủ để suy ra tỷ lệ kết quả.",
    memo: [
      p("A file contains 90 distinct appointment IDs. Twelve are cancelled before the reporting cutoff. Of the other 78, 63 have a recorded outcome. Write the coverage sentence and nominate one check without publishing names.", "Tệp có 90 mã lịch hẹn không trùng. Mười hai lịch bị hủy trước mốc báo cáo; trong 78 lịch còn lại có 63 lịch ghi kết quả. Viết một câu báo độ bao phủ và nêu một phép kiểm không cần công bố tên."),
      p("The eligible cohort contains 78 appointments; coverage is 63/78 ≈ 80.77%, with 15 unknown outcomes. Report cancelled appointments separately. Compare the share missing by booking channel using restricted records; publish only aggregated counts.", "Nhóm đủ điều kiện có 78 lịch hẹn; độ bao phủ là 63/78 ≈ 80,77%, còn 15 lịch chưa rõ kết quả. Báo riêng lịch hủy. Dùng hồ sơ có giới hạn truy cập để so tỷ lệ thiếu theo kênh đặt, chỉ công bố số tổng hợp."),
    ],
    title: p("Population, sample, parameter and statistic", "Tổng thể, mẫu, tham số và thống kê mẫu"),
  },
  probability: {
    lab: "Change the chance of a major disruption while holding both conditional costs fixed. The output is the probability-weighted mean cost, not the probability of either outcome.",
    labVi: "Thay đổi xác suất gián đoạn lớn, giữ nguyên chi phí của hai loại gián đoạn. Kết quả trên hình là chi phí bình quân có trọng số xác suất, không phải xác suất của một loại.",
    memo: [
      p("Each incident is minor with probability 85% and costs 30 thousand VND, or major with probability 15% and costs 230 thousand. Calculate the expected cost and give one reason not to use it as a spending cap.", "Một sự cố là loại nhẹ với xác suất 85%, tốn 30 nghìn đồng; hoặc loại nặng với xác suất 15%, tốn 230 nghìn. Tính chi phí kỳ vọng và giải thích vì sao không nên lấy đó làm mức chi tối đa."),
      p("The weights sum to one. Expected cost is 0.85 × 30 + 0.15 × 230 = 60 thousand VND per incident. A single major incident still costs 230 thousand. Budget reserves depend on the number of incidents and how often high-cost outcomes occur together.", "Tổng xác suất bằng một. Chi phí kỳ vọng là 0,85 × 30 + 0,15 × 230 = 60 nghìn đồng mỗi sự cố. Một sự cố nặng vẫn tốn 230 nghìn. Mức dự phòng còn phụ thuộc số sự cố và khả năng nhiều sự cố tốn kém xảy ra cùng lúc."),
    ],
    title: p("Independent and dependent events", "Biến cố độc lập và phụ thuộc"),
  },
  inference: {
    memo: [
      p("A representative simple random sample of 36 independent tickets has mean reply time 24 minutes. Treat population standard deviation as known at 12 minutes and use z = 1.96. Write the margin and interval, and state what the 95% applies to.", "Mẫu ngẫu nhiên đơn gồm 36 phiếu độc lập có thời gian phản hồi trung bình 24 phút. Cho độ lệch chuẩn tổng thể đã biết là 12 phút và dùng z = 1,96. Tính biên sai số, lập khoảng và giải thích mức 95% nói về điều gì."),
      p("Standard error is 12/√36 = 2 minutes; margin is 1.96 × 2 = 3.92 minutes. The interval is [20.08, 27.92] minutes. Under the assumptions, about 95% of intervals from repeated samples cover the fixed population mean; this is not a prediction interval for tickets.", "Sai số chuẩn là 12/√36 = 2 phút; biên sai số là 1,96 × 2 = 3,92 phút. Khoảng là [20,08; 27,92] phút. Theo giả định, khoảng 95% các khoảng dựng từ mẫu lặp lại chứa trung bình tổng thể cố định; đây không phải khoảng dự báo cho từng phiếu."),
    ],
    title: p("Confidence intervals for a mean", "Khoảng tin cậy cho trung bình"),
  },
  regression: {
    memo: [
      p("The fitted travel time in minutes is 8 + 0.5 × distance in km, trained on distances 4 to 30 km. Two 12 km routes take 17 and 15 minutes; a 44 km route takes 34. Report residuals and identify which comparison is extrapolation.", "Thời gian đi dự báo theo phút là 8 + 0,5 × quãng đường theo km, mô hình khớp từ 4 đến 30 km. Hai chuyến 12 km mất 17 và 15 phút; chuyến 44 km mất 34 phút. Tính các phần dư và chỉ ra phép so ngoại suy."),
      p("The 12 km estimate is 14 minutes with residuals +3 and +1. The 44 km estimate is 30 and residual +4, but 44 is outside the training range. Positive means underprediction, and two similar cases do not by themselves establish a systematic pattern.", "Dự báo cho 12 km là 14 phút, phần dư +3 và +1. Dự báo cho 44 km là 30, phần dư +4 nhưng 44 nằm ngoài khoảng huấn luyện. Dấu dương là dự báo thấp; hai ca giống nhau chưa đủ chứng minh có sai lệch hệ thống."),
    ],
    title: p("The regression equation", "Phương trình hồi quy"),
  },
  classification: {
    memo: [
      p("Thirty of 120 appointments were missed; a booking-time flag marked 24 appointments, 12 of them missed. Complete a table for flagged/unflagged and missed/kept, then report the flagged missed rate and the flag's recall.", "Có 30 trong 120 lịch hẹn bị bỏ. Dấu cờ lập lúc đặt lịch chọn 24 lịch, trong đó 12 lịch bị bỏ. Điền bảng có/không cờ và bỏ/đến hẹn, rồi tính tỷ lệ bỏ hẹn trong nhóm có cờ và tỷ lệ bắt được lịch bỏ."),
      p("| Group | Missed | Kept | Total |\n| --- | ---: | ---: | ---: |\n| Flagged | 12 | 12 | 24 |\n| Unflagged | 18 | 78 | 96 |\n| All | 30 | 90 | 120 |\n\nThe overall missed rate is 30/120 = 25%. The flagged missed rate is 12/24 = 50%. Recall uses another denominator: only 40% of missed appointments are flagged (12/30). Confirm the flag is available before the call decision.", "| Nhóm | Bỏ hẹn | Đến hẹn | Tổng |\n| --- | ---: | ---: | ---: |\n| Có cờ | 12 | 12 | 24 |\n| Không cờ | 18 | 78 | 96 |\n| Toàn bộ | 30 | 90 | 120 |\n\nTỷ lệ bỏ hẹn chung là 30/120 = 25%. Trong nhóm có cờ, tỷ lệ bỏ hẹn là 12/24 = 50%. Tỷ lệ bắt được ca bỏ hẹn dùng mẫu số khác: 12/30 = 40%. Kiểm tra dấu cờ có sẵn trước lúc quyết định gọi."),
    ],
    title: p("Decision-tree splits and terminal nodes", "Điểm chia và nút lá của cây quyết định"),
  },
  "classification-check": {
    memo: [
      p("Policy A has 13 true positives, six false positives and seven false negatives. Policy B has 17, 11 and three respectively. One false positive costs 2; one false negative costs 9. Review capacity is 22. Which policy can be chosen now?", "Quy tắc A có 13 dương đúng, sáu dương giả và bảy âm giả. Quy tắc B có lần lượt 17, 11 và ba. Một dương giả tốn 2, một âm giả tốn 9. Năng lực xử lý là 22. Hiện có thể chọn quy tắc nào?"),
      p("A costs 6 × 2 + 7 × 9 = 75 and sends 19 for review. B costs 11 × 2 + 3 × 9 = 49 but sends 28, above capacity. A is the feasible choice for these validation results. Revisit the decision only if capacity changes or another feasible policy is validated.", "A tốn 6 × 2 + 7 × 9 = 75 và chuyển 19 hồ sơ. B tốn 11 × 2 + 3 × 9 = 49 nhưng chuyển 28 hồ sơ, quá sức xử lý. A khả thi theo kết quả kiểm định này. Chỉ xét lại nếu năng lực thay đổi hoặc kiểm định được phương án khả thi khác."),
    ],
    title: p("Reading a classification performance matrix", "Đọc ma trận kết quả phân lớp"),
  },
  clustering: {
    memo: [
      p("Two facilities differ by 60 visits and six minutes of wait. Measure distance using 20 visits as one unit and two minutes as one unit. Then change the visit scale to 30 without changing the wait scale. Compare the distances.", "Hai cơ sở chênh 60 lượt khách và sáu phút chờ. Tính khoảng cách với một đơn vị bằng 20 lượt và một đơn vị bằng hai phút. Sau đó đổi thang đo lượt khách thành 30, giữ thang đo thời gian. So hai khoảng cách."),
      p("The first scaled differences are (3, 3), giving √18 ≈ 4.24. The second differences are (2, 3), giving √13 ≈ 3.61. Waiting did not change; visits now contribute 4 instead of 9 to squared distance. Relative distances to other facilities can also change.", "Chênh lệch theo thang thứ nhất là (3; 3), cho √18 ≈ 4,24; theo thang thứ hai là (2; 3), cho √13 ≈ 3,61. Thời gian không đổi; lượt khách chỉ còn đóng góp 4 thay vì 9 vào bình phương khoảng cách. Khoảng cách tương đối đến các cơ sở khác cũng có thể đổi."),
    ],
    title: p("Interpreting a k-means result", "Diễn giải kết quả k-means"),
  },
  weka: {
    memo: [
      p("For the synthetic appointment dataset, outline how a teammate would independently reproduce a classifier and a separate clustering run. What should stay in or be removed in each run?", "Với dữ liệu lịch hẹn giả lập, nêu quy trình để đồng đội tái lập mô hình phân lớp và một lần phân cụm riêng. Mỗi lần nên giữ hoặc bỏ trường nào?"),
      p("Confirm 20 rows and four attributes. For classification, keep the outcome as the class, record the model, split or seed, eligible rows and confusion matrix, and compare a majority-class baseline. For clustering, remove the known outcome before fitting, record features and scaling, then inspect memberships; they are not a confusion matrix.", "Xác nhận 20 dòng và bốn thuộc tính. Khi phân lớp, đặt kết quả làm biến lớp, lưu mô hình, cách chia hoặc hạt giống, dòng đủ điều kiện và ma trận nhầm lẫn; so với dự báo theo lớp đông nhất. Khi phân cụm, bỏ kết quả đã biết trước lúc khớp, ghi biến và cách chuẩn hóa, rồi xem thành viên từng cụm; đó không phải ma trận nhầm lẫn."),
    ],
    title: p("Preparing data and checking field definitions", "Chuẩn bị dữ liệu và kiểm tra định nghĩa trường"),
  },
} as const satisfies Record<string, { memo: ReadingPractice; title: readonly [string, string]; lab?: string; labVi?: string }>;

export type DataAuditUnit = keyof typeof dataAudit;
export const dataTheoryChecks = {
  "overview-textbook-parameter-and-statistic-v1": [
    p("Six of 30 sampled orders are late. Is 20% a statistic or a parameter if the population is all orders this quarter? What evidence would make it a population measure?", "Trong mẫu 30 đơn có sáu đơn trễ. Nếu tổng thể là toàn bộ đơn trong quý, 20% là thống kê mẫu hay tham số? Cần dữ liệu gì để tính được tỷ lệ của tổng thể?"),
    p("It is a statistic: 6/30 is calculated from sampled orders. A count of all in-scope quarterly orders, with known lateness status and no duplicate orders, would measure the quarterly parameter.", "Đó là thống kê mẫu vì 6/30 chỉ tính trên các đơn lấy mẫu. Cần đếm toàn bộ đơn thuộc phạm vi trong quý, biết trạng thái trễ và không đếm trùng, mới đo được tham số của quý."),
  ],
  "probability-textbook-independent-or-mutually-exclusive-v1": [
    p("A draw has P(A) = 0.3, P(B) = 0.2 and no overlap. Are A and B independent? Compute what the overlap would be under independence.", "Một phép thử có P(A) = 0,3, P(B) = 0,2 và hai biến cố không giao nhau. A và B có độc lập không? Nếu độc lập thì xác suất giao bằng bao nhiêu?"),
    p("They are mutually exclusive, but not independent. Independence would imply an overlap of 0.3 × 0.2 = 0.06, which differs from zero.", "Hai biến cố xung khắc nhưng không độc lập. Nếu độc lập thì xác suất giao là 0,3 × 0,2 = 0,06, khác 0."),
  ],
  "probability-textbook-mass-density-and-area-v1": [
    p("A continuous uniform variable ranges from 0 to 8. Compare the density at 3 with the probability of exactly 3 and with the probability of 2 to 4.", "Biến liên tục phân phối đều từ 0 đến 8. So mật độ tại 3 với xác suất đúng bằng 3 và xác suất nằm từ 2 đến 4."),
    p("The density is 1/8. The probability of one point is zero. The interval of width 2 has area 2 × 1/8 = 1/4.", "Mật độ là 1/8. Xác suất tại đúng một điểm bằng 0. Khoảng dài 2 có diện tích 2 × 1/8 = 1/4."),
  ],
  "inference-textbook-sampling-distribution-and-coverage-v1": [
    p("At the same known standard deviation, increase the independent sample size from 25 to 100. What happens to standard error and to the undercoverage of a sampling frame that omits evening shifts?", "Giữ độ lệch chuẩn tổng thể, tăng cỡ mẫu độc lập từ 25 lên 100. Sai số chuẩn đổi thế nào? Sai lệch do khung lấy mẫu bỏ ca tối có tự biến mất không?"),
    p("Standard error halves because √100 is twice √25. The evening shift is still absent, so narrower intervals do not repair the coverage problem.", "Sai số chuẩn giảm một nửa vì √100 gấp đôi √25. Ca tối vẫn vắng khỏi khung mẫu nên thu hẹp khoảng không khắc phục thiếu bao phủ."),
  ],
  "regression-textbook-ordinary-least-squares-v1": [
    p("Two candidate lines yield residuals (−2, +2) and (−1, +1) on the same rows. Which has the lower training squared loss? Do prediction errors cancel in that comparison?", "Hai đường thử cho phần dư (−2; +2) và (−1; +1) trên cùng các dòng. Đường nào có tổng bình phương sai số huấn luyện nhỏ hơn? Các sai số có triệt tiêu khi so không?"),
    p("The sums are 8 and 2. The second line has lower squared loss. Squaring prevents cancellation, and the result is not an evaluation on new data.", "Hai tổng lần lượt là 8 và 2; đường thứ hai có tổng nhỏ hơn. Bình phương làm phần dư không triệt tiêu; đây chưa phải đánh giá trên dữ liệu mới."),
  ],
  "classification-textbook-tree-rule-neighbor-comparison-v1": [
    p("A tree sends 12 records to a leaf with 9 positives. A three-neighbor classifier has one positive among the three nearest records. Give the two majority predictions and explain the disagreement.", "Cây đưa 12 dòng tới một nút lá có chín dương. Bộ phân lớp ba láng giềng có một dương trong ba dòng gần nhất. Nêu dự báo theo đa số của hai cách và giải thích vì sao khác."),
    p("The tree predicts positive at 9/12; nearest neighbors predicts negative with one positive and two negatives. A leaf is a region defined by split rules, not necessarily a set of nearest records.", "Cây dự báo dương vì có 9/12 dương; láng giềng dự báo âm vì có một dương và hai âm. Nút lá là vùng do các quy tắc chia xác định, không nhất thiết gồm các dòng gần nhất."),
  ],
  "classification-check-textbook-decision-cost-and-threshold-v1": [
    p("Lowering the threshold on validation data adds four correct flags and six false flags. Each miss costs 5 and each false flag 2. Compute the change in cost; what else should be checked?", "Hạ ngưỡng trên tập kiểm định làm tăng bốn cờ đúng và sáu cờ sai. Mỗi ca bỏ sót tốn 5, mỗi cờ sai tốn 2. Tính chênh chi phí và nêu điều còn phải kiểm."),
    p("The extra false flags cost 12; preventing four misses saves 20. Cost falls by 8, but ten extra cases enter review. Check capacity and evaluate the chosen rule on an untouched test set.", "Cờ sai tăng làm tốn 12; tránh bốn ca bỏ sót tiết kiệm 20. Chi phí giảm 8 nhưng có thêm mười ca phải xem. Kiểm tra năng lực xử lý rồi đánh giá quy tắc đã chọn trên tập kiểm tra chưa dùng."),
  ],
  "clustering-textbook-cluster-objective-and-validation-v1": [
    p("Adding a third cluster lowers within-cluster squared distance in training. Does this alone show there are three business groups? Name a practical validation comparison.", "Thêm cụm thứ ba làm giảm tổng bình phương khoảng cách trong cụm trên tập huấn luyện. Chỉ vậy có chứng minh có ba nhóm nghiệp vụ không? Nêu một phép so để kiểm tra."),
    p("No. More clusters can improve the objective mechanically. Compare stability under resampling or a reasonable change of units; check whether the groups support an independent business decision.", "Không. Tăng số cụm có thể tự làm hàm mục tiêu giảm. So độ ổn định khi lấy lại mẫu hoặc đổi thang hợp lý, rồi xem các cụm có hỗ trợ quyết định nghiệp vụ độc lập không."),
  ],
  "weka-textbook-arff-meaning-and-missingness-v1": [
    p("In an ARFF input, lead_days contains both 0 and ?. Should both be filtered as unknown? Which import check would catch that error?", "Trong ARFF, lead_days có cả 0 và ?. Có nên lọc cả hai như giá trị chưa biết không? Kiểm tra gì sau khi nhập để phát hiện nhầm lẫn?"),
    p("No. The question mark is missing; zero is a real same-day booking. In Preprocess compare the numeric distribution and the missing count against the file before applying any filter.", "Không. Dấu hỏi là thiếu; 0 là lịch đặt trong ngày. Ở Preprocess, so phân phối giá trị số và số thiếu với tệp trước khi lọc."),
  ],
} as const satisfies Record<string, ReadingPractice>;
const minerFiles = { classification: "tree", "classification-check": "evaluation", clustering: "similarity", weka: "preparation" } as const;
export function dataAuditPdf(unit: DataAuditUnit) {
  return "/course-materials/further-reading/" + (unit in minerFiles
    ? "data-mining-north-" + minerFiles[unit as keyof typeof minerFiles]
    : "data-foundations-openstax-" + unit) + ".pdf";
}
