import {
  chart,
  number,
  one,
  pick,
  same as s,
  t,
  table,
  two,
  type CaseFamily,
} from "./model";

// Original simulated assessment cases. The options test decisions from the displayed evidence.
export const transferFamilies: CaseFamily[] = [
  {
    key: "workflow",
    lessons: ["grain", "evidence", "cutoff", "decision"],
    build(n) {
      const a = pick(n, [7, 8, 9, 10, 11]),
        b = pick(Math.floor(n / 5), [8, 9, 10, 11, 12]);
      return {
        context: t(
          "A retailer scores each order once at checkout. Both policies use the same 20 review slots; labels were observed after 14 days. A new policy uses a warehouse indicator recorded after checkout, while the old policy uses only checkout fields.",
          "Nhà bán lẻ chấm mỗi đơn một lần khi thanh toán. Hai quy tắc dùng cùng 20 lượt; nhãn được ghi sau 14 ngày. Quy tắc mới dùng chỉ báo kho có sau thanh toán, còn quy tắc cũ chỉ dùng dữ liệu lúc thanh toán.",
        ),
        evidence: table(
          [
            t("Policy", "Quy tắc"),
            t("Returns found", "Ca trả tìm được"),
            t("Reviews", "Lượt xem"),
          ],
          [
            [t("Old", "Cũ"), s(a), s(20)],
            [t("New", "Mới"), s(b), s(20)],
          ],
        ),
        items: [
          one(
            t(
              "Which policy has higher observed precision, or do they tie?",
              "Quy tắc nào có precision quan sát cao hơn, hay bằng nhau?",
            ),
            b > a
              ? t("New", "Mới")
              : b < a
                ? t("Old", "Cũ")
                : t("Tie", "Bằng nhau"),
            b > a ? t("Old", "Cũ") : t("New", "Mới"),
            b === a ? t("Old", "Cũ") : t("Tie", "Bằng nhau"),
            t(
              "The denominators match, so compare the numerators.",
              "Mẫu số giống nhau nên so tử số.",
            ),
          ),
          two(
            t(
              "What can you report from this particular comparison? Choose two.",
              "Có thể báo gì từ phép so này? Chọn hai.",
            ),
            t(
              `The observed precision difference (new − old) is ${5 * (b - a)} percentage points.`,
              `Chênh precision quan sát (mới − cũ) là ${5 * (b - a)} điểm phần trăm.`,
            ),
            t(
              "The retrospective comparison of findings is not evidence that sending a review prevents a return.",
              "Phép so số ca tìm được trong quá khứ không chứng minh rà soát ngăn được trả hàng.",
            ),
            t(
              "Treat the new policy's number found as an estimate of prevented returns.",
              "Coi số ca phương án mới tìm được là số ca trả được ngăn.",
            ),
            t(
              "Change the benchmark after reading these labels and call the original cohort independent again.",
              "Đổi mốc sau khi xem nhãn rồi gọi lại nhóm cũ là độc lập.",
            ),
            t(
              "The denominator is 20 reviews for both and the outcome is detection, not prevention.",
              "Mẫu số là 20 lượt cho cả hai; kết quả đo phát hiện, không đo ngăn.",
            ),
          ),
          two(
            t(
              "Which two changes would produce a deployment-valid comparison?",
              "Hai thay đổi nào giúp phép so phù hợp lúc triển khai?",
            ),
            t(
              "Remove the warehouse indicator unless an explicitly earlier version is available.",
              "Loại chỉ báo kho trừ khi xác nhận được một phiên bản có trước.",
            ),
            t(
              "Retest on a later cohort with the same cutoff and outcome window.",
              "Kiểm tra lại trên nhóm kỳ sau với cùng mốc chốt và thời hạn theo dõi.",
            ),
            t(
              "Include 14-day labels as checkout inputs.",
              "Đưa nhãn 14 ngày vào đầu vào thanh toán.",
            ),
            t(
              "Use only rows with an available warehouse indicator after the return window.",
              "Chỉ lấy đơn có chỉ báo kho sau cửa sổ trả hàng.",
            ),
            t(
              "Inputs must exist at the decision time; evaluation outcomes can be observed later.",
              "Đầu vào phải có lúc hành động; kết quả đánh giá có thể quan sát sau.",
            ),
          ),
          one(
            t(
              "What policy can go forward without changing when the checkout decision is made?",
              "Quy tắc nào có thể giữ nguyên mốc quyết định lúc thanh toán?",
            ),
            t(
              "Keep the old policy as the baseline; validate any rebuilt new policy using only timely fields.",
              "Giữ quy tắc cũ làm mốc; kiểm tra lại quy tắc mới sau khi chỉ còn biến đến đúng lúc.",
            ),
            t(
              "Release the new policy whenever its retrospective count is higher.",
              "Triển khai quy tắc mới hễ số tìm được trong quá khứ cao hơn.",
            ),
            t(
              "Use the later field but label it as checkout information.",
              "Dùng biến kỳ sau nhưng ghi nhãn là thông tin lúc thanh toán.",
            ),
            t(
              "Eligibility at cutoff is a requirement independent of measured lift.",
              "Khả năng có dữ liệu tại mốc chốt là yêu cầu độc lập với mức cải thiện đo được.",
            ),
          ),
        ],
      };
    },
  },
  {
    key: "preparation",
    lessons: ["types", "missing-outliers", "scale", "ordered-transform"],
    build(n) {
      const a = pick(n, [4, 5, 6, 7, 8]),
        b = pick(Math.floor(n / 5), [20, 22, 24, 26, 28]);
      return {
        context: t(
          "A service export stores a recorded zero, a missing row, and two positive times. All valid times are minutes. The fixed training fill is 6 minutes, and station identifiers are text.",
          "Bản xuất dịch vụ có số 0 đã đo, một dòng thiếu và hai thời gian dương. Giá trị hợp lệ tính theo phút. Giá trị điền từ huấn luyện cố định là 6 phút; mã trạm là văn bản.",
        ),
        evidence: table(
          [t("Record", "Bản ghi"), t("Minutes", "Phút")],
          [
            [s("01"), s(0)],
            [s("1"), s(a)],
            [s("03"), t("Missing", "Thiếu")],
            [s("04"), s(b)],
          ],
        ),
        items: [
          one(
            t(
              "Which records must remain distinct after importing as text?",
              "Hai bản ghi nào phải vẫn khác nhau sau khi nhập dưới dạng văn bản?",
            ),
            s("01 / 1"),
            s("03 / 04"),
            t(
              "None; leading zeros are never meaningful.",
              "Không có; số 0 đầu luôn vô nghĩa.",
            ),
            t(
              "Only 01 and 1 collide if the importer turns identifiers into numbers.",
              "Chỉ 01 và 1 bị nhập thành một nếu phần mềm đổi mã thành số.",
            ),
          ),
          two(
            t(
              "Which results describe the unfilled data?",
              "Những kết quả nào mô tả dữ liệu chưa điền?",
            ),
            t("The coverage is 3/4.", "Độ bao phủ là 3/4."),
            t(
              `The observed sum is ${a + b} minutes.`,
              `Tổng số đo thật là ${a + b} phút.`,
            ),
            t(
              "Coverage is 2/4 because zero is excluded.",
              "Độ bao phủ là 2/4 vì loại số 0.",
            ),
            t(
              `The observed sum is ${a + b + 6} minutes.`,
              `Tổng số đo thật là ${a + b + 6} phút.`,
            ),
            t(
              "Zero remains observed; a replacement is not observed.",
              "Số 0 vẫn là số đo; giá trị điền không phải số đo.",
            ),
          ),
          two(
            t(
              "Which two choices preserve the frozen comparison?",
              "Hai cách nào giữ phép so theo mốc đã chốt?",
            ),
            t(
              "Use 6 only for the missing analytical value.",
              "Chỉ dùng 6 cho giá trị phân tích bị thiếu.",
            ),
            t(
              `Keep the verified ${b}-minute value in both observed and analytical summaries.`,
              `Giữ số ${b} phút đã xác minh trong cả hai thống kê.`,
            ),
            t(
              "Calculate the fill from the four rows shown.",
              "Tính lại giá trị điền từ bốn dòng đang xem.",
            ),
            t(
              "Replace every observed value above the median by the median.",
              "Thay mọi số đo cao hơn trung vị bằng trung vị.",
            ),
            t(
              "Applying a fixed rule is not the same as learning it again.",
              "Áp quy tắc đã chốt khác với tính lại quy tắc.",
            ),
          ),
          one(
            t(
              "Which report uses the correct two denominators?",
              "Báo cáo nào dùng đúng hai mẫu số?",
            ),
            t(
              `Observed mean ${number((a + b) / 3)[0]}; filled mean ${number((a + b + 6) / 4)[0]} minutes.`,
              `Trung bình quan sát ${number((a + b) / 3)[1]}; trung bình sau điền ${number((a + b + 6) / 4)[1]} phút.`,
            ),
            t(
              "Divide both sums by four and call both means observed.",
              "Chia cả hai tổng cho bốn và gọi đều là trung bình quan sát.",
            ),
            t(
              "Divide both sums by three because the filled value never counts in a mean.",
              "Chia cả hai tổng cho ba vì giá trị điền không bao giờ tính vào trung bình.",
            ),
            t(
              "Three values were observed; four values enter the analytical mean after applying the rule.",
              "Có ba số quan sát; bốn số vào trung bình phân tích sau khi điền.",
            ),
          ),
        ],
      };
    },
  },
  {
    key: "visualization",
    lessons: ["encoding", "distribution", "scatter", "encoding"],
    build(n) {
      const a = pick(n, [8, 9, 10, 11, 12]),
        b = pick(Math.floor(n / 5), [4, 5, 6, 7, 8]);
      return {
        context: t(
          "A simulated fulfillment dashboard shows returned orders, not rates. Channel A delivered 200 orders and channel B delivered 25. Both use the same return window.",
          "Bảng mô phỏng hiển thị số đơn bị trả, không phải tỷ lệ. Kênh A giao 200 đơn và kênh B giao 25. Cả hai dùng cùng cửa sổ trả hàng.",
        ),
        evidence: chart(
          "bars",
          t("Returned orders", "Số đơn bị trả"),
          t("Channel", "Kênh"),
          t("Orders", "Số đơn"),
          [s("A"), s("B")],
          [[t("Returns", "Ca trả"), [a, b]]],
        ),
        items: [
          one(
            t(
              "Which axis design correctly communicates the workload count?",
              "Thiết kế trục nào thể hiện đúng số ca cần xử lý?",
            ),
            t(
              "A bar chart starting at zero with counts labelled.",
              "Cột bắt đầu từ 0, trục ghi số đếm.",
            ),
            t(
              "A truncated bar chart labelled return-rate percentage.",
              "Cắt mốc cột rồi ghi nhãn tỷ lệ trả hàng.",
            ),
            t(
              "A histogram grouping A and B as adjacent numerical intervals.",
              "Histogram dùng A và B như hai khoảng số liền nhau.",
            ),
            t(
              "Categorical bars and their origin communicate absolute counts.",
              "Cột theo nhóm và mốc gốc thể hiện số đếm tuyệt đối.",
            ),
          ),
          two(
            t(
              "If you add a histogram of individual delivery times, which two comparisons are valid?",
              "Nếu thêm histogram thời gian giao từng đơn, hai phép so nào hợp lệ?",
            ),
            t(
              "Keep time units and boundaries the same across the channel histograms.",
              "Giữ cùng đơn vị thời gian và ranh giới khoảng giữa các kênh.",
            ),
            t(
              "Compare distribution shapes using the same normalization.",
              "So hình dạng phân bố với cùng cách chuẩn hóa.",
            ),
            t(
              "Use bar areas to infer individual delivery times exactly.",
              "Dùng diện tích cột để suy chính xác thời gian từng đơn.",
            ),
            t(
              "Use unequal bins with raw heights as directly comparable shares regardless of width.",
              "Dùng khoảng rộng khác nhau nhưng coi chiều cao thô là tỷ trọng so được.",
            ),
            t(
              "Normalization and a common binning scheme separate distribution comparisons from cohort size.",
              "Chuẩn hóa và chia khoảng chung giúp tách phép so phân bố khỏi quy mô nhóm.",
            ),
          ),
          two(
            t(
              "Which two statements follow from the chart and denominators?",
              "Hai nhận định nào theo được từ hình và các mẫu số?",
            ),
            t(
              a === b
                ? "The two channels have equal return counts."
                : "A has more returns to process than B.",
              a === b
                ? "Hai kênh có cùng số ca trả."
                : "A có nhiều ca trả cần xử lý hơn B.",
            ),
            t(
              "B has the higher observed return rate.",
              "B có tỷ lệ trả quan sát cao hơn.",
            ),
            t(
              a === b
                ? "A has twice the return workload."
                : "B has the larger count of returned orders.",
              a === b
                ? "Tải trả hàng của A gấp đôi."
                : "B có nhiều đơn bị trả hơn.",
            ),
            t(
              "The two channel rates are equal because the chart uses the same scale.",
              "Hai tỷ lệ bằng nhau vì hình dùng cùng thang.",
            ),
            t(
              "Volume and risk diverge because the number of eligible deliveries differs.",
              "Số ca và rủi ro khác cách xếp vì số lượt giao đủ điều kiện khác nhau.",
            ),
          ),
          one(
            t(
              "How should the combined rate be computed?",
              "Tính tỷ lệ gộp thế nào?",
            ),
            t(
              `Divide ${a + b} returns by 225 delivered orders.`,
              `Lấy ${a + b} ca trả chia 225 đơn đã giao.`,
            ),
            t(
              "Average the two channel percentages equally.",
              "Lấy trung bình hai tỷ lệ với trọng số bằng nhau.",
            ),
            t(
              "Divide the larger count by the smaller channel volume.",
              "Lấy số ca lớn hơn chia số đơn của kênh nhỏ hơn.",
            ),
            t(
              "Pool numerators and denominators before dividing.",
              "Cộng tử số và mẫu số của hai nhóm rồi mới chia.",
            ),
          ),
        ],
      };
    },
  },
  {
    key: "features",
    lessons: ["filters", "wrappers", "pca", "holdout"],
    build(n) {
      const a = pick(n, [61, 62, 63, 64, 65]),
        b = pick(Math.floor(n / 5), [11, 12, 13, 14, 15]);
      return {
        context: t(
          "A validation set has 100 checkout orders. The distance feed is timely on 80 orders. The evaluation table uses the same later outcomes. The candidate adds distance where available; it has no score otherwise.",
          "Tập xác thực có 100 đơn. Nguồn khoảng cách đến kịp lúc thanh toán ở 80 đơn. Bảng dùng cùng kết quả về sau. Phương án mới thêm khoảng cách khi có; các đơn còn lại không có điểm mới.",
        ),
        evidence: table(
          [
            t("Group", "Nhóm"),
            t("Eligible", "Đủ điều kiện"),
            t("Baseline correct", "Mốc đúng"),
            t("Candidate correct", "Mới đúng"),
          ],
          [
            [t("Feed present", "Có nguồn"), s(80), s(a), s(a + 3)],
            [
              t("Feed absent", "Không có nguồn"),
              s(20),
              s(b),
              t("No score", "Không có điểm"),
            ],
          ],
        ),
        items: [
          one(
            t(
              "What is the candidate's raw scoring coverage before fallback?",
              "Trước dự phòng, phương án mới bao phủ bao nhiêu?",
            ),
            s("80/100"),
            s("3/80"),
            s("100/100"),
            t(
              "Coverage counts scored eligible orders, not correctly scored orders.",
              "Độ bao phủ đếm số đơn có điểm, không phải số đơn dự báo đúng.",
            ),
          ),
          two(
            t(
              "Which two conclusions are supported on the feed-present group?",
              "Hai kết luận nào có căn cứ trong nhóm có nguồn?",
            ),
            t(
              "Exactly three more orders are classified correctly.",
              "Có đúng thêm ba đơn được phân loại đúng.",
            ),
            t(
              "The denominator for the paired gain is 80 orders.",
              "Mẫu số của mức cải thiện theo cặp là 80 đơn.",
            ),
            t(
              "The measured gain must apply to all 100 new orders even without fallback.",
              "Cải thiện đó chắc chắn áp cho 100 đơn dù không có dự phòng.",
            ),
            t(
              "The new feature's cost is zero because its accuracy increased.",
              "Chi phí biến mới bằng 0 vì accuracy tăng.",
            ),
            t(
              "This is evidence on a shared subset, not the full operating effect.",
              "Đây là bằng chứng trên tập con chung, không phải tác động toàn quy tắc.",
            ),
          ),
          two(
            t(
              "If adding a projection based on the two numerical inputs, which two checks keep the comparison valid?",
              "Nếu thêm phép chiếu từ hai biến số, hai cách kiểm tra nào giữ phép so hợp lệ?",
            ),
            t(
              "Estimate centering, scale and direction on training rows.",
              "Tính tâm, thang và hướng trên tập huấn luyện.",
            ),
            t(
              "Compare both representations on the same held-out outcomes and report uncovered rows.",
              "So hai biểu diễn trên cùng kết quả giữ lại và báo phần không có điểm.",
            ),
            t(
              "Use the full validation set to learn the direction before comparing.",
              "Dùng toàn bộ tập xác thực để học hướng trước khi so.",
            ),
            t(
              "Treat retained variance as accuracy in the request cohort.",
              "Coi phương sai giữ lại là accuracy trên nhóm cần dùng.",
            ),
            t(
              "Projection changes inputs, not the definition of new evidence.",
              "Phép chiếu làm đổi đầu vào, không đổi định nghĩa bằng chứng mới.",
            ),
          ),
          one(
            t(
              "Use the baseline as fallback. What is full-policy accuracy?",
              "Dùng mô hình mốc làm dự phòng. Accuracy toàn quy tắc là bao nhiêu?",
            ),
            s(a + b + 3 + "%"),
            s(a + 3 + "%"),
            s(a + b + "%"),
            t(
              "Add the candidate's correct count on scored rows to the baseline's correct count on uncovered rows, over 100.",
              "Cộng số đúng của mô hình mới ở dòng có điểm với số đúng của mốc ở dòng chưa có điểm, trên đủ 100.",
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
      const a = pick(n, [2, 3, 4, 5, 6]),
        b = pick(Math.floor(n / 5), [3, 4, 5, 6, 7]);
      return {
        context: t(
          "A planning team measures differences from a target on standardized demand and travel time. Two cases are below. Policy L treats differences linearly by Manhattan distance; policy W adds squared gaps and doubles the travel-time contribution.",
          "Nhóm điều phối đo lệch so với điểm tham chiếu trên nhu cầu và thời gian đã chuẩn hóa. Bảng có hai ca. Quy tắc L dùng khoảng cách Manhattan; quy tắc W cộng bình phương độ lệch và nhân đôi đóng góp thời gian.",
        ),
        evidence: table(
          [
            t("Case", "Ca"),
            t("Demand gap", "Lệch nhu cầu"),
            t("Travel gap", "Lệch thời gian"),
          ],
          [
            [s("A"), s(a), s(a)],
            [s("B"), s(b), s(0)],
          ],
        ),
        items: [
          one(
            t(
              "What is A's Manhattan distance?",
              "Khoảng cách Manhattan của A là bao nhiêu?",
            ),
            s(2 * a),
            s(2 * a + 1),
            s(a),
            t(
              "City-block distance adds absolute coordinate gaps.",
              "Manhattan cộng độ lệch tuyệt đối theo từng trục.",
            ),
          ),
          two(
            t(
              "For a k-means exercise on the original features, which two choices are appropriate?",
              "Với bài k-means trên biến gốc, hai cách nào phù hợp?",
            ),
            t(
              "Assign a record using distance to each proposed center.",
              "Gán bản ghi bằng khoảng cách đến từng tâm đề xuất.",
            ),
            t(
              "Update a center from its members' feature values, not from their labels.",
              "Cập nhật tâm từ giá trị biến của các thành viên, không dùng nhãn.",
            ),
            t(
              "A row becomes a center solely because its travel gap is zero.",
              "Dòng trở thành tâm chỉ vì lệch thời gian bằng 0.",
            ),
            t(
              "A cluster always carries a verified workload class.",
              "Cụm luôn có lớp tải đã xác nhận.",
            ),
            t(
              "Assignment and center updates apply to the feature geometry.",
              "Gán nhóm và cập nhật tâm dựa trên hình học của biến.",
            ),
          ),
          two(
            t(
              "Which two facts are needed to interpret a hierarchy built for all districts?",
              "Hai thông tin nào cần để diễn giải cây của tất cả khu vực?",
            ),
            t(
              "Distances between districts, not just distance to this target.",
              "Khoảng cách giữa các khu vực, không chỉ cách điểm tham chiếu.",
            ),
            t(
              "The linkage rule and height at which you cut the tree.",
              "Quy tắc liên kết và độ cao cắt cây.",
            ),
            t(
              "Only the name of the district with coordinate zero.",
              "Chỉ tên khu vực có tọa độ 0.",
            ),
            t(
              "An assumption that merge height is a probability.",
              "Giả định độ cao gộp là xác suất.",
            ),
            t(
              "A hierarchical partition uses cross-record distances and a specified cut.",
              "Chia nhóm phân cấp dùng khoảng cách giữa bản ghi và độ cao cắt rõ ràng.",
            ),
          ),
          one(
            t(
              "Under policy W, which squared distances follow from the table?",
              "Theo W, bình phương khoảng cách nào tính đúng từ bảng?",
            ),
            s("A: " + 3 * a * a + "; B: " + b * b),
            s("A: " + 2 * a * a + "; B: " + b * b),
            s("A: " + 3 * a * a + "; B: " + 2 * b * b),
            t(
              "Only the squared travel-time gap is doubled; B has no travel-time gap.",
              "Chỉ nhân đôi bình phương lệch thời gian; B không lệch thời gian.",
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
      const a = pick(n, [14, 15, 16, 17, 18]),
        b = pick(Math.floor(n / 5), [6, 7, 8, 9, 10]);
      return {
        context: t(
          "A forecasting group freezes the method and evaluates it on the same future cohort. For three training sizes, training and validation MAE are measured in minutes. The most recent calendar period remains unopened.",
          "Nhóm dự báo giữ nguyên phương pháp và đánh giá trên cùng nhóm kỳ sau. Với ba cỡ mẫu huấn luyện, MAE học và xác thực đều tính theo phút. Chưa mở kỳ mới nhất.",
        ),
        evidence: chart(
          "lines",
          t(
            "Error at matched validation dates",
            "Sai số trên cùng kỳ xác thực",
          ),
          t("Training cases", "Ca huấn luyện"),
          t("MAE (minutes)", "MAE (phút)"),
          [s(100), s(200), s(300)],
          [
            [t("Training", "Huấn luyện"), [2, 3, 4]],
            [t("Validation", "Xác thực"), [a, b + 2, b]],
          ],
        ),
        items: [
          one(
            t(
              "Which tested training size has the smallest validation MAE?",
              "Cỡ mẫu nào có MAE xác thực thấp nhất?",
            ),
            s(300),
            s(100),
            s(200),
            t(
              "Read the validation line, not the training line.",
              "Đọc đường xác thực, không đọc đường huấn luyện.",
            ),
          ),
          two(
            t(
              "Which two conditions make a check on the newest period independent?",
              "Hai điều kiện nào giữ phép kiểm tra kỳ mới nhất độc lập?",
            ),
            t(
              "Freeze preprocessing and the model before opening it.",
              "Chốt tiền xử lý và mô hình trước khi mở.",
            ),
            t(
              "Use only inputs available at each historical scoring time.",
              "Chỉ dùng đầu vào đã có tại từng mốc dự báo trong quá khứ.",
            ),
            t(
              "Select the best sample size using the newest test errors.",
              "Chọn cỡ mẫu dựa trên lỗi tập kiểm định mới nhất.",
            ),
            t(
              "Refit normalization on all periods before measuring further performance.",
              "Học lại chuẩn hóa trên mọi kỳ rồi đo chất lượng tiếp.",
            ),
            t(
              "The future test measures a choice rather than making that choice.",
              "Tập kiểm định tương lai đo một lựa chọn chứ không dùng để chọn.",
            ),
          ),
          two(
            t(
              "Which two readings of this chart are supported?",
              "Hai nhận định nào đọc đúng hình?",
            ),
            t(
              "The train–validation gap narrows over the three sizes.",
              "Chênh học–xác thực thu hẹp qua ba cỡ mẫu.",
            ),
            t(
              "This chart does not isolate the effect of changing a regularization parameter.",
              "Hình không tách được tác động của việc đổi mức điều chuẩn.",
            ),
            t(
              "Validation MAE increases as more data are used.",
              "MAE xác thực tăng khi thêm dữ liệu.",
            ),
            t(
              "The chart proves each new observation causes the same reduction in error.",
              "Hình chứng minh mỗi quan sát thêm đều làm lỗi giảm bằng nhau.",
            ),
            t(
              "The variable changed is training size, not model penalty.",
              "Thứ thay đổi là cỡ mẫu huấn luyện, không phải mức phạt mô hình.",
            ),
          ),
          one(
            t(
              "What was the extra validation improvement from 200 to 300 cases?",
              "Từ 200 lên 300 ca, xác thực cải thiện thêm bao nhiêu?",
            ),
            t(
              "2 minutes on this cohort; the next increment is not guaranteed.",
              "2 phút trên nhóm này; không bảo đảm đoạn sau cũng cải thiện.",
            ),
            t(
              "Exactly 1 minute, matching the training change.",
              "Đúng 1 phút, bằng mức đổi của đường học.",
            ),
            t(
              "Zero; the validation result does not move after 200.",
              "Bằng 0; sau 200 kết quả xác thực không đổi.",
            ),
            t(
              "Subtract the two validation MAEs on the same cohort.",
              "Lấy hiệu hai MAE xác thực trên cùng nhóm.",
            ),
          ),
        ],
      };
    },
  },
  {
    key: "evaluation",
    lessons: ["matrix", "regression", "comparison", "threshold"],
    build(n) {
      const tp = pick(n, [23, 24, 25, 26, 27]),
        fp = pick(Math.floor(n / 5), [8, 9, 10, 11, 12]);
      const positives = 40,
        capacity = tp + fp + 2;
      return {
        context: t(
          `On the same 120 validation cases, there are 40 actual positives. A team can review at most ${capacity} alerts. One false alert costs one unit and one missed positive costs four. The chart shows two proposed rules.`,
          `Trên cùng 120 ca xác thực có 40 ca dương thật. Nhóm xử lý tối đa ${capacity} cảnh báo. Cảnh báo nhầm tốn một đơn vị và bỏ sót ca dương tốn bốn. Hình trình bày hai quy tắc.`,
        ),
        evidence: chart(
          "bars",
          t(
            "Detected cases and workload by rule",
            "Ca phát hiện và tải theo quy tắc",
          ),
          t("Rule", "Quy tắc"),
          t("Cases", "Số ca"),
          [s("A"), s("B")],
          [
            [t("True alerts", "Cảnh báo đúng"), [tp, tp + 4]],
            [t("False alerts", "Cảnh báo nhầm"), [fp, fp + 3]],
            [t("Missed", "Bỏ sót"), [positives - tp, positives - tp - 4]],
          ],
        ),
        items: [
          one(
            t("Which fraction is A's recall?", "Phân số nào là recall của A?"),
            s(tp + "/40"),
            s(tp + "/" + (tp + fp)),
            s(tp + "/120"),
            t(
              "Recall conditions on actual positives.",
              "Recall xét trong số ca thực tế dương.",
            ),
          ),
          two(
            t(
              "In a separate forecast audit, patient waiting times are predicted in minutes. Which two statements would be valid if errors include a few large underpredictions?",
              "Trong kiểm tra dự báo thời gian chờ theo phút, một số ca bị dự báo thấp nhiều. Hai nhận định nào đúng?",
            ),
            t(
              "They produce large positive residuals if residual means observed minus predicted.",
              "Chúng tạo phần dư dương lớn nếu tính quan sát trừ dự báo.",
            ),
            t(
              "They have more influence on squared error than on absolute error as the misses grow.",
              "Khi sai lệch tăng, chúng ảnh hưởng mạnh hơn đến bình phương lỗi so với trị tuyệt đối.",
            ),
            t(
              "They must cancel every positive error.",
              "Chúng chắc chắn triệt tiêu mọi lỗi dương.",
            ),
            t(
              "Confusion matrix recall measures the average error in minutes.",
              "Recall của ma trận đo sai số trung bình theo phút.",
            ),
            t(
              "Direction comes from the sign; magnitude depends on the loss used.",
              "Chiều sai đến từ dấu; độ lớn phụ thuộc hàm mất mát.",
            ),
          ),
          two(
            t(
              "What do the results show on the same cohort? Choose two.",
              "Kết quả cho thấy gì trên cùng tập? Chọn hai.",
            ),
            t(
              "B detects four more positives than A.",
              "B phát hiện nhiều hơn A bốn ca dương.",
            ),
            t(
              "B costs 13 units less in the displayed error-cost model.",
              "B tốn ít hơn 13 đơn vị theo cách tính chi phí lỗi đã nêu.",
            ),
            t(
              "B uses fewer review slots than A.",
              "B dùng ít lượt rà soát hơn A.",
            ),
            t("B misses the same number as A.", "B bỏ sót cùng số ca với A."),
            t(
              "Missing four fewer saves sixteen; three extra false alerts cost three.",
              "Giảm bốn lượt bỏ sót tiết kiệm 16; thêm ba báo nhầm tốn 3.",
            ),
          ),
          one(
            t(
              "Which rule is eligible for independent testing under the stated review limit?",
              "Theo giới hạn rà soát, quy tắc nào đủ điều kiện đem kiểm định độc lập?",
            ),
            t(
              "A only; B lowers calculated cost but requires seven more slots than A.",
              "Chỉ A; B giảm chi phí tính được nhưng cần nhiều hơn A bảy lượt.",
            ),
            t(
              "B only because lower cost overrides the limit.",
              "Chỉ B vì chi phí thấp hơn quan trọng hơn giới hạn.",
            ),
            t(
              "Both because misses are not counted as alerts.",
              "Cả hai vì ca bỏ sót không tính là cảnh báo.",
            ),
            t(
              "Count true and false alerts in the workload and check it before minimizing cost.",
              "Cộng cảnh báo đúng và nhầm để ra tải, rồi kiểm tra giới hạn trước khi tối ưu chi phí.",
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
      const observed = pick(n, [50, 55, 60, 65, 70]),
        done = pick(Math.floor(n / 5), [16, 18, 20, 22, 24]);
      return {
        context: t(
          "An approved checkout report uses a register of 100 eligible visits per channel. Export V1 was retrieved after a partial delivery; V2 may add records. The count shown is completed visits after stable-ID reconciliation, not raw event rows.",
          "Báo cáo thanh toán đã được phép dùng danh sách 100 lượt đủ điều kiện mỗi kênh. V1 tải khi còn thiếu dữ liệu, V2 có thể bổ sung. Số trong bảng là lượt hoàn tất sau đối chiếu mã ổn định, không phải dòng sự kiện thô.",
        ),
        evidence: table(
          [
            t("Channel", "Kênh"),
            t("Observed visits", "Lượt quan sát"),
            t("Verified completions", "Hoàn tất đã xác minh"),
          ],
          [
            [s("Web"), s(100), s(28)],
            [s("App"), s(observed), s(done)],
          ],
        ),
        items: [
          one(
            t(
              "How many App visits still have unknown outcomes?",
              "Còn bao nhiêu lượt App chưa biết kết quả?",
            ),
            s(100 - observed),
            s(100),
            s(100 - done),
            t(
              "Subtract observed visits from the eligible register, not completions.",
              "Lấy tổng đủ điều kiện trừ lượt quan sát, không trừ số hoàn tất.",
            ),
          ),
          two(
            t(
              "Which fields are sufficient for a channel-level coverage comparison?",
              "Những thông tin nào đủ để so độ bao phủ theo kênh?",
            ),
            t(
              "Verified eligible and observed counts by channel.",
              "Số đủ điều kiện và số đã quan sát được xác minh theo kênh.",
            ),
            t(
              "A consistent time window and coverage definition for both channels.",
              "Cùng kỳ và cùng định nghĩa độ bao phủ cho cả hai kênh.",
            ),
            t(
              "Full customer names to recompute the denominator.",
              "Họ tên đầy đủ khách hàng để tính lại mẫu số.",
            ),
            t(
              "Message transcripts of all visits.",
              "Bản ghi tin nhắn của mọi lượt truy cập.",
            ),
            t(
              "Aggregate coverage does not require personal identifiers.",
              "Độ bao phủ tổng hợp không cần thông tin định danh.",
            ),
          ),
          two(
            t(
              "What should be checked before combining V1 and V2?",
              "Trước khi ghép V1 và V2 cần kiểm tra gì?",
            ),
            t(
              "Retain source versions and compare overlapping keys.",
              "Giữ phiên bản nguồn và đối chiếu các khóa trùng.",
            ),
            t(
              "Verify the same channel definition and do not count retries as new visits.",
              "Xác nhận định nghĩa kênh giống nhau và không đếm lần gửi lại thành lượt mới.",
            ),
            t(
              "Add both row counts regardless of overlap.",
              "Cộng số dòng hai bản bất kể trùng.",
            ),
            t(
              "Assume all visits missing from V1 failed.",
              "Giả định mọi lượt thiếu trong V1 đều không hoàn tất.",
            ),
            t(
              "Provenance and the observation unit must survive the merge.",
              "Phải giữ nguồn gốc và đơn vị quan sát khi ghép.",
            ),
          ),
          one(
            t(
              "Which interval bounds the full App completion rate without filling missing outcomes?",
              "Khoảng nào giới hạn tỷ lệ hoàn tất toàn App mà không điền kết quả thiếu?",
            ),
            t(
              `${done}% to ${done + 100 - observed}%`,
              `${done}% đến ${done + 100 - observed}%`,
            ),
            t(
              `0% to ${done + 100 - observed}%`,
              `0% đến ${done + 100 - observed}%`,
            ),
            t(
              "Exactly the observed rate with no interval.",
              "Bằng đúng tỷ lệ quan sát, không có khoảng.",
            ),
            t(
              "Use zero completions among missing outcomes for the lower bound and all completing for the upper bound.",
              "Cận dưới giả định không lượt thiếu nào hoàn tất; cận trên giả định tất cả hoàn tất.",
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
      const mixed = pick(n, [20, 25, 30, 35, 40]),
        old = pick(Math.floor(n / 5), [79, 81, 83, 85, 87]);
      const good = Math.floor(0.7 * mixed),
        newGood = good - 4;
      return {
        context: t(
          "The first message is the only input at routing time. A candidate adds adjacent token pairs to a word baseline. The chart gives correct routing counts on the same 100 Vietnamese and " +
            mixed +
            " mixed-language held-out tickets. The minimum acceptable rate is 65% in each group.",
          "Chỉ tin đầu được dùng lúc phân luồng. Phương án mới thêm cặp liền nhau vào mốc dùng đơn vị riêng lẻ. Hình cho số ca đúng trên cùng tập giữ lại gồm 100 phiếu tiếng Việt và " +
            mixed +
            " phiếu pha ngôn ngữ. Mức tối thiểu mỗi nhóm là 65%.",
        ),
        evidence: chart(
          "bars",
          t(
            "Correct routes by language group",
            "Số phân luồng đúng theo ngôn ngữ",
          ),
          t("Group", "Nhóm"),
          t("Correct tickets", "Số phiếu đúng"),
          [t("Vietnamese", "Tiếng Việt"), t("Mixed", "Pha ngôn ngữ")],
          [
            [t("Baseline", "Mốc"), [old, good]],
            [t("Candidate", "Mới"), [old + 5, newGood]],
          ],
        ),
        items: [
          one(
            t(
              "How many mixed-language tickets does the candidate route correctly?",
              "Phương án mới phân đúng bao nhiêu phiếu pha ngôn ngữ?",
            ),
            s(newGood),
            s(good),
            s(mixed),
            t(
              "Read the candidate series for the mixed-language group, not the denominator.",
              "Đọc chuỗi phương án mới trong nhóm pha ngôn ngữ, không lấy mẫu số.",
            ),
          ),
          two(
            t(
              "What should be checked in error review for “chưa nhận tiền” and “đã nhận tiền”?",
              "Khi rà lỗi cho «chưa nhận tiền» và «đã nhận tiền», cần kiểm tra gì?",
            ),
            t(
              "Whether preprocessing preserved the distinction between chưa and đã.",
              "Tiền xử lý còn giữ khác biệt giữa «chưa» và «đã» không.",
            ),
            t(
              "Whether the first-message label is defensible without information that arrived later.",
              "Nhãn theo tin đầu có hợp lý nếu chưa biết thông tin đến sau không.",
            ),
            t(
              "Whether deleting both markers makes the original meanings identical.",
              "Xóa cả hai dấu hiệu có làm hai tin gốc cùng nghĩa không.",
            ),
            t(
              "Whether using the final agent response as input hides the errors.",
              "Dùng phản hồi cuối của nhân viên làm đầu vào có che lỗi không.",
            ),
            t(
              "The representation and labeling boundary can each affect routing; future messages are not predictors.",
              "Cách biểu diễn và ranh giới gán nhãn đều có thể ảnh hưởng; tin kỳ sau không làm biến dự báo.",
            ),
          ),
          two(
            t(
              "Which quantities can change independently for a later query after TF–IDF has been fitted?",
              "Sau khi học TF–IDF, những đại lượng nào có thể đổi khi nhận truy vấn mới?",
            ),
            t(
              "The term count inside the later query.",
              "Số lần từ xuất hiện trong truy vấn mới.",
            ),
            t(
              "Its calculated weight under the same fitted IDF.",
              "Trọng số tính ra khi dùng cùng IDF đã học.",
            ),
            t(
              "The number of training documents containing the term, just because it occurs in the query.",
              "Số tài liệu huấn luyện chứa từ chỉ vì từ đó có trong truy vấn.",
            ),
            t(
              "The training vocabulary should gain the new query term automatically.",
              "Từ vựng huấn luyện tự thêm từ mới theo truy vấn.",
            ),
            t(
              "Local TF can change with the query; trained vocabulary and DF remain frozen.",
              "TF cục bộ có thể đổi theo truy vấn; từ vựng và DF đã học giữ nguyên.",
            ),
          ),
          one(
            t(
              "Does the candidate meet the group floor despite its overall change?",
              "Phương án mới có đạt mức sàn theo nhóm dù điểm chung thay đổi không?",
            ),
            t(
              "No: it improves the pooled correct count but falls below 65% for mixed-language tickets.",
              "Không: số đúng gộp tăng nhưng nhóm pha ngôn ngữ dưới 65%.",
            ),
            t(
              "Yes: one additional correct route overall is sufficient for the group rule.",
              "Có: đúng thêm một phiếu toàn bộ đủ để đạt quy tắc theo nhóm.",
            ),
            t(
              "The group floor cannot be checked because the chart lacks population counts.",
              "Không kiểm tra được mức sàn vì không có số lượng theo nhóm.",
            ),
            t(
              "The total improves by five minus four, but the mixed-language result must be divided by that group's size and checked separately.",
              "Tổng cải thiện năm trừ bốn, nhưng phải chia số đúng của nhóm pha cho cỡ nhóm đó rồi kiểm tra riêng.",
            ),
          ),
        ],
      };
    },
  },
];
