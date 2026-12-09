import { p } from "./module-kit";
import type { MlInheritedCase } from "./ml-inherited-learning";

export const mlInheritedTrees = {
  split: {
    title: p(
      "Choose a regression-tree split from squared error",
      "Chọn điểm chia cây hồi quy bằng sai số bình phương",
    ),
    concept: p(
      "A regression tree splits records into groups and predicts a numerical value at each leaf. With squared error, the best constant prediction in a leaf is its training mean. To compare two candidate splits, sum squared residuals across individual rows. Do not give two unequally sized leaves equal weight by averaging their average losses.",
      "Cây hồi quy chia hồ sơ thành các nhóm rồi dự báo một giá trị số tại mỗi nút lá. Khi dùng sai số bình phương, giá trị dự báo cố định tốt nhất trong lá là trung bình tập huấn luyện của lá đó. Để so hai điểm chia, cộng sai số bình phương của từng dòng. Không lấy trung bình sai số từng lá rồi chia đôi nếu số dòng ở hai lá khác nhau.",
    ),
    method: p(
      "For each threshold send values equal to it to the left, fit both child means, and compare their combined squared error. Require a minimum number of rows in each child before scoring a threshold. This exercise uses a fixed grid of candidates; a full tree algorithm repeats the search recursively and may generate thresholds from the training observations.",
      "Với mỗi ngưỡng, đưa giá trị bằng ngưỡng sang trái, tính trung bình riêng của hai nút con rồi so tổng sai số bình phương. Kiểm tra mỗi nút có đủ số dòng tối thiểu trước khi chấm. Bài này dùng danh sách ngưỡng cho sẵn; thuật toán xây cây đầy đủ sẽ lặp phép tìm trên từng nhánh và có thể tạo ngưỡng từ dữ liệu huấn luyện.",
    ),
    limit: p(
      "A low training error does not establish that the split will help on future data. Compare complete trees on validation and do not interpret a split as evidence of causality.",
      "Sai số huấn luyện thấp chưa chứng minh điểm chia hữu ích với dữ liệu tương lai. Hãy so các cây hoàn chỉnh trên tập xác thực. Không dùng một điểm chia làm bằng chứng về quan hệ nhân quả.",
    ),
    scenario: p(
      "The training rows are `(order volume in thousands, handling cost in million VND)`: `[(1,8),(2,9),(4,20),(6,22)]`. Compare thresholds 2 and 4 with at least one row in each child. Report each threshold, left mean, right mean and total squared error.",
      "Các dòng huấn luyện `(lượng đơn tính theo nghìn, chi phí xử lý tính theo triệu đồng)` là `[(1,8),(2,9),(4,20),(6,22)]`. So ngưỡng 2 và 4, mỗi nút con cần ít nhất một dòng. Báo ngưỡng, trung bình trái, trung bình phải và tổng sai số bình phương.",
    ),
    walkthrough: p(
      "At threshold 2, the left costs are 8 and 9, so their mean is 8.5 and their squared error is 0.5. The right mean is 21 and squared error is 2, for a total of 2.5. Moving the threshold to 4 places the cost 20 with 8 and 9, raising their shared loss. One perfectly fitted right-side row does not compensate for those errors.",
      "Ở ngưỡng 2, các chi phí bên trái là 8 và 9, trung bình 8,5 và tổng sai số bình phương 0,5. Bên phải có trung bình 21 và tổng sai số 2, cộng lại là 2,5. Nếu dời ngưỡng tới 4, chi phí 20 vào chung nhóm với 8 và 9, làm sai số nhóm tăng. Một dòng bên phải được dự báo đúng hoàn toàn không bù được phần sai số đó.",
    ),
    code: `from statistics import mean

def compare_splits(rows, thresholds, min_leaf):
    result = []
    for t in thresholds:
        left = [y for x, y in rows if x <= t]
        right = [y for x, y in rows if x > t]
        if min(len(left), len(right)) < min_leaf:
            continue
        a, b = mean(left), mean(right)
        loss = sum((y - a) ** 2 for y in left) + sum((y - b) ** 2 for y in right)
        result.append((t, round(a, 4), round(b, 4), round(loss, 4)))
    return result`,
    sample: "compare_splits([(1,8),(2,9),(4,20),(6,22)], [2,4], 1)",
    sampleOutput: "[(2, 8.5, 21, 2.5), (4, 12.3333, 22, 88.6667)]",
    task: p(
      "Add `(3,10)` to the input and use thresholds `[2,3,4]` with a minimum child size of two. Use Python to report the feasible thresholds and choose the one with lower loss. Assert that both children at the chosen threshold meet the minimum.",
      "Thêm dòng `(3,10)`, thử ngưỡng `[2,3,4]` với yêu cầu mỗi nút ít nhất hai dòng. Dùng Python báo các ngưỡng hợp lệ và chọn ngưỡng có sai số thấp hơn. Dùng `assert` để kiểm tra cả hai nút tại ngưỡng đã chọn đều đủ số dòng.",
    ),
    alternate: "compare_splits([(1,8),(2,9),(3,10),(4,20),(6,22)], [2,3,4], 2)",
    expected: "[(2, 8.5, 17.3333, 83.1667), (3, 9, 21, 4)]",
    answer: p(
      "Threshold 4 is not eligible because only one row goes right. At threshold 3 the left has three rows and the right two. Total squared error 4 is below the other eligible candidate. Splitting is a local search; this result does not select the depth of the entire tree.",
      "Ngưỡng 4 không hợp lệ vì bên phải chỉ có một dòng. Với ngưỡng 3, bên trái có ba dòng và bên phải hai dòng. Tổng sai số bình phương 4 thấp hơn ngưỡng hợp lệ còn lại. Đây mới là chọn một điểm chia, chưa phải chọn độ sâu cả cây.",
    ),
    checks: [
      p(
        "Why is a perfect prediction for one right-side row insufficient?",
        "Vì sao một dòng bên phải được dự báo đúng hoàn toàn vẫn chưa đủ?",
      ),
      p(
        "The split is judged on the total loss from both children.",
        "Cần so tổng sai số của cả hai nút con.",
      ),
      p(
        "The split is judged only on the smaller child.",
        "Chỉ chấm nút con nhỏ hơn.",
      ),
    ],
  },
  pruning: {
    title: p(
      "Separate pruning objectives from validation choice",
      "Phân biệt hàm mục tiêu tỉa cây và việc chọn trên tập xác thực",
    ),
    concept: p(
      "Pruning simplifies a grown tree by replacing some branches with leaves. A cost-complexity criterion trades training risk against the number of leaves: `risk + alpha*leaves`. Larger alpha makes leaves cost more. This can narrow the candidate subtrees; validation still determines which size is suitable for new records.",
      "Tỉa cây là thay một số nhánh của cây đã phát triển bằng nút lá. Tiêu chí chi phí–độ phức tạp cộng sai số huấn luyện với khoản phạt theo số lá: `risk + alpha*leaves`. Alpha lớn làm mỗi lá tốn thêm nhiều hơn. Tiêu chí này giúp lập danh sách cây con để xét; cần dùng tập xác thực để chọn kích thước phù hợp với dữ liệu mới.",
    ),
    method: p(
      "Use the same training risk definition across trees and count only terminal leaves. Score the candidate list for specified values of alpha and prefer fewer leaves when objectives are equal. Separately compare validation errors on identical rows. Do not apply the training penalty again to the chosen validation rule unless the rule explicitly includes it.",
      "Dùng cùng cách đo sai số huấn luyện cho mọi cây và chỉ đếm nút tận cùng. Chấm danh sách cây con với các alpha đã cho; nếu bằng điểm thì ưu tiên cây ít lá hơn. Sau đó so sai số xác thực trên cùng dữ liệu. Không tự cộng lại khoản phạt huấn luyện vào tiêu chí xác thực nếu tiêu chí đó không yêu cầu.",
    ),
    limit: p(
      "This hand-built candidate list explains the trade-off, not the full weakest-link algorithm. Libraries can use weighted impurity rather than classification error for training risk. Read the implementation before trying to match its numerical alpha values.",
      "Danh sách cây con cho sẵn chỉ minh họa đánh đổi, không triển khai thuật toán lần lượt cắt nhánh yếu nhất. Thư viện có thể dùng độ lẫn nhãn có trọng số thay cho tỷ lệ phân loại sai. Hãy đọc cách cài đặt trước khi đối chiếu giá trị alpha.",
    ),
    scenario: p(
      "Candidate rows `(name, leaves, training risk, validation error)` are `('full',6,0.04,0.30)`, `('mid',3,0.10,0.16)`, `('stump',2,0.16,0.22)`. Compare alpha 0.01 and 0.08; separately choose the tree with minimum validation error.",
      "Các phương án `(tên, số lá, sai số huấn luyện, sai số xác thực)` là `('full',6,0.04,0.30)`, `('mid',3,0.10,0.16)`, `('stump',2,0.16,0.22)`. So alpha 0,01 và 0,08. Sau đó chọn riêng cây có sai số xác thực thấp nhất.",
    ),
    walkthrough: p(
      "At alpha 0.01 the objectives are 0.10, 0.13, 0.18; the full tree is preferred by that training criterion. At 0.08 they are 0.52, 0.34 and 0.32, favoring the stump. On validation the middle tree leads with 0.16. The training penalty and the validation estimate answer different questions.",
      "Ở alpha 0,01, ba giá trị mục tiêu là 0,10; 0,13; 0,18, nên tiêu chí huấn luyện ưu tiên cây đầy đủ. Ở 0,08, các giá trị là 0,52; 0,34; 0,32, nên ưu tiên cây chỉ chia một lần. Trên tập xác thực, cây giữa có sai số thấp nhất là 0,16. Hàm mục tiêu huấn luyện và sai số xác thực trả lời hai câu hỏi khác nhau.",
    ),
    code: `from decimal import Decimal

def prune_report(rows, alphas):
    def objective(row, alpha):
        return Decimal(str(row[2])) + Decimal(str(alpha)) * row[1]
    selected = [min(rows, key=lambda r: (objective(r, a), r[1], r[0]))[0] for a in alphas]
    validation = min(rows, key=lambda r: (r[3], r[1], r[0]))[0]
    return selected, validation`,
    sample:
      "prune_report([('full',6,0.04,0.30),('mid',3,0.10,0.16),('stump',2,0.16,0.22)], [0.01,0.08])",
    sampleOutput: "(['full', 'stump'], 'mid')",
    task: p(
      "Use Python with `('wide',5,0.06,0.26)`, `('middle',3,0.10,0.19)`, `('small',2,0.14,0.19)` and alpha values `[0.02,0.04]`. Check both training ties and the validation tie. Why should an implementation preserve the stated tie rule rather than accidentally deciding with rounding error?",
      "Dùng Python với `('wide',5,0.06,0.26)`, `('middle',3,0.10,0.19)`, `('small',2,0.14,0.19)` và alpha `[0.02,0.04]`. Kiểm tra các trường hợp bằng điểm ở huấn luyện và xác thực. Vì sao phải giữ quy tắc xử lý hòa thay vì vô tình để sai số làm tròn quyết định?",
    ),
    alternate:
      "prune_report([('wide',5,0.06,0.26),('middle',3,0.10,0.19),('small',2,0.14,0.19)], [0.02,0.04])",
    expected: "(['middle', 'small'], 'small')",
    answer: p(
      "At 0.02 wide and middle both score 0.16; middle has fewer leaves. At 0.04 middle and small both score 0.22; small wins. Their validation risks are also equal, so small wins under the stated rule. Decimal arithmetic keeps these exact decimal ties in this teaching example.",
      "Ở 0,02, wide và middle cùng bằng 0,16; middle ít lá hơn. Ở 0,04, middle và small cùng bằng 0,22; small thắng. Sai số xác thực của hai cây này cũng bằng nhau, nên ưu tiên small. Phép tính thập phân chính xác giúp giữ nguyên các trường hợp bằng nhau trong bài tập này.",
    ),
    checks: [
      p(
        "Which criterion selects the middle tree in the worked example?",
        "Trong ví dụ, tiêu chí nào chọn cây vừa?",
      ),
      p(
        "It has the lowest validation error.",
        "Cây có sai số xác thực thấp nhất.",
      ),
      p(
        "It has the lowest raw training risk.",
        "Cây có sai số huấn luyện chưa phạt thấp nhất.",
      ),
    ],
    reading: {
      title: "scikit-learn: Minimal Cost-Complexity Pruning",
      url: "https://scikit-learn.org/stable/modules/tree.html#minimal-cost-complexity-pruning",
      use: p(
        "Identify the risk term used by the library and distinguish it from the validation error in this lesson.",
        "Xác định đại lượng sai số thư viện dùng khi tỉa cây và phân biệt với sai số xác thực trong bài.",
      ),
    },
  },
  "tree-interpretation": {
    title: p(
      "Trace a tree path and audit the leaf on new records",
      "Lần theo nhánh cây và kiểm tra nút lá trên hồ sơ mới",
    ),
    concept: p(
      "A classification-tree decision can be traced as a sequence of conditions ending at a leaf. The training proportion in that leaf is a description of the training records that reached it. A tiny leaf can appear pure by chance. Report the training count alongside the proportion and see what happens on separate outcomes.",
      "Có thể giải thích quyết định của cây phân loại bằng cách lần theo các điều kiện đến một nút lá. Tỷ lệ ở đó mô tả những hồ sơ huấn luyện đã đi tới lá. Một lá ít hồ sơ có thể chỉ có một loại nhãn do tình cờ. Hãy báo số hồ sơ cùng với tỷ lệ, rồi xem kết quả trên dữ liệu riêng.",
    ),
    method: p(
      "Keep the inequalities in their original order. Route each later record to one leaf without changing the model. For each leaf compare the new count and new event rate with their training counterparts. No later records means the new event rate is unknown, not zero.",
      "Giữ đúng thứ tự và dấu bất đẳng thức của các điều kiện. Đưa từng hồ sơ phát sinh sau vào một lá mà không sửa cây. Với mỗi lá, so số hồ sơ và tỷ lệ sự kiện mới với các số khi huấn luyện. Nếu không có hồ sơ mới thì chưa tính được tỷ lệ, không được ghi 0.",
    ),
    limit: p(
      "A lower event rate than in training can reflect chance, population changes, or measurement differences. It does not prove that changing a field used by the tree would change the outcome.",
      "Tỷ lệ sự kiện thấp hơn tập huấn luyện có thể do ngẫu nhiên, do nhóm hồ sơ đổi, hoặc do cách đo khác. Kết quả đó không chứng minh chỉ cần thay đổi biến dùng để chia cây thì kết quả thực tế sẽ thay đổi.",
    ),
    scenario: p(
      "Route a case to `short` if late days are at most 2; otherwise route to `high` if exposure is at least 10 million VND, or `low`. Training counts `(records, events)` are short `(12,2)`, high `(3,3)`, low `(6,2)`. Audit later rows `(days, exposure, event)` `[(2,12,0),(4,10,1),(3,11,0),(4,6,0)]`.",
      "Đưa hồ sơ vào lá `short` nếu trễ không quá 2 ngày. Với số ngày lớn hơn 2, vào `high` nếu dư nợ từ 10 triệu đồng trở lên, còn lại vào `low`. Số liệu huấn luyện `(hồ sơ, sự kiện)`: short `(12,2)`, high `(3,3)`, low `(6,2)`. Kiểm tra các dòng mới `(ngày trễ, dư nợ, sự kiện)` `[(2,12,0),(4,10,1),(3,11,0),(4,6,0)]`.",
    ),
    walkthrough: p(
      "The first row goes to short despite exposure 12: the first branch stops the search. The second sits exactly on the exposure threshold and goes to high; so does the third. High had 3/3 events in training but only 1/2 here. Low gets one row with no event. That is a real zero, unlike a leaf that receives no rows.",
      "Dòng đầu vào short dù dư nợ 12, vì điều kiện đầu đã xác định lá. Dòng thứ hai đúng bằng ngưỡng dư nợ nên vào high, cùng với dòng thứ ba. Khi huấn luyện high có 3/3 sự kiện, nhưng đợt này chỉ 1/2. Low nhận một dòng không có sự kiện, nên tỷ lệ thật sự bằng 0, khác với lá không nhận dòng nào.",
    ),
    code: `def leaf_audit(rows):
    training = {"short": (12, 2), "high": (3, 3), "low": (6, 2)}
    observed = {name: [] for name in training}
    for days, exposure, event in rows:
        leaf = "short" if days <= 2 else "high" if exposure >= 10 else "low"
        observed[leaf].append(event)
    return [(name, n, round(events / n, 4), len(observed[name]),
             round(sum(observed[name]) / len(observed[name]), 4) if observed[name] else None)
            for name, (n, events) in training.items()]`,
    sample: "leaf_audit([(2,12,0),(4,10,1),(3,11,0),(4,6,0)])",
    sampleOutput:
      "[('short', 12, 0.1667, 1, 0.0), ('high', 3, 1.0, 2, 0.5), ('low', 6, 0.3333, 1, 0.0)]",
    task: p(
      "Download [a later leaf audit](/course-materials/practice/machine-learning/tree-leaf-audit.csv) into local Python or a notebook. Use `csv.DictReader`, casting `days`, `exposure_million_vnd` and `event` to integers. For the three leaves report training count, training rate, new count and new rate. Assert that the leaf with no new data has a missing rate.",
      "Tải [bảng kiểm tra nút lá đợt sau](/course-materials/practice/machine-learning/tree-leaf-audit.csv) vào Python trên máy hoặc notebook. Dùng `csv.DictReader` và đổi `days`, `exposure_million_vnd`, `event` thành số nguyên. Với từng lá, báo số lượng và tỷ lệ lúc huấn luyện, rồi số lượng và tỷ lệ đợt mới. Dùng `assert` để kiểm tra lá không có hồ sơ mới không được gán tỷ lệ.",
    ),
    alternate: "leaf_audit([(2,10,1),(3,10,0),(6,13,0),(7,12,1)])",
    expected:
      "[('short', 12, 0.1667, 1, 1.0), ('high', 3, 1.0, 3, 0.3333), ('low', 6, 0.3333, 0, None)]",
    practiceCode: `import csv

with open("tree-leaf-audit.csv", newline="", encoding="utf-8") as f:
    rows = [(int(r["days"]), int(r["exposure_million_vnd"]), int(r["event"]))
            for r in csv.DictReader(f)]
result = leaf_audit(rows)
assert result[2][-2:] == (0, None)
print(result)`,
    answer: p(
      "Short has one later event, not evidence for a true probability of 100%. The later rate for high is 1/3; the low leaf has no later observations. Keep that rate missing instead of treating unknown outcomes as negative evidence.",
      "Short có một hồ sơ mới và hồ sơ đó có sự kiện, chưa đủ để nói xác suất thật là 100%. High có tỷ lệ mới 1/3; low không có hồ sơ mới. Hãy để tỷ lệ của low ở trạng thái chưa biết thay vì coi thiếu dữ liệu là không có sự kiện.",
    ),
    checks: [
      p(
        "Where does the worked example's first row go?",
        "Dòng đầu của ví dụ đi vào lá nào?",
      ),
      p(
        "Short, because days equals 2 and that branch is checked first.",
        "Short, vì số ngày bằng 2 và điều kiện đó được xét trước.",
      ),
      p(
        "High, because exposure exceeds 10 million.",
        "High, vì dư nợ vượt 10 triệu đồng.",
      ),
    ],
  },
} satisfies Record<string, MlInheritedCase>;
