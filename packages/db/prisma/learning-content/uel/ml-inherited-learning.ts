import { p } from "./module-kit";
import type { Text } from "./types";

export type MlInheritedCase = {
  title: Text;
  concept: Text;
  method: Text;
  limit: Text;
  scenario: Text;
  walkthrough: Text;
  code: string;
  sample: string;
  sampleOutput: string;
  task: Text;
  alternate: string;
  expected: string;
  answer: Text;
  practiceCode?: string;
  checks: readonly [Text, Text, Text];
  reading?: { title: string; url: string; use: Text };
};

export const mlInheritedLearning = {
  paradigms: {
    title: p(
      "Choose the task and define the target",
      "Chọn bài toán và xác định biến cần dự báo",
    ),
    concept: p(
      "Choose the learning task from the decision you need to make, not from the columns you happen to have. Forecasting an amount with historical amounts as labels is supervised regression. Predicting whether a known event will occur is supervised classification. Grouping merchants by usage without known group labels is unsupervised learning. Reinforcement learning concerns a series of actions whose rewards and next states can depend on earlier actions.",
      "Hãy bắt đầu từ quyết định cần đưa ra, không phải từ danh sách cột đang có. Có số tiền thực tế trong quá khứ và muốn dự báo một số tiền mới? Đó là hồi quy có giám sát. Muốn dự báo một sự kiện có xảy ra hay không? Đó là phân loại có giám sát. Muốn tìm các nhóm điểm bán có cách sử dụng dịch vụ giống nhau mà chưa biết nhãn nhóm? Đó là học không giám sát. Học tăng cường xem xét cả chuỗi hành động: hành động hôm nay có thể làm thay đổi trạng thái và phần thưởng về sau.",
    ),
    method: p(
      "Before fitting anything, write down one observation, its scoring time, the future interval and what counts as an event. A stored signal is not a valid target merely because it is easy to query. For a fixed next-seven-day forecast, include events on days t+1 through t+7. If records have not arrived through day t+7, leave the entire target unknown instead of assuming zero.",
      "Trước khi huấn luyện, hãy ghi rõ một dòng đại diện cho ai hoặc cái gì, chấm điểm lúc nào, dự báo đến khi nào và tính sự kiện theo quy tắc nào. Đừng chọn một cột làm biến đích chỉ vì cột đó dễ lấy. Nếu dự báo cho bảy ngày tiếp theo, tính từ ngày t+1 đến hết ngày t+7. Nếu dữ liệu mới đến trước mốc t+7, để trống nhãn thay vì coi những ngày chưa có dữ liệu là không phát sinh.",
    ),
    limit: p(
      "The observed cash outflow labels can evaluate forecasts under the existing policy. They do not tell us what the same merchants would have done under a reminder policy that was never used.",
      "Dòng tiền thực tế dùng được để đánh giá dự báo trong điều kiện chính sách hiện tại. Nó không cho biết chính những điểm bán đó sẽ làm gì nếu áp dụng một chính sách nhắc nhở chưa từng được thử.",
    ),
    scenario: p(
      "For one merchant, build one weekly-outflow label per scoring date. The file is complete through day 12. Outflows, in million VND, are 3 on day 3, 5 on day 4, 8 on day 10, and 2 on day 11. Score at the end of days 3, 4, and 6.",
      "Với một điểm bán, hãy lập nhãn tổng tiền chi trong tuần kế tiếp cho từng ngày chấm điểm. Dữ liệu đã đầy đủ đến hết ngày 12. Tiền chi lần lượt là 3 triệu ngày 3, 5 triệu ngày 4, 8 triệu ngày 10 và 2 triệu ngày 11. Chấm điểm vào cuối các ngày 3, 4 và 6.",
    ),
    walkthrough: p(
      "The label for day 3 uses days 4–10: 5 + 8 = 13 million. Day 4 uses days 5–11: 8 + 2 = 10 million. Day 6 needs records through day 13, so its label is unknown even though we can already see some outflows. Python represents the missing label as `None`, separately from a true zero.",
      "Nhãn của ngày 3 tính từ ngày 4 đến hết ngày 10: 5 + 8 = 13 triệu. Nhãn của ngày 4 tính từ ngày 5 đến hết ngày 11: 8 + 2 = 10 triệu. Ngày 6 cần dữ liệu đến hết ngày 13, nên chưa có nhãn dù ta đã thấy một phần tiền chi. Trong Python, dùng `None` cho nhãn chưa biết, khác với số 0 khi đã đủ dữ liệu.",
    ),
    code: `def labels(score_days, records, complete_through, horizon):
    totals = []
    for t in score_days:
        if t + horizon > complete_through:
            totals.append(None)
            continue
        totals.append(sum(amount for day, amount in records if t < day <= t + horizon))
    return totals`,
    sample: "labels([3, 4, 6], [(3, 3), (4, 5), (10, 8), (11, 2)], 12, 7)",
    sampleOutput: "[13, 10, None]",
    task: p(
      "Modify the Python inputs for a three-day horizon and scoring days `[2, 5, 6, 7]`. All records are complete through day 9; use `[(2, 4), (4, 6), (5, 1)]`, in million VND. Return the amounts in scoring order. Add assertions for a true zero and for an unavailable label. Would converting each complete label to `amount >= 5` change the kind of task?",
      "Sửa đầu vào Python: dự báo ba ngày kế tiếp tại các ngày `[2, 5, 6, 7]`. Dữ liệu đã đầy đủ đến hết ngày 9; dùng `[(2, 4), (4, 6), (5, 1)]` với đơn vị triệu đồng. Trả kết quả theo thứ tự ngày chấm điểm. Dùng `assert` để kiểm tra một nhãn bằng 0 và một nhãn chưa biết. Nếu đổi các nhãn đã biết thành `amount >= 5` thì loại bài toán có đổi không?",
    ),
    alternate: "labels([2, 5, 6, 7], [(2, 4), (4, 6), (5, 1)], 9, 3)",
    expected: "[7, 0, 0, None]",
    answer: p(
      "The first total is 6 + 1, not 4 + 6 + 1. Days 5 and 6 have complete future intervals with no outflow. Day 7 includes day 10, which is not observed. For the known labels, the cutoff makes the target binary: predicting it is classification, not regression. Keep the missing label missing.",
      "Tổng đầu tiên là 6 + 1, không cộng 4 triệu của chính ngày chấm điểm. Sau ngày 5 và ngày 6 đều có đủ ba ngày dữ liệu và không phát sinh tiền chi. Ngày 7 cần cả ngày 10 nên nhãn chưa biết. Đổi các nhãn đã biết về hai giá trị theo ngưỡng sẽ chuyển từ hồi quy sang phân loại. Không gán nhãn cho ngày chưa đủ dữ liệu.",
    ),
    checks: [
      p(
        "Which record belongs in the label for day 3?",
        "Khoản nào thuộc nhãn của ngày 3?",
      ),
      p("The 8 million on day 10", "8 triệu đồng ở ngày 10"),
      p("The 2 million on day 11", "2 triệu đồng ở ngày 11"),
    ],
  },
  sources: {
    title: p(
      "Measure which outcomes are actually observed",
      "Kiểm tra hồ sơ nào thật sự có kết quả",
    ),
    concept: p(
      "An observed label records an outcome under a stated procedure. A rule such as flagging any overdue payment after seven days can stand in for a label, but it may not agree with a completed review. A blank outcome is neither an observed negative nor the same thing as a proxy. Label coverage can change because review policy changes, even if the underlying outcomes do not.",
      "Nhãn quan sát được phản ánh kết quả thu theo một quy trình đã nêu. Chẳng hạn, có thể tạm gán cờ theo quy tắc quá hạn bảy ngày, nhưng cờ đó không nhất thiết trùng với kết luận sau khi rà soát. Ô kết quả để trống không phải là kết quả âm đã xác nhận, cũng không phải nhãn tạm gán. Chỉ cần đổi chính sách rà soát, tỷ lệ hồ sơ có kết quả đã có thể đổi dù hành vi khách hàng không đổi.",
    ),
    method: p(
      "Count every eligible record, then count records with observed outcomes, then count events among those observed. Divide the observed count by the eligible count for coverage. Divide events by the observed count for the observed event rate. Compare these quantities separately; if no record is reviewed, the observed event rate is undefined.",
      "Đếm tất cả hồ sơ đủ điều kiện, sau đó đếm số hồ sơ đã có kết quả và số sự kiện trong nhóm đã có kết quả. Lấy số đã có kết quả chia cho số đủ điều kiện để tính tỷ lệ có nhãn. Lấy số sự kiện chia cho số đã có kết quả để tính tỷ lệ sự kiện quan sát được. Báo riêng hai tỷ lệ; nếu chưa rà hồ sơ nào thì không tính được tỷ lệ sự kiện quan sát.",
    ),
    limit: p(
      "The reviewed event rate is not automatically the intake event rate. If review favors cases that already look risky, even excellent performance on reviewed cases need not carry over to everyone. Record the selection policy and, when feasible, review a probability sample from the target population.",
      "Tỷ lệ sự kiện trong nhóm đã rà không đương nhiên là tỷ lệ của mọi hồ sơ tiếp nhận. Nếu quy trình ưu tiên hồ sơ có dấu hiệu rủi ro, điểm tốt trên nhóm đã rà chưa nói lên hiệu quả với toàn bộ hồ sơ. Hãy ghi lại cách chọn hồ sơ; nếu có thể, lấy mẫu xác suất từ đúng nhóm mà mô hình sẽ phục vụ.",
    ),
    scenario: p(
      "A screening team groups eligible cases by intake channel. At a branch the outcome column is `1, 0, 0, None`; online it is `1, 1, None, None, None`. A `1` means a confirmed event, a `0` a reviewed non-event, and `None` a record without a completed review.",
      "Nhóm sàng lọc chia hồ sơ đủ điều kiện theo kênh tiếp nhận. Tại quầy, cột kết quả là `1, 0, 0, None`; trực tuyến là `1, 1, None, None, None`. Số `1` nghĩa là đã xác nhận có sự kiện, `0` là đã rà và xác nhận không có, còn `None` là chưa rà xong.",
    ),
    walkthrough: p(
      "The branch coverage is 3/4 = 0.75, and the event rate among reviewed cases is 1/3, about 0.3333. The online coverage is 2/5 = 0.40, while its observed event rate is 2/2 = 1.00. This does not establish that all five online cases are events. The lower coverage means more outcomes are unknown.",
      "Tại quầy, 3/4 hồ sơ có kết quả (0,75); trong số đã rà, 1/3 có sự kiện (xấp xỉ 0,3333). Trực tuyến, 2/5 hồ sơ có kết quả (0,40), và cả hai hồ sơ đã rà đều có sự kiện (2/2 = 1,00). Không thể từ đó kết luận cả năm hồ sơ trực tuyến đều có sự kiện. Số hồ sơ chưa biết kết quả ở kênh này còn nhiều hơn.",
    ),
    code: `def summarize(outcomes):
    reviewed = [y for y in outcomes if y is not None]
    coverage = round(len(reviewed) / len(outcomes), 4)
    observed_rate = round(sum(reviewed) / len(reviewed), 4) if reviewed else None
    return (coverage, observed_rate)`,
    sample: "[summarize([1, 0, 0, None]), summarize([1, 1, None, None, None])]",
    sampleOutput: "[(0.75, 0.3333), (0.4, 1.0)]",
    task: p(
      "Download [the new intake cohort](/course-materials/practice/machine-learning/channel-reviews.csv) and open it in local Python or upload it into your notebook. Read it with `csv.DictReader`; `outcome` is blank, `0`, or `1`. Group by `channel`, convert blank cells to `None`, and run `summarize` on each channel. Report coverage and the reviewed event rate. Which channel needs more evidence before you can even report its reviewed event rate?",
      "Tải [bảng hồ sơ đợt mới](/course-materials/practice/machine-learning/channel-reviews.csv) rồi mở bằng Python trên máy hoặc đưa vào notebook. Đọc bằng `csv.DictReader`; cột `outcome` có ô trống hoặc giá trị `0`, `1`. Nhóm theo cột `channel`, đổi ô trống thành `None` rồi chạy `summarize` cho từng kênh. Báo tỷ lệ có nhãn và tỷ lệ sự kiện trong nhóm đã rà. Kênh nào còn thiếu dữ liệu đến mức chưa thể tính tỷ lệ thứ hai?",
    ),
    alternate:
      "[summarize([0, 1, None, 1, None, 0]), summarize([None, None, None])]",
    expected: "[(0.6667, 0.5), (0.0, None)]",
    answer: p(
      "The order is branch, partner. At the branch, 4 of 6 cases were reviewed and 2 of those 4 had the event. At the partner all 3 outcomes are unknown. `0.0` coverage is valid; a zero event rate would be unsupported. A filter such as `if y` would also drop the reviewed zeros and inflate the rate.",
      "Kết quả theo thứ tự tại quầy, đối tác. Tại quầy đã rà 4 trong 6 hồ sơ; 2 trong 4 hồ sơ đó có sự kiện. Cả 3 hồ sơ của đối tác đều chưa biết kết quả. Tỷ lệ có nhãn bằng 0, nhưng không có căn cứ báo tỷ lệ sự kiện bằng 0. Nếu lọc bằng `if y`, bạn sẽ bỏ nhầm các kết quả `0` đã xác nhận và làm tỷ lệ sự kiện tăng sai.",
    ),
    checks: [
      p(
        "What is the denominator of the branch's observed event rate in the worked example?",
        "Mẫu số của tỷ lệ sự kiện quan sát tại quầy trong ví dụ là bao nhiêu?",
      ),
      p("3 reviewed records", "3 hồ sơ đã rà"),
      p("4 eligible records", "4 hồ sơ đủ điều kiện"),
    ],
  },
  generalization: {
    title: p(
      "Compare models on data they did not see",
      "So sánh mô hình trên dữ liệu chưa dùng để học",
    ),
    concept: p(
      "A fitted model and a nearest-neighbor rule store different things. A linear model uses coefficients learned from training examples; nearest neighbors retains the examples to compare with a new row. Both can fit past data closely and still fail on new cases. Compare errors under a split that represents how predictions will be made.",
      "Mô hình tuyến tính giữ lại các hệ số ước lượng từ dữ liệu huấn luyện. Phương pháp láng giềng gần nhất giữ lại các ví dụ để so với từng hồ sơ mới. Dù lưu thông tin khác nhau, cả hai đều có thể dự báo rất sát dữ liệu cũ nhưng làm kém trên dữ liệu mới. Hãy so sai số trên một cách chia dữ liệu phản ánh đúng lúc đưa mô hình vào sử dụng.",
    ),
    method: p(
      "Choose a simple baseline, then score each candidate on the same cases in the same units. Keep customer IDs together if the goal is to predict for unseen customers; use time blocks when the goal is forward prediction. An in-period validation set and a later cohort can reveal different problems, but the later cohort only stays a test if you do not tune using it.",
      "Chọn một mốc so sánh đơn giản rồi chấm các mô hình trên cùng hồ sơ và cùng đơn vị. Nếu mục tiêu là dự báo cho khách mới, đừng để các dòng của cùng khách rơi vào cả hai tập. Nếu dự báo tương lai, hãy chia theo thời gian. Tập xác thực cùng giai đoạn và tập hồ sơ phát sinh sau có thể bộc lộ những vấn đề khác nhau. Tuy nhiên, tập phát sinh sau chỉ còn là tập kiểm tra nếu bạn không dùng nó để chỉnh mô hình.",
    ),
    limit: p(
      "A large training–validation gap is a warning, not proof of its cause. Changed customer mix, timing, or measurement practice can increase error too. Inspect cohort sizes, baseline errors and tradeoffs before reaching a diagnosis.",
      "Sai số tăng từ tập huấn luyện sang tập xác thực là dấu hiệu cần xem kỹ, không phải bằng chứng về nguyên nhân. Thành phần khách hàng, thời điểm hoặc cách đo thay đổi cũng có thể làm sai số tăng. Hãy kiểm tra số hồ sơ, sai số của mô hình chuẩn và mức chênh trước khi kết luận.",
    ),
    scenario: p(
      "Compare recorded errors in million VND. In each row, the data give `[actual, baseline, flexible]`. Two development rows are `[5, 6, 5]`, `[10, 8, 10]`; two validation rows for new merchants are `[6, 5, 3]`, `[11, 9, 17]`. Compute mean absolute error (MAE) separately per group.",
      "So sai số dự báo theo đơn vị triệu đồng. Mỗi dòng có dạng `[thực tế, mô hình chuẩn, mô hình linh hoạt]`. Hai dòng phát triển là `[5, 6, 5]`, `[10, 8, 10]`; hai dòng xác thực trên điểm bán mới là `[6, 5, 3]`, `[11, 9, 17]`. Tính sai số tuyệt đối trung bình (MAE) riêng cho từng tập.",
    ),
    walkthrough: p(
      "On development rows the baseline MAE is (1 + 2)/2 = 1.5 million, and the flexible model has no error. On validation, baseline MAE stays at (1 + 2)/2 = 1.5 million; the flexible model's MAE rises to (3 + 6)/2 = 4.5 million. For the choice based on these validation rows, keep the baseline. Two rows are too few to claim the difference will repeat at scale.",
      "Trên tập phát triển, MAE của mô hình chuẩn là (1 + 2)/2 = 1,5 triệu, còn mô hình linh hoạt không sai dòng nào. Trên tập xác thực, mô hình chuẩn vẫn có MAE là (1 + 2)/2 = 1,5 triệu, còn MAE của mô hình linh hoạt tăng lên (3 + 6)/2 = 4,5 triệu. Nếu chọn dựa trên tập xác thực này thì giữ mô hình chuẩn. Hai dòng là quá ít để khẳng định chênh lệch đó sẽ lặp lại trên nhiều hồ sơ.",
    ),
    code: `def errors(rows):
    baseline_error = sum(abs(actual - base) for actual, base, _ in rows)
    flexible_error = sum(abs(actual - flex) for actual, _, flex in rows)
    return (baseline_error / len(rows), flexible_error / len(rows))`,
    sample:
      "[errors([[5, 6, 5], [10, 8, 10]]), errors([[6, 5, 3], [11, 9, 17]])]",
    sampleOutput: "[(1.5, 0.0), (1.5, 4.5)]",
    task: p(
      "Run the function on development rows `[[7, 8, 7], [13, 11, 13], [4, 4, 4]]` and later validation rows `[[8, 5, 8], [15, 9, 12], [4, 4, 7]]`. Write a Python assertion that checks which model has lower MAE on this validation sample. Why is copying the previous case's recommendation inappropriate?",
      "Chạy hàm cho tập phát triển `[[7, 8, 7], [13, 11, 13], [4, 4, 4]]` và tập xác thực phát sinh sau `[[8, 5, 8], [15, 9, 12], [4, 4, 7]]`. Viết lệnh `assert` để kiểm tra mô hình nào có MAE thấp hơn trên tập xác thực này. Vì sao không thể lấy nguyên khuyến nghị từ ví dụ trước?",
    ),
    alternate:
      "[errors([[7, 8, 7], [13, 11, 13], [4, 4, 4]]), errors([[8, 5, 8], [15, 9, 12], [4, 4, 7]])]",
    expected: "[(1.0, 0.0), (3.0, 2.0)]",
    answer: p(
      "The flexible model's error increases to 2 million, but that is still below the baseline's 3 million. Select the lower validation MAE in this comparison, then freeze the choice for an untouched test. A training–validation gap by itself does not imply that the baseline is better.",
      "MAE của mô hình linh hoạt tăng lên 2 triệu, nhưng vẫn thấp hơn mức 3 triệu của mô hình chuẩn. Trong lần so sánh này, chọn mô hình có MAE xác thực thấp hơn rồi giữ nguyên lựa chọn khi sang tập kiểm tra độc lập. Chỉ thấy sai số tăng giữa hai tập chưa đủ để kết luận mô hình chuẩn tốt hơn.",
    ),
    checks: [
      p(
        "Which worked-example result should guide the choice?",
        "Trong ví dụ, nên dựa vào kết quả nào để chọn mô hình?",
      ),
      p(
        "The two models' MAE on the same validation rows",
        "MAE của hai mô hình trên cùng các dòng xác thực",
      ),
      p(
        "Only the flexible model's zero development error",
        "Chỉ nhìn MAE bằng 0 của mô hình linh hoạt trên tập phát triển",
      ),
    ],
    reading: {
      title: "An Introduction to Statistical Learning with Python, Figure 2.9",
      url: "https://websites.umich.edu/yuekai/datasci415/assets/pdf/ISLP_website.pdf#page=39",
      use: p(
        "Compare the gray training and red test curves. Could the model with the smallest training error have a larger test error? The figure uses MSE (squared errors), not the MAE used here.",
        "So đường sai số huấn luyện màu xám với đường sai số kiểm tra màu đỏ. Mô hình có sai số huấn luyện nhỏ nhất có thể sai nhiều hơn trên tập kiểm tra không? Hình dùng MSE (sai số bình phương), không dùng MAE như ví dụ ở đây.",
      ),
    },
  },
} satisfies Record<string, MlInheritedCase>;
