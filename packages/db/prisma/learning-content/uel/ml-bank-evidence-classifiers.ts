import { p } from "./module-kit";
import {
  exactly,
  shared as s,
  type EvidenceTopics,
} from "./ml-bank-evidence-types";

export const mlEvidenceClassifiers = {
  logistic: [
    (n) => ({
      context: p(
        `A one-unit increase multiplies odds by ${2 + n}. The original odds are 1.`,
        `Mỗi đơn vị tăng thêm làm odds nhân với ${2 + n}. Odds ban đầu bằng 1.`,
      ),
      ask: p(
        "What fraction gives the new probability?",
        "Phân số nào là xác suất mới?",
      ),
      answers: [s(`${2 + n}/${3 + n}`), s(`1/${3 + n}`), s(`1/${2 + n}`)],
    }),
    (n) => ({
      context: p(
        "A threshold is inclusive. The probabilities below are represented as integer percentages.",
        "Bằng ngưỡng vẫn gắn cờ. Các xác suất dưới đây là phần trăm viết bằng số nguyên.",
      ),
      code: `p = [${48 + n}, ${49 + n}, ${50 + n}, ${61 + n}]\nprint([i for i, value in enumerate(p) if value >= ${50 + n}])`,
      ask: exactly(),
      answers: [s("[2, 3]"), s("[3]"), s("[1, 2, 3]")],
    }),
    (n) => ({
      context: p(
        `A logistic fit separates all ${12 + n} training labels strictly. Multiplying all its coefficients by 10 does not change the sign of any training score.`,
        `Hồi quy logistic tách đúng cả ${12 + n} nhãn trong tập huấn luyện, không có điểm nào nằm trên ranh giới. Nhân toàn bộ hệ số với 10 không đổi dấu điểm nào.`,
      ),
      ask: p(
        "What may still change on training?",
        "Đại lượng nào vẫn có thể thay đổi trên tập huấn luyện?",
      ),
      answers: [
        p(
          "Log loss can decrease as correct labels receive more extreme probabilities.",
          "Mất mát log có thể giảm vì xác suất của nhãn đúng tiến gần 1.",
        ),
        p(
          "Log loss must stay fixed because it only counts the number of errors.",
          "Mất mát log phải giữ nguyên vì chỉ đếm số dự báo sai.",
        ),
        p(
          "Every predicted label must switch because its coefficient increased.",
          "Mọi nhãn dự báo đều đổi vì hệ số tăng.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `A lender's validation batch supports a fixed rule with ${4 + n} daily review slots. On test the frozen rule flags ${5 + n} cases, with lower measured cost than a higher threshold.`,
        `Trên tập xác thực, nhóm chốt quy tắc khi mỗi ngày rà được ${4 + n} hồ sơ. Trên tập kiểm tra, quy tắc đó gắn cờ ${5 + n} hồ sơ và có chi phí đo được thấp hơn phương án ngưỡng cao hơn.`,
      ),
      ask: p("What should the final report say?", "Báo cáo cuối cần nêu gì?"),
      answers: [
        p(
          "The frozen rule exceeds capacity; a revised rule needs separate selection and testing.",
          "Quy tắc đã chốt vượt giới hạn; nếu sửa, cần chọn và kiểm tra trên dữ liệu riêng.",
        ),
        p(
          "The frozen rule meets capacity because measured cost is lower.",
          "Quy tắc đáp ứng giới hạn vì chi phí thấp hơn.",
        ),
        p(
          "Select the other threshold using these final outcomes and label its test independent.",
          "Dùng các nhãn cuối để chọn ngưỡng khác rồi gọi đây là đánh giá độc lập.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        "The tracked false-alert cost is 1 and every missed event costs 4. A reviewer wants to catch a swapped cost in this program.",
        "Báo động nhầm tốn 1 đơn vị, còn bỏ sót tốn 4. Nhóm muốn phát hiện chỗ gán ngược chi phí trong mã.",
      ),
      code: `false_alerts, misses = ${n + 2}, ${n + 6}\nprint(4 * false_alerts + misses)`,
      ask: p(
        "Which expression fixes the calculation?",
        "Biểu thức nào sửa đúng phép tính?",
      ),
      answers: [
        s("false_alerts + 4 * misses"),
        s("4 * (false_alerts + misses)"),
        s("false_alerts + misses"),
      ],
    }),
    (n) => ({
      context: p(
        `A group of ${100 + n} held-out cases has almost identical predicted probabilities near 0.70; only about 30% exhibit the event. The model still ranks cases reasonably across the full test.`,
        `Một nhóm ${100 + n} hồ sơ kiểm tra đều có xác suất dự báo gần 0,70; thực tế chỉ khoảng 30% có sự kiện. Trên toàn tập kiểm tra, mô hình vẫn xếp hạng khá tốt.`,
      ),
      ask: p(
        "What should be investigated before using 0.70 as a probability?",
        "Cần kiểm tra gì trước khi diễn giải 0,70 là xác suất?",
      ),
      answers: [
        p(
          "Calibration in that band, because predicted probability exceeds observed frequency.",
          "Độ hiệu chỉnh trong khoảng này, vì xác suất dự báo cao hơn tần suất thực tế.",
        ),
        p(
          "How to prove calibration from ranking performance alone.",
          "Cách chứng minh xác suất sát thực tế chỉ từ kết quả xếp hạng.",
        ),
        p(
          "Whether 30% should be reported as 70% after applying a threshold.",
          "Có nên báo 30% thành 70% sau khi dùng một ngưỡng không.",
        ),
      ],
    }),
  ],
  neighbors: [
    (n) => ({
      context: p(
        "Candidates are written as (distance, case ID). The code uses the case ID to break any distance tie.",
        "Mỗi ứng viên có dạng (khoảng cách, mã hồ sơ). Nếu khoảng cách bằng nhau, mã hồ sơ quyết định thứ tự.",
      ),
      code: `pairs = [(${n + 1}, 'C'), (${n + 1}, 'A'), (${n + 2}, 'B')]\nprint([label for _, label in sorted(pairs)[:2]])`,
      ask: exactly(),
      answers: [s("['A', 'C']"), s("['C', 'A']"), s("['A', 'B']")],
    }),
    (n) => ({
      context: p(
        `The three nearest labels are 1, 1, 1. Distances are ${n + 7}, ${n + 8}, and ${n + 9}. The stated rule defers if any of the three distances exceeds ${n + 5}.`,
        `Ba láng giềng gần nhất đều có nhãn 1. Khoảng cách là ${n + 7}, ${n + 8} và ${n + 9}. Quy tắc chuyển sang kiểm tra tay nếu có bất kỳ khoảng cách nào vượt ${n + 5}.`,
      ),
      ask: p("What should the rule return?", "Quy tắc phải trả gì?"),
      answers: [
        p(
          "Defer; unanimity does not satisfy the distance limit.",
          "Chuyển sang kiểm tra; đồng thuận không thay thế điều kiện về khoảng cách.",
        ),
        p(
          "Label 1, because unanimity overrides the limit.",
          "Nhãn 1, vì đồng thuận có quyền bỏ qua giới hạn.",
        ),
        p(
          "Label 0, because a distant case is necessarily negative.",
          "Nhãn 0, vì điểm xa chắc chắn thuộc lớp âm.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        "One exact positive match and two nonexact negative neighbors are already selected. The specified weighted rule gives votes only to exact matches when any exist.",
        "Đã chọn một láng giềng trùng hẳn mang nhãn 1 và hai láng giềng không trùng mang nhãn 0. Quy tắc có trọng số chỉ lấy phiếu từ điểm trùng nếu có.",
      ),
      code: `pairs = [(0, 1), (${n + 1}, 0), (${n + 2}, 0)]\nexact = [label for d, label in pairs if d == 0]\nprint(int(2 * sum(exact) > len(exact)))`,
      ask: exactly(),
      answers: [s(1), s(0), p("Division-by-zero error", "Lỗi chia cho 0")],
    }),
    (n) => ({
      context: p(
        `A feature recording amounts is converted from thousands to single units. A fitted scaler recorded a training mean of ${5 + n} thousand and a standard deviation of 2 thousand. Another input is a count.`,
        `Một biến tiền đổi từ nghìn đồng sang đồng. Thang đo đã học có trung bình ${5 + n} nghìn đồng và độ lệch chuẩn 2 nghìn đồng. Biến còn lại là số lượt.`,
      ),
      ask: p(
        "What preserves the standardized amounts?",
        "Cách nào giữ nguyên giá trị sau chuẩn hóa?",
      ),
      answers: [
        p(
          "Convert the training mean and standard deviation to the same new units as the amounts.",
          "Đổi cả trung bình và độ lệch chuẩn huấn luyện sang cùng đơn vị mới với số tiền.",
        ),
        p(
          "Convert only validation amounts; keep the training constants as unchanged numbers.",
          "Chỉ đổi số tiền tập xác thực, giữ nguyên các số của thang huấn luyện.",
        ),
        p(
          "Recalculate scale using all test rows after inspecting their labels.",
          "Tính lại thang từ tất cả dòng kiểm tra sau khi xem nhãn.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `Validation shows k=1 produces ${8 + n} errors and ${12 + n} alerts; k=3 produces ${9 + n} errors and ${9 + n} alerts. The staffing limit is ${10 + n} alerts and is a hard rule.`,
        `Tập xác thực: k=1 sai ${8 + n} hồ sơ, gắn ${12 + n} cờ; k=3 sai ${9 + n} hồ sơ, gắn ${9 + n} cờ. Giới hạn cứng là ${10 + n} lượt rà.`,
      ),
      ask: p(
        "If these are the only candidates, what should be frozen?",
        "Nếu chỉ có hai phương án, nên chốt phương án nào?",
      ),
      answers: [
        p(
          "Freeze k=3; it is the only candidate within the staffing limit.",
          "Chốt k=3; đây là phương án duy nhất không quá giới hạn.",
        ),
        p(
          "Freeze k=1 because it has fewer errors irrespective of capacity.",
          "Chốt k=1 vì sai ít hơn, không cần xét khả năng rà.",
        ),
        p(
          "Wait for test labels and use those to choose k.",
          "Chờ nhãn tập kiểm tra để chọn k.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `The original classifier predicts every case. With a new distance cutoff it defers ${5 + n} difficult cases and improves measured accuracy on the remaining cases. No true labels were collected for the deferred group.`,
        `Mô hình cũ phân loại mọi hồ sơ. Quy tắc khoảng cách mới chuyển ${5 + n} hồ sơ khó sang kiểm tra và có độ chính xác cao hơn trên phần còn lại. Chưa có nhãn thật cho nhóm được chuyển.`,
      ),
      ask: p("What is the fair comparison?", "Cách so sánh nào công bằng?"),
      answers: [
        p(
          "Report deferred coverage plus accuracy on comparable classified cases; do not claim overall error fell.",
          "Báo tỷ lệ chuyển đi và độ chính xác trên nhóm được phân loại có thể đối chiếu; chưa kết luận sai số toàn bộ giảm.",
        ),
        p(
          "Count all deferred cases as correct predictions.",
          "Tính mọi hồ sơ được chuyển là dự báo đúng.",
        ),
        p(
          "Report only the higher accuracy, with its denominator unchanged from the original.",
          "Chỉ báo độ chính xác cao hơn và giữ mẫu số như mô hình cũ.",
        ),
      ],
    }),
  ],
  bayes: [
    (n) => ({
      context: p(
        "Bernoulli Naive Bayes uses absence as evidence, not just presence. For the positive class, the displayed count is the number of documents containing the token.",
        "Bernoulli Naive Bayes dùng cả việc từ có mặt và vắng mặt. Số đếm được cho là số văn bản của lớp dương có từ.",
      ),
      code: `documents, present = ${10 + n}, ${7 + n}\nprint(documents - present + 1, documents + 2)`,
      ask: p(
        "Which numerator and denominator does the code give for the smoothed absence rate?",
        "Mã cho tử số và mẫu số nào của tỷ lệ vắng mặt sau làm trơn?",
      ),
      answers: [s(`4 ${12 + n}`), s(`${8 + n} ${12 + n}`), s(`3 ${10 + n}`)],
    }),
    (n) => ({
      context: p(
        `A token occurs ${3 + n} times in the incoming document. The scores below are log contributions with the other terms held fixed.`,
        `Một từ xuất hiện ${3 + n} lần trong văn bản mới. Các điểm dưới đây là phần đóng góp trên thang log, giữ các số hạng khác không đổi.`,
      ),
      code: `count = ${3 + n}\nlog_weight = -2\nprint(log_weight * int(count > 0), log_weight * count)`,
      ask: exactly(
        p(
          "Order: presence, then count contribution.",
          "Thứ tự: đóng góp theo sự xuất hiện, rồi theo số lần.",
        ),
      ),
      answers: [
        s(`-2 ${-2 * (3 + n)}`),
        s(`${-2 * (3 + n)} -2`),
        s(`0 ${-2 * (3 + n)}`),
      ],
    }),
    (n) => ({
      context: p(
        `Two classes each have ${10 + 2 * n} documents. Within each class, each flag appears in exactly half. The flags never coincide in class 0 and always coincide when present in class 1.`,
        `Mỗi lớp có ${10 + 2 * n} văn bản. Trong từng lớp, mỗi cờ có mặt ở đúng một nửa. Hai cờ không bao giờ có mặt cùng ở lớp 0; ở lớp 1, đã có một cờ thì có cả cờ kia.`,
      ),
      ask: p(
        "Which statement comparing joint and factored likelihood is right?",
        "So xác suất cùng xuất hiện trực tiếp với cách lấy tích: nhận định nào đúng?",
      ),
      answers: [
        p(
          "The factored likelihood is identical in both classes; the observed joint likelihood differs.",
          "Lấy tích cho cùng một giá trị ở hai lớp; tỷ lệ cùng xuất hiện quan sát được thì khác.",
        ),
        p(
          "The factored likelihood captures the difference because both marginals change by class.",
          "Lấy tích vẫn thấy chênh lệch vì tỷ lệ riêng của mỗi cờ đổi theo lớp.",
        ),
        p(
          "The observed joint likelihood is zero in both classes.",
          "Tỷ lệ cùng xuất hiện bằng 0 ở cả hai lớp.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `The training event rate is 0.25. A later review of ${60 + n} records has rate 0.45. A fixed prior model was specified for the test.`,
        `Tỷ lệ sự kiện lúc huấn luyện là 0,25. Đợt kiểm tra ${60 + n} hồ sơ có tỷ lệ 0,45. Phương án đối chiếu đã được chốt bằng tỷ lệ huấn luyện.`,
      ),
      ask: p(
        "Which probabilities should the baseline produce on test?",
        "Mô hình chuẩn nên báo xác suất nào trên tập kiểm tra?",
      ),
      answers: [
        p(
          "0.25 on every case; 0.45 is seen only after test outcomes arrive.",
          "0,25 cho mọi hồ sơ; chỉ biết 0,45 khi đã có nhãn kiểm tra.",
        ),
        p(
          "0.45 on every case; a baseline should use final outcomes.",
          "0,45 cho mọi hồ sơ; mô hình chuẩn phải dùng nhãn cuối.",
        ),
        p(
          "0.70 on every case by adding the two rates.",
          "0,70 cho mọi hồ sơ do cộng hai tỷ lệ.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `A rare flag never occurs in the ${5 + n} training rows of one class. Other signals support that class for a later record with the flag.`,
        `Một cờ hiếm chưa có mặt trong ${5 + n} hồ sơ huấn luyện của một lớp. Với hồ sơ mới có cờ đó, các dấu hiệu còn lại ủng hộ lớp này.`,
      ),
      ask: p(
        "What does add-one smoothing address?",
        "Làm trơn cộng một xử lý vấn đề gì?",
      ),
      answers: [
        p(
          "It keeps one unobserved flag from forcing a zero class likelihood.",
          "Nó tránh để một dấu hiệu chưa gặp làm toàn bộ xác suất của lớp tụt về 0.",
        ),
        p(
          "It guarantees conditional independence across all flags.",
          "Nó bảo đảm mọi cờ độc lập có điều kiện.",
        ),
        p(
          "It guarantees calibrated probabilities on the later cohort.",
          "Nó bảo đảm xác suất sát tỷ lệ thật trên đợt sau.",
        ),
      ],
    }),
    (n) => ({
      context: p(
        `Two models classify the same ${20 + n} evaluation cases in exactly the same way. On every actual event, A predicts 0.70 and B predicts 0.60; on every non-event, both give 0.20. Both classes are present.`,
        `Hai mô hình gán cùng nhãn cho cả ${20 + n} hồ sơ. Với mọi sự kiện thật, A báo 0,70 còn B báo 0,60; với các hồ sơ không có sự kiện, cả hai báo 0,20. Tập kiểm tra có cả hai lớp.`,
      ),
      ask: p(
        "How do accuracy and Brier compare here?",
        "Độ chính xác và Brier khác nhau ra sao?",
      ),
      answers: [
        p(
          "Their accuracy is equal and A has lower Brier error.",
          "Độ chính xác bằng nhau và A có sai số Brier thấp hơn.",
        ),
        p(
          "Neither metric can distinguish the two models.",
          "Không chỉ số nào phân biệt được hai mô hình.",
        ),
        p(
          "B has better accuracy because its event forecasts are less extreme.",
          "B có độ chính xác cao hơn vì xác suất của sự kiện ít cực đoan hơn.",
        ),
      ],
    }),
  ],
} satisfies EvidenceTopics;
