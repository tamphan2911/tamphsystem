import { dataModule, p, topic, worksheet } from "./basic-data-kit";

const classification = dataModule(
  "classification",
  [
    topic(
      "learn-a-label",
      p(
        "Predict a category, not a number",
        "Dự đoán nhãn, không phải một số đo",
      ),
      p(
        "Classification predicts a category, such as missed or attended. The label is the category actually observed for each past record. Features are information available at prediction time. A classifier can return a probability for a category; the probability is a score used to make a decision, not the observed label. The overall share of missed bookings is the base rate. The share among flagged bookings is a conditional probability because its denominator is just the flagged bookings.",
        "Bài toán phân loại dự đoán một nhóm, chẳng hạn bỏ hẹn hoặc đến hẹn. Nhãn là nhóm ghi nhận thực tế cho mỗi bản ghi quá khứ. Đặc trưng là thông tin có sẵn tại thời điểm dự đoán. Mô hình có thể trả về xác suất của một nhóm; đó là điểm để hỗ trợ quyết định, không phải nhãn quan sát được. Tỷ lệ bỏ hẹn trong toàn bộ dữ liệu là tỷ lệ chung. Tỷ lệ bỏ hẹn trong các lịch được cảnh báo là xác suất có điều kiện, vì mẫu số chỉ gồm các lịch được cảnh báo.",
      ),
      p(
        "Define when the prediction is made and when the outcome can be confirmed. To estimate the base rate, divide all missed bookings by all bookings. To estimate the probability of a miss given a flag, divide flagged misses by all flagged bookings. Calculate the rates on historical records and check them on a separate period using only information known at prediction time. Using information from after that time is called data leakage.",
        "Xác định thời điểm dự đoán và thời điểm có thể xác nhận kết quả. Để tính tỷ lệ chung, chia số lượt bỏ hẹn cho tổng số lịch. Để tính xác suất bỏ hẹn khi có cảnh báo, chia số lượt bỏ hẹn có cảnh báo cho tổng số lịch có cảnh báo. Tính trên dữ liệu quá khứ rồi kiểm tra lại ở một giai đoạn khác, chỉ dùng thông tin đã có lúc dự đoán. Dùng thông tin xuất hiện sau thời điểm đó là rò rỉ dữ liệu.",
      ),
      p(
        "In a hypothetical history of 100 bookings, 20 were missed. A flag based on prior attendance was available at booking for 30 records; 12 of those were missed. The base rate is 20 ÷ 100 = 20%. Among flagged bookings it is 12 ÷ 30 = 40%. The flag is useful for prioritizing reviews in this sample; the comparison does not show that a reminder prevents a miss. An arrival timestamp for the current appointment is not available at booking and cannot be used in the flag.",
        "Trong 100 lịch hẹn giả định, có 20 lượt bỏ hẹn. Ngay lúc đặt lịch, quy tắc dựa trên lịch sử đến hẹn đã gắn cảnh báo cho 30 lịch, trong đó 12 lượt bị bỏ. Tỷ lệ bỏ hẹn chung là 20 ÷ 100 = 20%. Trong nhóm có cảnh báo, tỷ lệ là 12 ÷ 30 = 40%. Tín hiệu này giúp chọn lịch cần xem trước trong mẫu, nhưng chưa cho biết lời nhắc có ngăn được bỏ hẹn hay không. Giờ đến của buổi hẹn đang xét chưa có lúc đặt lịch nên không thể dùng để tạo cảnh báo.",
      ),
      p(
        "Labels taken from past human decisions can encode inconsistent practices. Check some labels against independently defined outcomes rather than treating them as truth automatically.",
        "Nhãn lấy từ quyết định cũ của con người có thể chứa thực hành không nhất quán. Đối chiếu một phần nhãn với kết quả được định nghĩa độc lập, không mặc nhiên xem nhãn là sự thật.",
      ),
      p(
        "A team predicts missed appointments when bookings are made. Its spreadsheet includes the timestamp recorded when staff later mark the appointment as missed. Decide whether this field can be used and name a check to confirm your decision.",
        "Một nhóm dự đoán khả năng bỏ hẹn ngay lúc đặt lịch. Bảng tính có cột ghi thời điểm nhân viên đánh dấu khách đã bỏ hẹn sau đó. Hãy quyết định có thể dùng cột này không và nêu một cách kiểm tra.",
      ),
      p(
        "Remove post-decision information and reconstruct the features as of booking.",
        "Bỏ thông tin sau quyết định và dựng lại đặc trưng tại thời điểm đặt.",
      ),
      p(
        "Keep refund time because its predictive accuracy is high.",
        "Giữ thời điểm hoàn vì nó dự báo chính xác cao.",
      ),
      p(
        "Exclude the missed-appointment timestamp. Compare when the field is first filled with the booking timestamp: the later entry comes after the prediction and exposes the result. Re-run the evaluation with records reconstructed using only information known at booking.",
        "Không dùng thời điểm đánh dấu bỏ hẹn. Hãy đối chiếu lúc cột được điền lần đầu với lúc đặt lịch: thông tin chỉ có sau khi dự đoán và tiết lộ kết quả. Đánh giá lại trên dữ liệu chỉ gồm những thông tin đã biết tại thời điểm đặt lịch.",
      ),
    ),
    topic(
      "rule-and-tree",
      p("Decision rules and tree branches", "Luật quyết định và nhánh cây"),
      p(
        "A rule maps a condition to an action or class. A decision tree tests one feature at a node, selects a branch, then repeats until a leaf supplies a prediction.",
        "Luật ánh xạ một điều kiện sang hành động hay lớp. Cây quyết định kiểm tra một đặc trưng tại nút, chọn nhánh rồi lặp đến lá cho dự đoán.",
      ),
      p(
        "Trace the tree in order. A leaf prediction applies only to records that satisfy all upstream conditions. Prefer a smaller trained tree when held-out performance is comparable and decisions need explanation.",
        "Theo cây theo thứ tự. Dự đoán của lá chỉ áp dụng cho bản ghi thỏa mọi điều kiện phía trên. Ưu tiên cây nhỏ hơn nếu hiệu quả trên tập giữ lại tương đương và quyết định cần giải thích.",
      ),
      p(
        "If prior misses ≥ 2, predict high risk. Otherwise, if reminder is off, predict medium risk; all remaining cases are low risk. A person with 2 misses and reminder on is high risk, because the first test controls the path.",
        "Nếu số lần bỏ hẹn trước ≥ 2, dự đoán rủi ro cao. Nếu không và nhắc hẹn tắt, dự đoán rủi ro vừa; còn lại rủi ro thấp. Người bỏ hẹn 2 lần và bật nhắc là rủi ro cao vì phép thử đầu quyết định đường đi.",
      ),
      p(
        "A leaf with one perfectly classified training case is weak evidence. Review leaf counts and compare pruning using separated validation data.",
        "Lá phân đúng một trường hợp huấn luyện là bằng chứng yếu. Xem số dòng tại lá và so cắt tỉa với dữ liệu xác thực tách riêng.",
      ),
      p(
        "Use the above tree for a booking with one prior miss and reminders off.",
        "Dùng cây trên cho lịch có một lần bỏ hẹn trước và tắt nhắc hẹn.",
      ),
      p(
        "Follow the below-two branch, then the reminder-off branch.",
        "Theo nhánh dưới hai lần rồi nhánh tắt nhắc hẹn.",
      ),
      p(
        "Apply the high-risk rule because there is at least one prior miss.",
        "Áp dụng luật rủi ro cao vì có ít nhất một lần bỏ hẹn.",
      ),
      p(
        "The leaf is medium risk. A short decision trace is prior misses 1 < 2, then reminder off; neither test alone qualifies for that leaf.",
        "Lá là rủi ro vừa. Vết quyết định là số bỏ hẹn 1 < 2, rồi tắt nhắc; không phép kiểm tra riêng lẻ nào đủ để tới lá đó.",
      ),
    ),
    topic(
      "bayes-updating",
      p("Naive Bayes and the base rate", "Naive Bayes và tỷ lệ nền"),
      p(
        "Bayes' rule changes a prior probability using evidence. Naive Bayes combines features by assuming they are independent within each class. The assumption is a modeling choice, not a fact about most datasets.",
        "Quy tắc Bayes cập nhật xác suất tiên nghiệm bằng bằng chứng. Naive Bayes ghép đặc trưng với giả định độc lập trong từng lớp. Đây là lựa chọn mô hình, không phải sự thật của phần lớn dữ liệu.",
      ),
      p(
        "For a single signal in two classes, multiply each prior by its signal frequency. Normalize the target product by the sum of both products to obtain the posterior.",
        "Với một tín hiệu và hai lớp, nhân mỗi tiên nghiệm với tần suất tín hiệu trong lớp đó. Chia tích của lớp đích cho tổng hai tích để ra xác suất hậu nghiệm.",
      ),
      p(
        "Among 1,000 bookings, 100 would miss. A flag occurs for 60 of the 100 misses and 90 of the 900 other cases. Among 150 flagged cases, 60 actually miss, giving posterior 40%, not 60%.",
        "Trong 1.000 lịch, 100 sẽ bị bỏ. Tín hiệu có ở 60 trong 100 lịch bỏ và 90 trong 900 lịch còn lại. Trong 150 lịch có tín hiệu, 60 thực sự bị bỏ, nên hậu nghiệm 40%, không phải 60%.",
      ),
      p(
        "If two features are duplicate flags, multiplying both likelihoods treats repeated information as independent evidence and can exaggerate confidence.",
        "Nếu hai đặc trưng là tín hiệu trùng, nhân cả hai hợp lý coi thông tin lặp như bằng chứng độc lập và có thể phóng đại độ chắc chắn.",
      ),
      p(
        "A flag appears in 30 target cases and 70 nontarget cases in a labeled cohort.",
        "Tín hiệu có ở 30 trường hợp đích và 70 trường hợp ngoài đích trong nhóm có nhãn.",
      ),
      p(
        "Estimate the target share among flagged cases using all flagged cases.",
        "Ước lượng tỷ lệ đích trong trường hợp có tín hiệu bằng toàn bộ trường hợp có tín hiệu.",
      ),
      p(
        "Use 70 as the denominator because nontargets are more common.",
        "Dùng 70 làm mẫu số vì trường hợp ngoài đích nhiều hơn.",
      ),
      p(
        "The posterior frequency is 30/(30 + 70) = 30%. Generalizing needs a cohort representative of cases where the flag will be used.",
        "Tần suất hậu nghiệm là 30/(30 + 70) = 30%. Muốn suy rộng cần nhóm đại diện cho trường hợp sẽ dùng tín hiệu.",
      ),
    ),
    topic(
      "nearest-neighbor",
      p(
        "Nearest neighbors and measurement scales",
        "Láng giềng gần nhất và thang đo",
      ),
      p(
        "A nearest-neighbor classifier compares a new record with nearby labeled records. It predicts from their labels, not from a fitted coefficient. Distance decides what counts as similar.",
        "Bộ phân lớp láng giềng gần nhất so bản ghi mới với các bản ghi có nhãn ở gần. Nó dự đoán từ nhãn của chúng, không từ hệ số đã khớp. Khoảng cách quyết định thế nào là tương tự.",
      ),
      p(
        "Choose relevant features and a scale fixed from training. Compute distances, rank neighbors and vote. Check ties and validation performance across candidate neighbor counts.",
        "Chọn đặc trưng liên quan và thang đo cố định từ tập huấn luyện. Tính khoảng cách, xếp láng giềng và bỏ phiếu. Kiểm tra hòa phiếu và hiệu quả xác thực với các số láng giềng ứng viên.",
      ),
      p(
        "For a new point (2, 3), training points A = (1, 3) and B = (4, 3) are at distances 1 and 2 in the same normalized units. With one neighbor, use A's label.",
        "Với điểm mới (2, 3), điểm huấn luyện A = (1, 3) và B = (4, 3) cách lần lượt 1 và 2 trong cùng đơn vị chuẩn hóa. Dùng một láng giềng thì lấy nhãn A.",
      ),
      p(
        "If money is recorded in dong and another feature in years, raw distance may mostly reflect money. Converting dong to thousands can change neighbors without any economic change.",
        "Nếu tiền ghi bằng đồng còn biến khác bằng năm, khoảng cách thô có thể chủ yếu phản ánh tiền. Đổi đồng sang nghìn đồng có thể đổi láng giềng dù kinh tế không đổi.",
      ),
      p(
        "Neighbor assignments change when the same monetary column changes from VND to thousands of VND.",
        "Láng giềng đổi khi cùng cột tiền đổi đơn vị từ đồng sang nghìn đồng.",
      ),
      p(
        "Set a documented distance scale using the training data and retest.",
        "Chọn thang khoảng cách có ghi chép từ dữ liệu huấn luyện rồi kiểm tra lại.",
      ),
      p(
        "Keep whichever raw units give the highest test result after trying both.",
        "Giữ đơn vị thô nào cho kết quả kiểm tra cao hơn sau khi thử cả hai.",
      ),
      p(
        "Compare training-set standardization or another defensible scale using validation. With consistent rescaling, a mere change of recording units should not drive a different decision.",
        "So chuẩn hóa theo tập huấn luyện hoặc thang đo có căn cứ khác bằng xác thực. Khi đổi thang nhất quán, thay đổi đơn vị ghi không nên làm đổi quyết định.",
      ),
    ),
  ],
  [
    p(
      "In a later month, 30 of 120 bookings were missed. The same booking-time flag marked 24 bookings, of which 12 were missed. Each booking is one record.",
      "Tháng sau có 30 lượt bỏ hẹn trong 120 lịch. Quy tắc cảnh báo lúc đặt lịch giữ nguyên, đánh dấu 24 lịch, trong đó có 12 lượt bỏ hẹn. Mỗi lịch hẹn là một bản ghi.",
    ),
    p(
      "Calculate the overall missed-booking rate and the rate among flagged bookings. Which denominator changes? Name one check before using the flag to prioritize reminder calls.",
      "Tính tỷ lệ bỏ hẹn chung và tỷ lệ trong nhóm có cảnh báo. Mẫu số thay đổi như thế nào? Nêu một việc cần kiểm tra trước khi dùng cảnh báo để ưu tiên gọi nhắc.",
    ),
    p(
      "The overall rate is 30 ÷ 120 = 25%; the flagged rate is 12 ÷ 24 = 50%. The second denominator includes only flagged bookings. Check that the flag was recorded before the call decision, and check what share of missed bookings it catches: 12 ÷ 30 = 40%, so it misses 18 of the 30 actual misses.",
      "Tỷ lệ bỏ hẹn chung là 30 ÷ 120 = 25%; tỷ lệ trong nhóm được cảnh báo là 12 ÷ 24 = 50%. Mẫu số thứ hai chỉ gồm lịch có cảnh báo. Hãy kiểm tra cảnh báo có trước quyết định gọi hay không, rồi xem quy tắc phát hiện được bao nhiêu lượt bỏ hẹn: 12 ÷ 30 = 40%, tức là còn bỏ sót 18 trong 30 lượt.",
    ),
  ],
  {
    name: p(
      "Update a probability after a flag",
      "Cập nhật xác suất sau tín hiệu",
    ),
    definition: p(
      "The posterior is the target share among records that show the flag. It depends both on how often the flag appears in each class and the population's prior base rate.",
      "Hậu nghiệm là tỷ trọng lớp đích trong các bản ghi có tín hiệu. Nó phụ thuộc cả tần suất tín hiệu trong từng lớp và tỷ lệ nền của tổng thể.",
    ),
    labels: [
      p("Target prior (%)", "Tiên nghiệm đích (%)"),
      p("Flag given target (%)", "Tín hiệu trong lớp đích (%)"),
      p("Flag given other (%)", "Tín hiệu ngoài lớp đích (%)"),
      p("Target given flag (%)", "Lớp đích khi có tín hiệu (%)"),
    ],
    rule: p(
      "Multiply the prior share by the target flag rate. Divide by that product plus the complementary prior share times the other flag rate. Express as a percent.",
      "Nhân tỷ trọng tiên nghiệm với tỷ lệ tín hiệu trong lớp đích. Chia cho tích này cộng tỷ trọng bổ sung nhân tỷ lệ tín hiệu ngoài lớp đích. Biểu diễn theo phần trăm.",
    ),
    interpretation: p(
      "With prior 10%, target flag 60% and other flag 10%, the posterior is 0.06/(0.06 + 0.09) = 40%. The 60% figure is a different conditional probability.",
      "Với tiên nghiệm 10%, tín hiệu trong lớp đích 60% và ngoài lớp đích 10%, hậu nghiệm là 0,06/(0,06 + 0,09) = 40%. Số 60% là xác suất có điều kiện khác.",
    ),
    examples: [
      [10, 60, 10],
      [20, 60, 10],
      [5, 75, 12],
    ],
    calculate: (prior, hit, falseFlag) =>
      (100 * prior * hit) / (prior * hit + (100 - prior) * falseFlag),
    samples: (i) => [5 + (i % 37), 55 + (i % 39), 5 + (i % 31)],
  },
  {
    structuredReadings: true,
    workshops: [
      worksheet(
        "trace-a-tree",
        p(
          "Trace a small decision tree by hand",
          "Theo dấu cây quyết định nhỏ bằng tay",
        ),
        p(
          "A tree predicts follow-up if the document count is below 2. Otherwise, it predicts follow-up only for a first-time customer. Make a trace table for three records: (1, returning), (2, returning), (3, first-time). Include the condition reached, prediction and reason.",
          "Cây dự đoán cần liên hệ nếu số giấy tờ dưới 2. Nếu không, chỉ dự đoán cần liên hệ với khách lần đầu. Lập bảng vết cho ba bản ghi: (1, khách cũ), (2, khách cũ), (3, lần đầu). Ghi điều kiện đã tới, dự báo và lý do.",
        ),
        p(
          "Record 1 stops at the first follow-up branch. Records 2 and 3 proceed past the first decision. Only record 3 takes the second follow-up branch. At exactly 2 the first condition is false.",
          "Dòng 1 dừng tại nhánh liên hệ đầu. Dòng 2 và 3 đi qua quyết định đầu. Chỉ dòng 3 vào nhánh liên hệ thứ hai. Ở đúng 2 thì điều kiện đầu sai.",
        ),
        p(
          "What does the tree predict for a returning customer with exactly 2 documents?",
          "Cây dự đoán gì cho khách cũ có đúng 2 giấy tờ?",
        ),
        p("No follow-up", "Không cần liên hệ"),
        [
          p("Follow-up at first split", "Liên hệ tại nút đầu"),
          p("Follow-up at second split", "Liên hệ tại nút thứ hai"),
        ],
      ),
    ],
  },
);

const evaluation = dataModule(
  "classification-check",
  [
    topic(
      "confusion-matrix",
      p("Confusion matrix and denominators", "Ma trận nhầm lẫn và mẫu số"),
      p(
        "A confusion matrix crosses actual and predicted classes. A true positive is a correctly flagged positive case. A false positive is a flag among actual negatives; a false negative is a missed actual positive.",
        "Ma trận nhầm lẫn đối chiếu lớp thực với lớp dự báo. Dương tính thật là trường hợp dương được gắn cờ đúng. Dương tính giả là cờ trong nhóm thực âm; âm tính giả là trường hợp thực dương bị bỏ sót.",
      ),
      p(
        "Use explicit axis labels. Precision divides correct flags by all predicted flags; recall divides correct flags by all actual positives. Decide which error matters separately from computing these metrics.",
        "Ghi rõ nhãn hai trục. Độ chính xác dương chia cờ đúng cho mọi cờ dự báo; độ bao phủ dương chia cờ đúng cho mọi ca thực dương. Xác định sai lầm nào quan trọng tách khỏi việc tính chỉ số.",
      ),
      p(
        "In 100 cases, 12 are flagged correctly, 8 flagged incorrectly, 3 missed and 77 correctly not flagged. Precision = 12/20 = 60%; recall = 12/15 = 80%; accuracy = 89/100.",
        "Trong 100 trường hợp có 12 cờ đúng, 8 cờ sai, 3 bỏ sót và 77 không gắn cờ đúng. Độ chính xác dương = 12/20 = 60%; độ bao phủ dương = 12/15 = 80%; độ chính xác chung = 89/100.",
      ),
      p(
        "If the model never flags anything, precision has an empty denominator. Show it as undefined along with zero flags, rather than reporting perfect precision.",
        "Nếu mô hình không gắn cờ nào, độ chính xác dương không có mẫu số. Báo không xác định cùng số cờ bằng 0 thay vì báo độ chính xác tuyệt đối.",
      ),
      p(
        "A system correctly flags 18 cases, incorrectly flags 12 and misses 2 positive cases.",
        "Hệ thống gắn cờ đúng 18 ca, gắn sai 12 ca và bỏ sót 2 ca dương.",
      ),
      p(
        "Use 30 predicted flags for precision and 20 actual positives for recall.",
        "Dùng 30 cờ dự đoán cho độ chính xác dương và 20 ca thực dương cho độ bao phủ dương.",
      ),
      p(
        "Use 20 for precision and 30 for recall.",
        "Dùng 20 cho độ chính xác dương và 30 cho độ bao phủ dương.",
      ),
      p(
        "Precision is 18/30 = 60%, while recall is 18/20 = 90%. Both use 18 in the numerator but ask about distinct populations.",
        "Độ chính xác dương là 18/30 = 60%, còn độ bao phủ dương là 18/20 = 90%. Cả hai cùng tử số 18 nhưng hỏi về hai tổng thể khác.",
      ),
    ),
    topic(
      "imbalance-baseline",
      p("Class imbalance and a baseline", "Mất cân bằng lớp và mô hình mốc"),
      p(
        "Class imbalance means one class is much rarer. A majority-class baseline predicts the frequent class for every record. It puts high raw accuracy in context.",
        "Mất cân bằng lớp nghĩa là một lớp hiếm hơn nhiều. Mô hình mốc lớp đa số dự đoán lớp phổ biến cho mọi dòng. Nó giúp đặt độ chính xác chung cao vào bối cảnh.",
      ),
      p(
        "Compute prevalence, baseline accuracy and the model's confusion matrix on the same test set. If missing positives is costly, compare recall and flag burden, not just accuracy.",
        "Tính tỷ lệ hiện diện, độ chính xác mốc và ma trận nhầm lẫn mô hình trên cùng tập kiểm tra. Nếu bỏ sót ca dương tốn kém, so độ bao phủ và tải xử lý cờ, không chỉ độ chính xác.",
      ),
      p(
        "If 4 of 100 orders are fraudulent, always predicting legitimate gives 96% accuracy and zero fraud recall. A model with 93% accuracy can be preferable if it catches important cases at acceptable review cost.",
        "Nếu 4 trong 100 đơn gian lận, luôn dự báo hợp lệ cho độ chính xác 96% nhưng độ bao phủ gian lận bằng 0. Mô hình có độ chính xác 93% có thể tốt hơn nếu bắt được ca quan trọng với chi phí rà soát phù hợp.",
      ),
      p(
        "When prevalence changes, precision can change even if class-specific detection rates stay constant. Re-evaluate where the model will be deployed.",
        "Khi tỷ lệ hiện diện đổi, độ chính xác dương có thể đổi ngay cả khi tỷ lệ phát hiện theo lớp giữ nguyên. Đánh giá lại trong bối cảnh triển khai.",
      ),
      p(
        "A classifier reports 98% accuracy on a set with 2% positives but supplies no breakdown.",
        "Bộ phân lớp báo chính xác 98% trên tập có 2% ca dương nhưng không tách kết quả.",
      ),
      p(
        "Ask for a confusion matrix and compare with the 98% majority baseline.",
        "Yêu cầu ma trận nhầm lẫn và so với mô hình mốc đa số 98%.",
      ),
      p(
        "Approve the classifier because 98% accuracy exceeds 95%.",
        "Duyệt bộ phân lớp vì độ chính xác 98% vượt 95%.",
      ),
      p(
        "Check actual positives caught, false flags and review capacity. The reported accuracy alone is achievable by never raising a flag.",
        "Kiểm tra số ca thực dương phát hiện được, cờ sai và khả năng rà soát. Chỉ riêng độ chính xác đã báo có thể đạt được bằng cách không bao giờ gắn cờ.",
      ),
    ),
    topic(
      "decision-threshold",
      p(
        "Thresholds, costs and review capacity",
        "Ngưỡng, chi phí và năng lực rà soát",
      ),
      p(
        "A threshold turns a score into an action. Lowering the threshold generally flags more records. Choose the rule against the cost of missed cases and the capacity to review flags.",
        "Ngưỡng biến điểm thành hành động. Hạ ngưỡng thường làm tăng số dòng gắn cờ. Chọn quy tắc theo chi phí bỏ sót và năng lực rà soát cờ.",
      ),
      p(
        "For each candidate threshold, count false flags and misses in validation data. Multiply each count by its own cost, then add. Eliminate policies that exceed review capacity even if their estimated cost is low.",
        "Với mỗi ngưỡng ứng viên, đếm cờ sai và ca bỏ sót trên dữ liệu xác thực. Nhân mỗi số đếm với chi phí tương ứng rồi cộng. Loại chính sách vượt năng lực dù chi phí ước tính thấp.",
      ),
      p(
        "If false flags cost 1 unit and missed cases cost 5, policy A with 12 false flags and 2 misses costs 22 units. Policy B with 4 false flags and 5 misses costs 29 units. Compare their total flags against capacity as a further step.",
        "Nếu cờ sai tốn 1 đơn vị còn bỏ sót tốn 5, chính sách A có 12 cờ sai và 2 ca bỏ sót tốn 22. Chính sách B có 4 cờ sai và 5 bỏ sót tốn 29. Sau đó so tổng cờ của mỗi chính sách với năng lực.",
      ),
      p(
        "Uncertain costs warrant sensitivity analysis. Test more than one plausible cost ratio rather than treating one estimate as exact.",
        "Chi phí bất định cần phân tích độ nhạy. Kiểm tra nhiều tỷ lệ chi phí hợp lý thay vì coi một ước lượng là chính xác.",
      ),
      p(
        "In the same A/B comparison, missed cases now cost only 2 units. False flags still cost 1.",
        "Trong cùng so sánh A/B, ca bỏ sót nay chỉ tốn 2 đơn vị. Cờ sai vẫn tốn 1.",
      ),
      p(
        "Recalculate validation cost and consider B if its review burden fits.",
        "Tính lại chi phí trên tập xác thực và cân nhắc B nếu tải rà soát phù hợp.",
      ),
      p(
        "Keep A simply because its cost was lower under the previous assumptions.",
        "Giữ A chỉ vì chi phí trước đây thấp hơn.",
      ),
      p(
        "A now costs 12 + 2×2 = 16; B costs 4 + 2×5 = 14. Cheaper misses reverse the ranking among these two options.",
        "A nay tốn 12 + 2×2 = 16; B tốn 4 + 2×5 = 14. Chi phí bỏ sót thấp hơn đảo thứ hạng hai phương án.",
      ),
    ),
    topic(
      "stable-splits",
      p(
        "Holdout design and changing populations",
        "Thiết kế tập giữ lại và tổng thể thay đổi",
      ),
      p(
        "A test split must imitate the records and timing of use. Stratification keeps class proportions approximately stable in random splits; group splits keep linked records apart; a time split tests on later records.",
        "Tập kiểm tra cần mô phỏng bản ghi và thời điểm sử dụng. Phân tầng giữ tỷ lệ lớp gần ổn định khi chia ngẫu nhiên; chia theo nhóm giữ bản ghi liên quan trong cùng tập; chia theo thời gian kiểm tra trên dữ liệu về sau.",
      ),
      p(
        "Choose split rules before preprocessing. Fit all learned transforms and threshold choices without the test labels. Report date ranges, counts by class and group overlap.",
        "Chọn quy tắc chia trước tiền xử lý. Khớp mọi biến đổi học được và chọn ngưỡng mà không dùng nhãn kiểm tra. Báo khoảng ngày, số từng lớp và phần trùng nhóm.",
      ),
      p(
        "A merchant appears in 60 order records. Randomly splitting its orders puts its history on both sides. For a new-merchant use case, assign all orders for a merchant to the same fold.",
        "Một cửa hàng xuất hiện trong 60 đơn. Chia ngẫu nhiên từng đơn đưa lịch sử cửa hàng vào hai phía. Khi áp dụng cho cửa hàng mới, đưa mọi đơn của một cửa hàng vào cùng phần mẫu.",
      ),
      p(
        "A random split within last year's data does not test response to next year's changes. When recency matters, use a later, representative period.",
        "Chia ngẫu nhiên nội bộ dữ liệu năm trước không kiểm tra được thay đổi năm tới. Khi tính thời điểm quan trọng, dùng giai đoạn về sau đại diện.",
      ),
      p(
        "A service model will flag tickets from customers the system has never seen.",
        "Mô hình dịch vụ sẽ gắn cờ yêu cầu của khách hệ thống chưa từng gặp.",
      ),
      p(
        "Hold out full customers and report the split rule with test performance.",
        "Giữ lại toàn bộ khách theo nhóm và báo quy tắc chia cùng hiệu quả kiểm tra.",
      ),
      p(
        "Randomly split rows belonging to the same customer across both sets.",
        "Chia ngẫu nhiên dòng của cùng khách vào cả hai tập.",
      ),
      p(
        "Check that the set of customer identifiers has zero intersection between training and test. If class counts become sparse, report the resulting uncertainty.",
        "Kiểm tra giao của hai tập mã khách huấn luyện và kiểm tra bằng rỗng. Nếu số ca một lớp quá ít, báo mức bất định phát sinh.",
      ),
    ),
  ],
  [
    p(
      "A review team can handle a limited number of cases and must account for both false flags and missed cases.",
      "Đội rà soát chỉ xử lý được số ca giới hạn và phải tính cả cờ sai lẫn ca bỏ sót.",
    ),
    p(
      "Use a validation confusion matrix to compare policies by cost, then check that the chosen policy fits capacity.",
      "Dùng ma trận nhầm lẫn xác thực so chi phí chính sách rồi kiểm tra phương án chọn có vừa năng lực không.",
    ),
    p(
      "State the positive class, cost assumptions, and review cap. Reserve test data for the final check rather than choosing on test performance.",
      "Nêu lớp dương, giả định chi phí và giới hạn rà soát. Giữ dữ liệu kiểm tra cho đánh giá cuối thay vì chọn theo hiệu quả kiểm tra.",
    ),
  ],
  {
    name: p("Cost of classification mistakes", "Chi phí sai lầm phân lớp"),
    definition: p(
      "This illustrative policy cost combines two error types. Costs are per evaluation batch in effort-equivalent units; the cost model is fixed during comparison.",
      "Chi phí chính sách minh họa gộp hai loại sai lầm. Chi phí tính cho một lô đánh giá theo đơn vị công sức tương đương; mô hình chi phí giữ cố định khi so sánh.",
    ),
    labels: [
      p("False flags", "Cờ sai"),
      p("Missed positives", "Ca dương bỏ sót"),
      p("Cost per miss", "Chi phí mỗi ca bỏ sót"),
      p("Total error cost", "Tổng chi phí sai lầm"),
    ],
    rule: p(
      "Each false flag costs one unit. Multiply missed positives by cost per miss, then add the false-flag count.",
      "Mỗi cờ sai tốn một đơn vị. Nhân số ca dương bỏ sót với chi phí mỗi ca, rồi cộng số cờ sai.",
    ),
    interpretation: p(
      "Twelve false flags and two missed positives at five units per miss cost 22 units. Review capacity would also depend on correctly flagged cases.",
      "Mười hai cờ sai và hai ca dương bỏ sót với năm đơn vị mỗi ca tốn 22 đơn vị. Năng lực rà soát còn phụ thuộc số cờ đúng.",
    ),
    examples: [
      [12, 2, 5],
      [12, 5, 5],
      [6, 4, 3],
    ],
    calculate: (falseFlags, misses, missCost) => falseFlags + misses * missCost,
    samples: (i) => [4 + (i % 67), 1 + (i % 19), 2 + (i % 11)],
  },
  {
    structuredReadings: true,
    workshops: [
      worksheet(
        "threshold-audit",
        p(
          "Choose a threshold under a capacity cap",
          "Chọn ngưỡng khi giới hạn năng lực",
        ),
        p(
          "At threshold A, validation gives 25 correct flags, 15 wrong flags and 5 misses. At threshold B it gives 21 correct flags, 6 wrong flags and 9 misses. A review team can handle 30 flags and counts a miss as 4 units, a wrong flag as 1. Recommend a feasible threshold.",
          "Ở ngưỡng A, xác thực cho 25 cờ đúng, 15 cờ sai và 5 bỏ sót. Ở B có 21 cờ đúng, 6 cờ sai và 9 bỏ sót. Đội xử lý tối đa 30 cờ, một ca bỏ sót tốn 4 và cờ sai tốn 1. Đề xuất ngưỡng khả thi.",
        ),
        p(
          "A costs 15 + 20 = 35 but produces 40 flags and violates capacity. B costs 6 + 36 = 42 with 27 flags. Choose B among these two under the stated cap, then test the locked policy on separate data.",
          "A tốn 15 + 20 = 35 nhưng tạo 40 cờ, vượt năng lực. B tốn 6 + 36 = 42 với 27 cờ. Trong hai phương án chọn B theo giới hạn đã nêu rồi kiểm tra chính sách đã chốt trên dữ liệu riêng.",
        ),
        p(
          "If capacity rises to 45 flags and validation counts stay fixed, which policy has lower cost and is feasible?",
          "Nếu năng lực tăng đến 45 cờ và số đếm xác thực không đổi, chính sách nào có chi phí thấp hơn và khả thi?",
        ),
        p("A, with 35 cost units and 40 flags", "A, với chi phí 35 và 40 cờ"),
        [
          p("B, because A still exceeds capacity", "B, vì A vẫn vượt năng lực"),
          p(
            "Neither can be used under the new cap",
            "Không phương án nào dùng được dưới giới hạn mới",
          ),
        ],
      ),
    ],
  },
);

export const dataModels = [classification, evaluation] as const;
