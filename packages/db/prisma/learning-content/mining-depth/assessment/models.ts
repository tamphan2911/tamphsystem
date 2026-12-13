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

export const models: CaseFamily[] = [
  {
    key: "features",
    lessons: ["filters", "wrappers", "pca", "holdout"],
    build(n) {
      const base = pick(n, [70, 71, 72, 73, 74]);
      const gain = pick(Math.floor(n / 5), [2, 3, 4, 5, 6]);
      return {
        context: t(
          "A return-risk model must score an order at checkout. Four variants were evaluated on the same later orders. An audit also found that two amounts in the source are exactly the same measure stored in different units.",
          "Mô hình nguy cơ trả hàng phải chấm điểm ngay lúc thanh toán. Bốn phương án được đánh giá trên cùng nhóm đơn kỳ sau. Rà soát phát hiện hai cột số tiền thực ra ghi cùng đại lượng bằng hai đơn vị.",
        ),
        evidence: table(
          [
            t("Variant", "Phương án"),
            t("Correct (%)", "Đúng (%)"),
            t("Availability", "Thời điểm có đầu vào"),
          ],
          [
            [
              t("Checkout fields only", "Chỉ dùng biến lúc thanh toán"),
              s(base),
              t("At checkout", "Lúc thanh toán"),
            ],
            [
              t("Add refund time", "Thêm thời điểm hoàn tiền"),
              s(base + gain + 8),
              t("After checkout", "Sau thanh toán"),
            ],
            [
              t("Add distance", "Thêm khoảng cách"),
              s(base + gain),
              t("At checkout", "Lúc thanh toán"),
            ],
            [
              t(
                "Replace amounts with one component",
                "Thay các cột số tiền bằng một thành phần",
              ),
              s(base + gain - 1),
              t("At checkout", "Lúc thanh toán"),
            ],
          ],
        ),
        items: [
          one(
            t(
              "What is a defensible first step for the duplicate amount columns?",
              "Bước đầu nào hợp lý với hai cột số tiền trùng thông tin?",
            ),
            t(
              "Verify that their units convert exactly and retain one declared measure.",
              "Xác minh phép đổi đơn vị chính xác rồi giữ một cột có đơn vị rõ.",
            ),
            t(
              "Keep both solely because their numerical values differ.",
              "Giữ cả hai chỉ vì số ghi trong cột khác nhau.",
            ),
            t(
              "Retain the refund timestamp instead, since its observed score is greater.",
              "Giữ thời điểm hoàn tiền thay thế vì điểm đánh giá cao hơn.",
            ),
            t(
              "The dictionary and exact unit conversion establish redundancy; numerical appearance does not.",
              "Từ điển dữ liệu và phép quy đổi xác nhận việc trùng thông tin, không phải hình thức của số.",
            ),
          ),
          two(
            t(
              "Which two steps are appropriate when comparing candidate feature sets?",
              "Hai bước nào phù hợp khi so các tập đặc trưng?",
            ),
            t(
              "Compare fitted candidates on identical validation orders.",
              "So các mô hình đã học trên cùng đơn xác thực.",
            ),
            t(
              "Reserve another untouched cohort for the final estimate.",
              "Giữ một nhóm đơn chưa dùng để đánh giá cuối.",
            ),
            t(
              "Allow each candidate to use a different outcome window.",
              "Cho mỗi phương án dùng thời hạn ghi nhận kết quả khác nhau.",
            ),
            t(
              "Select the best variant by repeatedly checking the final test.",
              "Chọn phương án bằng cách xem đi xem lại tập kiểm định cuối.",
            ),
            t(
              "A wrapper compares subsets under common validation conditions; the final estimate must stay independent.",
              "Phương pháp bao ngoài so các tập biến trong cùng điều kiện xác thực; phép đánh giá cuối phải độc lập.",
            ),
          ),
          two(
            t(
              "Which two statements about the component variant are valid?",
              "Hai nhận định nào đúng về phương án dùng thành phần?",
            ),
            t(
              "A component is a combination of input columns, not the name of a retained original column.",
              "Một thành phần là tổ hợp các cột đầu vào, không phải tên một cột gốc được giữ.",
            ),
            t(
              "Centering, scaling and loadings must be estimated without using the evaluation orders.",
              "Phải tính tâm, đổi thang và hệ số tải mà không dùng các đơn đánh giá.",
            ),
            t(
              "Retaining most variation ensures all information about returns is retained.",
              "Giữ phần lớn phương sai bảo đảm giữ mọi thông tin về trả hàng.",
            ),
            t(
              "The smaller number of columns proves the component variant is more accurate.",
              "Ít cột hơn chứng minh phương án thành phần chính xác hơn.",
            ),
            t(
              "Projection and selection differ. The variance preserved does not decide the predictive result.",
              "Phép chiếu khác chọn biến. Phần phương sai giữ lại không quyết định chất lượng dự báo.",
            ),
          ),
          one(
            t(
              "Which recommendation follows from these results for the checkout decision?",
              "Bảng kết quả ủng hộ đề xuất nào cho quyết định lúc thanh toán?",
            ),
            t(
              "Carry the distance variant forward for independent validation; exclude the later refund time.",
              "Đưa phương án thêm khoảng cách vào bước kiểm chứng độc lập; loại thời điểm hoàn tiền ở kỳ sau.",
            ),
            t(
              "Deploy immediately with refund time because it has the highest observed accuracy.",
              "Triển khai ngay biến thời điểm hoàn tiền vì tỷ lệ đúng quan sát cao nhất.",
            ),
            t(
              "Use only the component variant because projection cures any data leakage.",
              "Chỉ dùng thành phần chính vì phép chiếu khắc phục được mọi rò rỉ dữ liệu.",
            ),
            t(
              "Distance is available and improves the measured comparison, while refund time fails the decision cutoff.",
              "Khoảng cách có sẵn và cho kết quả so sánh tốt hơn, còn thời điểm hoàn tiền vi phạm mốc chốt.",
            ),
          ),
        ],
      };
    },
  },
  {
    key: "similarity",
    lessons: ["distance", "partition", "hierarchy", "neighborhood"],
    build(n) {
      const scale = pick(n, [1, 2, 3, 4, 5]);
      const offset = pick(Math.floor(n / 5), [0, 1, 2, 3, 4]);
      const profile = [1, 2, 3, 4, 5].map((v) => s(v * scale + offset));
      return {
        context: t(
          "Five labelled reference records are sorted by distance to a new delivery area. Distances were computed on two already scaled numerical features. The last column is a verified workload category (H = high; L = low).",
          "Năm bản ghi tham chiếu có nhãn được xếp theo khoảng cách đến một khu vực giao hàng mới. Khoảng cách tính trên hai biến số đã đổi thang. Cột cuối là nhóm tải đã xác nhận (H = cao; L = thấp).",
        ),
        evidence: table(
          [
            t("Reference", "Bản ghi"),
            t("Distance", "Khoảng cách"),
            t("Category", "Nhóm"),
          ],
          [s("A"), s("B"), s("C"), s("D"), s("E")].map((id, i) => [
            id,
            profile[i]!,
            s(["H", "L", "L", "L", "H"][i]!),
          ]),
        ),
        items: [
          one(
            t(
              "What determines which references come first?",
              "Điều gì quyết định bản ghi nào đứng đầu?",
            ),
            t(
              "The chosen metric and feature scales, not the workload label.",
              "Cách đo khoảng cách và thang đo biến, không phải nhãn tải.",
            ),
            t(
              "The most common workload label.",
              "Nhãn tải xuất hiện nhiều nhất.",
            ),
            t(
              "The label of the new record, before it is predicted.",
              "Nhãn của bản ghi mới, trước khi dự báo.",
            ),
            t(
              "Labels contribute to the vote, not to the distance in this example.",
              "Trong ví dụ này, nhãn tham gia bỏ phiếu chứ không tham gia tính khoảng cách.",
            ),
          ),
          two(
            t(
              "If using these feature coordinates for k-means instead, which two steps belong to that method?",
              "Nếu dùng các tọa độ đặc trưng cho k-means, hai bước nào thuộc phương pháp này?",
            ),
            t(
              "Assign records to their nearest centroid.",
              "Gán bản ghi cho tâm cụm gần nhất.",
            ),
            t(
              "Update each centroid to the mean of its assigned records.",
              "Cập nhật tâm cụm bằng trung bình các bản ghi được gán.",
            ),
            t(
              "Assign clusters by the majority workload label among neighbours.",
              "Gán cụm theo nhãn tải chiếm đa số ở láng giềng.",
            ),
            t(
              "Compute each centroid from the five displayed scalar distances alone.",
              "Chỉ dùng năm khoảng cách vô hướng trong bảng để tính từng tâm cụm.",
            ),
            t(
              "K-means uses the feature coordinates; it does not use the verified labels to define clusters.",
              "K-means dùng tọa độ đặc trưng, không dùng nhãn đã xác nhận để định nghĩa cụm.",
            ),
          ),
          two(
            t(
              "Which two checks are valid if the team instead wants a hierarchy of areas?",
              "Nếu muốn lập cây phân cụm khu vực, hai cách kiểm tra nào đúng?",
            ),
            t(
              "Recover pairwise distances among the areas; this table only gives distances to the query.",
              "Lấy khoảng cách giữa từng cặp khu vực; bảng chỉ cho khoảng cách đến khu vực mới.",
            ),
            t(
              "Check whether using nearest pairs versus farthest pairs changes meaningful merges.",
              "Kiểm tra dùng cặp gần nhất hay xa nhất có làm đổi các lần gộp quan trọng không.",
            ),
            t(
              "Treat the labels H and L as the two branches by definition.",
              "Mặc định nhãn H và L là hai nhánh của cây.",
            ),
            t(
              "Read a merge height as a probability that two areas have the same label.",
              "Đọc độ cao gộp thành xác suất hai khu vực cùng nhãn.",
            ),
            t(
              "A hierarchy requires a pairwise geometry and an explicit linkage rule.",
              "Cây phân cụm cần khoảng cách giữa các cặp và quy tắc liên kết rõ ràng.",
            ),
          ),
          one(
            t(
              "With equal votes, what changes from one to three neighbours, and how should the new result be reported?",
              "Khi mỗi lá phiếu có trọng số bằng nhau, điều gì đổi từ một sang ba láng giềng, và nên báo kết quả mới thế nào?",
            ),
            t(
              "It switches from H to L; two of three votes for L are not automatically a calibrated probability.",
              "Kết quả đổi từ H sang L; hai trong ba phiếu cho L không tự động là xác suất đã hiệu chuẩn.",
            ),
            t(
              "It switches from L to H; the nearest reference gets three votes.",
              "Kết quả đổi từ L sang H; bản ghi gần nhất được ba phiếu.",
            ),
            t(
              "It remains H because the closest reference always decides even with equal votes.",
              "Kết quả vẫn là H vì bản ghi gần nhất luôn quyết định dù phiếu ngang nhau.",
            ),
            t(
              "A votes H; A, B and C produce one H and two L votes.",
              "A bỏ phiếu H; A, B và C cho một phiếu H và hai phiếu L.",
            ),
          ),
        ],
      };
    },
  },
  {
    key: "generalization",
    lessons: ["errors", "split", "regularize", "curve"],
    build(n) {
      const level = pick(n, [0, 1, 2, 3, 4]);
      const gain = pick(Math.floor(n / 5), [1, 2, 3, 4, 5]);
      const training = [2 + level, 3 + level, 4 + level];
      const validation = [12 + level + gain, 10 + level + gain, 7 + level];
      return {
        context: t(
          "A support team predicts waiting time for future weeks. It compares fits of the same method with different amounts of earlier training data. Every validation point uses the same later period and the target is known after that period ends.",
          "Nhóm hỗ trợ dự báo thời gian chờ cho các tuần sau. Họ dùng cùng phương pháp với lượng dữ liệu huấn luyện quá khứ khác nhau. Mọi điểm xác thực đều dùng cùng kỳ sau và chỉ biết kết quả thực tế khi kỳ đó kết thúc.",
        ),
        evidence: chart(
          "lines",
          t(
            "Learning curve for the waiting-time model",
            "Đường học của mô hình dự báo thời gian chờ",
          ),
          t("Training cases", "Số ca huấn luyện"),
          t("MAE (minutes)", "MAE (phút)"),
          [s(50), s(100), s(150)],
          [
            [t("Training", "Huấn luyện"), training],
            [t("Validation", "Xác thực"), validation],
          ],
        ),
        items: [
          one(
            t(
              "What do the two losses at the same training size measure?",
              "Hai sai số tại cùng cỡ mẫu huấn luyện đo gì?",
            ),
            t(
              "Fit to the training cases and performance on the same later validation cohort.",
              "Mức khớp với ca huấn luyện và chất lượng trên cùng nhóm xác thực kỳ sau.",
            ),
            t(
              "Two training scores computed after tuning on the validation cases.",
              "Hai điểm huấn luyện tính sau khi tinh chỉnh theo các ca xác thực.",
            ),
            t(
              "Performance for two different methods fit with the same number of observations.",
              "Chất lượng của hai phương pháp khác nhau dùng cùng số quan sát.",
            ),
            t(
              "The method is fixed; the lines use different datasets for measuring error.",
              "Phương pháp được giữ cố định; hai đường đo lỗi trên hai tập dữ liệu khác nhau.",
            ),
          ),
          two(
            t(
              "Which two safeguards suit a forecast for future weeks?",
              "Hai biện pháp nào phù hợp với dự báo cho các tuần sau?",
            ),
            t(
              "Fit scaling and feature selection using the available training records.",
              "Học tham số đổi thang và chọn biến từ các bản ghi huấn luyện đã có.",
            ),
            t(
              "Reserve a period after validation to test the frozen method.",
              "Giữ một kỳ sau tập xác thực để kiểm định phương pháp đã chốt.",
            ),
            t(
              "Fit transformations using future validation rows to make the scales comparable.",
              "Tính phép biến đổi bằng cả dòng xác thực tương lai để đưa về cùng thang.",
            ),
            t(
              "Treat the newest validation outcomes as known at training time.",
              "Coi kết quả xác thực mới nhất là đã biết khi huấn luyện.",
            ),
            t(
              "Chronological testing must respect the cutoff for both inputs and outcomes.",
              "Kiểm định theo thời gian phải tôn trọng mốc chốt của cả đầu vào lẫn kết quả.",
            ),
          ),
          two(
            t(
              "The team next wants to test stronger regularization. Which two statements apply?",
              "Nhóm muốn thử điều chuẩn mạnh hơn. Hai nhận định nào đúng?",
            ),
            t(
              "Change the constraint at a fixed training size for a separate comparison.",
              "Đổi mức ràng buộc ở một cỡ mẫu cố định để làm phép so riêng.",
            ),
            t(
              "Compare the validation errors on the same cases before choosing the setting.",
              "So sai số xác thực trên cùng hồ sơ trước khi chọn mức.",
            ),
            t(
              "Use the current curves as proof that stronger regularization caused the improvement.",
              "Dùng đường hiện tại làm bằng chứng điều chuẩn mạnh đã tạo cải thiện.",
            ),
            t(
              "Select whichever setting makes the held-out final test look best.",
              "Chọn mức nào có kết quả đẹp nhất trên tập kiểm định cuối.",
            ),
            t(
              "The chart varies training volume, not complexity; those effects need separate evidence.",
              "Hình đang thay lượng dữ liệu huấn luyện, không thay độ phức tạp; phải kiểm tra hai tác động riêng.",
            ),
          ),
          one(
            t(
              "Which recommendation is best supported by the shape of these lines?",
              "Hình dạng hai đường ủng hộ khuyến nghị nào nhất?",
            ),
            t(
              "Try more comparable training data: validation error falls and the gap narrows in the tested range, but further gains are not guaranteed.",
              "Thử thêm dữ liệu huấn luyện tương tự: lỗi xác thực giảm và hai đường tiến gần trong phạm vi đã thử, nhưng không bảo đảm tiếp tục cải thiện.",
            ),
            t(
              "Use 50 cases because the training MAE is lowest there, regardless of later errors.",
              "Dùng 50 ca vì lỗi huấn luyện thấp nhất, bất kể sai số kỳ sau.",
            ),
            t(
              "Stop collecting data because higher training MAE proves the method is getting worse in use.",
              "Dừng thu dữ liệu vì MAE huấn luyện tăng chứng minh phương pháp dùng thực tế kém đi.",
            ),
            t(
              "Read the later validation line and the gap together, rather than choosing the lowest training loss alone.",
              "Đọc đường xác thực và chênh lệch cùng nhau, không chỉ chọn lỗi huấn luyện nhỏ nhất.",
            ),
          ),
        ],
      };
    },
  },
];
