import { independentPractice } from "../reading-structure";
import { p } from "./module-kit";
import type { Text } from "./types";

type Memo = {
  title: Text;
  evidence: Text;
  task: Text;
  answer: Text;
  code: string;
  output: string;
};

const memoGuide = p(
  "Write a recommendation of at most 150 words. Include your Python output, a reason the alternative was rejected, and one claim the evidence does not support.",
  "Viết khuyến nghị tối đa 150 từ. Kèm kết quả chạy Python, lý do không chọn phương án còn lại và một kết luận không thể rút ra từ dữ liệu.",
);

const memoChecks: Record<string, readonly [Text, Text, Text, Text]> = {
  learning: [
    p("Which schedule is correct?", "Lịch xử lý nào đúng?"),
    p(
      "Train on A and C; wait for E before final reporting.",
      "Huấn luyện bằng A và C; chờ E trước khi báo kết quả cuối.",
    ),
    p(
      "Train on A, B, and C; all were scored by day 12.",
      "Huấn luyện bằng A, B, C vì đều được chấm trước hoặc trong ngày 12.",
    ),
    p(
      "Treat pending E as a confirmed non-event.",
      "Coi E chưa có nhãn là không có sự kiện.",
    ),
  ],
  linear: [
    p(
      "Which forecast should advance to the next test?",
      "Nên đưa cách dự báo nào sang tập kiểm tra tiếp theo?",
    ),
    p(
      "The frozen regression, with MAE about 1.67 million VND.",
      "Hồi quy đã chốt, có MAE khoảng 1,67 triệu đồng.",
    ),
    p(
      "The last observation, with MAE about 1.67 million VND.",
      "Cách dùng mức gần nhất, có MAE khoảng 1,67 triệu đồng.",
    ),
    p(
      "The realized-market model, which could use its input at the cutoff.",
      "Mô hình dùng thị trường thực tế, vì lúc chốt đã biết đầu vào.",
    ),
  ],
  logistic: [
    p(
      "What can be reported before later outcomes arrive?",
      "Khi chưa biết kết quả ngày sau, có thể báo gì?",
    ),
    p(
      "The frozen rule would exceed capacity by three.",
      "Quy tắc đã chốt sẽ vượt giới hạn ba lượt rà.",
    ),
    p(
      "The later miss count is four, as in validation.",
      "Ngày sau bỏ sót bốn hồ sơ, giống tập xác thực.",
    ),
    p(
      "The later error cost is exactly 30.",
      "Chi phí lỗi ngày sau đúng bằng 30.",
    ),
  ],
  neighbors: [
    p(
      "Which case should be deferred?",
      "Nên chuyển hồ sơ nào sang rà thủ công?",
    ),
    p(
      "B only; its largest distance exceeds 1.5.",
      "Chỉ B, vì khoảng cách lớn nhất vượt 1,5.",
    ),
    p(
      "Neither; both have two positive votes.",
      "Không hồ sơ nào, vì cả hai đều có hai phiếu nhãn 1.",
    ),
    p(
      "Both; two reviews fit the limit.",
      "Cả hai, vì hai lượt rà không vượt giới hạn.",
    ),
  ],
  bayes: [
    p(
      "How does the copied flag change the decision?",
      "Cờ sao chép làm quyết định thay đổi thế nào?",
    ),
    p(
      "It raises the estimated probability above the alert threshold without supplying new evidence.",
      "Nó đẩy xác suất lên trên ngưỡng cảnh báo mà không thêm thông tin.",
    ),
    p(
      "It lowers the probability because there are two columns.",
      "Nó hạ xác suất vì đầu vào có hai cột.",
    ),
    p(
      "It adds new independent evidence and proves the alert is correct.",
      "Nó thêm bằng chứng độc lập và chứng minh cảnh báo đúng.",
    ),
  ],
  svm: [
    p(
      "Which comparison holds at the same budget?",
      "Nhận định nào đúng khi cùng giới hạn rà soát?",
    ),
    p(
      "RBF finds both events in two reviews; linear finds one.",
      "RBF phát hiện cả hai sự kiện trong hai lượt, còn tuyến tính phát hiện một.",
    ),
    p(
      "Linear has better precision because its scores are numerically larger.",
      "Tuyến tính có tỷ lệ đúng cao hơn vì điểm có giá trị lớn hơn.",
    ),
    p(
      "The two models have equal recall at two.",
      "Hai mô hình có độ bao phủ bằng nhau khi rà hai lượt.",
    ),
  ],
  trees: [
    p("What should the leaf audit report?", "Kết quả kiểm tra lá nên báo gì?"),
    p(
      "No later rate is estimable; the shallow tree has lower validation error.",
      "Không tính được tỷ lệ đợt sau; cây nông sai ít hơn trên tập xác thực.",
    ),
    p(
      "The later rate is zero because no row reached the leaf.",
      "Tỷ lệ đợt sau bằng 0 vì không dòng nào đến lá đó.",
    ),
    p(
      "The later rate is exactly 100%, so the deeper tree wins.",
      "Tỷ lệ đợt sau đúng 100%, nên chọn cây sâu.",
    ),
  ],
  ensembles: [
    p(
      "Which model should be taken to a later untouched test?",
      "Nên đưa mô hình nào sang lần kiểm tra chưa dùng?",
    ),
    p(
      "The tree: lower new-customer validation error and within the latency limit.",
      "Cây đơn: sai ít hơn trên tập khách mới và không vượt thời gian.",
    ),
    p(
      "The forest: its 8% out-of-bag error overrides both validation and latency.",
      "Rừng: 8% sai số ngoài mẫu quan trọng hơn cả xác thực và thời gian.",
    ),
    p(
      "The forest: correlated feature importance proves a causal improvement.",
      "Rừng: mức độ quan trọng của các biến tương quan chứng minh tác động nhân quả.",
    ),
  ],
};

export const mlSectionMemos = {
  learning: {
    title: p(
      "Decide which outcomes can enter training",
      "Quyết định nhãn nào được đưa vào tập huấn luyện",
    ),
    evidence: p(
      "A simulated lender freezes a model at the end of day 12. Each row is (ID, scoring day, day outcome is known): A (4,9), B (6,13), C (8,12), D (13,16), E (14,19). Cases scored after day 12 are a later evaluation group; review the report at the end of day 17. The amount at scoring is a permitted input, but a collection note is entered only after the outcome.",
      "Bên cho vay giả lập chốt mô hình cuối ngày 12. Mỗi dòng là (mã, ngày chấm điểm, ngày biết kết quả): A (4,9), B (6,13), C (8,12), D (13,16), E (14,19). Hồ sơ chấm sau ngày 12 thuộc nhóm đánh giá về sau; đọc báo cáo cuối ngày 17. Số tiền lúc chấm có thể dùng, còn ghi chú thu hồi chỉ được nhập sau khi biết kết quả.",
    ),
    task: p(
      "Write Python that partitions IDs into training, too-late labels for old rows, known later outcomes, and pending later outcomes. State the cutoff comparison and which column would leak. Is the test ready for a final report on both later cases?",
      "Viết Python chia mã thành bốn nhóm: huấn luyện, hồ sơ cũ nhưng nhãn đến muộn, hồ sơ mới đã biết kết quả và hồ sơ mới chưa biết. Nêu cách so với mốc thời gian và cột nào gây rò rỉ. Đã đến lúc báo kết quả cuối cho cả hai hồ sơ mới chưa?",
    ),
    answer: p(
      "A and C train; day 12 counts. B is excluded from training because its label arrives after the freeze. D can be scored now; E must remain pending until day 19. The collection note cannot be used at scoring. Do not report a final score from D alone as if it described both cases.",
      "A và C được dùng để huấn luyện; đúng ngày 12 vẫn tính. B bị loại vì nhãn đến sau thời điểm chốt. Có thể đánh giá D ngay, nhưng E vẫn chưa biết đến ngày 19. Không dùng ghi chú thu hồi lúc chấm điểm. Không lấy kết quả riêng D làm kết quả cuối cho cả hai hồ sơ.",
    ),
    code: `rows = [('A',4,9), ('B',6,13), ('C',8,12), ('D',13,16), ('E',14,19)]
cutoff, audit = 12, 17
print([k for k,s,y in rows if s <= cutoff and y <= cutoff])
print([k for k,s,y in rows if s <= cutoff < y])
print([k for k,s,y in rows if cutoff < s <= audit and y <= audit])
print([k for k,s,y in rows if cutoff < s <= audit < y])`,
    output: "['A', 'C']\n['B']\n['D']\n['E']",
  },
  linear: {
    title: p(
      "Choose a cash forecast for a later test",
      "Chọn dự báo dòng tiền để kiểm tra ở kỳ sau",
    ),
    evidence: p(
      "Three weekly outflows in million VND were 18, 24 and 20. A frozen regression gave 20, 22 and 19. A last-observation baseline gave 17, 18 and 24. All those predictions were logged before their weeks began. A separate regression using the future month's realized market return gives a reported MAE of 0.4, but that feature was not available at forecast time.",
      "Ba khoản chi theo tuần là 18, 24 và 20 triệu đồng. Hồi quy đã chốt dự báo 20, 22 và 19. Cách dùng mức gần nhất dự báo 17, 18 và 24. Các dự báo đó được ghi trước khi mỗi tuần bắt đầu. Một hồi quy khác dùng tỷ suất thị trường thực tế của tháng sau cho MAE 0,4, nhưng chưa có biến đó lúc dự báo.",
    ),
    task: p(
      "Write Python to compute row-level absolute errors and MAE for the two eligible forecasts. Recommend one to carry forward to an untouched later test. Explain why the attractive market-based result is not in the ranked comparison.",
      "Viết Python tính sai số tuyệt đối từng tuần và MAE cho hai dự báo hợp lệ. Chọn một cách để mang sang đợt kiểm tra chưa dùng. Giải thích vì sao kết quả thấp của mô hình dùng thị trường không được xếp chung.",
    ),
    answer: p(
      "Regression errors are [2,2,1], MAE 1.6667. Baseline errors are [1,6,4], MAE 3.6667. Carry the regression forward, but three weeks are not proof of stable performance. The third result describes a model conditional on a realized value, not an eligible forecast.",
      "Hồi quy sai [2,2,1], MAE 1,6667. Cách dùng mức gần nhất sai [1,6,4], MAE 3,6667. Chọn hồi quy để kiểm tra tiếp, nhưng ba tuần chưa chứng minh kết quả ổn định. Kết quả thứ ba dựa vào giá trị đã xảy ra, không phải dự báo hợp lệ tại thời điểm chốt.",
    ),
    code: `actual = [18,24,20]
for name, predictions in [('regression',[20,22,19]), ('last-value',[17,18,24])]:
    errors = [abs(y-p) for y,p in zip(actual,predictions,strict=True)]
    print(name, errors, round(sum(errors)/len(errors),4))`,
    output: "regression [2, 2, 1] 1.6667\nlast-value [1, 6, 4] 3.6667",
  },
  logistic: {
    title: p(
      "Choose a review threshold with asymmetric costs",
      "Chọn ngưỡng rà soát khi chi phí hai loại lỗi khác nhau",
    ),
    evidence: p(
      "A validation batch has 14 confirmed events. Threshold 0.60 produces 13 alerts, of which 10 are true. Threshold 0.75 produces 9 alerts, of which 7 are true. At most 13 can be reviewed; each false alert costs 2 and each miss costs 6. On a later unlabeled day, the 0.60 threshold would send 16 alerts.",
      "Tập xác thực có 14 sự kiện đã xác nhận. Ngưỡng 0,60 gắn 13 cờ, đúng 10. Ngưỡng 0,75 gắn 9 cờ, đúng 7. Chỉ rà được tối đa 13; báo động nhầm tốn 2, bỏ sót tốn 6. Vào một ngày sau chưa có nhãn thật, ngưỡng 0,60 sẽ gắn 16 cờ.",
    ),
    task: p(
      "Use Python to calculate false alerts, misses, cost, and validation feasibility for each rule. Select the validation threshold and state what to report for the later day. Which quantity cannot yet be computed for that day?",
      "Dùng Python tính báo động nhầm, bỏ sót, tổng chi phí và khả năng đáp ứng giới hạn của từng ngưỡng. Chọn ngưỡng từ tập xác thực rồi nêu cần báo gì vào ngày sau. Đại lượng nào chưa tính được trong ngày đó?",
    ),
    answer: p(
      "Threshold 0.60 gives 3 false alerts and 4 misses, costing 30; 0.75 gives 2 and 7, costing 46. Both fit validation capacity; choose 0.60. Later it would exceed capacity by three reviews. Without labels, final error cost and recall are unknown; changing the rule would need new validation and test data.",
      "Ngưỡng 0,60 có 3 báo động nhầm và 4 bỏ sót, tốn 30; ngưỡng 0,75 có 2 và 7, tốn 46. Cả hai đều vừa sức trên tập xác thực; chọn 0,60. Ở ngày sau sẽ vượt ba lượt rà. Chưa có nhãn nên chưa tính được tổng chi phí lỗi và độ bao phủ; nếu đổi quy tắc, cần dữ liệu xác thực và kiểm tra mới.",
    ),
    code: `for threshold, alerts, true in [(0.60,13,10),(0.75,9,7)]:
    false, miss = alerts-true, 14-true
    print(threshold, false, miss, 2*false+6*miss, alerts<=13)
print('excess',16-13)`,
    output: "0.6 3 4 30 True\n0.75 2 7 46 True\nexcess 3",
  },
  neighbors: {
    title: p(
      "Decide whether the nearest examples are close enough",
      "Quyết định các láng giềng có đủ gần để gán nhãn",
    ),
    evidence: p(
      "For each new case the frozen KNN pipeline has three neighbors with standardized distances and binary labels. A: (0.4,1), (0.8,1), (1.1,0). B: (0.7,0), (1.0,1), (2.6,1). A review is needed instead of a model label if any selected distance exceeds 1.5. Exactly one case can be deferred for review.",
      "Với mỗi hồ sơ mới, quy trình KNN đã chốt cho ba láng giềng có khoảng cách chuẩn hóa và nhãn nhị phân. A: (0,4;1), (0,8;1), (1,1;0). B: (0,7;0), (1,0;1), (2,6;1). Nếu có láng giềng cách quá 1,5 thì chuyển sang rà thủ công thay vì gán nhãn. Đội chỉ rà được một hồ sơ.",
    ),
    task: p(
      "Use Python to report positive vote count, largest selected distance, and the assigned label or deferral for each case. Does capacity suffice? Explain why the two vote counts alone cannot decide which case warrants review.",
      "Dùng Python báo số phiếu nhãn 1, khoảng cách lớn nhất và kết quả gán nhãn hay chuyển đi cho từng hồ sơ. Đội có đủ lượt rà không? Giải thích vì sao chỉ biết số phiếu không đủ để quyết định hồ sơ nào cần rà.",
    ),
    answer: p(
      "Both have two positive votes. A's maximum 1.1 passes the distance check and it gets label 1. B's 2.6 fails and it is deferred. One deferral fits capacity; neither vote estimates the probability of a real event.",
      "Cả hai có hai phiếu nhãn 1. A có khoảng cách lớn nhất 1,1 nên đạt điều kiện và nhận nhãn 1. B có 2,6 nên phải chuyển đi. Một hồ sơ vừa sức đội; cả hai lượt bỏ phiếu đều không phải xác suất của sự kiện thật.",
    ),
    code: `groups = {'A':[(0.4,1),(0.8,1),(1.1,0)], 'B':[(0.7,0),(1.0,1),(2.6,1)]}
deferred = 0
for name, neighbors in groups.items():
    count = sum(label for _,label in neighbors)
    furthest = max(distance for distance,_ in neighbors)
    deferred += furthest > 1.5
    print(name, count, furthest, 'defer' if furthest>1.5 else int(count>1))
print('fits',deferred<=1)`,
    output: "A 2 1.1 1\nB 2 2.6 defer\nfits True",
  },
  bayes: {
    title: p(
      "Test whether a copied flag creates false confidence",
      "Kiểm tra cờ sao chép có làm mô hình tự tin quá mức không",
    ),
    evidence: p(
      "One in five messages is urgent in training. A phrase occurs in 75% of urgent messages and 25% of others. A column made from the same phrase was accidentally copied as a second flag. The operational rule would send a message to immediate review above probability 0.60.",
      "Trong tập huấn luyện, một phần năm tin nhắn là khẩn. Một cụm từ có mặt trong 75% tin khẩn và 25% tin còn lại. Cột tạo từ cụm từ bị sao chép thành một cờ thứ hai. Quy tắc vận hành chuyển xem ngay khi xác suất lớn hơn 0,60.",
    ),
    task: p(
      "Use Python to compare the posterior for one occurrence with a Naive Bayes score treating the copied flags as independent. Decide whether the alert changes and recommend how to evaluate the fix on later messages.",
      "Dùng Python tính xác suất sau khi thấy một cờ rồi so với cách Naive Bayes coi hai cờ sao chép là độc lập. Cảnh báo có đổi không? Đề xuất cách kiểm tra bản sửa trên các tin nhắn về sau.",
    ),
    answer: p(
      "One flag gives 0.15/(0.15+0.20)=0.4286; two copied flags give 0.1125/(0.1125+0.05)=0.6923. The copied flag triggers an alert without new evidence. Remove the duplicate when fitting, validate the resulting probability scale and threshold, and reserve an untouched test.",
      "Một cờ cho 0,15/(0,15+0,20)=0,4286; hai cờ sao chép cho 0,1125/(0,1125+0,05)=0,6923. Cờ chép lại tạo cảnh báo mà không có thông tin mới. Bỏ cột trùng khi huấn luyện, kiểm tra xác suất và ngưỡng trên tập xác thực, rồi giữ riêng một tập kiểm tra chưa dùng.",
    ),
    code: `for copies in (1,2):
    pos = 0.2 * 0.75**copies
    neg = 0.8 * 0.25**copies
    posterior = pos/(pos+neg)
    print(copies,round(posterior,4),posterior>0.60)`,
    output: "1 0.4286 False\n2 0.6923 True",
  },
  svm: {
    title: p(
      "Compare two SVMs at the same review budget",
      "So hai SVM với cùng giới hạn rà soát",
    ),
    evidence: p(
      "Two SVMs produce scores for four held-out cases in ID order: A (event 1, linear 1.8, RBF 0.7), B (0, 1.6, 0.2), C (1, 0.9, 0.5), D (0, −0.2, −0.5). The team reviews the top two per model. The scores have not been converted to probabilities.",
      "Hai SVM cho điểm bốn hồ sơ theo mã: A (nhãn 1, tuyến tính 1,8, RBF 0,7), B (0; 1,6; 0,2), C (1; 0,9; 0,5), D (0; −0,2; −0,5). Đội rà hai hồ sơ có điểm cao nhất theo từng mô hình. Chưa có bước đổi điểm sang xác suất.",
    ),
    task: p(
      "Use Python to sort each model's cases by descending score and break any ties by ID. Report chosen IDs, precision and recall at two. Can the magnitude of one model's score be used in a comparison of probabilities?",
      "Dùng Python xếp hồ sơ theo điểm giảm dần từng mô hình; nếu hòa thì xếp theo mã. Báo mã được chọn, tỷ lệ đúng trong lượt rà và tỷ lệ phát hiện trong các sự kiện thật. Có được lấy độ lớn điểm của hai mô hình để so xác suất không?",
    ),
    answer: p(
      "Linear reviews A and B, finding one of two events with one false alert. RBF reviews A and C, finding both with no false alert. RBF has better recall at the same workload in this small evaluation. A larger decision score is not evidence of a larger calibrated probability across models.",
      "Mô hình tuyến tính rà A và B, phát hiện một trong hai sự kiện và có một báo động nhầm. RBF rà A và C, phát hiện cả hai và không báo nhầm. RBF bao phủ tốt hơn ở cùng khối lượng trong nhóm nhỏ này. Điểm quyết định lớn hơn không chứng minh xác suất đã hiệu chỉnh cao hơn giữa các mô hình.",
    ),
    code: `rows = [('A',1,1.8,0.7),('B',0,1.6,0.2),('C',1,0.9,0.5),('D',0,-0.2,-0.5)]
for name,col in [('linear',2),('RBF',3)]:
    selected = sorted(rows,key=lambda row:(-row[col],row[0]))[:2]
    found = sum(row[1] for row in selected)
    print(name,[row[0] for row in selected],found/len(selected),found/sum(row[1] for row in rows))`,
    output: "linear ['A', 'B'] 0.5 0.5\nRBF ['A', 'C'] 1.0 1.0",
  },
  trees: {
    title: p(
      "Choose a tree and reject a fragile leaf claim",
      "Chọn cây và bác kết luận thiếu căn cứ về một lá",
    ),
    evidence: p(
      "Two trees are validated on the same 40 later records. A shallow tree has 5 leaves, 8 validation mistakes and 10 training mistakes. A deeper tree has 18 leaves, 11 validation mistakes and 0 training mistakes. One leaf of the deeper tree had 2 training positives in 2 records, but no later rows reached that leaf. Both use the same training records and outcome definition.",
      "Hai cây được xác thực trên cùng 40 hồ sơ mới. Cây nông có 5 lá, sai 8 trên tập xác thực và 10 trên tập huấn luyện. Cây sâu có 18 lá, sai 11 trên tập xác thực và không sai khi huấn luyện. Một lá của cây sâu có 2 nhãn dương trong 2 hồ sơ huấn luyện, nhưng không hồ sơ mới nào tới đó. Hai cây dùng cùng tập huấn luyện và định nghĩa kết quả.",
    ),
    task: p(
      "Calculate the two validation error rates in Python. Implement a guard that emits no later rate when the leaf denominator is zero. Recommend a candidate for an untouched test. Explain why the deeper leaf's training proportion is not its later event probability.",
      "Dùng Python tính hai tỷ lệ sai xác thực. Thêm điều kiện để không tính tỷ lệ đợt sau khi mẫu số bằng 0. Chọn một cây để kiểm tra trên dữ liệu chưa dùng. Giải thích vì sao tỷ lệ huấn luyện của lá sâu không phải xác suất sự kiện đợt sau.",
    ),
    answer: p(
      "The rates are 20% and 27.5%; the shallow tree is the better choice under this validation criterion. The pure leaf training count is two, with no opportunity to estimate a later rate. Report unknown, not zero or 100%, for that leaf on this validation set.",
      "Hai tỷ lệ là 20% và 27,5%; theo tiêu chí xác thực, chọn cây nông. Lá thuần chỉ có hai hồ sơ huấn luyện và không có dữ liệu để tính tỷ lệ sau. Trên tập xác thực này phải báo chưa biết cho lá đó, không báo 0 hay 100%.",
    ),
    code: `for name, mistakes in [('shallow',8),('deep',11)]:
    print(name,100*mistakes/40)
later_count,later_events = 0,0
print(later_events/later_count if later_count else None)`,
    output: "shallow 20.0\ndeep 27.5\nNone",
  },
  ensembles: {
    title: p(
      "Separate out-of-bag checks from release evidence",
      "Phân biệt kiểm tra ngoài mẫu bootstrap với bằng chứng triển khai",
    ),
    evidence: p(
      "A forest has a row-level out-of-bag error of 8%. Some customers have multiple rows. On a validation batch of 50 completely new customers, a single tree makes 9 mistakes and the forest makes 10. The forest takes 55 ms at the 95th percentile; the tree takes 18 ms. The release limit is 40 ms. Important input columns are correlated measurements from the same source.",
      "Rừng có tỷ lệ lỗi ngoài mẫu bootstrap theo dòng là 8%. Một số khách có nhiều dòng. Trên tập xác thực có 50 khách hoàn toàn mới, cây đơn sai 9, rừng sai 10. Thời gian dự báo ở phân vị 95 là 55 ms với rừng và 18 ms với cây. Giới hạn triển khai là 40 ms. Một số cột quan trọng là phép đo tương quan từ cùng một nguồn.",
    ),
    task: p(
      "Use Python to tabulate validation error and latency eligibility. Recommend one candidate for a later untouched test. State why row-level out-of-bag evidence cannot settle performance on new customers, and why feature importance does not show cause and effect.",
      "Dùng Python lập bảng tỷ lệ lỗi xác thực và kiểm tra có đạt giới hạn thời gian không. Chọn ứng viên để kiểm tra trên dữ liệu chưa dùng. Nêu vì sao kết quả ngoài mẫu theo dòng chưa trả lời hiệu quả trên khách mới và vì sao mức độ quan trọng của biến không chỉ ra nhân quả.",
    ),
    answer: p(
      "The tree has 18% validation error and meets the limit; the forest has 20% and fails it. Prefer the tree for untouched testing. A tree that omitted one row can still have trained on the same customer's other rows. Importance can reflect dependence on correlated measurements, not what an intervention would do.",
      "Cây sai 18% và đạt giới hạn; rừng sai 20% và không đạt. Ưu tiên cây để kiểm tra độc lập. Một cây bỏ sót một dòng vẫn có thể học từ dòng khác của cùng khách. Mức độ quan trọng có thể phản ánh mô hình dựa vào các phép đo tương quan, không dự báo tác động của một can thiệp.",
    ),
    code: `for name, misses, p95 in [('tree',9,18),('forest',10,55)]:
    print(name,100*misses/50,p95,p95<=40)`,
    output: "tree 18.0 18 True\nforest 20.0 55 False",
  },
} satisfies Record<string, Memo>;

export function mlMemoUpdates() {
  return Object.entries(mlSectionMemos).map(([key, memo]) => {
    const [prompt, correct, first, second] = memoChecks[key]!;
    const body = (lang: 0 | 1) =>
      [
        lang ? "## Hồ sơ tình huống" : "## Case file",
        memo.evidence[lang],
        independentPractice(
          [
            p(
              `${memo.task[0]}\n\n${memoGuide[0]}`,
              `${memo.task[1]}\n\n${memoGuide[1]}`,
            ),
            p(
              `${memo.answer[0]}\n\n\x60\x60\x60python\n${memo.code}\n\x60\x60\x60`,
              `${memo.answer[1]}\n\n\x60\x60\x60python\n${memo.code}\n\x60\x60\x60`,
            ),
          ],
          lang,
        ),
      ].join("\n\n");
    return {
      id: `machine-learning-${key}-${key}-decision-memo`,
      title: memo.title[0],
      titleVi: memo.title[1],
      estimatedMinutes: 23,
      content: body(0),
      contentVi: body(1),
      completionCheck: {
        prompt: prompt[0],
        promptVi: prompt[1],
        correct: 1,
        options: [first[0], correct[0], second[0]],
        optionsVi: [first[1], correct[1], second[1]],
        explanation: memo.answer[0],
        explanationVi: memo.answer[1],
      },
    };
  });
}
