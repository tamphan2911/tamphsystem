import { t } from "./model";

export const outcomesFeedback: Readonly<Record<string, ReturnType<typeof t>>> =
  {
    "theory-description-prediction-and-policy-evidence": t(
      "Estimating a reminder's effect compares delivery under the reminder with what would have happened without it over the same period. Ranking late-delivery risk predicts an outcome, and counting finished deliveries describes one; neither estimates the effect of the reminder.",
      "Ước lượng tác động của lời nhắc là so kết quả giao hàng khi có nhắc với kết quả nếu không nhắc trong cùng kỳ. Xếp hạng nguy cơ giao trễ là dự báo; đếm số đã giao là mô tả. Cả hai chưa ước lượng tác động của lời nhắc.",
    ),
    "separate-market-volume-from-campaign-outcomes": t(
      "The question starts with all eligible closed launches, not just launches that reached the funding target. To count the numerator, check both funding and on-time delivery using adequate follow-up. Pledge value is money, not a count of launches.",
      "Bài bắt đầu từ tất cả chiến dịch đã đóng và đủ điều kiện, không chỉ chiến dịch đạt mục tiêu vốn. Tử số chỉ đếm chiến dịch vừa gọi vốn thành công vừa giao đúng hạn, sau khi theo dõi đủ thời gian. Giá trị cam kết là số tiền, không phải số chiến dịch.",
    ),
    "compare-cash-per-assigned-campaign-with-cash-per-success": t(
      "The measure is cash per assignment. Campaigns that collected zero brought in no cash, but they still used an assignment and belong in the denominator. Dropping them would answer a different question about successful campaigns.",
      "Chỉ tiêu là tiền thu trên mỗi chiến dịch được phân vào nhóm. Chiến dịch thu bằng 0 không góp vào tổng tiền nhưng vẫn là một chiến dịch được phân, nên phải tính ở mẫu số. Bỏ chúng đi thì kết quả chỉ còn phản ánh các chiến dịch thành công.",
    ),
    "align-delivery-cohorts-by-time-at-risk": t(
      "At day 43 the campaign has not yet reached the fixed 60-day window. It still has 17 days, so report it as pending outside the completed-window rate. Counting it as definitely late would penalize campaigns simply for entering later.",
      "Ngày 43, chiến dịch chưa được theo dõi đủ 60 ngày và còn 17 ngày. Hãy báo riêng là đang chờ, chưa đưa vào tỷ lệ của nhóm đã theo dõi đủ kỳ. Tính là trễ ngay sẽ bất lợi cho chiến dịch chỉ vì bắt đầu muộn hơn.",
    ),
    "separate-application-mix-change-from-within-group-risk-change": t(
      "Give each group the same reference weight in both periods. Differences in the standardized rate then reflect changes in the within-group rates at that fixed mix. The observed overall rate can still change when the actual mix shifts.",
      "Dùng cùng một bộ tỷ trọng tham chiếu cho các nhóm ở cả hai kỳ. Khi đó chênh lệch tỷ lệ chuẩn hóa phản ánh thay đổi tỷ lệ trong từng nhóm với cơ cấu đã giữ cố định. Tỷ lệ chung quan sát được vẫn có thể đổi khi cơ cấu thực tế dịch chuyển.",
    ),
    "interpret-a-campaign-slope-with-and-without-a-baseline": t(
      "The gap changed from 14 to 1 million when the comparison used a common pre-launch audience size. The measured baseline explains part of the raw comparison, but other differences can remain. The 1 million is not an identified policy effect.",
      "Chênh lệch giảm từ 14 xuống 1 triệu khi so các chiến dịch ở cùng quy mô người theo dõi trước khi mở. Mức chênh ban đầu phụ thuộc vào chỉ tiêu nền này, nhưng các khác biệt khác vẫn có thể còn. Chưa thể coi 1 triệu là tác động của chính sách.",
    ),
    "compare-the-typical-district-with-the-typical-platform-campaign": t(
      "The district average gives each district one equal weight. The platform average weights districts by their campaign counts. If the counts are all equal, the weights match; if not, the averages can coincide by chance but need not.",
      "Bình quân theo địa bàn cho mỗi địa bàn một trọng số bằng nhau. Bình quân toàn nền tảng đặt trọng số theo số chiến dịch từng nơi. Khi số chiến dịch bằng nhau, hai bộ trọng số trùng nhau. Nếu không, hai kết quả có thể tình cờ bằng nhau nhưng không bắt buộc.",
    ),
    "bound-repayment-when-outcome-records-are-missing": t(
      "An observed-only rate describes records with known outcomes. If channels differ in how many outcomes are known, that rate may describe a different share of each cohort. Report coverage to reveal the gap and keep unknown outcomes distinct from defaults.",
      "Tỷ lệ trên dữ liệu đã biết chỉ mô tả các hồ sơ có kết quả. Nếu các kênh có mức độ ghi nhận khác nhau, tỷ lệ đó có thể chỉ phản ánh những phần rất khác nhau của mỗi nhóm. Báo tỷ lệ có dữ liệu để thấy khoảng trống, không ghi kết quả chưa biết thành vỡ nợ.",
    ),
    "rebuild-review-features-using-what-was-known-at-decision-time": t(
      "An event may happen before a decision but be recorded or corrected only afterward. To reconstruct the actual decision, use only the version that was accessible then. A final value from a later report would add information the reviewer did not have.",
      "Sự kiện có thể xảy ra trước lúc ra quyết định nhưng đến sau mới được ghi hoặc sửa. Để dựng lại quyết định, chỉ dùng phiên bản người duyệt xem được lúc đó. Dùng số cuối cùng từ báo cáo về sau là thêm thông tin khi ấy chưa có.",
    ),
    "freeze-a-credit-review-rule-before-the-test": t(
      "Fit the score on training data, choose the cutoff on validation data, and freeze the rule before opening the final test outcomes. Choosing the cutoff from the test results would make that test part of tuning and stop it being an independent check.",
      "Dùng tập huấn luyện để xây mô hình chấm điểm, dùng tập xác thực để chọn ngưỡng, rồi khóa quy tắc trước khi xem kết quả tập kiểm tra cuối. Nếu dùng kết quả kiểm tra để chọn ngưỡng, tập đó đã tham gia điều chỉnh và không còn là phép kiểm tra độc lập.",
    ),
    "check-risk-probabilities-before-using-them-in-a-budget": t(
      "Calibration asks whether estimated chances agree with observed frequencies. Within the same eligible group, compare the mean predicted probability with the share that actually experienced the event. Rank alone does not specify a probability.",
      "Kiểm tra hiệu chỉnh là xem xác suất dự báo có sát tần suất thực tế không. Trong cùng nhóm đủ điều kiện, so xác suất dự báo bình quân với tỷ lệ thực sự gặp sự kiện. Chỉ biết thứ hạng thì chưa biết xác suất.",
    ),
    "transport-a-review-rule-when-the-late-payment-rate-changes": t(
      "Precision asks: out of everything the rule flagged, what share was actually late? Include all 33 flagged loans, both correct and false flags. Using 20 would start with the actually late loans and answer a different question about capture.",
      "Tỷ lệ cảnh báo đúng hỏi: trong mọi khoản bị cảnh báo, bao nhiêu khoản thực sự trả trễ? Tính cả 33 khoản được cảnh báo, gồm cảnh báo đúng lẫn sai. Dùng 20 sẽ bắt đầu từ nhóm thực sự trễ và trả lời tỷ lệ phát hiện, không phải độ chính xác của cảnh báo.",
    ),
    "compare-review-capture-and-unnecessary-contact-by-group": t(
      "A false positive is a flag on an on-time case. Divide those false flags by all actually on-time cases, including unflagged ones. Dividing by all flags would instead measure the fraction of flags that were wrong.",
      "Cảnh báo sai ở đây là báo trễ cho một khoản thực tế trả đúng hạn. Lấy số cảnh báo sai chia cho toàn bộ khoản đúng hạn, kể cả khoản không bị cảnh báo. Chia cho tổng cảnh báo lại đo tỷ trọng cảnh báo sai trong số đã báo.",
    ),
    "measure-shared-backer-exposure-from-verified-edges": t(
      "An edge represents the verified backer-campaign pair, not a payment. A second valid payment from the same person to the same campaign increases the amount on the existing edge. It does not create another unique backer or show a causal link between projects.",
      "Một liên kết là cặp người góp và chiến dịch đã xác minh, không phải một lượt thanh toán. Cùng người trả lần hai cho cùng chiến dịch thì số tiền trên liên kết cũ tăng. Việc đó không tạo thêm người góp riêng và không chứng minh dự án này tác động đến dự án khác.",
    ),
    "compare-weighted-network-degree-with-unique-reach": t(
      "Count each of the three people once for unique degree. For amount-weighted degree, add the money across those links: 10 + 4 + 4 = 18 million. The largest single contribution is not the total weight.",
      "Đếm mỗi người một lần thì có 3 người góp riêng biệt. Bậc có trọng số theo số tiền là tổng tiền trên các liên kết: 10 + 4 + 4 = 18 triệu. Khoản góp lớn nhất không phải tổng trọng số.",
    ),
    "measure-how-one-large-backer-changes-a-project-network": t(
      "One person backed four campaigns. For each of the four there are three others, making 4 × 3 / 2 = 6 unordered pairs. All six links come from the same person; they are not six independent relationships between organizers.",
      "Một người góp cho bốn chiến dịch. Mỗi chiến dịch ghép được với ba chiến dịch còn lại, nên có 4 × 3 / 2 = 6 cặp không phân thứ tự. Cả sáu cặp đến từ cùng một người góp, không phải sáu quan hệ độc lập giữa các nhà tổ chức.",
    ),
    "freeze-network-connections-before-testing-a-campaign-signal": t(
      "Only the confirmed prior-contribution count was known when the campaign opened. Closing-day collections and the campaign's later new backers are outcomes observed afterward. Using them at launch would leak future information.",
      "Lúc mở chiến dịch chỉ biết số người đã có khoản góp được xác nhận từ trước. Tiền thu ngày đóng và số người góp mới về sau chỉ quan sát được sau khi mở. Dùng chúng cho dự báo tại lúc mở là đưa thông tin tương lai vào bài.",
    ),
    "audit-where-alternative-data-is-missing": t(
      "An unavailable feed leaves the mention count unknown. Zero means the source was observed and there were no mentions. Keep the field missing and record why and when collection was attempted so the two situations are not mixed.",
      "Không truy cập được nguồn thì chưa biết có bao nhiêu lượt nhắc đến. Số 0 nghĩa là đã quan sát nguồn và không thấy lượt nào. Để trống giá trị, ghi lý do và thời điểm thu thập để không lẫn hai trường hợp.",
    ),
    "compare-a-platform-pilot-against-a-counterfactual": t(
      "The counterfactual is the unobserved result for East without the checklist during the same period. West or East's past can help approximate it only under suitable comparison assumptions; neither observed number is that missing result by definition.",
      "Kết quả phản thực là điều không quan sát được: kết quả của East trong cùng kỳ nếu không triển khai bảng kiểm. Dữ liệu West hoặc kết quả trước đây của East có thể giúp ước tính nếu giả định so sánh phù hợp; bản thân chúng không phải kết quả còn thiếu đó.",
    ),
    "test-a-policy-with-a-placebo-date-and-a-second-cohort": t(
      "A similar gap at a date with no policy suggests the comparison can produce differences even without the rollout. Check trends, changes in who enters the sample, and other events. The placebo warns you about the design; it is not a number to subtract mechanically.",
      "Chênh lệch gần bằng ở ngày chưa có chính sách cho thấy cách so sánh vẫn có thể tạo chênh lệch khi chưa triển khai. Hãy kiểm tra xu hướng, thành phần mẫu và các sự kiện khác. Kết quả kiểm tra giả là tín hiệu để xem lại thiết kế, không phải số cứ đem trừ.",
    ),
    "test-whether-a-pilot-appears-to-change-facts-fixed-before-launch": t(
      "Equal prior results address one baseline diagnostic only. Later differences can still reflect people moving between groups, unequal follow-up, or a change in measurement. Check assignment and how both groups were observed before making a causal claim.",
      "Kết quả trước triển khai giống nhau chỉ qua được một phép kiểm tra ban đầu. Chênh lệch sau đó vẫn có thể do chuyển người giữa các nhóm, thời gian theo dõi không đều hoặc cách đo thay đổi. Kiểm tra cách phân nhóm và cách theo dõi cả hai nhóm trước khi kết luận nhân quả.",
    ),
    "measure-a-randomized-offer-without-dropping-nonparticipants": t(
      "Keep the borrower in the offered group because the evaluation measures the effect of being offered the reminder. Opening it is a later choice. Excluding non-openers or moving them to control breaks the original randomized comparison.",
      "Giữ người vay trong nhóm được mời vì bài đo tác động của việc gửi lời nhắc cho họ. Có mở hay không là lựa chọn xảy ra sau khi phân nhóm. Bỏ người không mở hoặc chuyển họ sang nhóm đối chứng sẽ phá vỡ phép so sánh ngẫu nhiên ban đầu.",
    ),
    "compare-an-estimated-uptick-with-its-sampling-uncertainty": t(
      "If zero is inside the interval, the estimate and its uncertainty are compatible with no change under the method used. Nonzero effects within the interval are compatible too. That is weaker than showing the effect is exactly zero.",
      "Nếu khoảng ước lượng chứa 0, dữ liệu và độ bất định chưa loại trừ khả năng không có thay đổi theo phương pháp đang dùng. Những mức khác 0 nằm trong khoảng cũng có thể phù hợp với dữ liệu. Điều đó không chứng minh tác động đúng bằng 0.",
    ),
    "find-the-contact-benefit-needed-before-adopting-a-review-rule": t(
      "Finding three more borrowers who eventually paid late improves capture in this example. It does not tell you whether calling them would change payment. To justify the extra review cost, estimate the extra benefit from contact, not just the extra flags.",
      "Tìm được thêm ba người về sau trả trễ nghĩa là phát hiện tốt hơn trong ví dụ này. Chưa biết liên hệ có làm họ đổi cách trả hay không. Muốn biện minh cho chi phí duyệt tăng, cần ước tính lợi ích do liên hệ tạo ra, không chỉ đếm cảnh báo tăng thêm.",
    ),
    "run-a-frozen-capacity-limited-credit-review": t(
      "Apply the frozen rule to the five eligible loans and take four using score and ID order. Repayment results are unavailable for selection. Use them afterward to evaluate the fixed selection, not to decide which fifth loan to drop.",
      "Áp dụng quy tắc đã khóa cho năm khoản đủ điều kiện rồi lấy bốn khoản theo điểm và thứ tự mã. Khi chọn không được dùng kết quả trả nợ. Chỉ dùng kết quả về sau để đánh giá danh sách đã chốt, không dùng để quyết định bỏ khoản thứ năm.",
    ),
    "test-a-contact-budget-on-a-later-credit-cohort": t(
      "The 210,000 VND is a worksheet result conditional on the assumed value of useful contact and the stated costs. It is not a record of cash saved. To claim realized savings, you would need evidence of outcomes changed by contact and actual costs.",
      "210.000 đồng là kết quả tính với giả định về lợi ích của một lượt liên hệ có ích và các chi phí đã nêu. Đây không phải khoản tiết kiệm đã ghi nhận. Muốn kết luận tiết kiệm thực tế, cần bằng chứng liên hệ đã đổi kết quả và biết chi phí thực chi.",
    ),
    "assess-a-rollout-when-outcomes-are-not-fully-verified": t(
      "To minimize pilot minus comparison, make the pilot as low and the comparison as high as the bounds allow. Subtracting two lower bounds does not create the least favorable contrast; subtracting the lower comparison from the upper pilot does the opposite.",
      "Muốn hiệu giữa nhóm thí điểm và nhóm so sánh nhỏ nhất, lấy mức thấp nhất của nhóm thí điểm trừ mức cao nhất của nhóm so sánh. Trừ hai cận dưới không cho chênh lệch bất lợi nhất; lấy cận trên thí điểm trừ cận dưới so sánh lại cho hướng ngược lại.",
    ),
  };
