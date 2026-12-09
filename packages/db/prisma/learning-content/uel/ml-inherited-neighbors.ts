import { p } from "./module-kit";
import type { MlInheritedCase } from "./ml-inherited-learning";

export const mlInheritedNeighbors = {
  "example-based": {
    title: p(
      "Check whether a new case has nearby examples",
      "Kiểm tra hồ sơ mới có đủ láng giềng gần không",
    ),
    concept: p(
      "K-nearest neighbors (KNN) classifies a new row by looking up similar training rows and combining their stored labels. A vote describes the rows that were retrieved. It is not a measure of how densely the data cover this part of the feature space or the probability that the prediction is correct. For auditability, return the neighbor IDs and distances as well as the vote.",
      "Phương pháp k láng giềng gần nhất (KNN) phân loại hồ sơ mới bằng cách tìm các hồ sơ huấn luyện tương tự rồi gộp nhãn của chúng. Phiếu bầu chỉ phản ánh những hồ sơ tìm được. Nó không cho biết vùng đó có nhiều dữ liệu hay xác suất dự báo đúng là bao nhiêu. Để người khác kiểm tra, hãy trả cả mã láng giềng và khoảng cách, không chỉ trả nhãn.",
    ),
    method: p(
      "For one numerical feature, rank by absolute difference; the full lesson on metrics explains how to handle several features. Set a positive odd k and a maximum distance in advance. Require all k examples within that distance; otherwise defer classification. Break equal-distance ties using the row ID so results do not depend on storage order.",
      "Với một biến số, xếp theo trị tuyệt đối của hiệu; bài về độ đo khoảng cách sẽ mở rộng sang nhiều biến. Chốt trước k là số lẻ dương và đặt khoảng cách tối đa. Chỉ phân loại khi cả k láng giềng đều nằm trong giới hạn, nếu không thì chuyển sang kiểm tra. Nếu hai hồ sơ cách đều, dùng mã hồ sơ để quyết định thứ tự, tránh phụ thuộc vào thứ tự lưu tệp.",
    ),
    limit: p(
      "A distance limit should be checked on relevant validation cohorts. A defer rule changes which cases receive predictions, so report both error among classified cases and the fraction deferred. Do not claim higher overall accuracy by dropping the hardest cases from the denominator.",
      "Cần kiểm tra giới hạn khoảng cách trên các nhóm xác thực phù hợp. Quy tắc chuyển sang kiểm tra tay làm thay đổi tập hồ sơ được dự báo, nên phải báo cả sai số trong nhóm được phân loại và tỷ lệ chuyển đi. Đừng bỏ các hồ sơ khó khỏi mẫu số rồi nói độ chính xác toàn bộ tăng.",
    ),
    scenario: p(
      "The feature is the count of support contacts in the past month. Training rows `(ID, contacts, escalation)` are `('A',2,0)`, `('B',3,1)`, `('C',6,1)`, `('D',9,0)`. Use k=3 and distance limit 3 contacts. Compare the query with 4 contacts to the query with 20.",
      "Biến đầu vào là số lần liên hệ hỗ trợ trong tháng trước. Dữ liệu huấn luyện `(mã, số lần liên hệ, nhãn chuyển cấp)` gồm `('A',2,0)`, `('B',3,1)`, `('C',6,1)`, `('D',9,0)`. Dùng k=3 và giới hạn khoảng cách là 3 lần liên hệ. So hồ sơ mới có 4 lần với hồ sơ có 20 lần.",
    ),
    walkthrough: p(
      "At 4 contacts, the closest rows are B (distance 1), A (2) and C (2). Two labels are 1 and the third nearest distance is 2, so assign 1. At 20 contacts, D, C and B are closest. The vote is still two out of three, but their distances are 11, 14 and 17. The rule defers the case rather than treating both votes as equally useful.",
      "Với 4 lần, ba dòng gần nhất là B (cách 1), A (2) và C (2). Hai nhãn bằng 1 và láng giềng thứ ba chỉ cách 2, nên gán nhãn 1. Với 20 lần, ba dòng gần nhất là D, C và B. Vẫn có hai phiếu trên ba, nhưng khoảng cách là 11, 14 và 17. Quy tắc chuyển hồ sơ này sang kiểm tra thay vì coi hai lượt bỏ phiếu có giá trị như nhau.",
    ),
    code: `def neighbors_report(rows, query, k, max_distance):
    if k <= 0 or k % 2 == 0:
        raise ValueError("k must be positive and odd")
    ranked = sorted((abs(query - count), row_id, label) for row_id, count, label in rows)
    selected = ranked[:k]
    positive = sum(label for _, _, label in selected)
    excluded = len(selected) < k or selected[-1][0] > max_distance
    prediction = None if excluded else int(positive > k / 2)
    return [(row_id, distance) for distance, row_id, _ in selected], positive, prediction`,
    sample:
      "[neighbors_report([('A',2,0),('B',3,1),('C',6,1),('D',9,0)], q, 3, 3) for q in (4, 20)]",
    sampleOutput:
      "[([('B', 1), ('A', 2), ('C', 2)], 2, 1), ([('D', 11), ('C', 14), ('B', 17)], 2, None)]",
    task: p(
      "Set k=3 and keep the distance limit 3. Use the same training rows but run queries 6 and 13. Reverse the training list and assert that the returned rows remain in the same order. Explain why a case exactly at the distance limit is not automatically deferred.",
      "Giữ k=3 và giới hạn khoảng cách bằng 3. Dùng tập huấn luyện cũ nhưng thử hai hồ sơ có 6 và 13 lần liên hệ. Đảo ngược danh sách huấn luyện rồi dùng `assert` để kiểm tra thứ tự láng giềng không đổi. Giải thích vì sao một láng giềng đúng bằng giới hạn vẫn được tính.",
    ),
    alternate:
      "[neighbors_report([('A',2,0),('B',3,1),('C',6,1),('D',9,0)], q, 3, 3) for q in (6, 13)]",
    expected:
      "[([('C', 0), ('B', 3), ('D', 3)], 2, 1), ([('D', 4), ('C', 7), ('B', 10)], 2, None)]",
    answer: p(
      "The first query uses C, then B before D because their distances tie. The limit includes distance 3. The second query is deferred because even the closest distance is 4, despite the same positive vote count. The order is stable because sorting looks at distance and then the unique row ID.",
      "Hồ sơ thứ nhất lấy C trước rồi đến B và D; B xếp trước D vì khoảng cách bằng nhau. Khoảng cách 3 nằm trong giới hạn. Hồ sơ thứ hai bị chuyển đi vì ngay cả điểm gần nhất cũng cách 4, dù số phiếu nhãn 1 giống nhau. Việc sắp theo khoảng cách rồi theo mã duy nhất giúp kết quả không bị ảnh hưởng khi đảo tệp.",
    ),
    checks: [
      p(
        "Why is the 20-contact case deferred?",
        "Vì sao hồ sơ 20 lần liên hệ được chuyển sang kiểm tra?",
      ),
      p(
        "The furthest selected neighbor is beyond the declared limit.",
        "Láng giềng xa nhất trong nhóm đã chọn nằm ngoài giới hạn.",
      ),
      p("It has no positive votes.", "Không có phiếu nào cho nhãn 1."),
    ],
  },
  vote: {
    title: p(
      "Compare uniform voting and distance weighting",
      "So sánh bỏ phiếu đều và bỏ phiếu theo khoảng cách",
    ),
    concept: p(
      "Uniform KNN voting gives every selected training row the same weight. Inverse-distance voting uses weight 1/d for a nonzero distance d, so a close neighbor can outweigh several farther ones. Dividing positive weight by total weight gives a vote share, not an independently calibrated event probability.",
      "Khi bỏ phiếu đều, mỗi láng giềng có cùng trọng số. Nếu dùng trọng số nghịch khoảng cách, láng giềng cách d khác 0 được trọng số 1/d. Vì thế một hồ sơ rất gần có thể lấn át vài hồ sơ xa hơn. Lấy trọng số của nhãn 1 chia cho tổng trọng số cho ra tỷ lệ phiếu, không phải xác suất sự kiện đã được kiểm tra hiệu chỉnh.",
    ),
    method: p(
      "This exercise compares both rules on a list of neighbors already selected. Declare what happens with exact duplicates before dividing by distance: the weighted rule uses only exact matches, with equal weights among them. A share greater than 0.5 predicts class 1, a share below 0.5 predicts class 0, and a tie is deferred under either rule.",
      "Bài này so hai cách trên cùng danh sách láng giềng đã chọn. Trước khi chia cho khoảng cách, hãy quy định cách xử lý hồ sơ trùng hẳn: ở cách có trọng số, chỉ dùng các hồ sơ trùng và cho chúng trọng số bằng nhau. Tỷ lệ trên 0,5 cho nhãn 1, dưới 0,5 cho nhãn 0; nếu đúng 0,5 thì chuyển sang kiểm tra ở cả hai cách.",
    ),
    limit: p(
      "Duplicate predictors can carry different labels because the features omit information or labels are noisy. A tie policy is an operational choice. Compare it with alternative policies on separate, comparable cases rather than assuming weighted votes always improve predictions.",
      "Hai hồ sơ có đầu vào giống hệt vẫn có thể khác nhãn vì còn thiếu thông tin hoặc vì nhãn có sai sót. Quy tắc xử lý hòa là một lựa chọn vận hành. Hãy so với cách khác trên dữ liệu riêng, tương đương về điều kiện, thay vì mặc định có trọng số sẽ cho dự báo tốt hơn.",
    ),
    scenario: p(
      "A query has three selected neighbors. Their `(distance, class)` values are `(1,0)`, `(2,1)`, `(4,1)`. Compare the share of class 1 and the assigned class for each voting rule.",
      "Một hồ sơ mới có ba láng giềng đã chọn, với các cặp `(khoảng cách, nhãn)` là `(1,0)`, `(2,1)`, `(4,1)`. Với mỗi cách bỏ phiếu, tính tỷ lệ phiếu nhãn 1 và xác định nhãn được gán.",
    ),
    walkthrough: p(
      "The uniform share is 2/3, so class 1 wins. Inverse weights are 1, 1/2 and 1/4. Positive weight is 0.75 out of a total 1.75, for 0.4286; class 0 wins instead. The change comes from how evidence is combined, not from retrieving different neighbors.",
      "Bỏ phiếu đều cho tỷ lệ 2/3, nên nhãn 1 thắng. Các trọng số nghịch lần lượt là 1, 1/2 và 1/4. Tổng trọng số nhãn 1 là 0,75 trên 1,75, tức 0,4286; nhãn 0 thắng. Kết quả đổi do cách gộp phiếu, không phải do danh sách láng giềng thay đổi.",
    ),
    code: `from math import isclose

def vote_report(neighbors):
    exact = [label for distance, label in neighbors if distance == 0]
    uniform = sum(label for _, label in neighbors) / len(neighbors)
    if exact:
        weighted = sum(exact) / len(exact)
    else:
        weighted = sum(label / d for d, label in neighbors) / sum(1 / d for d, _ in neighbors)

    def result(share):
        label = None if isclose(share, 0.5, rel_tol=0, abs_tol=1e-12) else int(share > 0.5)
        return round(share, 4), label

    return result(uniform), result(weighted)`,
    sample: "vote_report([(1, 0), (2, 1), (4, 1)])",
    sampleOutput: "((0.6667, 1), (0.4286, 0))",
    task: p(
      "Run both policies first for `[(0,0), (0,1), (3,1)]`, then for `[(0,1), (1,0), (2,0)]`. Use Python assertions for the weighted tie on the first and the reversal on the second. Why would adding a tiny constant to each distance change the stated policy?",
      "Chạy cả hai cách trước cho `[(0,0), (0,1), (3,1)]`, sau đó cho `[(0,1), (1,0), (2,0)]`. Dùng `assert` để kiểm tra cách tính có trọng số cho kết quả hòa ở bộ đầu, và hai cách cho nhãn trái nhau ở bộ sau. Vì sao cộng một số rất nhỏ vào các khoảng cách không còn là quy tắc đã nêu?",
    ),
    alternate:
      "[vote_report([(0,0),(0,1),(3,1)]), vote_report([(0,1),(1,0),(2,0)])]",
    expected: "[((0.6667, 1), (0.5, None)), ((0.3333, 0), (1.0, 1))]",
    answer: p(
      "With two conflicting exact matches the weighted rule defers even though uniform voting favors class 1. With one exact positive match the weighted rule assigns 1, while uniform voting assigns 0. Adding a constant would give nonzero weight to farther neighbors even when exact matches exist and could resolve an intended tie without justification.",
      "Ở bộ đầu, hai hồ sơ trùng cho nhãn trái nhau: cách có trọng số chuyển đi kiểm tra dù bỏ phiếu đều chọn nhãn 1. Ở bộ sau chỉ có một hồ sơ trùng mang nhãn 1; cách có trọng số chọn 1 còn bỏ phiếu đều chọn 0. Nếu cộng một hằng số, các hồ sơ xa vẫn có phiếu dù có điểm trùng và có thể vô tình phá hòa.",
    ),
    checks: [
      p(
        "Why does class 0 win the weighted worked example?",
        "Vì sao cách tính có trọng số trong ví dụ lại chọn nhãn 0?",
      ),
      p(
        "Its one vote has more weight than the two positive votes combined.",
        "Một phiếu nhãn 0 có trọng số lớn hơn hai phiếu nhãn 1 cộng lại.",
      ),
      p(
        "There are two class-0 neighbors and one class-1 neighbor.",
        "Có hai láng giềng nhãn 0 và một láng giềng nhãn 1.",
      ),
    ],
  },
  tuning: {
    title: p(
      "Choose k on validation, then keep it fixed",
      "Chọn k trên tập xác thực rồi giữ nguyên",
    ),
    concept: p(
      "A smaller k responds to very local patterns and may follow noisy individual labels. A larger k smooths predictions, sometimes hiding a real small subgroup. Choose k using validation, with scaling, representation, voting policy and decision constraints treated as part of the same pipeline. A final test estimates the outcome of that already selected pipeline.",
      "k nhỏ bám sát vùng rất gần, nhưng dễ chạy theo một nhãn nhiễu. k lớn làm kết quả bớt dao động, đôi khi xóa mất dấu hiệu của một nhóm nhỏ có thật. Hãy chọn k trên tập xác thực, xem thang đo, cách biểu diễn, cách bỏ phiếu và giới hạn vận hành là các phần của cùng một quy trình. Tập kiểm tra chỉ dùng để đánh giá quy trình đã chọn xong.",
    ),
    method: p(
      "Compare candidates on identical validation rows. In this case flag at most two cases and choose the feasible candidate with the lowest error count. The implementation sorts by absolute distance, then uses training file order for ties; keep that order when you freeze the model. In applications with many features, measure prediction time on realistic data before choosing an indexing method.",
      "So các phương án trên cùng dòng xác thực. Trong bài này chỉ được gắn cờ tối đa hai hồ sơ; trong các phương án đáp ứng giới hạn, chọn phương án sai ít nhất. Mã xếp theo khoảng cách tuyệt đối rồi dùng thứ tự tệp huấn luyện nếu bằng nhau, vì vậy phải giữ nguyên thứ tự khi triển khai. Khi có nhiều biến, hãy đo thời gian dự báo trên dữ liệu gần thực tế trước khi chọn cách lập chỉ mục.",
    ),
    limit: p(
      "A candidate that fits capacity on validation can exceed it when later cases are concentrated in a different region. Test that constraint separately after freezing. A review cap and a fallback rule must be designed before using the final outcomes to assess them.",
      "Một phương án vừa sức trên tập xác thực có thể quá tải nếu nhiều hồ sơ đợt sau tập trung ở vùng khác. Sau khi chốt, kiểm tra riêng giới hạn này. Nếu cần thêm quy tắc giới hạn hoặc cách xử lý khi quá tải, phải thiết kế trước khi dùng kết quả cuối để đánh giá.",
    ),
    scenario: p(
      "Use training pairs `(contacts, escalation)` `[(0,0),(3,0),(4,1),(6,0),(9,1),(12,1)]`. The validation group is `[(4,0),(5,0),(8,1),(10,1)]`. Compare k=1 and k=3 using majority vote and a review capacity of two.",
      "Dùng các cặp huấn luyện `(số lần liên hệ, chuyển cấp)` `[(0,0),(3,0),(4,1),(6,0),(9,1),(12,1)]`. Tập xác thực là `[(4,0),(5,0),(8,1),(10,1)]`. So k=1 và k=3 theo đa số, với giới hạn rà hai hồ sơ.",
    ),
    walkthrough: p(
      "For x=5, the closest rows are x=4 (label 1) and x=6 (label 0), tied at distance 1; x=4 is earlier in the training list. With k=1 it predicts 1. With k=3 the next closest row, x=3, adds another 0, so the vote switches to 0. For all four validation rows, k=1 flags four and makes two errors. k=3 flags two and makes none; freeze k=3 for this comparison.",
      "Với x=5, các dòng x=4 (nhãn 1) và x=6 (nhãn 0) cùng cách 1; dòng x=4 đứng trước trong tập huấn luyện. Nếu k=1, hồ sơ nhận nhãn 1. Nếu k=3, dòng kế tiếp x=3 thêm một phiếu 0, nên nhãn đổi thành 0. Trên cả bốn hồ sơ xác thực, k=1 gắn bốn cờ và sai hai; k=3 gắn hai cờ và không sai. Chốt k=3 cho lần so sánh này.",
    ),
    code: `def validate_k(train, cases, k, limit):
    predictions = []
    for x, _ in cases:
        nearest = sorted(enumerate(train), key=lambda item: (abs(item[1][0] - x), item[0]))[:k]
        predictions.append(int(sum(row[1] for _, row in nearest) > k / 2))
    alerts = sum(predictions)
    errors = sum(pred != actual for pred, (_, actual) in zip(predictions, cases))
    return predictions, alerts, errors, alerts <= limit`,
    sample:
      "[validate_k([(0,0),(3,0),(4,1),(6,0),(9,1),(12,1)], [(4,0),(5,0),(8,1),(10,1)], k, 2) for k in (1, 3)]",
    sampleOutput: "[([1, 1, 1, 1], 4, 2, False), ([0, 0, 1, 1], 2, 0, True)]",
    task: p(
      "Keep k=3 and test on `[(4,1),(7,0),(8,0),(12,1)]` with capacity two. Use Python to count alerts and mistakes, and assert whether capacity was exceeded. Report validation and test separately. What does perfect validation classification fail to tell you about this later group?",
      "Giữ k=3 và kiểm tra trên `[(4,1),(7,0),(8,0),(12,1)]`, vẫn giới hạn hai lượt. Dùng Python đếm số cờ và số dự báo sai; dùng `assert` để kiểm tra có vượt khả năng xử lý không. Báo riêng tập xác thực và tập kiểm tra. Kết quả không sai lần nào ở tập xác thực vẫn chưa nói được gì về đợt sau?",
    ),
    alternate:
      "validate_k([(0,0),(3,0),(4,1),(6,0),(9,1),(12,1)], [(4,1),(7,0),(8,0),(12,1)], 3, 2)",
    expected: "([0, 1, 1, 1], 3, 3, False)",
    answer: p(
      "On the later group, the frozen model flags three, one above capacity, and makes three mistakes. Its validation performance did not establish stable classification or workload. Report the failed assessment for the original setting; any changes to settings or to the action rule need a new evaluation.",
      "Ở đợt sau, mô hình đã chốt gắn ba cờ, vượt giới hạn một lượt, và sai ba hồ sơ. Kết quả xác thực chưa chứng minh mô hình phân loại ổn định hay số lượt xử lý sẽ giữ nguyên. Hãy báo phương án cũ không đạt trên đợt này. Nếu đổi k hoặc đổi quy tắc xử lý, cần đánh giá lại trên dữ liệu khác.",
    ),
    checks: [
      p("Why was k=3 selected in the worked case?", "Vì sao ví dụ chọn k=3?"),
      p(
        "It meets the review limit and makes fewer errors on validation.",
        "Nó đáp ứng giới hạn rà soát và sai ít hơn trên tập xác thực.",
      ),
      p(
        "It is the best option on the final test, which chose k.",
        "Nó tốt nhất trên tập kiểm tra cuối, dùng tập đó để chọn k.",
      ),
    ],
    reading: {
      title: "ISLP Chapter 4 lab: K-Nearest Neighbors",
      url: "https://islp.readthedocs.io/en/stable/labs/Ch4-classification-lab.html#k-nearest-neighbors",
      use: p(
        "Compare the sections with one and three neighbors. Identify what changed, then check which rows were used to fit and evaluate.",
        "So các đoạn dùng một và ba láng giềng. Chỉ ra điểm khác nhau rồi kiểm tra những dòng nào được dùng để huấn luyện và đánh giá.",
      ),
    },
  },
} satisfies Record<string, MlInheritedCase>;
