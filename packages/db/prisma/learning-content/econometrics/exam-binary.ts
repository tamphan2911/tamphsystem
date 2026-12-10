import { item, pairs, type ExamSection } from "./exam-design";

export const binaryExam = {
  "econometrics-binary": {
    cases: [
      item(
        "An LPM has a slope of −0.035 per day of delay, with event coded 1 for renewal.|Mô hình xác suất tuyến tính cho hệ số −0,035 trên mỗi ngày chậm, với gia hạn được mã hóa 1.",
        "An extra day is associated with a 3.5-percentage-point fall in fitted renewal probability.|Thêm một ngày đi kèm mức giảm 3,5 điểm phần trăm trong xác suất gia hạn dự báo.",
        "State the event and units before interpreting the fitted change.|Ghi rõ sự kiện và đơn vị trước khi diễn giải mức thay đổi dự báo.",
        "The fitted number of renewals falls by exactly 3.5 people per day.|Số người gia hạn dự báo giảm đúng 3,5 người mỗi ngày.",
        "Describe a 3.5-percentage-point change as 3.5% of the original probability.|Gọi mức giảm 3,5 điểm phần trăm là giảm 3,5% so với xác suất ban đầu.",
      ),
      item(
        "An LPM predicts 1.09 for a waiting time far beyond the largest observed value.|Mô hình xác suất tuyến tính dự báo 1,09 tại thời gian chờ vượt xa quan sát lớn nhất.",
        "The value is not a feasible probability and is also extrapolated.|Giá trị không phải xác suất hợp lệ và còn nằm ngoài phạm vi quan sát.",
        "Flag both problems and do not treat clipping as validation of the profile.|Nêu cả hai vấn đề; không coi việc cắt về 1 là xác nhận dự báo ở trường hợp này.",
        "A value of 1.09 is a valid probability if it comes from a regression.|Giá trị 1,09 vẫn là xác suất hợp lệ nếu đến từ hồi quy.",
        "Clip to 1 and report the extrapolated estimate as checked by data.|Cắt về 1 rồi tuyên bố dữ liệu đã kiểm chứng ước lượng ngoại suy.",
      ),
      item(
        "An estimated logit coefficient on a binary reminder is 0.40, with no interaction terms.|Hệ số logit ước lượng của biến giả nhắc hẹn là 0,40, không có tương tác.",
        "At fixed controls, 0.40 is the fitted change in log odds, not in probability.|Giữ nguyên các biến kiểm soát, 0,40 là thay đổi dự báo của log tỷ số chênh, không phải của xác suất.",
        "Predict with and without the reminder on comparable profiles to report a probability change.|Dự báo có và không có nhắc hẹn trên các hồ sơ so sánh được để báo thay đổi xác suất.",
        "The event probability rises by exactly 40 points for all profiles.|Xác suất sự kiện tăng đúng 40 điểm phần trăm cho mọi hồ sơ.",
        "Add 0.40 directly to each starting probability.|Cộng trực tiếp 0,40 vào mọi xác suất ban đầu.",
      ),
      item(
        "At two otherwise identical stated profiles, the fitted probabilities are 0.28 with no prompt and 0.41 with a prompt.|Với hai hồ sơ giống nhau ở các yếu tố khác đã nêu, xác suất dự báo là 0,28 khi không nhắc và 0,41 khi có nhắc.",
        "The fitted contrast is an increase of 13 percentage points.|Chênh lệch dự báo là tăng 13 điểm phần trăm.",
        "Report the profiles used and avoid calling this association causal without justification.|Ghi rõ các hồ sơ được so và không gọi mối liên hệ là nhân quả khi chưa có căn cứ.",
        "The contrast is exactly a 13% increase relative to the no-prompt probability.|Chênh lệch chính xác là tăng 13% so với xác suất ban đầu khi không nhắc.",
        "Report the larger probability without identifying the comparison state.|Báo xác suất lớn hơn mà không nêu trường hợp dùng để so.",
      ),
      item(
        "The same one-unit predictor change in a logit gives a larger probability change for a middle-risk profile than for a near-certain profile.|Cùng tăng một đơn vị biến giải thích trong logit làm xác suất đổi nhiều hơn ở hồ sơ rủi ro trung bình so với hồ sơ gần như chắc chắn.",
        "A constant log-odds slope can yield different probability changes by baseline.|Hệ số log tỷ số chênh cố định vẫn có thể cho mức đổi xác suất khác nhau theo mốc ban đầu.",
        "Compute the fitted changes separately at the two stated profiles.|Tính chênh lệch dự báo riêng cho hai hồ sơ đã nêu.",
        "Unequal probability changes prove the code accidentally changed the coefficient.|Mức đổi xác suất khác nhau chứng minh mã đã vô tình đổi hệ số.",
        "Force predicted probability differences to be equal at all baselines.|Ép chênh lệch xác suất dự báo bằng nhau tại mọi mốc.",
      ),
      item(
        "Logit and probit are fit on identical rows. One reported raw coefficient is larger in the logit output.|Logit và probit được ước lượng trên cùng các dòng. Một hệ số thô trong kết quả logit lớn hơn.",
        "Their coefficients are on different link scales.|Hai hệ số nằm trên các thang hàm liên kết khác nhau.",
        "Compare predicted probabilities or comparable finite changes on the same profiles.|So xác suất dự báo hoặc mức thay đổi hữu hạn cho cùng các hồ sơ.",
        "The larger raw coefficient directly implies a bigger probability effect.|Hệ số thô lớn hơn tự nó chứng minh xác suất thay đổi nhiều hơn.",
        "Change the outcome coding in only one model to make the coefficients comparable.|Đổi mã kết quả của chỉ một mô hình để hai hệ số so được.",
      ),
      item(
        "Every high-priority application in the training data is approved, and no other application is approved.|Trong mẫu huấn luyện, mọi hồ sơ ưu tiên cao đều được duyệt, còn các hồ sơ khác đều không được duyệt.",
        "The priority indicator completely separates events in these data.|Biến ưu tiên phân tách hoàn toàn hồ sơ được duyệt và không được duyệt trong dữ liệu này.",
        "Inspect the event-by-priority table and convergence warnings before reporting maximum-likelihood coefficients.|Xem bảng chéo duyệt theo mức ưu tiên và cảnh báo hội tụ trước khi báo hệ số hợp lý cực đại.",
        "The perfect observed classification guarantees stable finite logit estimates.|Phân nhóm đúng hoàn toàn trong mẫu bảo đảm hệ số logit hữu hạn và ổn định.",
        "Interpret a very large unstable coefficient as precise evidence.|Diễn giải hệ số rất lớn nhưng không ổn định như bằng chứng chính xác.",
      ),
      item(
        "The event is changed from payment completed = 1 to payment incomplete = 1, using the same rows and regressors.|Đổi mã sự kiện từ thanh toán hoàn tất = 1 sang thanh toán chưa hoàn tất = 1, giữ cùng mẫu và biến giải thích.",
        "The probability now refers to the complementary event.|Xác suất bây giờ nói về sự kiện bổ sung.",
        "Confirm the recoding and compare one minus a fitted probability where the complemented fits agree.|Xác nhận cách đổi mã và đối chiếu với một trừ xác suất cũ khi hai hồi quy dùng mã bổ sung tương ứng.",
        "The event label can be changed without changing the target probability.|Có thể đổi nhãn sự kiện mà không đổi xác suất cần ước lượng.",
        "Keep interpreting the fitted event as completion after reversing the outcome coding.|Tiếp tục diễn giải xác suất là hoàn tất sau khi đã đảo mã kết quả.",
      ),
      item(
        "A probit prediction is 0.97 for an age and employment combination never seen in the sample.|Probit dự báo 0,97 cho tổ hợp tuổi và việc làm chưa từng xuất hiện trong mẫu.",
        "A bounded prediction can still be unsupported extrapolation.|Dự báo nằm trong khoảng hợp lệ vẫn có thể là ngoại suy thiếu căn cứ.",
        "Check joint support for the profile, not merely whether the probability is in range.|Kiểm tra tổ hợp đặc điểm có dữ liệu hỗ trợ, không chỉ xem xác suất có nằm trong khoảng hợp lệ.",
        "Every probit prediction between zero and one is externally validated.|Mọi dự báo probit nằm giữa 0 và 1 đều đã được kiểm chứng bên ngoài mẫu.",
        "Report confidence in the unsupported profile solely because the fitted value is close to one.|Khẳng định dự báo đáng tin cho hồ sơ thiếu dữ liệu chỉ vì giá trị gần 1.",
      ),
      item(
        "A fitted logit returns probability 0.63, but an approval rule uses threshold 0.70.|Logit cho xác suất dự báo 0,63, nhưng quy tắc phê duyệt dùng ngưỡng 0,70.",
        "The probability estimate and the decision label are different objects.|Xác suất dự báo và nhãn quyết định là hai đại lượng khác nhau.",
        "Report the probability and threshold separately when explaining the decision.|Báo riêng xác suất và ngưỡng khi giải thích quyết định.",
        "The fitted model estimates a probability of zero whenever the rule rejects.|Hễ quy tắc từ chối thì mô hình ước tính xác suất bằng 0.",
        "Replace all predictions below the decision cutoff with zero before evaluating probability quality.|Thay mọi dự báo dưới ngưỡng bằng 0 trước khi đánh giá chất lượng xác suất.",
      ),
    ],
    match: pairs([
      [
        "Ordinary least squares applied to a 0/1 outcome|Bình phương tối thiểu thông thường với biến kết quả 0/1",
        "Linear probability model|Mô hình xác suất tuyến tính",
      ],
      [
        "The link makes the log odds linear in the predictors.|Hàm liên kết làm log tỷ số chênh tuyến tính theo các biến giải thích.",
        "Logit|Logit",
      ],
      [
        "The probability uses the standard normal cumulative distribution.|Xác suất được tính bằng hàm phân phối tích lũy chuẩn tắc.",
        "Probit|Probit",
      ],
      [
        "Compare the fitted event chance with and without a particular feature.|So khả năng xảy ra sự kiện dự báo khi có và không có một đặc điểm.",
        "Finite probability contrast|Chênh lệch xác suất giữa hai trường hợp",
      ],
      [
        "The predictor perfectly divides events from non-events.|Biến giải thích chia tách hoàn toàn trường hợp xảy ra và không xảy ra.",
        "Complete separation|Phân tách hoàn toàn",
      ],
      [
        "A 0.64 probability is accepted at 0.60 but rejected at 0.70.|Xác suất 0,64 được chấp nhận ở ngưỡng 0,60, nhưng bị từ chối ở ngưỡng 0,70.",
        "Threshold choice changes the classification.|Việc chọn ngưỡng làm đổi nhãn phân loại.",
      ],
    ]),
    diagnose: pairs([
      [
        "The LPM yields a negative fitted probability in the application sample.|Mô hình xác suất tuyến tính cho xác suất dự báo âm trong mẫu áp dụng.",
        "Flag the out-of-range prediction and consider a bounded alternative.|Đánh dấu dự báo ngoài khoảng và cân nhắc mô hình khác có giới hạn.",
      ],
      [
        "A receipt rule was changed, and the event flag meaning is unclear.|Quy tắc ghi nhận đổi và ý nghĩa của cờ sự kiện không rõ.",
        "Verify exactly what a 1 denotes before comparing fitted probabilities.|Xác minh giá trị 1 chỉ điều gì trước khi so xác suất dự báo.",
      ],
      [
        "A logit estimate is reported directly as a percentage-point change.|Hệ số logit được báo trực tiếp như một chênh lệch điểm phần trăm.",
        "Compute two fitted probabilities on a stated comparison profile.|Tính hai xác suất dự báo trên một hồ sơ dùng để so đã nêu rõ.",
      ],
      [
        "A fitted model predicts a bounded value for an unseen combination of inputs.|Mô hình dự báo giá trị trong khoảng hợp lệ cho tổ hợp đầu vào chưa quan sát.",
        "Check overlap in the joint predictor range before using the result.|Kiểm tra độ phủ của tổ hợp biến giải thích trước khi dùng kết quả.",
      ],
      [
        "An indicator has only events in one category and only non-events in the other.|Một biến giả có toàn sự kiện ở một nhóm và toàn không sự kiện ở nhóm kia.",
        "Check for separation and instability of likelihood estimates.|Kiểm tra phân tách và độ bất ổn của ước lượng hợp lý cực đại.",
      ],
      [
        "The same fitted probabilities produce different reported approval rates across teams.|Cùng xác suất dự báo cho tỷ lệ phê duyệt báo cáo khác nhau giữa các nhóm.",
        "Check whether the teams used different classification thresholds.|Kiểm tra các nhóm có dùng ngưỡng phân loại khác nhau không.",
      ],
    ]),
  },
} satisfies Record<string, ExamSection>;
