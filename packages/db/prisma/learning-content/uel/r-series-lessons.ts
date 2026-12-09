import { check } from "./r-returns-examples";
import type { SeriesExample } from "./r-series-examples";
import type { SeriesTopic } from "./r-series-topics";
import type { Text } from "./types";

export type SeriesLesson = {
  topic: SeriesTopic;
  title: Text;
  minutes: number;
  example: SeriesExample;
  context: Text;
  result: Text;
  contrast: Text;
  task: Text;
  solution: Text;
  check: ReturnType<typeof check>;
};

export const printSeriesAnswer = 'cat(round(answer, 4), "\\n")';
const print = printSeriesAnswer;

export const seriesLessons: Record<string, SeriesLesson> = {
  "time-index-concept": {
    topic: "calendar",
    title: [
      "Audit missing sessions before taking lags",
      "Rà soát phiên thiếu trước khi tạo độ trễ",
    ],
    minutes: 19,
    example: "calendar",
    context: [
      "Riverbank receives eight raw closing-quote rows for eight scheduled sessions. That does not establish complete coverage: one session was revised, another has no quote, and the weekend was never scheduled to trade. The target is a usable series on the scheduled dates, not a row count that happens to match.",
      "Riverbank nhận tám dòng giá đóng cửa cho tám phiên dự kiến. Hai số bằng nhau không bảo đảm đủ dữ liệu: một phiên được sửa, một phiên thiếu giá và cuối tuần vốn không có lịch. Mục tiêu là chuỗi dùng được trên ngày dự kiến, không phải số dòng tình cờ bằng số phiên.",
    ],
    result: [
      "April 16 contributes one price, 104 thousand VND, from revision 2. The eight calendar dates contain seven observed prices because April 15 is absent. The chart's horizontal axis advances one scheduled session at a time: there is a marked break on April 15, but no blank row for April 18 or 19.",
      "Ngày 16/4 đóng góp một mức giá 104 nghìn đồng từ bản 2. Trong tám ngày lịch phiên có bảy giá quan sát vì 15/4 vắng. Trục ngang tiến theo từng phiên dự kiến: đường đứt có đánh dấu tại 15/4 nhưng không có dòng trống cho 18 hay 19/4.",
    ],
    contrast: [
      "If you insert every calendar date instead, a normal weekend looks like two failures of the price feed. If you use only observed quote dates, the outage disappears. Use the calendar that matches the question and document exceptions.",
      "Nếu chèn mọi ngày lịch, cuối tuần bình thường trông như hai ngày nguồn giá lỗi. Nếu chỉ dùng ngày có giá thì mất dấu sự cố. Chọn lịch phù hợp với câu hỏi và ghi rõ ngoại lệ.",
    ],
    task: [
      "Assume a verified close of 103 appears for April 15, revision 1. Add it to a copy of the quote file. Predict which raw and aligned counts and which chart mark will change, then run the script.",
      "Giả sử có giá đóng cửa xác nhận 103 cho 15/4, bản 1. Thêm vào bản sao tệp giá. Dự đoán số dòng gốc, số giá sau ghép và dấu trên hình thay đổi thế nào rồi chạy mã.",
    ],
    solution: [
      "Raw rows rise from 8 to 9, aligned observed prices from 7 to 8, and scheduled sessions stay at 8. The dashed missing-date marker and line break disappear. Two raw records still refer to April 16.",
      "Dòng gốc tăng từ 8 lên 9, giá quan sát sau ghép tăng từ 7 lên 8, số phiên dự kiến vẫn là 8. Đường đánh dấu ngày thiếu và chỗ đứt biến mất. Ngày 16/4 vẫn có hai dòng gốc.",
    ],
    check: check(
      [
        "Match the supplied session keys to the observed keys and print the count of unobserved sessions.",
        "Ghép khóa phiên đã cho với khóa có quan sát rồi in số phiên không quan sát được.",
      ],
      "schedule <- c(11, 12, 13, 14, 17)\nobserved <- c(14, 11, 17)",
      print,
      "2",
      "sum(is.na(match(schedule, observed)))",
    ),
  },
  "time-index-worked": {
    topic: "calendar",
    title: [
      "Reconcile duplicate quote revisions",
      "Đối soát các phiên bản giá trùng ngày",
    ],
    minutes: 18,
    example: "revisions",
    context: [
      "A later file may correct a close without adding a new session. Riverbank uses (date, revision) as the version key. Revision 2 supersedes revision 1 for reporting, but a forecast made while only revision 1 was published must not see version 2.",
      "Tệp sau có thể sửa giá đóng cửa mà không thêm phiên mới. Riverbank dùng (ngày, phiên bản) làm khóa. Bản 2 thay bản 1 cho báo cáo, nhưng dự báo khi mới công bố bản 1 không được thấy bản 2.",
    ],
    result: [
      "Sorting by date and then descending revision puts 2 before 1 for April 16. The first row per date retains 104 rather than 103.5, a positive correction of 0.5 thousand VND. The raw revision audit still shows both values. Two records with the same date and revision fail validation; the code cannot infer which is authoritative.",
      "Sắp ngày rồi phiên bản giảm dần đưa bản 2 trước bản 1 cho 16/4. Dòng đầu mỗi ngày giữ 104 thay vì 103,5, hiệu chỉnh tăng 0,5 nghìn đồng. Bảng kiểm gốc vẫn thấy cả hai giá. Hai dòng cùng ngày và cùng phiên bản sẽ không qua kiểm tra; mã không thể tự suy ra giá nào có thẩm quyền.",
    ],
    contrast: [
      "Averaging the two revisions gives 103.75, a value never published as the close. Taking the last input row is also wrong because the file is unsorted. The newest confirmed version is a documented choice; retain the discarded versions in a separate audit table.",
      "Lấy trung bình hai bản cho 103,75, một giá chưa từng được công bố làm giá đóng cửa. Lấy dòng nhập cuối cũng sai vì tệp chưa sắp. Chọn bản xác nhận mới nhất là quy tắc có ghi nhận; giữ các bản thay thế trong bảng kiểm riêng.",
    ],
    task: [
      "Suppose revision 3 later reports 103.8 for April 16. Using the same version policy, identify the current price, the correction relative to revision 2, and the version available to a forecast made before revision 2 existed.",
      "Giả sử bản 3 sau đó báo 103,8 cho 16/4. Theo cùng quy tắc, xác định giá hiện hành, hiệu chỉnh so với bản 2 và bản có sẵn cho dự báo trước khi có bản 2.",
    ],
    solution: [
      "The current close is 103.8; the update from 104 is −0.2 thousand VND. The earlier forecast could use 103.5 only if revision 1 was already published. If the input contains a third version, use the two latest versions for the update size, not the first-to-latest difference.",
      "Giá hiện hành là 103,8; so với 104 là −0,2 nghìn đồng. Dự báo trước đó chỉ được dùng 103,5 nếu bản 1 đã công bố. Khi có bản thứ ba, lấy hai bản mới nhất để tính mức hiệu chỉnh lần này, không lấy bản đầu so bản mới nhất.",
    ],
    check: check(
      [
        "Use the highest revision and print its price minus the price in the immediately previous revision.",
        "Dùng bản cao nhất rồi in giá bản đó trừ giá của bản ngay trước.",
      ],
      "revision <- c(2, 3, 1)\nprice <- c(95, 96.4, 95.5)",
      print,
      "1.4",
      "diff(tail(price[order(revision)], 2))",
    ),
  },
  "time-index-practice": {
    topic: "calendar",
    title: [
      "Separate a one-session return from a gap-spanning return",
      "Tách lợi suất một phiên và lợi suất qua khoảng thiếu",
    ],
    minutes: 18,
    example: "returns",
    context: [
      "A one-session simple return is 100 × (close / prior scheduled close − 1). Both prices must be observed. Riverbank needs an honest estimate of daily changes even though a legitimate longer-period holding return can still be computed across an outage.",
      "Lợi suất đơn một phiên là 100 × (giá đóng cửa / giá đóng cửa phiên dự kiến trước − 1). Cần quan sát cả hai giá. Riverbank muốn đo biến động ngày trung thực dù vẫn tính được lợi suất nắm giữ dài hơn qua sự cố.",
    ],
    result: [
      "April 14 uses 102/100 − 1 = 2%. With no April 15 close, both returns ending April 15 and April 16 are unknown. The April 14–16 endpoint calculation gives (104/102 − 1) × 100 = 1.9608%, over two scheduled transitions. April 20 uses April 17's 103 because that was the prior scheduled session, giving (105/103 − 1) × 100 = 1.9417%. Only five of the seven scheduled transitions yield one-session returns.",
      "Ngày 14/4 cho 102/100 − 1 = 2%. Thiếu giá 15/4 khiến cả lợi suất kết thúc ngày 15 và 16/4 chưa biết. Tính từ hai đầu mút 14–16/4 được (104/102 − 1) × 100 = 1,9608%, qua hai lần chuyển phiên. Ngày 20/4 dùng giá 103 của 17/4 vì đó là phiên trước, cho (105/103 − 1) × 100 = 1,9417%. Chỉ năm trong bảy lần chuyển phiên có lợi suất một phiên.",
    ],
    contrast: [
      "Forward-filling 102 into April 15 would make the first return 0% and the second 1.9608%, assigning the entire move to one day without evidence. Either interval could have been negative; the endpoint return alone cannot recover the path.",
      "Điền giá trước 102 vào 15/4 sẽ cho lợi suất đầu 0% và sau 1,9608%, dồn biến động vào một ngày không có bằng chứng. Một trong hai kỳ có thể âm; lợi suất hai đầu mút không khôi phục được đường đi.",
    ],
    task: [
      "Suppose the missing confirmed price is 101 rather than 103. Calculate both newly observable returns and multiply their gross factors (one plus each decimal return).",
      "Giả sử giá xác nhận thiếu là 101 thay vì 103. Tính hai lợi suất nay quan sát được rồi nhân hai hệ số tăng trưởng (1 cộng mỗi lợi suất dạng thập phân).",
    ],
    solution: [
      "The April 15 return becomes −0.9804% and April 16 becomes +2.9703%. The product (101/102) × (104/101) equals 104/102, so the two-transition return is still +1.9608%. Both daily observations are now justified.",
      "Lợi suất 15/4 là −0,9804% và 16/4 là +2,9703%. Tích (101/102) × (104/101) bằng 104/102, nên lợi suất hai lần chuyển phiên vẫn +1,9608%. Nay có căn cứ cho cả hai lợi suất từng phiên.",
    ],
    check: check(
      [
        "Print the number of defined one-session returns; do not count the first level as a return.",
        "In số lợi suất một phiên xác định được; không tính mức đầu thành lợi suất.",
      ],
      "p <- c(98, NA, 100, 102, 101, NA, 104)",
      print,
      "2",
      "sum(is.finite(p[-1] / head(p, -1) - 1))",
    ),
  },
  "uel-finance-r-r-series-reading": {
    topic: "ar",
    title: [
      "Derive a next-month forecast from an AR(1) regression",
      "Tính dự báo tháng tới từ hồi quy AR(1)",
    ],
    minutes: 22,
    example: "ar",
    context: [
      "The treasury desk wants a January forecast from information available through December 2023. Regress monthly changes rather than levels for this example, then convert the prediction back into a balance. This is a conditional one-step forecast, not a promise of the next balance.",
      "Bộ phận ngân quỹ cần dự báo tháng 1 từ thông tin có đến tháng 12/2023. Trong ví dụ này hồi quy thay đổi tháng thay vì mức rồi chuyển dự báo về số dư. Đây là dự báo có điều kiện một bước, không phải cam kết số dư tới.",
    ],
    result: [
      "Sixty levels produce 59 changes and then 58 aligned change/lag pairs. The fitted slope is about 0.772 and the implied mean change about 0.004 billion VND. From the last change, 2.458, the forecast is roughly 0.004 + 0.772 × (2.458 − 0.004) ≈ 1.898. Add that change to December's 73.003 to get a January level of about 74.901. The script uses the unrounded coefficients.",
      "Sáu mươi mức tạo 59 sai phân rồi 58 cặp thay đổi–độ trễ. Hệ số góc khoảng 0,772; trung bình thay đổi hàm ý khoảng 0,004 tỷ đồng. Từ thay đổi cuối 2,458, dự báo xấp xỉ 0,004 + 0,772 × (2,458 − 0,004) ≈ 1,898. Cộng vào 73,003 của tháng 12 được mức tháng 1 khoảng 74,901. Mã dùng hệ số chưa làm tròn.",
    ],
    contrast: [
      "For φ = 0 the forecast change would equal the mean whatever happened in December; φ near 1 makes the last departure more persistent. If |φ| ≥ 1, do not interpret α/(1−φ) as a stationary long-run mean.",
      "Với φ = 0, dự báo thay đổi bằng trung bình bất kể tháng 12 ra sao; φ gần 1 làm độ lệch cuối dai dẳng hơn. Nếu |φ| ≥ 1, không diễn giải α/(1−φ) là trung bình dài hạn của chuỗi dừng.",
    ],
    task: [
      "For a separate model with mean change 0.4, slope 0.6, last change −1.6 and last balance 80, compute the next change and level. Check by converting the mean to an intercept.",
      "Với mô hình khác có trung bình thay đổi 0,4, hệ số góc 0,6, thay đổi cuối −1,6 và số dư cuối 80, tính thay đổi và mức tới. Kiểm tra bằng đổi trung bình sang hệ số chặn.",
    ],
    solution: [
      "The predicted change is 0.4 + 0.6 × (−1.6 − 0.4) = −0.8 and the level is 79.2. The intercept is 0.4 × (1−0.6) = 0.16, and 0.16 + 0.6 × (−1.6) gives the same change.",
      "Thay đổi dự báo là 0,4 + 0,6 × (−1,6 − 0,4) = −0,8; mức là 79,2. Hệ số chặn bằng 0,4 × (1−0,6) = 0,16; 0,16 + 0,6 × (−1,6) cho cùng thay đổi.",
    ],
    check: check(
      [
        "Use the given mean and slope to predict next month's balance from the last level and change.",
        "Dùng trung bình và hệ số góc cho sẵn để dự báo số dư tháng tới từ mức và thay đổi cuối.",
      ],
      "mu <- 0.5\nphi <- 0.7\nprevious <- 3\nlevel <- 92",
      print,
      "94.25",
      "level + mu + phi * (previous - mu)",
    ),
  },
  "uel-finance-r-r-series-lab": {
    topic: "ar",
    title: [
      "Lab: Compare persistence under different AR slopes",
      "Thực hành: So độ dai dẳng theo hệ số AR",
    ],
    minutes: 19,
    example: "ar",
    context: [
      "In the comparison below, start with a generic observed value of 110 and a mean of 100. Change only the AR coefficient in the first two scenarios. The balance file then gives an estimated rather than hypothetical coefficient, with monthly change as the modeled series.",
      "Trong công cụ dưới đây, bắt đầu với giá trị quan sát chung 110 và trung bình 100. Chỉ đổi hệ số AR ở hai kịch bản đầu. Tệp số dư sau đó cho hệ số ước lượng thay vì giả định, với chuỗi mô hình là thay đổi theo tháng.",
    ],
    result: [
      "With coefficient 0.60, 60% of the deviation 10 remains next period, giving 106. With 0.20 only 2 remains, giving 102. In the fitted treasury example, the coefficient near 0.772 retains most of the last change's deviation from the mean. The predicted change is 1.898 billion VND; it is not a forecast level of 1.898.",
      "Với hệ số 0,60, kỳ tới còn 60% của độ lệch 10 nên dự báo 106. Với 0,20 chỉ còn 2, cho 102. Trong ví dụ ngân quỹ đã khớp, hệ số gần 0,772 giữ lại phần lớn độ lệch của thay đổi cuối so với trung bình. Thay đổi dự báo 1,898 tỷ đồng, không phải mức dự báo 1,898.",
    ],
    contrast: [
      "A negative coefficient below zero but above −1 flips the sign of the predicted deviation while reducing its magnitude. Do not confuse persistence with a guaranteed monotonic path; future innovations remain unknown.",
      "Hệ số âm nhưng lớn hơn −1 đảo dấu độ lệch dự báo và thu nhỏ độ lớn. Không nhầm dai dẳng với đường đi chắc chắn đơn điệu; nhiễu tương lai chưa biết.",
    ],
    task: [
      "Use a last value of 92 and mean 100. Compare coefficients 0.75 and −0.25. Say which crosses the mean and why.",
      "Dùng giá trị cuối 92 và trung bình 100. So hệ số 0,75 và −0,25. Nêu trường hợp nào vượt qua trung bình và vì sao.",
    ],
    solution: [
      "The start deviation is −8. At 0.75 it becomes −6, giving 94 below the mean. At −0.25 it becomes +2, giving 102 above the mean. Only the negative coefficient changes the sign.",
      "Độ lệch đầu là −8. Với 0,75 còn −6 nên dự báo 94 dưới trung bình. Với −0,25 thành +2 nên dự báo 102 trên trung bình. Chỉ hệ số âm đổi dấu.",
    ],
    check: check(
      [
        "Print the first forecast minus the second, holding last change and the mean fixed.",
        "In dự báo thứ nhất trừ dự báo thứ hai, giữ cố định thay đổi cuối và trung bình.",
      ],
      "last <- -3\nmu <- 1\nphi <- c(0.5, -0.25)",
      print,
      "-3",
      "(phi[1] - phi[2]) * (last - mu)",
    ),
  },
  "stationarity-concept": {
    topic: "stationarity",
    title: [
      "Compare levels and first differences",
      "So sánh mức và sai phân bậc một",
    ],
    minutes: 21,
    example: "differences",
    context: [
      "A manager points at a treasury balance that begins at 85 and ends near 87 and says it is stable. Nearby endpoints are not evidence of stationarity: there may have been persistent swings, a systematic change in the mean, or a differently variable period in between.",
      "Quản lý thấy số dư bắt đầu ở 85 và kết thúc gần 87 nên bảo chuỗi ổn định. Hai đầu mút gần nhau không chứng minh tính dừng: giữa kỳ có thể dao động dai dẳng, đổi mức trung bình có hệ thống hoặc có giai đoạn biến động khác.",
    ],
    result: [
      "The level plot shows long swings that the endpoints hide. First differences remove the starting level and show month-to-month movement around a reference line at 0. The first 24 changes average −0.318, the last 24 average +0.837 billion VND per month, and their sample standard deviations are 1.375 and 1.686. Those sample differences warrant investigation; even if the synthetic process is stable, sampling and serial dependence can make windows look different.",
      "Đồ thị mức cho thấy các nhịp dao động dài mà hai đầu mút che khuất. Sai phân bỏ mức gốc, cho biến động từng tháng quanh mốc tham chiếu 0. Hai mươi bốn sai phân đầu trung bình −0,318, 24 sai phân cuối trung bình +0,837 tỷ đồng mỗi tháng; độ lệch chuẩn mẫu là 1,375 và 1,686. Khác biệt cần xem xét; kể cả quá trình giả lập ổn định, lấy mẫu và phụ thuộc trễ có thể làm các đoạn trông khác nhau.",
    ],
    contrast: [
      "A deterministic trend has a specified path in the mean; a random walk accumulates shocks permanently. A first difference may look stable in either case. The choice between a trend model and a differenced model matters for how shocks are projected.",
      "Xu thế tất định có đường kỳ vọng xác định; bước ngẫu nhiên tích lũy cú sốc lâu dài. Sai phân có thể trông ổn định trong cả hai. Chọn mô hình xu thế hay sai phân sẽ ảnh hưởng cách dự phóng cú sốc.",
    ],
    task: [
      "Use the first four levels in the CSV to compute all three first differences. Compare the sign to the visual movement, then take a second difference and describe what it now measures.",
      "Dùng bốn mức đầu tệp CSV để tính ba sai phân bậc một. So dấu với hướng trên đồ thị, rồi lấy sai phân bậc hai và diễn giải nó đo gì.",
    ],
    solution: [
      "The three monthly changes are −0.888, −1.155 and −2.076 billion VND. The second differences are −0.267 and −0.921: the size of the decline accelerated. They measure a change in monthly changes, not the change in the balance itself.",
      "Ba thay đổi tháng là −0,888; −1,155 và −2,076 tỷ đồng. Sai phân bậc hai là −0,267 và −0,921: mức giảm tăng lên. Chúng đo thay đổi của biến động tháng chứ không phải biến động số dư trực tiếp.",
    ],
    check: check(
      [
        "Print the largest first difference, retaining its sign.",
        "In sai phân bậc một lớn nhất, giữ dấu.",
      ],
      "y <- c(54, 50, 53, 61, 59)",
      print,
      "8",
      "max(diff(y))",
    ),
  },
  "stationarity-worked": {
    topic: "stationarity",
    title: [
      "Distinguish a cash change from a growth rate",
      "Phân biệt thay đổi số dư với tỷ lệ tăng trưởng",
    ],
    minutes: 18,
    example: "growth",
    context: [
      "Treasury needs the amount of cash gained or lost; performance reporting may need a proportional change. Absolute change is current minus previous in billion VND. Simple growth is current/previous − 1. Log growth is log(current) − log(previous) and needs both balances strictly positive.",
      "Ngân quỹ cần số tiền tăng giảm; báo cáo hiệu quả có thể cần thay đổi tương đối. Thay đổi tuyệt đối là mức hiện tại trừ mức trước theo tỷ đồng. Tăng trưởng đơn là hiện tại/trước − 1. Tăng trưởng log là log(hiện tại) − log(trước), cần cả hai số dư dương.",
    ],
    result: [
      "From 85 to 84.112, the cash change is −0.888 billion VND. Relative to 85, simple growth is −1.04471%, while 100 × the log ratio is −1.05020. The numbers are close for this small move but not the same. `expm1(log_growth / 100)` converts back to the simple decimal return.",
      "Từ 85 xuống 84,112, số dư đổi −0,888 tỷ đồng. So với 85, tăng trưởng đơn là −1,04471%, còn 100 nhân log tỷ số là −1,05020. Hai số gần nhau khi biến động nhỏ nhưng không giống nhau. `expm1(log_growth / 100)` chuyển lại lợi suất đơn dạng thập phân.",
    ],
    contrast: [
      "A fall from 100 to 50 has −50% simple growth but about −69.31 log percentage points. Dollar differences add across months, and log growth rates add on positive levels. Simple rates compound by multiplication of gross factors.",
      "Từ 100 xuống 50 cho tăng trưởng đơn −50% nhưng log nhân 100 khoảng −69,31. Thay đổi tiền cộng được qua tháng; tăng trưởng log cũng cộng được nếu mức dương. Lợi suất đơn gộp bằng nhân hệ số tăng trưởng.",
    ],
    task: [
      "Take January through March 2019. Compute the two log changes and add them; confirm that the sum equals the single log ratio of March over January.",
      "Lấy tháng 1 đến tháng 3/2019. Tính hai thay đổi log rồi cộng; xác nhận tổng bằng một log tỷ số tháng 3 trên tháng 1.",
    ],
    solution: [
      "The balances are 85, 84.112 and 82.957. log(84.112/85) + log(82.957/84.112) = log(82.957/85). Convert that sum with expm1 to get the total simple change, −2.4035%, rather than adding the two simple rates.",
      "Các số dư là 85; 84,112 và 82,957. log(84,112/85) + log(82,957/84,112) = log(82,957/85). Dùng expm1 cho tổng log để được thay đổi đơn cả kỳ −2,4035%, không cộng hai tỷ lệ đơn.",
    ],
    check: check(
      [
        "Print cumulative simple growth in percent using the first and last levels.",
        "In tăng trưởng đơn lũy kế theo phần trăm từ mức đầu và mức cuối.",
      ],
      "y <- c(125, 100, 110)",
      print,
      "-12",
      "100 * (tail(y, 1) / y[1] - 1)",
    ),
  },
  "stationarity-practice": {
    topic: "stationarity",
    title: [
      "Identify a policy break before differencing again",
      "Nhận diện gãy do chính sách trước khi sai phân thêm",
    ],
    minutes: 20,
    example: "shift",
    context: [
      "Suppose treasury moves a permanent 8 billion VND reserve into the reported account beginning January 2022. This is a level shift at a known date, not eight extra billion of organic growth every month. A policy indicator is 0 before the effective month and 1 from that month onward.",
      "Giả sử ngân quỹ chuyển khoản dự trữ cố định 8 tỷ đồng vào tài khoản báo cáo từ tháng 1/2022. Đây là thay đổi mức vào ngày đã biết, không phải mỗi tháng tăng trưởng nội tại thêm tám tỷ. Biến chỉ báo chính sách bằng 0 trước tháng hiệu lực và 1 từ tháng đó.",
    ],
    result: [
      "In the original data December is 73.581 and January is 75.941, so their difference is 2.360. The reporting change raises January to 83.941 but leaves December unchanged, creating a one-time difference of 10.360. February already shares the new reporting rule; both months have +8, so the February difference stays 4.203.",
      "Dữ liệu gốc tháng 12 là 73,581 và tháng 1 là 75,941 nên chênh 2,360. Quy tắc báo cáo nâng tháng 1 lên 83,941 nhưng không đổi tháng 12, tạo sai phân nhất thời 10,360. Tháng 2 cùng quy tắc mới; hai tháng đều cộng 8 nên sai phân tháng 2 vẫn 4,203.",
    ],
    contrast: [
      "A one-month promotion that adds 8 in January and then expires is a pulse in levels, not a step. Its first differences add +8 in January and −8 in February. A second difference of the original step would also introduce an opposite-signed artificial spike in February.",
      "Chương trình chỉ cộng 8 vào tháng 1 rồi hết là cú sốc tạm thời trên mức, không phải bước nhảy lâu dài. Sai phân thêm +8 vào tháng 1 và −8 vào tháng 2. Sai phân bậc hai của bước nhảy ban đầu cũng tạo nhọn nhân tạo ngược dấu vào tháng 2.",
    ],
    task: [
      "Replace the permanent policy with `8 * (date == date[k])`. Predict the reported January and February changes and explain what separates the policy story from a claim based only on one large residual.",
      "Đổi chính sách cố định thành `8 * (date == date[k])`. Dự đoán thay đổi báo cáo tháng 1 và tháng 2; giải thích điều gì phân biệt câu chuyện chính sách và kết luận chỉ từ một phần dư lớn.",
    ],
    solution: [
      "January remains 10.360; February becomes 4.203 − 8 = −3.797. A documented change in reporting scope and its start/end dates supports the policy interpretation. A residual spike flags an investigation but cannot identify the cause by itself.",
      "Tháng 1 vẫn 10,360; tháng 2 thành 4,203 − 8 = −3,797. Hồ sơ đổi phạm vi báo cáo và ngày bắt đầu/kết thúc hỗ trợ diễn giải. Một phần dư nhọn chỉ báo cần điều tra, không tự xác định nguyên nhân.",
    ],
    check: check(
      [
        "Print first differences of the reported series after subtracting the documented permanent reserve.",
        "In sai phân bậc một của chuỗi báo cáo sau khi bỏ dự trữ cố định đã ghi nhận.",
      ],
      "y <- c(74, 85, 86, 87)\nreserve <- c(0, 8, 8, 8)",
      print,
      "3 1 1",
      "diff(y - reserve)",
    ),
  },
};
