import { p } from "./module-kit";
import type { MlInheritedCase } from "./ml-inherited-learning";

export const mlInheritedEnsembles = {
  bagging: {
    title: p(
      "Check when averaging trees actually helps",
      "Kiểm tra khi nào gộp cây thật sự có ích",
    ),
    concept: p(
      "Bagging fits separate models on bootstrap samples, which are drawn with replacement. Repeated rows are possible and each sample can omit some training rows. Aggregation can reduce variability when the fitted models make different mistakes. Averaging cannot remove a mistake that all models make on the same case.",
      "Bagging huấn luyện nhiều mô hình trên các mẫu bootstrap, tức lấy mẫu có hoàn lại. Một dòng có thể được lấy nhiều lần và có những dòng không xuất hiện trong từng mẫu. Gộp dự báo có thể làm kết quả ổn định hơn nếu các mô hình sai ở những hồ sơ khác nhau. Nếu mọi mô hình cùng đoán sai một hồ sơ, gộp dự báo không tự sửa được lỗi đó.",
    ),
    method: p(
      "In this teaching example each tree contributes one hard label per held-out case. Count the positive votes per column and assign class 1 only when it receives more than half. Compare each tree and the vote on the same outcomes. Some libraries instead average class probabilities, which is a different combination rule.",
      "Trong bài này, mỗi cây cho một nhãn cho từng hồ sơ chưa dùng để học. Đếm số phiếu nhãn 1 theo cột và chỉ chọn nhãn 1 khi có hơn một nửa số phiếu. Chấm từng cây và kết quả bỏ phiếu trên cùng nhãn thực tế. Một số thư viện lấy trung bình xác suất của các cây; đó là quy tắc gộp khác.",
    ),
    limit: p(
      "One cohort and three fitted trees do not prove that adding trees will improve future predictions. Inspect whether errors are concentrated in the same period or group, and verify how individual predictions were produced.",
      "Một nhóm đánh giá và ba cây chưa đủ để kết luận thêm cây sẽ giúp dự báo về sau. Cần xem lỗi có dồn vào cùng một thời kỳ hay nhóm hồ sơ không, đồng thời kiểm tra cách từng cây tạo dự báo.",
    ),
    scenario: p(
      "Held-out labels in order A–D are `[0,1,0,1]`. Three bootstrap-trained trees predict `[0,0,0,1]`, `[0,1,1,1]`, and `[1,1,0,1]`. Compare individual accuracy and the hard vote. The rows are trees and the columns are held-out cases.",
      "Nhãn thật cho A–D theo thứ tự là `[0,1,0,1]`. Ba cây huấn luyện từ các mẫu bootstrap dự báo `[0,0,0,1]`, `[0,1,1,1]` và `[1,1,0,1]`. So độ chính xác từng cây và kết quả bỏ phiếu. Mỗi hàng là một cây, mỗi cột là một hồ sơ kiểm tra.",
    ),
    walkthrough: p(
      "The trees miss B, C, and A respectively. Each is correct on three of four cases. At B the votes are 0, 1, 1, giving 1; at C they are 0, 1, 0, giving 0. Applying the same rule to all columns yields `[0,1,0,1]`, correct on all four cases.",
      "Ba cây lần lượt sai ở B, C và A. Mỗi cây đúng ba trong bốn hồ sơ. Tại B, phiếu là 0, 1, 1 nên chọn 1; tại C, phiếu là 0, 1, 0 nên chọn 0. Áp dụng tương tự cho mọi cột cho `[0,1,0,1]`, đúng cả bốn hồ sơ.",
    ),
    code: `def bag_report(labels, predictions):
    def accuracy(values):
        return sum(p == y for p, y in zip(values, labels, strict=True)) / len(labels)
    vote = [int(2 * sum(column) > len(column)) for column in zip(*predictions, strict=True)]
    return [accuracy(tree) for tree in predictions], vote, accuracy(vote)`,
    sample: "bag_report([0,1,0,1], [[0,0,0,1],[0,1,1,1],[1,1,0,1]])",
    sampleOutput: "([0.75, 0.75, 0.75], [0, 1, 0, 1], 1.0)",
    task: p(
      "Run a second case where all three trees predict `[1,1,0,1]` against the same held-out labels. Assert that adding five copies of those predictions does not improve the score. Which record illustrates why number of trees alone is not a useful measure of diversity?",
      "Chạy trường hợp thứ hai: cả ba cây cùng dự báo `[1,1,0,1]` trên cùng nhãn thật. Dùng `assert` kiểm tra thêm năm bản sao của dự báo đó không làm độ chính xác tăng. Hồ sơ nào cho thấy chỉ đếm số cây không đo được sự đa dạng?",
    ),
    alternate: "[bag_report([0,1,0,1], [[1,1,0,1]] * k) for k in (3,8)]",
    expected:
      "[([0.75, 0.75, 0.75], [1, 1, 0, 1], 0.75), ([0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75], [1, 1, 0, 1], 0.75)]",
    answer: p(
      "Every tree is wrong on A, so the vote repeats the same false positive. The second ensemble has more trees, but no additional information or variation in this example.",
      "Mọi cây đều sai ở A, nên bỏ phiếu lặp lại cùng một báo động nhầm. Nhóm sau có nhiều cây hơn nhưng không bổ sung thông tin hay sự khác biệt nào trong ví dụ này.",
    ),
    checks: [
      p(
        "Why does the vote improve on the individual trees in the first case?",
        "Vì sao bỏ phiếu tốt hơn từng cây trong ví dụ đầu?",
      ),
      p(
        "The trees make different mistakes on the same cohort.",
        "Các cây sai ở những hồ sơ khác nhau trên cùng nhóm đánh giá.",
      ),
      p(
        "The trees were scored on different held-out labels.",
        "Các cây được chấm bằng những nhãn khác nhau.",
      ),
    ],
  },
  "feature-sampling": {
    title: p(
      "Track which features a forest can split on",
      "Theo dõi rừng được xét biến nào ở mỗi điểm chia",
    ),
    concept: p(
      "Bagged trees can all favor one strong feature if each node considers every input. A random forest can sample a subset of candidate features at each node. This is different from drawing bootstrap rows. The eligible set determines which splits can be considered; the split criterion still chooses among those features.",
      "Nếu mỗi nút đều xét mọi biến, các cây bagging có thể cùng chọn một biến mạnh. Rừng ngẫu nhiên có thể lấy ngẫu nhiên một nhóm biến ứng viên ở mỗi nút. Việc này khác với lấy mẫu bootstrap theo dòng. Nhóm biến được rút quyết định những điểm chia nào được xét; tiêu chí chia vẫn chọn trong nhóm đó.",
    ),
    method: p(
      "For each simulated node store the eligible feature names and the impurity improvement already calculated for each genuine split. Select the largest positive gain, breaking ties by feature name for this exercise. If nothing strictly improves the node, stop. The lesson uses fixed candidate draws so you can inspect the decision without depending on a random seed.",
      "Với mỗi nút mô phỏng, lưu tên các biến được quyền xét và mức giảm độ lẫn nhãn đã tính cho từng điểm chia hợp lệ. Chọn mức giảm dương lớn nhất; nếu hòa thì dùng thứ tự tên biến trong bài. Nếu không có cách chia nào làm nút tốt hơn thì dừng. Bài dùng các lượt rút đã cho sẵn để có thể kiểm tra kết quả mà không phụ thuộc vào hạt giống ngẫu nhiên.",
    ),
    limit: p(
      "The gain table represents comparable decisions at hypothetical nodes, not a trained forest. Fewer eligible variables can increase diversity but can prevent useful splits. Evaluate held-out performance at several settings instead of inferring the best setting from split frequency.",
      "Bảng mức giảm chỉ minh họa các quyết định tại nút giả định, không phải một rừng đã huấn luyện. Giảm số biến được xét có thể làm các cây khác nhau hơn, nhưng cũng có thể bỏ lỡ điểm chia tốt. Hãy so các thiết lập trên dữ liệu chưa dùng, không chọn chỉ dựa vào tần suất một biến được chia.",
    ),
    scenario: p(
      "In three illustrative nodes, candidate gains are `{'balance':30,'delay':18,'region':0}` at each node, measured in hundredths of an impurity unit. Compare considering all three at every node with schedules `['balance','delay']`, `['delay','region']`, `['balance','region']`.",
      "Ở ba nút minh họa, bảng mức giảm giống nhau: `{'balance':30,'delay':18,'region':0}`, tính theo phần trăm của một đơn vị độ lẫn nhãn. So việc xét cả ba biến ở mọi nút với lịch rút `['balance','delay']`, `['delay','region']`, `['balance','region']`.",
    ),
    walkthrough: p(
      "With every feature eligible, all three nodes choose balance. In the sample schedule the first and third still choose balance. The second cannot consider it, so delay wins with gain 18. The random subset affects eligibility, not the gain of an eligible feature.",
      "Nếu được xét mọi biến, cả ba nút đều chọn balance. Khi giới hạn theo lịch đã rút, nút một và ba vẫn chọn balance. Nút hai không được xét biến đó, nên chọn delay với mức giảm 18. Việc rút nhóm biến chỉ đổi danh sách được xét, không đổi mức giảm của biến có trong danh sách.",
    ),
    code: `def select_features(gains_by_node, schedules):
    decisions = []
    for gains, eligible in zip(gains_by_node, schedules, strict=True):
        choices = [name for name in eligible if gains.get(name, 0) > 0]
        decisions.append(min(choices, key=lambda name: (-gains[name], name)) if choices else None)
    return decisions`,
    sample:
      "[select_features([{'balance':30,'delay':18,'region':0}]*3, s) for s in ([['balance','delay','region']]*3, [['balance','delay'],['delay','region'],['balance','region']])]",
    sampleOutput:
      "[['balance', 'balance', 'balance'], ['balance', 'delay', 'balance']]",
    task: p(
      "Change gains to `{'balance':12,'delay':12,'region':0}`, `{'balance':12,'delay':0,'region':0}`, and `{'balance':10,'delay':0,'region':15}`. Use schedules `[['delay','balance'],['delay','region'],['balance','region']]`. Check both the exact tie and the node that should stay a leaf. What changes when balance is allowed at the second node?",
      "Đổi bảng mức giảm lần lượt thành `{'balance':12,'delay':12,'region':0}`, `{'balance':12,'delay':0,'region':0}` và `{'balance':10,'delay':0,'region':15}`. Dùng lịch `[['delay','balance'],['delay','region'],['balance','region']]`. Kiểm tra nút có hai mức bằng nhau và nút nên giữ làm lá. Nếu cho phép balance ở nút hai thì điều gì thay đổi?",
    ),
    alternate:
      "select_features([{'balance':12,'delay':12,'region':0},{'balance':12,'delay':0,'region':0},{'balance':10,'delay':0,'region':15}], [['delay','balance'],['delay','region'],['balance','region']])",
    expected: "['balance', None, 'region']",
    answer: p(
      "Balance wins the first tie by name. The second has no positive eligible gain, so it does not split; adding balance would make it split with gain 12. Region has the largest eligible gain at the last node. Keep the stopping rule explicit so it is not confused with behavior in a specific library.",
      "Balance thắng ở nút đầu vì tên đứng trước khi hai mức bằng nhau. Nút hai không có lựa chọn hợp lệ làm giảm độ lẫn nhãn, nên không chia; nếu thêm balance thì sẽ chia với mức giảm 12. Nút cuối chọn region vì có mức giảm lớn nhất. Cần nêu rõ quy tắc dừng để không nhầm với cách xử lý của một thư viện cụ thể.",
    ),
    checks: [
      p(
        "Why is balance not used at the second worked node?",
        "Vì sao nút hai trong ví dụ không dùng balance?",
      ),
      p(
        "The candidate draw did not include it.",
        "Biến này không nằm trong nhóm được rút để xét.",
      ),
      p(
        "Its gain is zero at that node.",
        "Mức giảm của biến này bằng 0 tại nút đó.",
      ),
    ],
    reading: {
      title: "scikit-learn: Random Forests",
      url: "https://scikit-learn.org/stable/modules/ensemble.html#random-forests",
      use: p(
        "Find both sources of randomness and identify which one changes the eligible set in this example.",
        "Tìm hai nguồn ngẫu nhiên và xác định nguồn nào đổi nhóm biến được xét trong bài này.",
      ),
    },
  },
  importance: {
    title: p(
      "Check whether correlated features hide importance",
      "Kiểm tra các biến giống nhau có che mất mức độ quan trọng không",
    ),
    concept: p(
      "Permutation importance measures how a frozen model's score changes after a feature is shuffled on an evaluation set. A small loss does not always mean the signal is unused: a correlated feature may still supply the same information. Comparing a single-feature shuffle with a joint shuffle can expose this dependence.",
      "Mức độ quan trọng theo hoán vị đo điểm của mô hình đã chốt thay đổi ra sao khi xáo một cột trên tập đánh giá. Điểm giảm ít chưa chắc thông tin đó không được dùng: một biến tương quan có thể cung cấp cùng dấu hiệu. So việc xáo từng cột với xáo cả nhóm giúp phát hiện tình huống này.",
    ),
    method: p(
      "Use the same held-out cases and labels for the baseline and each shuffle. Apply the same row permutation to all columns in a joint shuffle so those columns stay paired. The teaching model votes across three binary signals and records accuracy drops in percentage points. Real permutation estimates need many shuffles and uncertainty reporting.",
      "Dùng cùng hồ sơ và nhãn kiểm tra để tính điểm gốc và điểm sau mỗi lần xáo. Nếu xáo chung nhiều cột, áp dụng cùng một thứ tự hoán vị cho cả nhóm để chúng vẫn đi cùng nhau. Mô hình trong bài bỏ phiếu từ ba dấu hiệu nhị phân và báo độ chính xác giảm theo điểm phần trăm. Khi làm thật cần xáo nhiều lần và báo mức dao động.",
    ),
    limit: p(
      "A grouped importance result reports model dependence under this test, not the causal effect of intervening on those features. Shuffling can also create unrealistic combinations with other columns. Inspect the measurement context before treating a loss as a property of the underlying process.",
      "Kết quả xáo nhóm chỉ cho biết mô hình dựa vào nhóm đó thế nào trong phép thử, không đo tác động nhân quả khi thay giá trị của các biến. Xáo còn có thể tạo tổ hợp khó xảy ra với cột khác. Cần hiểu dữ liệu được đo ra sao trước khi diễn giải mức giảm điểm như đặc điểm của thực tế.",
    ),
    scenario: p(
      "Four held-out records have binary feature triples and labels `[(0,0,0,0),(1,1,1,1),(0,0,0,0),(1,1,1,1)]`. Use the fixed rule predict 1 when at least two feature values are 1. The permutation `[1,0,3,2]` swaps neighboring rows. Shuffle column 0 by itself, column 1 by itself, and columns 0 and 1 together.",
      "Bốn hồ sơ kiểm tra có ba cờ nhị phân và nhãn `[(0,0,0,0),(1,1,1,1),(0,0,0,0),(1,1,1,1)]`. Giữ quy tắc gán nhãn 1 nếu có ít nhất hai cờ bằng 1. Hoán vị `[1,0,3,2]` đổi chỗ từng cặp dòng kề. Xáo riêng cột 0, riêng cột 1, rồi xáo chung cả hai.",
    ),
    walkthrough: p(
      "Baseline accuracy is 100%. After moving one column, two unchanged votes still recover every label, so each single drop is zero. Shuffling both together reverses two votes for every record, making every prediction wrong and dropping accuracy by 100 points in this deliberately extreme example.",
      "Độ chính xác ban đầu là 100%. Khi xáo một cột, hai phiếu giữ nguyên vẫn đủ đưa ra nhãn đúng, nên mức giảm riêng đều bằng 0. Xáo hai cột cùng lúc làm hai phiếu đổi ở mọi hồ sơ, khiến tất cả dự báo sai và độ chính xác giảm 100 điểm trong ví dụ được thiết kế cố ý như vậy.",
    ),
    code: `def permutation_drops(rows, permutation, groups):
    def accuracy(group):
        correct = 0
        for i, row in enumerate(rows):
            votes = sum(rows[permutation[i] if j in group else i][j] for j in range(3))
            correct += int(votes >= 2) == row[3]
        return 100 * correct / len(rows)
    base = accuracy(())
    return base, [round(base - accuracy(group), 4) for group in groups]`,
    sample:
      "permutation_drops([(0,0,0,0),(1,1,1,1),(0,0,0,0),(1,1,1,1)], [1,0,3,2], [(0,), (1,), (0,1)])",
    sampleOutput: "(100.0, [0.0, 0.0, 100.0])",
    task: p(
      "Download [new flag combinations](/course-materials/practice/machine-learning/forest-permutation.csv). Read `flag_a`, `flag_b`, `flag_c` and `event` as integers. Keep `[1,0,3,2]` as the permutation. Compare the same three accuracy drops and assert that the joint drop is larger than either individual drop. Explain why these values do not measure causal effects.",
      "Tải [các tổ hợp cờ mới](/course-materials/practice/machine-learning/forest-permutation.csv). Đọc `flag_a`, `flag_b`, `flag_c` và `event` thành số nguyên. Giữ hoán vị `[1,0,3,2]`. So ba mức giảm độ chính xác và dùng `assert` để kiểm tra xáo chung làm điểm giảm nhiều hơn xáo từng cột. Giải thích vì sao các giá trị này không đo tác động nhân quả.",
    ),
    alternate:
      "permutation_drops([(0,0,1,0),(1,1,0,1),(0,0,0,0),(1,1,1,1)], [1,0,3,2], [(0,), (1,), (0,1)])",
    expected: "(100.0, [50.0, 50.0, 100.0])",
    practiceCode: `import csv

with open("forest-permutation.csv", newline="", encoding="utf-8") as f:
    rows = [tuple(int(r[key]) for key in ("flag_a", "flag_b", "flag_c", "event"))
            for r in csv.DictReader(f)]
base, drops = permutation_drops(rows, [1, 0, 3, 2], [(0,), (1,), (0, 1)])
assert drops[2] > max(drops[:2])
print((base, drops))`,
    answer: p(
      "In the new file one changed vote is enough to flip the first two records because their third flags already disagree with the first pair. The last two need both columns to move. The joint drop reflects how this frozen prediction rule responds to this swap, not what would happen if people took actions that changed the flags.",
      "Trong tệp mới, đổi một phiếu đủ lật hai hồ sơ đầu vì cờ thứ ba vốn trái với cặp đầu. Hai hồ sơ cuối chỉ đổi nhãn khi cả hai cột cùng bị xáo. Mức giảm chung phản ánh cách quy tắc dự báo đã chốt phản ứng với phép đổi dòng, không cho biết điều gì xảy ra nếu tác động thật để làm các cờ thay đổi.",
    ),
    checks: [
      p(
        "Why can a single-column drop be zero in the worked case?",
        "Vì sao xáo riêng một cột có thể làm điểm giảm bằng 0 trong ví dụ?",
      ),
      p(
        "Two unchanged features still provide enough votes.",
        "Hai cột không đổi vẫn đủ phiếu dự báo đúng.",
      ),
      p(
        "The held-out labels were permuted with the feature.",
        "Nhãn kiểm tra đã bị xáo cùng cột đầu vào.",
      ),
    ],
    reading: {
      title: "scikit-learn: Misleading values on strongly correlated features",
      url: "https://scikit-learn.org/stable/modules/permutation_importance.html#misleading-values-on-strongly-correlated-features",
      use: p(
        "Identify why individual permutations hide information shared by correlated columns.",
        "Chỉ ra vì sao xáo từng cột có thể bỏ qua thông tin mà các cột tương quan cùng cung cấp.",
      ),
    },
  },
} satisfies Record<string, MlInheritedCase>;
