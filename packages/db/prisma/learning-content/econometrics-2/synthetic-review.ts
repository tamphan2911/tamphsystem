import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import { analyticsPool, both, one, type Text } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { syntheticKey } from "./synthetic-data";

const cases = [
  item("A neighboring port has an exact pre-match but receives rerouted traffic after the intervention.|Cảng lân cận khớp tuyệt đối ở kỳ trước nhưng nhận tàu chuyển hướng sau can thiệp.",
    "The neighbor is not an unaffected donor despite the excellent match.|Cảng lân cận không phải đối chứng chưa chịu tác động dù khớp rất tốt.",
    "Exclude the neighbor and report the spillover mechanism before fitting weights.|Loại cảng lân cận và nêu cơ chế lan tỏa trước khi khớp trọng số.",
    "Perfect prefit proves the neighbor is unaffected after launch.|Khớp tuyệt đối trước triển khai chứng minh cảng lân cận không chịu ảnh hưởng về sau.",
    "Choose the neighbor exclusively because it minimizes pre-policy error.|Chọn riêng cảng lân cận chỉ vì làm sai số trước chính sách nhỏ nhất."),
  item("A researcher chooses each month's donor weights to match observed waiting times after the policy.|Người nghiên cứu chọn lại trọng số mỗi tháng để khớp thời gian chờ quan sát sau chính sách.",
    "Matching on affected outcomes can fit away the effect being estimated.|Khớp theo kết quả đã chịu can thiệp có thể gạt mất tác động đang cần ước lượng.",
    "Fit on pre-policy information and freeze the weights before computing post gaps.|Chỉ khớp bằng thông tin trước và giữ trọng số cố định trước khi tính chênh lệch sau.",
    "Reweighting on affected outcomes improves the causal comparison by construction.|Đặt lại trọng số bằng kết quả đã ảnh hưởng tự động cải thiện so sánh nhân quả.",
    "Use each observed treated outcome as its own no-policy prediction.|Dùng kết quả đã chịu chính sách làm dự đoán khi không chính sách cho chính nó."),
  item("The treated unit falls inside each predictor's individual donor range, but no single nonnegative weight vector fits both predictors well.|Đơn vị đã nhận nằm trong khoảng đối chứng của từng biến riêng, nhưng không có bộ trọng số không âm khớp tốt cả hai biến.",
    "Joint support requires the same weight vector to match the predictors together.|Độ bao phủ chung đòi cùng một bộ trọng số khớp đồng thời các biến.",
    "Report predictor imbalance and justify any different extrapolation model explicitly.|Báo mất cân bằng biến dự báo và giải thích rõ nếu dùng mô hình ngoại suy khác.",
    "Marginal overlap implies exact joint interpolation by definition.|Bao phủ từng biến đương nhiên kéo theo nội suy khớp tuyệt đối trên mọi biến.",
    "Use a different unit weight vector for each predictor and call it one synthetic unit.|Dùng bộ trọng số đơn vị khác nhau cho từng biến rồi gọi là một đối chứng tổng hợp."),
  item("Synthetic and observed paths overlap before a city reform, but an unrelated strike starts that same week only in the treated city.|Đường tổng hợp và quan sát trùng trước cải cách, nhưng đình công không liên quan bắt đầu đúng tuần đó chỉ ở thành phố triển khai.",
    "A new shock can break the untreated prediction even with a near-perfect prefit.|Cú sốc mới có thể làm dự đoán khi không can thiệp sai dù trước đó khớp gần như tuyệt đối.",
    "Investigate the strike and qualify the causal interpretation of the gap.|Tìm hiểu đình công và nêu giới hạn khi diễn giải chênh lệch theo nghĩa nhân quả.",
    "Exact prefit removes all city-specific shocks after the policy date.|Khớp tuyệt đối trước đó loại mọi cú sốc riêng thành phố sau mốc chính sách.",
    "Treat any post gap as the reform effect and omit contemporaneous events.|Coi mọi chênh lệch sau là tác động cải cách rồi bỏ sự kiện đồng thời."),
  item("One donor carries 70 percent of the synthetic unit's weight and changes ownership after launch.|Một đối chứng chiếm 70 phần trăm trọng số rồi đổi chủ sở hữu sau triển khai.",
    "The post estimate may be sensitive to this donor and its own shock.|Ước lượng sau có thể nhạy với đối chứng này và cú sốc riêng của nó.",
    "Remove it in a sensitivity fit and compare both prefit and the post gaps.|Thử bỏ đơn vị đó, khớp lại rồi so cả độ khớp trước lẫn chênh lệch sau.",
    "Its large fitted weight guarantees that it remains institutionally comparable.|Trọng số khớp lớn bảo đảm nó vẫn có bối cảnh có thể so sánh.",
    "Drop the donor from the plotted series but do not refit the weights.|Bỏ đối chứng khỏi đồ thị nhưng không khớp lại trọng số."),
  item("A placebo unit has essentially zero pre RMSPE and a small post gap.|Đơn vị giả dược có RMSPE trước gần bằng 0 và chênh lệch sau nhỏ.",
    "The post/pre ratio can be unstable because the denominator is near zero.|Tỷ số sau/trước có thể rất bất ổn vì mẫu số gần 0.",
    "Show absolute gaps and prefit instead of interpreting a huge ratio on its own.|Trình bày chênh lệch tuyệt đối và độ khớp trước, không tự diễn giải tỷ số rất lớn.",
    "Dividing by a nearly zero denominator creates precise causal evidence.|Chia cho mẫu số gần 0 tạo bằng chứng nhân quả chính xác.",
    "Rank units by the ratio alone and hide all pre RMSPE values.|Xếp hạng chỉ theo tỷ số rồi không báo bất kỳ RMSPE trước nào."),
  item("For a placebo date in period 5, a researcher estimates weights using periods 1–6.|Khi đặt mốc giả ở kỳ 5, người nghiên cứu khớp trọng số bằng kỳ 1–6.",
    "The dates being tested as placebo outcomes already entered the training fit.|Các kỳ dùng làm kết quả kiểm tra giả dược đã được dùng để khớp.",
    "Train on dates before period 5, then evaluate the untouched placebo window.|Chỉ khớp trên các kỳ trước 5 rồi đánh giá cửa sổ giả dược chưa dùng.",
    "Fitting on the same test periods makes the placebo independent of training.|Khớp trên chính các kỳ kiểm tra làm giả dược độc lập với huấn luyện.",
    "Use the actual post-policy data as features for the historical placebo.|Dùng dữ liệu sau chính sách thật làm biến dự báo cho giả dược trong quá khứ."),
  item("There are only four comparison ports, with very different prefit quality and no randomized assignment.|Chỉ có bốn cảng đối chứng, độ khớp trước rất khác nhau và không có phân bổ ngẫu nhiên.",
    "A placebo ranking is a diagnostic, not automatically a calibrated p-value.|Thứ hạng giả dược là kiểm tra chẩn đoán, không mặc nhiên là giá trị p được hiệu chuẩn.",
    "Disclose the small pool, compare prefit and justify assignment before claiming formal inference.|Báo tập đối chứng nhỏ, so độ khớp trước và giải thích cơ chế phân bổ nếu muốn suy luận chính thức.",
    "Any placebo rank is valid as a permutation p-value regardless of assignment.|Thứ hạng giả dược nào cũng là giá trị p hoán vị hợp lệ bất kể cách phân bổ.",
    "Declare statistical significance from the largest ratio without a design argument.|Kết luận ý nghĩa thống kê từ tỷ số lớn nhất mà không giải thích thiết kế."),
  item("The synthetic pre path moves much like the treated path but is always three units lower.|Đường tổng hợp trước biến đổi gần giống đường đã nhận nhưng luôn thấp hơn ba đơn vị.",
    "A level correction could be relevant if the difference is stable; it does not fix different dynamics.|Có thể cân nhắc điều chỉnh mức nếu chênh lệch ổn định; cách đó không sửa diễn biến khác nhau.",
    "Evaluate a justified centered approach and check its pre fit on unused dates.|Đánh giá cách trừ trung bình có căn cứ và kiểm tra độ khớp trên các kỳ chưa dùng.",
    "Centering makes post trends identical even if responses to shocks differ.|Trừ trung bình làm xu hướng sau giống hệt nhau dù phản ứng với cú sốc khác nhau.",
    "Choose the correction solely to make the post effect larger.|Chọn cách điều chỉnh chỉ để làm tác động sau lớn hơn."),
  item("An augmented estimator lowers the prefit error using a model-based correction outside the donor hull.|Ước lượng tăng cường giảm sai số trước bằng hiệu chỉnh theo mô hình ngoài bao lồi đối chứng.",
    "The better fit may rely on additional outcome-model assumptions and extrapolation.|Độ khớp tốt hơn có thể dựa vào giả định mô hình kết quả và ngoại suy bổ sung.",
    "Explain those assumptions and compare with a constrained fit and sensitivity checks.|Giải thích các giả định đó rồi so với mô hình có ràng buộc và các kiểm tra độ nhạy.",
    "Regularization proves the extrapolated counterfactual matches the missing outcome.|Điều chuẩn chứng minh dự đoán ngoại suy bằng kết quả còn thiếu.",
    "Hide the correction and present the result as only a convex combination.|Không báo phần hiệu chỉnh và trình bày kết quả như chỉ là tổ hợp lồi."),
] as const;

const ask = (s: Text, en: string, vi: string) => p(`${s[0]} ${en}`, `${s[1]} ${vi}`);
const code = "\n\n\x60\x60\x60r\nw <- fit_weights(paths[pre, ], donors)\ngap <- observed - drop(paths[, donors] %*% w)\n\x60\x60\x60";
export const syntheticPool = analyticsPool(syntheticKey, {
  easy: [
    { key: "interpret", cases: cases.map(([s, fact, , wrong, action]) => one(ask(s, "Which statement is correct?", "Nhận định nào đúng?"), fact, wrong, action, p("The method automatically identifies an effect for every unit in the population.", "Phương pháp tự động nhận diện tác động cho mọi đơn vị trong tổng thể."))) },
    { key: "next-check", cases: cases.map(([s, , next, wrong, action]) => one(ask(s, "What should the analyst do?", "Người phân tích nên làm gì?"), next, action, wrong, p("Report the final number without describing the donor pool or the pre window.", "Chỉ báo con số cuối mà không mô tả nhóm đối chứng hay cửa sổ trước chính sách."))) },
  ],
  medium: [
    { key: "audit", cases: cases.flatMap(([s, fact, next, wrong, action]) => [
      both(ask(s, "Select a supported conclusion and a suitable response.", "Chọn kết luận có căn cứ và cách xử lý phù hợp."), fact, next, wrong, action),
      both(ask(s, "Select two statements or actions to reject.", "Chọn hai nhận định hoặc cách làm cần bác bỏ."), wrong, action, fact, next),
    ]) },
    { key: "read-fit-r", cases: [both(
      p("Assume fit_weights targets the treated pre-policy outcome. Which two rules make this a classical synthetic-control calculation?" + code, "Giả sử fit_weights khớp theo kết quả trước chính sách của đơn vị đã nhận. Hai quy tắc nào giúp phép tính đúng với đối chứng tổng hợp cổ điển?" + code),
      p("Require nonnegative donor weights summing to one.", "Yêu cầu trọng số đối chứng không âm và tổng bằng 1."),
      p("Use the same fitted weights for all post periods.", "Giữ nguyên trọng số đã khớp cho mọi kỳ sau."),
      p("Refit the weights at each post date with that day's outcome.", "Mỗi kỳ sau lại khớp trọng số bằng kết quả của kỳ đó."),
      p("Always admit the treated unit into its own donor pool.", "Luôn cho đơn vị đã chịu can thiệp vào tập đối chứng của chính nó."),
    )] },
  ],
  hard: [{ key: "audit-two-designs", cases: cases.flatMap(([a, , next, , reject], i) => cases.slice(i + 1).map(([b, , follow, , other]) => both(
    p(`Study A: ${a[0]} Study B: ${b[0]} Choose a suitable response for each.`, `Nghiên cứu A: ${a[1]} Nghiên cứu B: ${b[1]} Chọn cách xử lý phù hợp cho mỗi nghiên cứu.`), next, follow, reject, other,
  ))) }],
  match: pairs([
    ["Donor pool|Tập đối chứng", "Candidate units eligible to represent the untreated path|Các đơn vị đủ điều kiện đại diện đường không can thiệp"],
    ["Pre RMSPE|RMSPE trước chính sách", "Magnitude of the fitted error before treatment|Độ lớn sai số khớp trước can thiệp"],
    ["In-space placebo|Giả dược theo đơn vị", "Repeats fitting at the same date with an unaffected target|Khớp lại ở cùng mốc với đơn vị đích chưa chịu tác động"],
    ["Date placebo|Giả dược theo mốc", "Tests an earlier held-out window with no intervention|Kiểm tra cửa sổ quá khứ giữ lại khi chưa can thiệp"],
    ["Leave-one-out|Bỏ từng đối chứng", "Refits after removing one donor|Khớp lại sau khi bỏ một đơn vị đối chứng"],
    ["Observed-minus-synthetic gap|Chênh lệch quan sát trừ tổng hợp", "Signed difference from the predicted untreated path|Chênh lệch có dấu so với đường không can thiệp dự đoán"],
  ]),
  diagnose: cases.slice(4).map(([s, , next]) => [s, next]),
});

export const syntheticReview = () => composeAssessment(`${syntheticKey}-review`, [syntheticPool], "SECTION_REVIEW");
