import {
  chart,
  one,
  pick,
  same as s,
  t,
  table,
  two,
  type CaseFamily,
} from "./model";

export const applications: CaseFamily[] = [
  {
    key: "evaluation",
    lessons: ["matrix", "regression", "comparison", "threshold"],
    build(n) {
      const fp = pick(n, [1, 2, 3, 4, 5]);
      const tp = pick(Math.floor(n / 5), [4, 5, 6, 7, 8]);
      const capacity = tp + fp;
      return {
        context: t(
          `Two thresholds are compared on the same 50 orders, including 12 returns. Staff can review at most ${capacity} orders. A false alert costs one unit and a missed return costs three. The outcomes here are mature validation labels.`,
          `Hai ngưỡng được so trên cùng 50 đơn, trong đó 12 đơn bị trả. Nhân viên có thể rà soát tối đa ${capacity} đơn. Một cảnh báo nhầm tốn một đơn vị; bỏ sót một đơn bị trả tốn ba đơn vị. Kết quả trong bảng là nhãn xác thực đã quan sát đủ thời hạn.`,
        ),
        evidence: chart(
          "bars",
          t("Validation counts by threshold", "Số đếm xác thực theo ngưỡng"),
          t("Threshold", "Ngưỡng"),
          t("Number of orders", "Số đơn"),
          [t("0.80", "0,80"), t("0.60", "0,60")],
          [
            [t("Correct alerts", "Cảnh báo đúng"), [tp, tp + 2]],
            [t("False alerts", "Cảnh báo nhầm"), [fp, fp + 1]],
            [t("Missed returns", "Bỏ sót"), [12 - tp, 10 - tp]],
          ],
        ),
        items: [
          one(
            t(
              "Which denominator gives recall for either threshold?",
              "Mẫu số nào dùng để tính recall ở mỗi ngưỡng?",
            ),
            t(
              "The 12 orders that actually returned.",
              "12 đơn thực tế bị trả.",
            ),
            t(
              "The number of alerts at that threshold.",
              "Số cảnh báo tại ngưỡng đó.",
            ),
            t("All 50 validation orders.", "Toàn bộ 50 đơn xác thực."),
            t(
              "Recall measures the share of actual returns that were detected.",
              "Recall đo tỷ lệ phát hiện trong số đơn thực sự bị trả.",
            ),
          ),
          two(
            t(
              "A separate model predicts the number of days until a return. Which two readings of its residuals are correct?",
              "Mô hình khác dự báo số ngày đến khi trả hàng. Hai cách đọc phần dư nào đúng?",
            ),
            t(
              "With observed minus predicted, a positive residual means the model predicted too few days.",
              "Nếu lấy quan sát trừ dự báo, phần dư dương nghĩa là dự báo ít ngày hơn thực tế.",
            ),
            t(
              "Mean signed residual can be near zero even when MAE is large.",
              "Trung bình phần dư có dấu có thể gần 0 dù MAE lớn.",
            ),
            t(
              "Confusion matrix accuracy measures the average error in days.",
              "Accuracy từ ma trận nhầm lẫn đo sai số trung bình tính theo ngày.",
            ),
            t(
              "RMSE ignores unusually large residuals.",
              "RMSE bỏ qua phần dư lớn bất thường.",
            ),
            t(
              "Residuals retain direction; absolute and squared losses cannot cancel in the same way.",
              "Phần dư giữ dấu; trị tuyệt đối và bình phương sai số không triệt tiêu nhau như khi cộng có dấu.",
            ),
          ),
          two(
            t(
              "What two values or conditions must be kept comparable for this policy comparison?",
              "Cần giữ hai điều kiện nào để phép so quy tắc có ý nghĩa?",
            ),
            t(
              "Use the same eligible orders and realized outcomes at both thresholds.",
              "Dùng cùng đơn đủ điều kiện và cùng kết quả thực tế ở hai ngưỡng.",
            ),
            t(
              "Apply the same review limit and error costs at both thresholds.",
              "Áp cùng giới hạn rà soát và chi phí lỗi cho cả hai ngưỡng.",
            ),
            t(
              "Drop alerts that exceed capacity only for the cheaper threshold without changing its cost.",
              "Chỉ bỏ cảnh báo vượt công suất của ngưỡng rẻ hơn mà không tính lại chi phí.",
            ),
            t(
              "Treat all correctly rejected orders as cases staff must review.",
              "Coi tất cả đơn không cảnh báo đúng là đơn nhân viên phải xem.",
            ),
            t(
              "Hold both the comparison cohort and the operating assumptions fixed.",
              "Giữ nguyên nhóm so sánh và các giả định vận hành.",
            ),
          ),
          one(
            t(
              "Which rule should go forward under the stated capacity constraint?",
              "Theo giới hạn xử lý đã nêu, quy tắc nào nên được đưa sang bước tiếp theo?",
            ),
            t(
              "Carry 0.80 to an untouched test; 0.60 lowers the calculated error cost but exceeds capacity.",
              "Đưa 0,80 vào tập kiểm định chưa dùng; 0,60 giảm chi phí lỗi tính được nhưng vượt khả năng xử lý.",
            ),
            t(
              "Carry 0.60 because the lower calculated error cost overrides the capacity constraint.",
              "Chọn 0,60 vì chi phí lỗi thấp hơn nên không cần xét giới hạn xử lý.",
            ),
            t(
              "Neither can proceed because every actual return requires a review slot.",
              "Không chọn ngưỡng nào vì mọi đơn thực tế bị trả đều phải dùng một lượt rà soát.",
            ),
            t(
              `Threshold 0.80 uses ${capacity} slots; 0.60 uses ${capacity + 3}. Two fewer misses save six cost units but one added false alert costs one.`,
              `Ngưỡng 0,80 dùng ${capacity} lượt; 0,60 dùng ${capacity + 3}. Giảm hai ca bỏ sót tiết kiệm sáu đơn vị nhưng thêm một cảnh báo nhầm tốn một đơn vị.`,
            ),
          ),
        ],
      };
    },
  },
  {
    key: "web",
    lessons: ["event", "permission", "provenance", "coverage"],
    build(n) {
      const observed = pick(n, [40, 45, 50, 55, 60]);
      const completes = pick(Math.floor(n / 5), [10, 12, 14, 16, 18]);
      return {
        context: t(
          "An authorized analytics export aims to estimate checkout completion by channel. Stable event IDs identify retries, and an independent register lists 100 eligible visits for each channel. A completed visit can occur only once.",
          "Bản xuất phân tích được phép dùng để ước lượng tỷ lệ hoàn tất thanh toán theo kênh. Mã sự kiện ổn định giúp nhận diện lần gửi lại; danh sách độc lập ghi 100 lượt truy cập đủ điều kiện cho mỗi kênh. Mỗi lượt chỉ có thể hoàn tất một lần.",
        ),
        evidence: table(
          [
            t("Channel", "Kênh"),
            t("Observed visits", "Lượt quan sát"),
            t("Verified completions", "Lượt hoàn tất đã xác minh"),
            t("Missing visits", "Lượt chưa có kết quả"),
          ],
          [
            [s("Web"), s(100), s(30), s(0)],
            [s("App"), s(observed), s(completes), s(100 - observed)],
          ],
        ),
        items: [
          one(
            t(
              "How should duplicate completion rows be reconciled?",
              "Nên đối chiếu dòng hoàn tất bị trùng ra sao?",
            ),
            t(
              "Check stable event identity and fields before counting the same event once.",
              "Kiểm tra mã sự kiện ổn định và các trường rồi chỉ đếm sự kiện đó một lần.",
            ),
            t(
              "Delete every repeat of a visit ID without checking event type.",
              "Xóa mọi mã lượt lặp mà không kiểm tra loại sự kiện.",
            ),
            t(
              "Remove every registered visit that has no exported event.",
              "Loại mọi lượt trong danh sách không thấy sự kiện trong bản xuất.",
            ),
            t(
              "Deduplication addresses repeated recording, not the absence of an outcome.",
              "Khử trùng xử lý việc ghi nhiều lần, không xử lý kết quả bị thiếu.",
            ),
          ),
          two(
            t(
              "What two checks make a channel-level report more defensible?",
              "Hai cách kiểm tra nào giúp báo cáo theo kênh có cơ sở hơn?",
            ),
            t(
              "Use the approved cohort and only the fields necessary for the channel measure.",
              "Dùng đúng nhóm đã được phép và chỉ giữ trường cần cho thước đo theo kênh.",
            ),
            t(
              "Keep the independent count of eligible visits, even if outcomes are missing.",
              "Giữ số lượt đủ điều kiện từ danh sách độc lập dù có kết quả còn thiếu.",
            ),
            t(
              "Request personal profile data by default to make the channel table more complete.",
              "Mặc định yêu cầu hồ sơ cá nhân để bảng theo kênh đầy đủ hơn.",
            ),
            t(
              "Use the number of exported event rows as the number of eligible visitors.",
              "Dùng số dòng sự kiện xuất ra làm số lượt đủ điều kiện.",
            ),
            t(
              "Proven population counts and data minimization serve different, compatible checks.",
              "Xác minh đúng đối tượng và giảm dữ liệu thu thập là hai yêu cầu bổ trợ nhau.",
            ),
          ),
          two(
            t(
              "A new export version becomes available. Choose two checks before combining it with this table.",
              "Có phiên bản xuất mới. Chọn hai việc cần kiểm tra trước khi ghép với bảng này.",
            ),
            t(
              "Read whether the eligibility and event definitions changed.",
              "Đọc xem định nghĩa đủ điều kiện và định nghĩa sự kiện có đổi không.",
            ),
            t(
              "Record the source version and reconcile overlapping records.",
              "Ghi phiên bản nguồn và đối chiếu các bản ghi trùng phạm vi.",
            ),
            t(
              "Assume the same column names prove both versions count the same thing.",
              "Coi tên cột giống nhau là bằng chứng hai bản đếm cùng một thứ.",
            ),
            t(
              "Discard the version history after a successful import.",
              "Bỏ lịch sử phiên bản sau khi nhập thành công.",
            ),
            t(
              "A format or definition break can create an apparent change with no change in activity.",
              "Đổi định dạng hoặc định nghĩa có thể tạo thay đổi giả dù hoạt động không đổi.",
            ),
          ),
          one(
            t(
              "Can you rank the full-cohort App rate relative to Web without assuming outcomes for the missing visits?",
              "Có thể xếp tỷ lệ App của cả nhóm cao hay thấp hơn Web mà không giả định kết quả cho lượt thiếu không?",
            ),
            t(
              `No. The App bounds are ${completes}% to ${completes + 100 - observed}%, and Web's 30% lies inside.`,
              `Không. Hai cận của App là ${completes}% và ${completes + 100 - observed}%, bao quanh mức 30% của Web.`,
            ),
            t(
              "Yes. The App rate is verified completions divided by all eligible visits, treating missing outcomes as zero by definition.",
              "Có. Tỷ lệ App lấy số hoàn tất đã xác minh chia tổng đủ điều kiện, mặc định kết quả thiếu bằng 0.",
            ),
            t(
              "Yes. The App rate based on observed visits must hold for all eligible visits.",
              "Có. Tỷ lệ tính từ lượt App quan sát được chắc chắn đúng cho mọi lượt đủ điều kiện.",
            ),
            t(
              "Use the best and worst possible outcomes for missing visits to form bounds without imputing a rate.",
              "Dùng kết quả tốt nhất và xấu nhất có thể ở lượt thiếu để lập cận mà không cần điền một tỷ lệ.",
            ),
          ),
        ],
      };
    },
  },
  {
    key: "text",
    lessons: ["corpus", "tokens", "weights", "text-evaluation"],
    build(n) {
      const vi = pick(n, [84, 85, 86, 87, 88]);
      const multilingual = pick(Math.floor(n / 5), [10, 15, 20, 25, 30]);
      const old = Math.floor(multilingual * 0.7);
      const candidate = old - 2;
      return {
        context: t(
          "A support team uses the first message to route tickets. Final agent notes are stored after routing. The baseline uses single tokens; the candidate also uses adjacent token pairs. Both were tested on the same later tickets.",
          "Nhóm hỗ trợ dùng tin nhắn đầu để phân luồng phiếu. Ghi chú kết thúc của nhân viên chỉ có sau phân luồng. Phương án mốc dùng đơn vị tách riêng lẻ; phương án mới thêm cặp liền nhau. Cả hai được kiểm định trên cùng phiếu kỳ sau.",
        ),
        evidence: table(
          [
            t("Language group", "Nhóm ngôn ngữ"),
            t("Baseline correct", "Quy tắc mốc đúng"),
            t("Candidate correct", "Phương án mới đúng"),
            t("Tested", "Số phiếu kiểm tra"),
          ],
          [
            [t("Vietnamese", "Tiếng Việt"), s(vi), s(vi + 4), s(100)],
            [
              t("Multilingual", "Đa ngôn ngữ"),
              s(old),
              s(candidate),
              s(multilingual),
            ],
          ],
        ),
        items: [
          one(
            t(
              "What should one model input represent for this task?",
              "Một đầu vào mô hình phải đại diện cho gì trong bài toán này?",
            ),
            t(
              "The first message of one ticket; the reviewed label is a separate target.",
              "Tin nhắn đầu của một phiếu; nhãn đã kiểm tra là biến đích riêng.",
            ),
            t(
              "The entire completed conversation including the agent's final notes.",
              "Toàn bộ cuộc trao đổi đã kết thúc, gồm ghi chú cuối của nhân viên.",
            ),
            t(
              "The first message concatenated with its confirmed label.",
              "Tin nhắn đầu được nối với nhãn đã xác nhận.",
            ),
            t(
              "Only first-message content is known at the decision time.",
              "Chỉ nội dung tin đầu có sẵn lúc ra quyết định.",
            ),
          ),
          two(
            t(
              "What two checks are relevant when adding adjacent pairs to Vietnamese tickets?",
              "Hai việc nào cần kiểm tra khi thêm cặp liền nhau cho phiếu tiếng Việt?",
            ),
            t(
              "Check that negation can distinguish “không thu phí” from “thu phí”.",
              "Kiểm tra từ phủ định có giúp tách «không thu phí» khỏi «thu phí» không.",
            ),
            t(
              "Check whether rare phrase features remain usable in the later cohort.",
              "Kiểm tra đặc trưng cụm hiếm còn dùng được trên nhóm phiếu kỳ sau không.",
            ),
            t(
              "Remove 'không' by default because it appears often.",
              "Mặc định bỏ «không» vì từ này thường xuất hiện.",
            ),
            t(
              "Assume surrounding order can never affect meaning.",
              "Giả định thứ tự xung quanh không bao giờ ảnh hưởng ý nghĩa.",
            ),
            t(
              "Tokenization can preserve or erase meaning. Phrases retain some local order but expand the vocabulary.",
              "Tách từ có thể giữ hoặc làm mất ý; cụm giữ phần thứ tự gần nhưng làm từ vựng lớn hơn.",
            ),
          ),
          two(
            t(
              "If both methods use TF–IDF, which two rules keep this evaluation independent?",
              "Nếu cả hai phương án dùng TF–IDF, hai quy tắc nào giữ phép đánh giá độc lập?",
            ),
            t(
              "Estimate vocabulary and IDF from training documents only.",
              "Ước tính từ vựng và IDF chỉ từ tài liệu huấn luyện.",
            ),
            t(
              "Compute each later message's local counts using that frozen vocabulary.",
              "Tính số đếm trong từng tin đến sau bằng từ vựng đã chốt.",
            ),
            t(
              "Change the fitted document frequencies whenever a test ticket contains a term.",
              "Đổi tần suất theo tài liệu đã học mỗi khi phiếu kiểm định chứa một từ.",
            ),
            t(
              "Count every repeated token in one document as a different document.",
              "Coi mỗi lần từ lặp trong một tài liệu là thêm một tài liệu.",
            ),
            t(
              "The local term count can change per ticket; the document frequencies are training statistics.",
              "Số đếm trong tin có thể thay đổi theo phiếu; tần suất theo tài liệu là thống kê tập huấn luyện.",
            ),
          ),
          one(
            t(
              "Does the candidate pass a policy that requires at least 60% correct in each language group?",
              "Phương án mới có đạt quy tắc yêu cầu ít nhất 60% đúng ở từng nhóm ngôn ngữ không?",
            ),
            candidate / multilingual >= 0.6
              ? t(
                  "Yes on this cohort, though its multilingual result worsens and should be monitored.",
                  "Có trên nhóm này, dù kết quả đa ngôn ngữ kém đi và cần theo dõi.",
                )
              : t(
                  "No. The overall improvement does not offset falling below 60% in the multilingual group.",
                  "Không. Kết quả chung tốt hơn không bù được việc nhóm đa ngôn ngữ dưới 60%.",
                ),
            candidate / multilingual >= 0.6
              ? t(
                  "No. Any regression violates the stated 60% rule even if the result reaches the floor.",
                  "Không. Hễ kết quả giảm là vi phạm quy tắc 60% dù vẫn đạt mức sàn.",
                )
              : t(
                  "Yes. An overall gain means it passes even if the multilingual result falls below 60%.",
                  "Có. Điểm chung tăng nghĩa là đạt dù nhóm đa ngôn ngữ dưới 60%.",
                ),
            t(
              "The table cannot answer because the denominator for each group is missing.",
              "Bảng không đủ để trả lời vì thiếu mẫu số của từng nhóm.",
            ),
            t(
              `Check ${candidate}/${multilingual} against the group floor. Overall there are two more correct routes, but the floor applies to each group separately.`,
              `So ${candidate}/${multilingual} với mức sàn của nhóm. Kết quả chung tăng hai ca đúng, nhưng phải áp mức sàn riêng cho từng nhóm.`,
            ),
          ),
        ],
      };
    },
  },
];
