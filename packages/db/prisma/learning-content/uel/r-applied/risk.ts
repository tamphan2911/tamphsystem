import { check } from "../r-returns-examples";
import { stats, work, type AppliedSection } from "./model";

const rows = (from: number, to: number, limit: number) =>
  `from <- ${from}\nto <- ${to}\nlimit <- ${limit}`;
const tail = (from: number, to: number, p: number, field = "audit_pct") =>
  `from <- ${from}\nto <- ${to}\np <- ${p}\nfield <- "${field}"`;
const vol = (from: number, to: number) => `from <- ${from}\nto <- ${to}`;
const test = (train: number, window: number, p: number) =>
  `train <- ${train}\nwindow <- ${window}\np <- ${p}`;

export const risk: AppliedSection = {
  key: "r-risk",
  file: "riverbank-risk.csv",
  fields: [
    "One row per scheduled sample day (144 synthetic sessions). raw_pct is the unreconciled daily simple return; audit_pct is the independently confirmed simple return. stress_pct applies additional losses on selected days as a counterfactual. first_log_pct and second_log_pct are two successive intraday log returns, multiplied by 100. Dates are illustrative and not an exchange calendar.",
    "Mỗi dòng là một phiên mẫu (144 phiên giả lập). raw_pct là lợi suất đơn ngày chưa đối soát; audit_pct là lợi suất đơn đã xác nhận độc lập. stress_pct thêm cú lỗ ở một số phiên để lập kịch bản đối chứng. first_log_pct và second_log_pct là hai lợi suất log trong ngày liên tiếp, đã nhân 100. Ngày chỉ minh họa, không phải lịch sàn.",
  ],
  brief: [
    "Audit a desk's return feed before estimating downside risk. Keep confirmed market moves, distinguish quantile loss from volatility, and then test historical limits against later days. Submit a short monitoring note explaining what a limit breach counts and what it cannot prove.",
    "Đối soát nguồn lợi suất trước khi ước rủi ro giảm. Giữ biến động thị trường đã xác nhận, phân biệt phân vị lỗ với biến động, rồi thử ngưỡng lịch sử trên các ngày sau. Viết ghi chú giám sát nêu một lần vượt ngưỡng được tính thế nào và không chứng minh được điều gì.",
  ],
  recipes: {
    filters: {
      concept: [
        "A filter assigns a flag; it does not determine why a return is large. First distinguish absolute magnitude from the sign of the move. Source reconciliation concerns whether the observation is correct. A confirmed large loss still belongs in the tail. A flagged observation can be either a valid event or an erroneous quote, and valid moves may exist below the cutoff.",
        "Bộ lọc đặt cờ, không xác định nguyên nhân lợi suất lớn. Trước hết phân biệt độ lớn tuyệt đối với dấu biến động. Đối soát nguồn hỏi quan sát có đúng hay không. Khoản lỗ lớn đã xác nhận vẫn thuộc đuôi. Quan sát bị gắn cờ có thể là sự kiện thật hoặc lỗi giá; biến động thật cũng có thể nằm dưới ngưỡng.",
      ],
      method: [
        "1. Select an ordered, identical window from the raw and confirmed columns. Treat both as simple returns in percent.\n2. Flag rows where the absolute raw move meets the cutoff and separately count rows corrected by source reconciliation. `sum()` on a logical vector counts TRUE values.\n3. Compare sample standard deviations on the same dates. The difference is attributable to the values revised here, not to removing observations.",
        "1. Chọn cùng đoạn có thứ tự cho cột gốc và xác nhận. Cả hai là lợi suất đơn theo phần trăm.\n2. Gắn cờ dòng có trị tuyệt đối lợi suất gốc đạt ngưỡng và đếm riêng dòng đã sửa từ đối soát. `sum()` trên vectơ logic đếm số TRUE.\n3. So độ lệch chuẩn mẫu trên cùng ngày. Chênh lệch ở đây do các giá trị sửa, không phải do bỏ quan sát.",
      ],
      limits: [
        "Deleting all flags would remove some valid risk, making the model look safer by construction. Preserve an audit trail: original value, evidence, corrected value and availability date. A backtest must use only corrections known at the decision time.",
        "Xóa mọi cờ sẽ bỏ cả rủi ro thật và làm mô hình trông an toàn hơn theo cách xây dựng. Giữ giá trị gốc, bằng chứng, giá trị sửa và ngày có thông tin. Kiểm định lịch sử chỉ được dùng bản sửa đã biết tại mốc quyết định.",
      ],
      read: [
        "Flagged and corrected are separate counts: a change in the cutoff may move the first without moving the second. The two SDs are in percentage points per day, not percent changes in volatility.",
        "Số gắn cờ và số sửa là hai số đếm riêng: đổi ngưỡng có thể đổi số đầu mà không đổi số sau. Hai độ lệch chuẩn theo điểm phần trăm mỗi ngày, không phải tăng giảm biến động theo phần trăm.",
      ],
      source: stats("sd", "R stats: Standard deviation"),
      code: `i <- seq.int(from, to)
raw <- d$raw_pct[i]
clean <- d$audit_pct[i]
flag <- abs(raw) >= limit
changed <- raw != clean
show("Sessions / flags / corrected", c(length(i), sum(flag), sum(changed)))
show("Confirmed among flags", sum(flag & !changed))
show("Raw / audited daily SD (pp)", c(sd(raw), sd(clean)))`,
    },
    var: {
      concept: [
        "Value at Risk (VaR) is a quantile of loss at a specified horizon and confidence level, not a maximum loss. Convert a one-day return r in percent into percentage loss L = −r. An empirical 95% VaR is the smallest observed loss threshold whose empirical cumulative probability reaches 95% when using R quantile type 1. Exceptions here are strictly above the threshold; ties at it are not exceptions.",
        "Giá trị chịu rủi ro (VaR) là phân vị của tổn thất tại kỳ hạn và mức tin cậy xác định, không phải lỗ tối đa. Đổi lợi suất ngày r (%) thành tỷ lệ lỗ L = −r. Với phân vị kiểu 1 của R, VaR thực nghiệm 95% là ngưỡng lỗ quan sát nhỏ nhất có xác suất tích lũy thực nghiệm đạt 95%. Ở đây chỉ lỗ lớn hơn ngưỡng mới tính là vượt; bằng ngưỡng không tính.",
      ],
      method: [
        "1. Sort the N sample losses. For 0 < p < 1, the inverse empirical distribution selects rank ceil(p × N) with R type 1.\n2. Compare it to the normal model's quantile, mean(L) + qnorm(p) × sd(L). The latter is valid as a fitted model estimate under its distribution assumptions, not another empirical order statistic.\n3. Translate a percent threshold to cash only after fixing the position value. For a 20-billion-VND position, 2% corresponds to 0.4 billion VND.",
        "1. Sắp N quan sát lỗ. Với 0 < p < 1, nghịch đảo phân phối thực nghiệm chọn hạng làm tròn lên p × N theo kiểu 1 của R.\n2. So với phân vị mô hình chuẩn, mean(L) + qnorm(p) × sd(L). Số sau là ước lượng theo giả định phân phối, không phải một thống kê thứ tự thực nghiệm khác.\n3. Chỉ đổi ngưỡng phần trăm sang tiền khi cố định giá trị vị thế. Vị thế 20 tỷ đồng, 2% tương ứng 0,4 tỷ đồng.",
      ],
      limits: [
        "A 99% threshold from a short window may equal the single worst observation. For ties or short samples, the in-sample exceedance fraction need not be exactly 1 − p. Neither method provides a ceiling on losses or a reliable regulatory number from this teaching sample.",
        "Ngưỡng 99% từ mẫu ngắn có thể bằng đúng quan sát tệ nhất. Khi có giá trị trùng hoặc mẫu nhỏ, tỷ lệ vượt nội mẫu không nhất thiết đúng 1 − p. Không phương pháp nào cho trần tổn thất hay số liệu quản trị có thể dùng từ mẫu giảng dạy này.",
      ],
      read: [
        "Read rank together with the observation count. The maximum may be larger than VaR; the number of observations above VaR measures frequency in this window, not how severe the exceedances were.",
        "Đọc hạng cùng số quan sát. Lỗ lớn nhất có thể cao hơn VaR; đếm số quan sát vượt VaR đo tần suất trên mẫu này chứ không đo độ nghiêm trọng.",
      ],
      source: stats("quantile", "R stats: Sample quantiles, especially type 1"),
      code: `loss <- -d[[field]][seq.int(from, to)]
n <- length(loss)
v <- as.numeric(quantile(loss, p, type = 1))
normal <- mean(loss) + qnorm(p) * sd(loss)
show("Observations / quantile rank", c(n, ceiling(p * n)))
show("Historical / normal / maximum loss (%)", c(v, normal, max(loss)))
show("Strictly above historical VaR", sum(loss > v))`,
    },
    realized: {
      concept: [
        "Volatility is the size of fluctuations, not their sign. Realized variance from intraday observations sums squared returns. Two successive log returns add to the close-to-close log return over the combined interval; their squared values do not sum to that combined return squared. In this teaching example the two segments span the monitored daily return, with no additional overnight segment.",
        "Biến động đo độ lớn dao động, không đo dấu. Phương sai thực hiện từ quan sát trong ngày là tổng bình phương lợi suất. Hai lợi suất log liên tiếp cộng thành lợi suất log cả khoảng; tổng bình phương hai phần không bằng bình phương lợi suất gộp. Trong ví dụ hai phần phủ lợi suất ngày được theo dõi, không có thành phần qua đêm bổ sung.",
      ],
      method: [
        "1. In the same window compute RVₜ = firstₜ² + secondₜ² in squared percentage points. Take the square root of mean(RV) to express typical daily realized volatility in percentage points.\n2. Separately calculate sample SD of combined daily log changes; it centers their mean rather than summing within-day squares.\n3. Count opposite-sign intraday moves. In a day with +2 and −2 log points, the full-day change is zero while realized variance is 8.",
        "1. Trong cùng đoạn tính RVₜ = firstₜ² + secondₜ² theo điểm phần trăm bình phương. Lấy căn trung bình RV để có biến động thực hiện ngày theo điểm phần trăm.\n2. Tính riêng độ lệch chuẩn mẫu của lợi suất log gộp ngày; nó trừ trung bình thay vì cộng bình phương trong ngày.\n3. Đếm lần hai phần trái dấu. Nếu một ngày có +2 và −2 điểm log, thay đổi cả ngày bằng 0 nhưng phương sai thực hiện bằng 8.",
      ],
      limits: [
        "The sampling frequency and whether the overnight jump is included change the measure. Realized variance is observed after the date, so it is not itself an ex-ante forecast. More granular data may also contain price noise.",
        "Tần suất quan sát và việc có cú nhảy qua đêm hay không làm đổi thước đo. Phương sai thực hiện biết sau ngày nên không phải dự báo trước. Dữ liệu mịn hơn cũng có thể chứa nhiễu giá.",
      ],
      read: [
        "The first two metrics have the same daily volatility unit but estimate different objects. Mean RV is squared; do not compare it directly to SD. Opposite signs indicate potential cancellation, not a sign error.",
        "Hai số đầu cùng đơn vị biến động ngày nhưng ước hai đại lượng khác nhau. RV trung bình ở đơn vị bình phương, không so trực tiếp với độ lệch chuẩn. Dấu trái nhau có thể triệt bớt, không phải lỗi dấu.",
      ],
      source: stats("sd", "R stats: Sample standard deviation"),
      code: `i <- seq.int(from, to)
a <- d$first_log_pct[i]
b <- d$second_log_pct[i]
rv <- a^2 + b^2
show("Daily realized volatility / close-to-close SD (pp)", c(sqrt(mean(rv)), sd(a + b)))
show("Mean realized variance (pp squared)", mean(rv))
show("Opposite-sign days", sum(a * b < 0))`,
    },
    controls: {
      concept: [
        "An exception is a realized loss strictly greater than the risk threshold recorded before that day. A fixed threshold trains once; a rolling threshold uses the last W known losses at each date. Both should be evaluated on identical dates. With confidence p, the nominal exception probability is 1 − p if the forecast quantile is correctly calibrated for the relevant conditions.",
        "Một lần vượt là lỗ thực tế lớn hơn ngưỡng ghi nhận trước ngày đó. Ngưỡng cố định chỉ ước một lần; ngưỡng cuốn chiếu dùng W khoản lỗ đã biết gần nhất ở mỗi ngày. Hai phương án phải chấm trên cùng ngày. Với mức tin cậy p, xác suất vượt danh nghĩa là 1 − p nếu phân vị dự báo được hiệu chỉnh đúng theo điều kiện thích hợp.",
      ],
      method: [
        "1. Fix the initial train/test division and confidence level. Compute the fixed threshold from days 1 through train.\n2. For target day j compute rolling VaR from j−W through j−1. Use the same quantile convention in both methods and never include j in its own threshold.\n3. Count total breaches and the longest run of consecutive breaches. Report counts and test length together. Compare with N(1 − p) only as a diagnostic reference, not a pass rule.",
        "1. Chốt mốc chia huấn luyện–kiểm tra ban đầu và mức tin cậy. Tính ngưỡng cố định từ ngày 1 đến train.\n2. Với ngày đích j, tính VaR cuốn chiếu từ j−W đến j−1. Cùng quy ước phân vị cho hai cách và không lấy j để tính ngưỡng của chính nó.\n3. Đếm tổng số vượt và chuỗi vượt liên tục dài nhất. Báo số đếm cùng độ dài đoạn kiểm tra. Chỉ so N(1 − p) làm mốc chẩn đoán, không phải chuẩn đạt.",
      ],
      limits: [
        "Clusters can reflect a volatility shift even if the overall count looks reasonable. A shorter window responds faster but yields a noisier tail estimate. A change after inspecting the holdout needs validation on a fresh period.",
        "Cụm vượt có thể phản ánh đổi biến động dù tổng số trông hợp lý. Cửa sổ ngắn thích nghi nhanh nhưng ước đuôi nhiễu hơn. Phương án sửa sau khi xem mẫu kiểm tra cần xác thực ở kỳ mới.",
      ],
      read: [
        "The expected count is a reference, not a rounded target. If the two models give similar counts, compare the actual breach dates and run lengths instead of ranking them from the total alone.",
        "Số vượt kỳ vọng là mốc, không phải chỉ tiêu làm tròn. Nếu hai mô hình cho số gần nhau, so ngày vượt thật và độ dài chuỗi, không chỉ xếp hạng từ tổng.",
      ],
      source: stats(
        "quantile",
        "R stats: Quantile convention for rolling loss limits",
      ),
      code: `loss <- -d$audit_pct
q <- function(x) as.numeric(quantile(x, p, type = 1))
target <- seq.int(train + 1, length(loss))
stopifnot(window <= train)
fixed <- q(loss[seq_len(train)])
rolling <- vapply(target, function(j) q(loss[seq.int(j - window, j - 1)]), numeric(1))
a <- loss[target] > fixed
b <- loss[target] > rolling
run <- function(x) { runs <- rle(x); max(c(0L, runs$lengths[runs$values])) }
show("Test days / nominal exceptions", c(length(target), length(target) * (1 - p)))
show("Fixed / rolling exceptions", c(sum(a), sum(b)))
show("Longest fixed / rolling breach run", c(run(a), run(b)))`,
    },
  },
  lessons: {
    brief: work(
      "filters",
      ["Risk desk briefing", "Yêu cầu bộ phận rủi ro"],
      rows(1, 72, 3),
      rows(1, 72, 4),
      ["Audit the first half of the feed.", "Đối soát nửa đầu nguồn."],
      [
        "Raising the flag threshold cannot increase flags and does not alter the source correction or either SD.",
        "Nâng ngưỡng không thể tăng số cờ và không đổi số bản sửa hay hai độ lệch chuẩn.",
      ],
    ),
    "filters-concept": work(
      "filters",
      [
        "Separate a data error from an extreme return",
        "Tách lỗi dữ liệu khỏi lợi suất cực đoan",
      ],
      rows(37, 60, 3),
      rows(37, 60, 5),
      [
        "This window contains the duplicated-source error on row 48. Riverbank has confirmed the true value separately.",
        "Đoạn này chứa lỗi nguồn ở dòng 48. Riverbank đã xác nhận riêng số đúng.",
      ],
      [
        "The high cutoff still flags the erroneous move. A smaller flag count is not evidence of a cleaner feed: verified corrections are identical.",
        "Ngưỡng cao vẫn có thể bắt được lỗi lớn. Ít cờ hơn không chứng minh nguồn sạch hơn: số chỉnh theo xác minh không đổi.",
      ],
    ),
    "filters-worked": work(
      "filters",
      [
        "Compare audited volatility before and after the bad row",
        "So biến động đã đối soát trước và sau dòng lỗi",
      ],
      rows(30, 47, 2.5),
      rows(30, 48, 2.5),
      [
        "Add exactly one session to isolate how the incoming record affects both estimates.",
        "Thêm đúng một phiên để cô lập tác động của bản ghi mới lên hai ước lượng.",
      ],
      [
        "The new raw record can dominate the raw SD. The audited SD incorporates its verified value, retaining the same number of sessions for the comparison.",
        "Dòng gốc mới có thể chi phối độ lệch chuẩn gốc. Cách đã đối soát dùng số xác nhận và giữ cùng số phiên để so.",
      ],
    ),
    "filters-practice": work(
      "filters",
      [
        "Audit a quiet feed that still contains market extremes",
        "Rà nguồn không lỗi vẫn có biến động lớn",
      ],
      rows(90, 115, 2),
      rows(90, 115, 3),
      [
        "A file can be free of known errors and still contain genuine extreme returns.",
        "Tệp có thể không có lỗi đã biết nhưng vẫn có lợi suất cực đoan thật.",
      ],
      [
        "The raw and audited SDs match here. The flag cutoff changes the workload of reviewing alerts, not realized exposure.",
        "Hai độ lệch chuẩn trùng ở đây. Ngưỡng cờ đổi khối lượng rà cảnh báo, không đổi rủi ro thực hiện.",
      ],
    ),
    reading: work(
      "var",
      [
        "Read the loss cutoff and the tail beyond it",
        "Đọc ngưỡng lỗ và phần đuôi vượt ngưỡng",
      ],
      tail(1, 72, 0.95),
      tail(1, 72, 0.975),
      [
        "Keep the sign convention as positive loss before comparing cutoffs.",
        "Giữ quy ước lỗ dương trước khi so ngưỡng.",
      ],
      [
        "A higher probability moves the selected rank to the right. The maximum does not change because the underlying losses did not change.",
        "Xác suất cao hơn đẩy hạng sang phải. Lỗ tối đa không đổi vì dữ liệu lỗ không đổi.",
      ],
    ),
    lab: work(
      "var",
      [
        "Lab: Change confidence without changing the sample",
        "Thực hành: Đổi mức tin cậy trên cùng mẫu",
      ],
      tail(65, 112, 0.9),
      tail(65, 112, 0.99),
      [
        "Use the calculator above to review realized variance, a measure of squared movement. The script answers a different question: how far into the loss tail a specified confidence level reaches.",
        "Dùng công cụ phía trên để ôn phương sai thực hiện, thước đo bình phương biến động. Mã trả lời câu hỏi khác: mức tin cậy nhất định đi xa tới đâu vào đuôi lỗ.",
      ],
      [
        "At 99% with 48 observations the rank is 48. Equal-to-maximum means zero strict breaches in this window, not zero chance of a future breach.",
        "Với 48 quan sát ở 99%, hạng là 48. Bằng cực đại nên không có lần vượt nghiêm ngặt trong mẫu, không phải xác suất vượt tương lai bằng 0.",
      ],
    ),
    "var-concept": work(
      "var",
      ["Construct one-day loss VaR", "Xây dựng VaR lỗ một ngày"],
      tail(1, 100, 0.95),
      tail(1, 100, 0.9),
      [
        "For 100 losses, locate the 95th rather than the fifth sorted loss, because losses are positive on bad days.",
        "Với 100 khoản lỗ, lấy hạng 95 thay vì hạng 5 vì ngày xấu mang lỗ dương.",
      ],
      [
        "At p = 0.90 the selected rank is 90. The lower cutoff is deliberately easier to breach.",
        "Tại p = 0,90, hạng chọn là 90. Ngưỡng thấp hơn theo chủ ý dễ bị vượt hơn.",
      ],
    ),
    "var-worked": work(
      "var",
      [
        "Compare normal and empirical VaR under stress",
        "So VaR chuẩn và thực nghiệm dưới căng thẳng",
      ],
      tail(73, 144, 0.95),
      tail(73, 144, 0.95, "stress_pct"),
      [
        "Hold dates and model settings fixed; switch only from the audited return to the adverse scenario.",
        "Giữ ngày và thiết lập, chỉ đổi lợi suất đã xác nhận thành kịch bản bất lợi.",
      ],
      [
        "Stress losses weakly increase at every date. Empirical VaR cannot decrease; normal VaR may respond differently because it uses the loss mean and SD rather than ranks.",
        "Kịch bản làm lỗ không giảm ở bất cứ ngày nào. VaR thực nghiệm không thể giảm; VaR chuẩn có thể đáp ứng khác vì dùng trung bình và độ lệch chuẩn thay cho hạng.",
      ],
    ),
    "var-practice": work(
      "var",
      [
        "Audit how many observations support a tail estimate",
        "Kiểm có bao nhiêu quan sát làm căn cứ ước lượng đuôi",
      ],
      tail(113, 144, 0.95),
      tail(125, 144, 0.95),
      [
        "A 32-day estimate and a 20-day estimate can answer different questions about changing conditions.",
        "Ước lượng 32 ngày và 20 ngày có thể trả lời hai câu hỏi khác nhau về điều kiện thay đổi.",
      ],
      [
        "With 20 observations the rank is 19 and at most one loss strictly exceeds it. A recent sample may be relevant but provides very little tail evidence.",
        "Với 20 quan sát, hạng là 19 và nhiều nhất một khoản lỗ vượt nghiêm ngặt. Mẫu gần có thể phù hợp nhưng rất ít bằng chứng ở đuôi.",
      ],
    ),
    "realized-concept": work(
      "realized",
      [
        "Compute intraday realized variance",
        "Tính phương sai thực hiện trong ngày",
      ],
      vol(1, 30),
      vol(31, 60),
      [
        "Compare two equally long windows rather than simply summing more observations.",
        "So hai đoạn bằng nhau thay vì cộng thêm nhiều quan sát.",
      ],
      [
        "Compare realized volatility directly with realized volatility from the first window; use the sign count to investigate cancellation, not to explain every change.",
        "So biến động thực hiện với cùng thước đo đoạn đầu; dùng số trái dấu để điều tra triệt tiêu, không quy mọi thay đổi cho số đó.",
      ],
    ),
    "realized-worked": work(
      "realized",
      [
        "Compare volatility across a changing regime",
        "So biến động qua hai giai đoạn",
      ],
      vol(62, 78),
      vol(80, 96),
      [
        "A reference window ends before the synthetic change in dispersion.",
        "Đoạn gốc kết thúc trước khi bộ giả lập đổi độ phân tán.",
      ],
      [
        "Compare standard deviations and realized volatility on equally long windows. They need not rise in the same proportion because the cross term between intraday moves matters.",
        "So độ lệch chuẩn và biến động thực hiện trên hai đoạn bằng nhau. Hai số không nhất thiết tăng cùng tỷ lệ vì tích chéo giữa các phần trong ngày có ảnh hưởng.",
      ],
    ),
    "realized-practice": work(
      "realized",
      [
        "Investigate cancellation across intraday segments",
        "Tìm triệt tiêu giữa các phần trong ngày",
      ],
      vol(100, 111),
      vol(103, 114),
      [
        "A low close-to-close move does not say that the day was quiet before the close.",
        "Lợi suất đóng cửa thấp không cho biết trong phiên yên ả.",
      ],
      [
        "Compare both magnitudes and opposite signs. A rise in opposite signs is a prompt to inspect individual days; it is not itself an estimate of volatility.",
        "So cả độ lớn và số trái dấu. Số trái dấu tăng là lý do xem từng ngày, không phải ước lượng độ biến động.",
      ],
    ),
    practice: work(
      "controls",
      [
        "Compare a fixed and rolling VaR backtest",
        "So kiểm định VaR cố định và cuốn chiếu",
      ],
      test(64, 40, 0.95),
      test(64, 24, 0.95),
      [
        "Change the lookback while all target dates remain fixed.",
        "Đổi độ dài ước lượng nhưng giữ mọi ngày đích.",
      ],
      [
        "The fixed counts and expected count cannot change when only rolling memory changes. Any change belongs to the rolling method.",
        "Số vượt cố định và số danh nghĩa không đổi khi chỉ đổi cửa sổ cuốn. Khác biệt thuộc cách cuốn.",
      ],
    ),
    "r-trace": work(
      "var",
      [
        "Trace sign, sort order and empirical rank in R",
        "Theo vết dấu, thứ tự và hạng thực nghiệm trong R",
      ],
      tail(81, 110, 0.95),
      tail(81, 110, 0.95, "raw_pct"),
      [
        "Inspect which objects are percentages, observations and integer ranks before reading the output.",
        "Xác định đâu là phần trăm, quan sát và hạng nguyên trước khi đọc kết quả.",
      ],
      [
        "In this window there is no corrected raw value, so changing fields alone reproduces all results.",
        "Đoạn này không có số gốc cần sửa nên chỉ đổi cột sẽ tái lập kết quả.",
      ],
    ),
    "r-code": work(
      "controls",
      [
        "Write a breach flag from signed returns",
        "Viết cờ vượt ngưỡng từ lợi suất có dấu",
      ],
      test(72, 36, 0.9),
      test(72, 36, 0.95),
      [
        "Work with loss rather than comparing negative returns directly to a positive threshold.",
        "Dùng lỗ, không so trực tiếp lợi suất âm với ngưỡng dương.",
      ],
      [
        "Greater confidence changes each limit, not the dates. Rounding limits before comparing may change ties, so compare unrounded values.",
        "Tăng mức tin cậy đổi ngưỡng chứ không đổi ngày. Làm tròn ngưỡng trước có thể đổi trường hợp bằng nhau, nên so số chưa làm tròn.",
      ],
    ),
    "controls-concept": work(
      "controls",
      ["Define what counts as a breach", "Xác định lần nào tính là vượt"],
      test(80, 40, 0.95),
      test(80, 40, 0.975),
      [
        "Define strict exceedance and freeze the comparison horizon before scoring.",
        "Định vượt nghiêm ngặt và chốt kỳ so trước khi chấm.",
      ],
      [
        "Increasing p weakly raises the cutoffs at every origin; the same realized losses cannot produce more strict exceptions.",
        "Tăng p làm ngưỡng không giảm tại từng mốc; cùng số lỗ không thể có thêm lượt vượt nghiêm ngặt.",
      ],
    ),
    "controls-worked": work(
      "controls",
      [
        "Inspect clusters, not only exception totals",
        "Xem cụm vượt, không chỉ tổng số",
      ],
      test(58, 40, 0.9),
      test(58, 55, 0.9),
      [
        "Two monitors with the same total could behave very differently in volatile weeks.",
        "Hai cách giám sát cùng tổng số có thể khác hẳn trong tuần biến động.",
      ],
      [
        "Read longest runs after the total count. Use a run as an investigation flag rather than declaring the whole procedure invalid from one cluster.",
        "Đọc chuỗi dài nhất sau tổng số. Dùng cụm để gắn cờ điều tra thay vì kết luận cả quy trình vô hiệu chỉ vì một cụm.",
      ],
    ),
    "controls-practice": work(
      "controls",
      [
        "Decide whether to shorten risk memory",
        "Quyết định có nên rút ngắn cửa sổ rủi ro",
      ],
      test(84, 60, 0.95),
      test(84, 20, 0.95),
      [
        "Both versions cover the same later volatile span; the shorter one uses fewer tail observations per forecast.",
        "Hai phương án phủ cùng giai đoạn sau biến động; cách ngắn dùng ít quan sát đuôi hơn mỗi lần.",
      ],
      [
        "Do not pick the window by the best-looking count on these same dates. Keep this span as a development diagnostic and score the chosen rule later.",
        "Không chọn cửa sổ theo số đẹp nhất trên chính ngày này. Dùng đoạn này để phát triển rồi chấm quy tắc chọn trên kỳ mới.",
      ],
    ),
    "decision-memo": work(
      "controls",
      [
        "Recommend monitoring without a guarantee of safety",
        "Khuyến nghị giám sát mà không cam kết an toàn",
      ],
      test(72, 48, 0.95),
      test(72, 48, 0.9),
      [
        "Draft a note stating days, confidence, data quality policy, counts, clustering, and a next check on previously unseen dates.",
        "Viết ghi chú nêu số ngày, mức tin cậy, quy tắc chất lượng, số vượt, cụm và việc cần kiểm trên ngày chưa xem.",
      ],
      [
        "Lower confidence creates a different monitoring objective. Report both dates and error rates at their own confidence levels rather than endorsing the version with fewer exceptions.",
        "Mức tin cậy thấp đặt mục tiêu giám sát khác. Báo số ngày và tỷ lệ vượt tại đúng mức của mỗi cách, không chọn chỉ vì ít lượt vượt.",
      ],
    ),
  },
  check: check(
    [
      "Print the count of strict breaches of a +2% loss threshold.",
      "In số lần vượt nghiêm ngặt ngưỡng lỗ +2%.",
    ],
    "r <- c(-2, -2.7, 1.3, -3.2, 0.2)",
    'cat(answer, "\\n")',
    "2",
    "sum(-r > 2)",
  ),
  figure: {
    lesson: "var-concept",
    description: [
      "The 95th of 100 sorted losses is 2.6561%. Five losses exceed the cutoff, including the maximum of 4.6890%.",
      "Hạng 95 trong 100 khoản lỗ đã sắp là 2,6561%. Có năm quan sát vượt ngưỡng, trong đó mức cao nhất là 4,6890%.",
    ],
    code: `hist(loss, breaks = "Sturges", col = "#306582", border = "white",
     xlab = "One-day loss (%)", main = "Historical VaR is a cutoff, not a ceiling")
abline(v = v, col = "#a6462c", lty = 2, lwd = 2)
legend("topleft", "Historical VaR", lty = 2, col = "#a6462c", bty = "n")`,
  },
};
