import { p, vn, type CompositeCases } from "./data-mining-composite-types";

export const miningCompositeModels = {
  features: [
    (n) => ({
      input: p(
        `Over ${24 + n} training rows, one column is exactly another column divided by 1,000. The source definitions confirm both measure the same amount.`,
        `Trên ${24 + n} dòng huấn luyện, một cột đúng bằng cột kia chia 1.000. Mô tả nguồn xác nhận cả hai cùng đo một số tiền.`,
      ),
      result: p(
        "Keep one of the two redundant amount columns.",
        "Giữ một trong hai cột số tiền trùng thông tin.",
      ),
      check: p(
        "Record the unit of the retained amount and confirm the conversion in training.",
        "Ghi đơn vị của cột giữ lại và xác nhận phép đổi trên tập huấn luyện.",
      ),
      errors: [
        p(
          "The two columns add independent information because the units differ.",
          "Hai cột cung cấp thông tin độc lập vì khác đơn vị.",
        ),
        p(
          "Use test labels to decide which unit measures more causal effect.",
          "Dùng nhãn kiểm tra để chọn đơn vị có tác động nhân quả lớn hơn.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Two standardized predictors have correlation ${(n + 2) / 10}. The first principal component is the sum direction divided by √2.`,
        `Hai biến đã chuẩn hóa tương quan 0,${n + 2}. Thành phần chính thứ nhất là hướng tổng chia căn 2.`,
      ),
      result: p(
        `Its share of total standardized variance is ${60 + 5 * n}%.`,
        `Nó giữ ${60 + 5 * n}% tổng phương sai đã chuẩn hóa.`,
      ),
      check: p(
        "The variance share alone does not measure prediction accuracy.",
        "Tỷ lệ phương sai không tự đo độ chính xác dự báo.",
      ),
      errors: [
        p(
          `Its share of variance is ${20 + 10 * n}%, the same as the correlation.`,
          `Nó giữ ${20 + 10 * n}% phương sai, bằng hệ số tương quan.`,
        ),
        p(
          "Fit the rotation from the final test whenever the training variables were centered.",
          "Tính hướng chiếu trên tập kiểm tra cuối nếu các biến huấn luyện đã được trừ trung bình.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `A feature lowers error cost from ${80 + n} to ${60 + n} thousand VND on the same development cases. It costs 25 thousand VND per measured cohort and is available at decision time.`,
        `Trên cùng tập phát triển, biến mới giảm chi phí sai từ ${80 + n} xuống ${60 + n} nghìn đồng. Phí là 25 nghìn đồng cho nhóm đang đo và biến đã có lúc quyết định.`,
      ),
      result: p(
        "After the fee, net savings are −5 thousand VND.",
        "Sau khi trừ phí, tiết kiệm ròng là −5 nghìn đồng.",
      ),
      check: p(
        "The break-even fee is 20 thousand VND for this cohort.",
        "Mức phí hòa vốn trên nhóm này là 20 nghìn đồng.",
      ),
      errors: [
        p(
          "Buy the feature because benefit before fees is 25.",
          "Mua biến vì lợi ích trước phí là 25 nghìn đồng.",
        ),
        p(
          "Compare a fee per cohort with error cost per case without conversion.",
          "So trực tiếp phí theo nhóm với chi phí sai theo hồ sơ mà không quy đổi.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `An analyst fits ${4 + n} candidate feature subsets. Some use predictors available after the decision. A final test cohort has not yet been opened.`,
        `Người phân tích thử ${4 + n} bộ biến. Một số bộ dùng thông tin đến sau lúc quyết định. Tập kiểm tra cuối chưa mở.`,
      ),
      result: p(
        "Reject late predictors before comparing the remaining subsets.",
        "Loại biến đến muộn trước khi so các bộ còn lại.",
      ),
      check: p(
        "Choose the subset on development splits and keep the final test untouched.",
        "Chọn bộ biến trên tập phát triển, giữ nguyên tập kiểm tra cuối.",
      ),
      errors: [
        p(
          "Keep any late predictor whenever validation accuracy improves.",
          "Giữ mọi biến đến muộn nếu độ chính xác kiểm định tăng.",
        ),
        p(
          "Select the subset that scores best on the final test and use the same score as independent evidence.",
          "Chọn bộ điểm cao nhất trên tập kiểm tra cuối rồi dùng chính điểm đó làm bằng chứng độc lập.",
        ),
      ],
    }),
  ],
  similarity: [
    (n) => ({
      input: p(
        `A center is at (0,0). The points are A=(${3 * (n + 1)},${4 * (n + 1)}) and B=(${6 * (n + 1)},0). Which is closer under Manhattan distance, and which under Euclidean distance?`,
        `Tâm ở (0; 0), điểm A=(${3 * (n + 1)}; ${4 * (n + 1)}) và B=(${6 * (n + 1)}; 0). Điểm nào gần tâm hơn nếu tính theo Manhattan? Nếu tính theo Euclid thì sao?`,
      ),
      result: p(
        "Euclidean selects A; Manhattan selects B.",
        "Euclid chọn A; Manhattan chọn B.",
      ),
      check: p(
        `The Euclidean distances to A and B are ${5 * (n + 1)} and ${6 * (n + 1)}, respectively.`,
        `Khoảng cách Euclid từ tâm đến A và B lần lượt là ${5 * (n + 1)} và ${6 * (n + 1)}.`,
      ),
      errors: [
        p(
          `Manhattan also selects A because its distance is ${5 * (n + 1)}.`,
          `Tính theo Manhattan thì A cũng gần hơn vì khoảng cách bằng ${5 * (n + 1)}.`,
        ),
        p(
          "Changing the distance definition cannot change the nearest point.",
          "Đổi công thức khoảng cách không thể đổi điểm gần nhất.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Five neighbors have ordered labels 0, 1, 1, 0, 1. The smallest distance is ${n + 1}, with no tied distances. Use equal votes.`,
        `Năm láng giềng gần theo thứ tự có nhãn 0, 1, 1, 0, 1. Khoảng cách nhỏ nhất là ${n + 1}, không có khoảng cách hòa. Mỗi phiếu có trọng số bằng nhau.`,
      ),
      result: p(
        "For k=1, predict 0; for k=3, predict 1.",
        "Với k=1 dự báo 0; với k=3 dự báo 1.",
      ),
      check: p(
        "The first three labels contain two votes for class 1.",
        "Ba nhãn đầu có hai phiếu cho lớp 1.",
      ),
      errors: [
        p(
          "For k=3 the vote still uses only the closest row.",
          "Với k=3 vẫn chỉ lấy phiếu dòng gần nhất.",
        ),
        p(
          "Choose k from whichever prediction looks preferable for this one new case.",
          "Chọn k dựa vào nhãn nào trông hợp ý hơn ở đúng hồ sơ mới này.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `One cluster contains exactly two points: (${n + 2},1) and (${n + 4},5). Recompute its k-means center.`,
        `Một cụm có đúng hai điểm: (${n + 2};1) và (${n + 4};5). Tính lại tâm k-means.`,
      ),
      result: p(`The new center is (${n + 3},3).`, `Tâm mới là (${n + 3};3).`),
      check: p(
        "A midpoint center need not be one of the observed rows.",
        "Tâm ở giữa không bắt buộc là một dòng quan sát có sẵn.",
      ),
      errors: [
        p(
          "Use the sum of both coordinates as the center.",
          "Dùng tổng các tọa độ làm tâm.",
        ),
        p(
          "Keep the point with the larger second coordinate instead of taking a mean.",
          "Giữ điểm có tọa độ thứ hai cao hơn, không lấy trung bình.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Between two clusters, the smallest pairwise distance is ${n + 1} and the largest is ${n + 8}. A cut is set at distance ${n + 4}.`,
        `Giữa hai cụm, khoảng cách từng cặp nhỏ nhất là ${n + 1}, lớn nhất ${n + 8}. Cắt cây ở mức ${n + 4}.`,
      ),
      result: p(
        "Single linkage merges the two clusters by the cut; complete linkage does not.",
        "Liên kết đơn đã gộp hai cụm ở mức cắt; liên kết đầy đủ chưa gộp.",
      ),
      check: p(
        "Check the minimum cross-cluster distance for single linkage and the maximum for complete.",
        "Liên kết đơn dùng khoảng cách nhỏ nhất giữa hai cụm; liên kết đầy đủ dùng lớn nhất.",
      ),
      errors: [
        p(
          "Complete linkage uses the smallest cross-cluster distance.",
          "Liên kết đầy đủ dùng khoảng cách nhỏ nhất giữa hai cụm.",
        ),
        p(
          "Both must merge by the cut because at least one pair is close.",
          "Cả hai phải gộp ở mức cắt vì có ít nhất một cặp ở gần.",
        ),
      ],
    }),
  ],
  generalization: [
    (n) => ({
      input: p(
        `The deep model has training and validation error rates ${3 + n}% and ${22 + n}%. The shallow model gets ${8 + n}% and ${13 + n}% on the same split.`,
        `Mô hình sâu sai ${3 + n}% khi học và ${22 + n}% khi kiểm định. Mô hình nông sai ${8 + n}% và ${13 + n}% trên cùng cách chia.`,
      ),
      result: p(
        "The shallow model has nine percentage points less validation error.",
        "Mô hình nông có sai số kiểm định thấp hơn chín điểm phần trăm.",
      ),
      check: p(
        "The deep model has a larger training-to-validation gap: 19 points versus five.",
        "Chênh lệch từ tập học đến kiểm định của mô hình sâu lớn hơn: 19 điểm so với năm.",
      ),
      errors: [
        p(
          "The deep model wins on validation because it fits the training data better.",
          "Cây sâu thắng kiểm định vì khớp tập huấn luyện tốt hơn.",
        ),
        p(
          "The same validation difference is guaranteed on every new dataset.",
          "Chênh lệch kiểm định này chắc chắn giữ nguyên trên mọi tập mới.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Training size rises from ${50 + 10 * n} to ${100 + 10 * n} rows without changing the model settings. Validation loss falls from 12 to 9 minutes.`,
        `Tập huấn luyện tăng từ ${50 + 10 * n} lên ${100 + 10 * n} dòng, giữ nguyên cấu hình. Sai số kiểm định giảm từ 12 xuống 9 phút.`,
      ),
      result: p(
        "This is a point-to-point comparison on a learning curve.",
        "Đây là phép so hai điểm trên đường học theo cỡ mẫu.",
      ),
      check: p(
        "Repeat on comparable development splits before deciding to buy more data.",
        "Lặp lại trên các lần chia tập phát triển tương đương trước khi mua thêm dữ liệu.",
      ),
      errors: [
        p(
          "Call this evidence about changing tree depth.",
          "Coi đây là kết quả của việc đổi độ sâu cây.",
        ),
        p(
          "Report a three-minute reduction as guaranteed at all larger sample sizes.",
          "Báo chắc chắn giảm ba phút ở mọi cỡ mẫu lớn hơn.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `A tree requires either one or ${8 + n} rows per leaf. With the higher minimum its training loss rises but validation loss falls from 18 to 13.`,
        `Cây yêu cầu mỗi lá có ít nhất một hoặc ${8 + n} dòng. Tăng mức tối thiểu làm sai số huấn luyện tăng nhưng kiểm định giảm từ 18 xuống 13.`,
      ),
      result: p(
        "The higher leaf minimum is the stronger complexity constraint.",
        "Mức tối thiểu ở lá cao hơn là ràng buộc độ phức tạp mạnh hơn.",
      ),
      check: p(
        "The validation improvement is five loss units on this split.",
        "Sai số kiểm định giảm năm đơn vị trên lần chia này.",
      ),
      errors: [
        p(
          "The more constrained model cannot improve because training loss rose.",
          "Mô hình ràng buộc hơn không thể tốt lên vì sai số huấn luyện tăng.",
        ),
        p(
          "Use validation data to train the final leaf rule before scoring the same validation rows.",
          "Dùng dữ liệu kiểm định để học quy tắc lá rồi chấm lại chính các dòng đó.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `A January-to-May file contains repeated account records. In month ${n + 6}, the intended rollout scores accounts that have never appeared in training.`,
        `Tệp tháng 1–5 có nhiều dòng lặp theo tài khoản. Khi dùng ở tháng ${n + 6}, nhóm muốn chấm tài khoản chưa từng có trong tập học.`,
      ),
      result: p(
        "The evaluation should hold out later accounts as groups.",
        "Khi đánh giá phải giữ riêng nhóm tài khoản ở kỳ sau.",
      ),
      check: p(
        "Check that no evaluation account appears in training and that test outcomes are mature.",
        "Kiểm tra tài khoản đánh giá không có trong tập huấn luyện và kết quả đã đủ thời gian theo dõi.",
      ),
      errors: [
        p(
          "Randomly split independent rows even when the same account appears in both sets.",
          "Chia ngẫu nhiên từng dòng dù cùng tài khoản có mặt ở hai tập.",
        ),
        p(
          "Include later outcomes in the input to check how well the model finds them.",
          "Đưa kết quả kỳ sau vào đầu vào để kiểm tra mô hình phát hiện tốt không.",
        ),
      ],
    }),
  ],
  evaluation: [
    (n) => ({
      input: p(
        `There are ${30 + n} evaluated orders and 10 actually return. The rule flags eight orders and catches six returns.`,
        `Có ${30 + n} đơn đánh giá, 10 đơn thực tế trả. Quy tắc báo tám đơn và phát hiện sáu đơn trả.`,
      ),
      result: p(
        "Precision is 6/8; recall is 6/10.",
        "Precision là 6/8; recall là 6/10.",
      ),
      check: p(
        "The matrix contains two false alerts and four missed returns.",
        "Ma trận có hai cảnh báo nhầm và bốn đơn trả bị bỏ sót.",
      ),
      errors: [
        p(
          "Recall equals 8/10 because all eight alerts were reviewed.",
          "Recall bằng 8/10 vì đã xem cả tám cảnh báo.",
        ),
        p(
          "There are four false alerts and two missed returns.",
          "Có bốn cảnh báo nhầm và hai đơn trả bị bỏ sót.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Rule A sends ${14 + n} alerts and detects eight returns. Rule B sends 11 and detects six. Capacity is 12, and the goal is to find at least five returns.`,
        `Quy tắc A gửi ${14 + n} cảnh báo và tìm tám đơn trả. B gửi 11 và tìm sáu. Giới hạn là 12, mục tiêu tìm ít nhất năm đơn trả.`,
      ),
      result: p(
        "Only B meets both the workload and detection requirements.",
        "Chỉ B đạt cả giới hạn xử lý lẫn mục tiêu phát hiện.",
      ),
      check: p(
        "Count every alert against capacity, including false positives.",
        "Tính tất cả cảnh báo vào giới hạn, kể cả báo nhầm.",
      ),
      errors: [
        p(
          "A qualifies because only alerts that are true positives use capacity.",
          "A đạt vì chỉ cảnh báo đúng mới tốn lượt.",
        ),
        p(
          "B fails because six detected returns is below the target of five.",
          "B không đạt vì sáu đơn trả tìm được thấp hơn mục tiêu năm.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Observed minus predicted delivery times are −${3 * (n + 1)}, 0 and +${3 * (n + 1)} minutes.`,
        `Thời gian giao thực tế trừ dự báo lần lượt là −${3 * (n + 1)}, 0 và +${3 * (n + 1)} phút.`,
      ),
      result: p(
        `Signed mean error is zero and MAE equals ${2 * (n + 1)} minutes.`,
        `Trung bình có dấu là 0 và MAE bằng ${2 * (n + 1)} phút.`,
      ),
      check: p(
        "Opposite signs cancel in the signed mean, but not in absolute errors.",
        "Hai dấu đối nhau triệt tiêu khi lấy trung bình có dấu, không triệt tiêu trong sai số tuyệt đối.",
      ),
      errors: [
        p(
          "Zero mean signed error means all estimates were exact.",
          "Trung bình có dấu bằng 0 nghĩa là mọi dự báo chính xác.",
        ),
        p(
          "MAE is expressed in square minutes.",
          "MAE tính bằng phút bình phương.",
        ),
      ],
    }),
    (n) => ({
      input: p(
        `Model A achieves MAE ${4 + n} minutes on busy-holiday orders. Model B attains ${5 + n} on a normal week, using the same outcome definition.`,
        `Mô hình A có MAE ${4 + n} phút với đơn dịp lễ đông khách. B có MAE ${5 + n} ở tuần thường và dùng cùng định nghĩa kết quả.`,
      ),
      result: p(
        "These reports do not establish which model is better on the same cohort.",
        "Hai báo cáo chưa xác định mô hình nào tốt hơn trên cùng nhóm.",
      ),
      check: p(
        "Run both using the same cases, data cutoff, outcome and metric.",
        "Chạy hai mô hình trên cùng hồ sơ, mốc dữ liệu, nhãn và chỉ số.",
      ),
      errors: [
        p(
          "A must be better by one minute on every order because its reported MAE is lower.",
          "A chắc chắn tốt hơn một phút với mọi đơn vì MAE báo cáo thấp hơn.",
        ),
        p(
          "Because both use minutes, the difference in observation periods is irrelevant.",
          "Vì cả hai dùng phút nên khác biệt kỳ quan sát không quan trọng.",
        ),
      ],
    }),
  ],
} satisfies CompositeCases;
