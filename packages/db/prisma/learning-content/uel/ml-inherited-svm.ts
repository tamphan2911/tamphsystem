import { p } from "./module-kit";
import type { MlInheritedCase } from "./ml-inherited-learning";

export const mlInheritedSvm = {
  "soft-margin": {
    title: p(
      "Compare margin violations and regularization",
      "So sánh vi phạm biên và mức phạt trong SVM",
    ),
    concept: p(
      "For a linear support vector classifier with labels −1 and +1, the signed functional margin is `y*(w*x+b)`. A margin of at least 1 has zero hinge loss. A positive margin below 1 can be a correct classification and still incur loss. A negative margin puts the observation on the wrong side. This differs from geometric distance, which divides the score by the norm of the coefficients.",
      "Với SVM tuyến tính có nhãn −1 hoặc +1, lấy điểm quyết định `w*x+b` nhân với nhãn thật `y`. Kết quả từ 1 trở lên không bị phạt theo hàm mất mát hinge. Nếu kết quả dương nhưng chưa tới 1, mô hình vẫn phân loại đúng nhưng điểm nằm trong vùng biên nên vẫn chịu phạt. Kết quả âm nghĩa là điểm nằm sai phía. Đại lượng này khác với khoảng cách hình học, vốn phải chia điểm quyết định cho độ dài vectơ hệ số.",
    ),
    method: p(
      "For each candidate compute hinge losses `max(0, 1-y*score)` and the objective `0.5*w*w + C*sum(losses)`. Keep feature units and observations fixed. A larger C penalizes a given sum of training violations more. To select C in practice, fit candidates on training, then evaluate on validation using the criterion that matches deployment.",
      "Với từng phương án, tính `max(0, 1-y*score)` cho mỗi hồ sơ, rồi tính hàm mục tiêu `0.5*w*w + C*sum(losses)`. Dùng cùng dữ liệu và cùng thang đo. C càng lớn thì cùng một tổng vi phạm trên tập huấn luyện càng bị phạt nặng. Khi chọn C, hãy huấn luyện từng phương án rồi so trên tập xác thực theo tiêu chí phù hợp với công việc thực tế.",
    ),
    limit: p(
      "Comparing two fixed candidates illustrates the objective; it does not solve the optimization or prove which one generalizes. A large C can also make the boundary more sensitive to atypical points. Standardize features inside the training pipeline before comparing settings.",
      "So hai phương án cho sẵn chỉ để hiểu hàm mục tiêu, chưa phải tìm nghiệm tối ưu hay kết luận phương án nào tốt hơn trên hồ sơ mới. C lớn cũng có thể làm ranh giới nhạy hơn với các điểm bất thường. Hãy chuẩn hóa biến trong quy trình huấn luyện trước khi so các thiết lập.",
    ),
    scenario: p(
      "Three scaled training rows `(x, label)` are `[(-2,-1),(0.5,1),(2,1)]`. Set intercept to zero and compare `w=1` with `w=2`. Calculate each objective under `C=0.5` and `C=4`.",
      "Ba dòng huấn luyện đã đổi thang đo `(x, nhãn)` là `[(-2,-1),(0.5,1),(2,1)]`. Cố định hệ số chặn bằng 0 và so `w=1` với `w=2`. Tính hàm mục tiêu cho từng phương án khi `C=0.5` và `C=4`.",
    ),
    walkthrough: p(
      "At w=1 the margins are 2, 0.5 and 2. All signs are correct, but the middle row contributes hinge loss 0.5. At w=2 the margins are 4, 1 and 4, so there is no hinge loss. At C=0.5 the objectives are 0.75 and 2; at C=4 they are 2.5 and 2. Changing the cost changes the preferred candidate even when its training labels match the other's.",
      "Với w=1, kết quả sau khi nhân nhãn là 2; 0,5; 2. Dấu đều đúng nhưng dòng giữa chịu mất mát 0,5. Với w=2, ba giá trị là 4; 1; 4 nên không có mất mát hinge. Khi C=0,5, hàm mục tiêu lần lượt bằng 0,75 và 2. Khi C=4, hai giá trị là 2,5 và 2. Đổi sức nặng của vi phạm làm đổi phương án được ưu tiên dù cả hai dự báo cùng nhãn.",
    ),
    code: `def margin_report(rows, weight, intercept, cost):
    margins = [y * (weight * x + intercept) for x, y in rows]
    hinge = sum(max(0, 1 - margin) for margin in margins)
    objective = 0.5 * weight ** 2 + cost * hinge
    return round(hinge, 4), round(objective, 4)`,
    sample:
      "[[margin_report([(-2,-1),(0.5,1),(2,1)], w, 0, c) for w in (1, 2)] for c in (0.5, 4)]",
    sampleOutput: "[[(0.5, 0.75), (0, 2.0)], [(0.5, 2.5), (0, 2.0)]]",
    task: p(
      "Use Python to add a contradictory row `(1,-1)` to the training data. Recompute both objective pairs and use assertions to check which candidate now has the lower objective at each C. Explain why putting the contradictory point farther on the wrong side matters even though its predicted class does not change.",
      "Dùng Python thêm dòng `(1,-1)` trái với xu hướng cũ. Tính lại hai cặp hàm mục tiêu và dùng `assert` kiểm tra phương án nào thấp hơn ở mỗi C. Giải thích vì sao đẩy điểm mới xa hơn về phía sai vẫn làm đổi kết quả, dù nhãn dự báo không đổi.",
    ),
    alternate:
      "[[margin_report([(-2,-1),(0.5,1),(2,1),(1,-1)], w, 0, c) for w in (1, 2)] for c in (0.5, 4)]",
    expected: "[[(2.5, 1.75), (3, 3.5)], [(2.5, 10.5), (3, 14.0)]]",
    answer: p(
      "The new point costs 2 under w=1 and 3 under w=2. The smaller weight wins at both tested C values. Hinge loss accounts for the direction and magnitude of the signed margin; it is not a count of mistakes.",
      "Điểm mới chịu mất mát 2 khi w=1 và 3 khi w=2. Trọng số nhỏ hơn được ưu tiên ở cả hai giá trị C. Mất mát hinge xét cả hướng lẫn độ lớn của điểm sau khi nhân nhãn, không chỉ đếm số lần đoán sai.",
    ),
    checks: [
      p(
        "Why does the middle row contribute loss at w=1?",
        "Vì sao dòng giữa vẫn bị phạt khi w=1?",
      ),
      p(
        "It is correctly classified but lies inside the margin.",
        "Nhãn dự báo đúng nhưng điểm nằm trong vùng biên.",
      ),
      p(
        "Positive scores always mean the class is wrong.",
        "Điểm dương luôn có nghĩa là phân loại sai.",
      ),
    ],
  },
  kernel: {
    title: p(
      "See how an RBF kernel changes each contribution",
      "Xem tham số kernel RBF đổi mức đóng góp của từng điểm",
    ),
    concept: p(
      "A nonlinear SVM can form its decision score from similarities to support vectors instead of a single straight line in the original features. For RBF, `K(x,z)=exp(-gamma*||x-z||²)`. For fixed features, larger gamma makes similarity decay faster with distance. The final score includes signed coefficients and an intercept, so no individual similarity is itself a class probability.",
      "SVM phi tuyến có thể tính điểm quyết định từ độ tương tự với các vectơ hỗ trợ thay vì dùng một đường thẳng trên đầu vào gốc. Với RBF, `K(x,z)=exp(-gamma*||x-z||²)`. Giữ nguyên thang đo, gamma lớn làm độ tương tự giảm nhanh hơn theo khoảng cách. Điểm cuối còn có hệ số có dấu và hệ số chặn, nên độ tương tự với một điểm không phải xác suất thuộc lớp.",
    ),
    method: p(
      "Compute squared distance to each support vector, then the kernel value, then the signed weighted sum. In this illustration the two coefficients are +1 and −1 with intercept zero. Hold them fixed to isolate the change in the kernel. In a real comparison, refit the SVM for each gamma and use the same validation split.",
      "Tính bình phương khoảng cách tới từng vectơ hỗ trợ, tính giá trị kernel rồi cộng theo hệ số có dấu. Ví dụ này giữ hệ số +1, −1 và hệ số chặn 0 để chỉ xem ảnh hưởng của kernel. Khi so mô hình thực, phải huấn luyện lại với từng gamma rồi chấm trên cùng tập xác thực.",
    ),
    limit: p(
      "Far-away points can have near-zero similarities to all support vectors. That does not make the output a calibrated 50% probability. Check performance and coverage on new data; use separate calibration if probabilities are actually required.",
      "Điểm rất xa có thể gần như không tương tự với bất kỳ vectơ hỗ trợ nào. Điều đó không có nghĩa xác suất đã hiệu chỉnh là 50%. Hãy kiểm tra hiệu quả trên dữ liệu mới; nếu công việc cần xác suất, dùng một bước hiệu chỉnh riêng.",
    ),
    scenario: p(
      "The positive support vector is at +1, the negative one at −1. Compare query positions 1 and 3 at gamma 0.25 and 1. Report the signed score, not a probability.",
      "Vectơ hỗ trợ dương ở +1; vectơ âm ở −1. So hai điểm mới tại vị trí 1 và 3 khi gamma bằng 0,25 và 1. Báo điểm có dấu, không báo xác suất.",
    ),
    walkthrough: p(
      "At x=1 the positive similarity is 1. The negative similarity is exp(−4×gamma), giving scores 0.6321 and 0.9817. At x=3 the squared distances are 4 and 16. The score falls from 0.3496 to 0.0183 when gamma rises: both contributions shrink at this more distant position.",
      "Khi x=1, độ tương tự với vectơ dương bằng 1. Độ tương tự với vectơ âm là exp(−4×gamma), nên điểm lần lượt là 0,6321 và 0,9817. Khi x=3, hai bình phương khoảng cách là 4 và 16. Tăng gamma làm điểm giảm từ 0,3496 xuống 0,0183, vì ở vị trí xa hơn này cả hai mức đóng góp đều giảm.",
    ),
    code: `from math import exp

def score_grid(positions, gammas):
    def score(x, gamma):
        return exp(-gamma * (x - 1) ** 2) - exp(-gamma * (x + 1) ** 2)
    return [[round(score(x, g), 4) for x in positions] for g in gammas]`,
    sample: "score_grid([1, 3], [0.25, 1])",
    sampleOutput: "[[0.6321, 0.3496], [0.9817, 0.0183]]",
    task: p(
      "Run your code for positions `[-1.5, 0, 2]` and gamma values `[0.5, 2]`. Assert that the center score is zero for both and that the signs of the outer points do not switch. Why doesn't larger gamma imply a larger absolute score everywhere?",
      "Chạy mã cho các vị trí `[-1.5, 0, 2]` và hai gamma `[0.5, 2]`. Dùng `assert` kiểm tra điểm ở giữa đều bằng 0, còn hai điểm ngoài giữ nguyên dấu. Vì sao gamma lớn không làm trị tuyệt đối của điểm tăng ở mọi vị trí?",
    ),
    alternate: "score_grid([-1.5, 0, 2], [0.5, 2])",
    expected: "[[-0.8386, 0.0, 0.5954], [-0.6065, 0.0, 0.1353]]",
    answer: p(
      "The center is equally close to the two vectors, so their equal and opposite contributions cancel. At either outer location similarities shrink and the contributions can become weaker together. The sign is unchanged, even though the magnitudes fall here.",
      "Điểm giữa cách đều hai vectơ, nên hai mức đóng góp bằng nhau nhưng trái dấu triệt tiêu. Ở các vị trí còn lại, cả hai độ tương tự đều có thể giảm cùng lúc. Dấu không đổi dù trị tuyệt đối giảm ở hai vị trí đang xét.",
    ),
    checks: [
      p(
        "What happens to similarity at a fixed nonzero distance as gamma rises?",
        "Giữ nguyên một khoảng cách khác 0, tăng gamma làm gì?",
      ),
      p("The RBF similarity decreases.", "Độ tương tự RBF giảm."),
      p("The RBF similarity increases.", "Độ tương tự RBF tăng."),
    ],
    reading: {
      title: "scikit-learn: RBF SVM parameters",
      url: "https://scikit-learn.org/stable/modules/svm.html#parameters-of-the-rbf-kernel",
      use: p(
        "Compare how C and gamma change different parts of the fitted model.",
        "So C và gamma: hai tham số tác động vào những phần nào khác nhau của mô hình?",
      ),
    },
  },
  "svm-evaluation": {
    title: p(
      "Evaluate SVM probabilities on untouched data",
      "Đánh giá xác suất của SVM trên dữ liệu chưa dùng",
    ),
    concept: p(
      "An SVM decision score can order observations, but it does not directly estimate event probability. Calibration learns a mapping from score to probability using labels not used to fit those scores, for example calibration folds. A model can rank cases reasonably and still give probabilities that are too high or low.",
      "Điểm quyết định của SVM dùng được để xếp hạng hồ sơ, nhưng không trực tiếp ước lượng xác suất xảy ra sự kiện. Hiệu chỉnh học cách đổi điểm sang xác suất bằng nhãn chưa dùng để khớp các điểm đó, chẳng hạn qua các lượt chia dành cho hiệu chỉnh. Xếp hạng khá tốt vẫn có thể đi kèm xác suất dự báo quá cao hoặc quá thấp.",
    ),
    method: p(
      "Freeze the fitted model and two candidate calibration mappings before measuring on a later group. Keep pairing by case: a Brier score uses each probability and its own outcome. The table is precomputed; this exercise checks evaluation, not calibration fitting. Record ratings on a validation group if you need to select a mapping, then report a new test separately.",
      "Chốt mô hình và hai cách hiệu chỉnh trước khi đo trên nhóm phát sinh sau. Ghép đúng theo mã hồ sơ: điểm Brier lấy mỗi xác suất đi với kết quả thật của chính hồ sơ đó. Bảng dưới đây đã có xác suất; bài này kiểm tra bước đánh giá, không ước lượng hàm hiệu chỉnh. Nếu cần chọn cách hiệu chỉnh, hãy chọn trên tập xác thực rồi báo kết quả ở một tập kiểm tra mới.",
    ),
    limit: p(
      "A monotone map generally preserves the score ranking, except that ties can be introduced. Brier is useful for probability quality but is not a direct count of capacity breaches or a stand-alone test of calibration by subgroup.",
      "Cách đổi điểm theo hàm đơn điệu thường giữ thứ tự xếp hạng, trừ trường hợp nhiều điểm được đổi thành cùng giá trị. Brier hữu ích để đo chất lượng dự báo xác suất, nhưng không trực tiếp đo số lần quá tải hay đủ để kết luận xác suất sát thực tế trong từng nhóm.",
    ),
    scenario: p(
      "A four-record evaluation file gives `(observed, mapping A probability, mapping B probability)`: `(0,0.10,0.30)`, `(1,0.65,0.55)`, `(0,0.40,0.50)`, `(1,0.80,0.60)`. Compare their Brier scores.",
      "Tập đánh giá có bốn dòng `(nhãn thật, xác suất cách A, xác suất cách B)`: `(0,0.10,0.30)`, `(1,0.65,0.55)`, `(0,0.40,0.50)`, `(1,0.80,0.60)`. Tính và so điểm Brier của hai cách.",
    ),
    walkthrough: p(
      "For the second record A contributes `(0.65−1)² = 0.1225`; B contributes `(0.55−1)² = 0.2025`. Keep the records paired and average over all four. A reaches 0.0831 and B 0.1756. A's score is lower on this example, although both mappings have the same ranking.",
      "Ở dòng thứ hai, cách A đóng góp `(0,65−1)² = 0,1225`, còn B là `(0,55−1)² = 0,2025`. Giữ đúng cặp theo từng hồ sơ rồi lấy bình quân cả bốn dòng. Cách A được 0,0831, cách B được 0,1756. A ít sai hơn về xác suất trên nhóm này dù hai cách cho cùng thứ tự xếp hạng.",
    ),
    code: `def calibration_report(rows):
    scores = tuple(round(sum((row[i] - row[0]) ** 2 for row in rows) / len(rows), 4) for i in (1, 2))
    rankings = [sorted(range(len(rows)), key=lambda j: rows[j][i]) for i in (1, 2)]
    return scores, rankings[0] == rankings[1]`,
    sample:
      "calibration_report([(0,0.10,0.30),(1,0.65,0.55),(0,0.40,0.50),(1,0.80,0.60)])",
    sampleOutput: "((0.0831, 0.1756), True)",
    task: p(
      "Use four new records `[(0,0.85,0.60),(1,0.25,0.45),(0,0.70,0.55),(1,0.25,0.45)]`. Keep the mappings frozen. Compute the two Brier scores and assert which mapping is better. Explain why unchanged case ordering between maps does not guarantee unchanged relative quality from one cohort to the next.",
      "Dùng bốn dòng mới `[(0,0.85,0.60),(1,0.25,0.45),(0,0.70,0.55),(1,0.25,0.45)]`. Giữ hai cách hiệu chỉnh đã chốt. Tính hai điểm Brier và dùng `assert` để xác định cách nào tốt hơn. Vì sao hai cách xếp các hồ sơ theo cùng thứ tự vẫn có thể đổi thứ hạng về chất lượng giữa hai đợt?",
    ),
    alternate:
      "calibration_report([(0,0.85,0.60),(1,0.25,0.45),(0,0.70,0.55),(1,0.25,0.45)])",
    expected: "((0.5844, 0.3169), True)",
    answer: p(
      "B now has lower Brier because its probabilities are less extreme on confidently wrong cases. Both scores are much worse than in the first group. This comparison is a diagnosis of change in probability quality, not permission to select a replacement on the final test.",
      "Lần này B có Brier thấp hơn vì xác suất bớt cực đoan ở các hồ sơ bị đoán sai. Cả hai điểm đều kém hơn nhiều so với nhóm đầu. Đây là chẩn đoán chất lượng theo từng đợt, không phải lý do để dùng tập kiểm tra cuối chọn lại cách hiệu chỉnh.",
    ),
    checks: [
      p(
        "What explains the different Brier scores in the worked case?",
        "Vì sao điểm Brier của hai cách khác nhau trong ví dụ?",
      ),
      p(
        "The probability values differ even though their ordering agrees.",
        "Các giá trị xác suất khác nhau dù thứ tự giống nhau.",
      ),
      p(
        "The two mappings were scored on different records.",
        "Hai cách được chấm trên các hồ sơ khác nhau.",
      ),
    ],
  },
} satisfies Record<string, MlInheritedCase>;
