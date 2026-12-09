import { check } from "../r-returns-examples";
import { stats, work as w, type AppliedSection } from "./model";

const signal = (width: number, train: number, cost: number) =>
  `width <- ${width}\ntrain <- ${train}\ncost_bp <- ${cost}`;
const moving = (width: number, row: number) =>
  `width <- ${width}\nrow <- ${row}`;
const bands = (width: number, k: number, first: number) =>
  `width <- ${width}\nk <- ${k}\nfirst <- ${first}`;
const load = `stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
x <- d$close
stopifnot(all(is.finite(x) & x > 0))`;
const guide =
  "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide";

export const indicators: AppliedSection = {
  key: "r-indicators",
  file: "riverbank-indicators.csv",
  fields: [
    "176 synthetic scheduled sessions. date is the session label. open and close are prices in the same invented currency units; volume is the synthetic traded-unit count, known after the session. There are no intraday high/low quotes and no real-company data.",
    "176 phiên lịch giả lập. date là nhãn phiên. open và close là giá cùng đơn vị tiền giả lập; volume là số đơn vị giao dịch giả lập, biết sau phiên. Không có giá cao/thấp nội phiên và không có dữ liệu công ty thật.",
  ],
  brief: [
    "Build trailing trend and momentum indicators, then separate the chart from a rule that could actually be executed. Compare all strategies on common later dates with stated execution timing and trading costs; do not pick rules from the final period.",
    "Xây chỉ báo xu thế và động lượng kiểu cửa sổ lùi, rồi tách biểu đồ khỏi quy tắc có thể giao dịch. So chiến lược trên cùng ngày sau với thời điểm khớp và chi phí rõ, không chọn quy tắc từ đoạn cuối.",
  ],
  recipes: {
    signals: {
      concept: [
        "An indicator summarizes information; a trading rule maps a known signal to a position, execution time and exit. This teaching rule observes the close and its trailing simple moving average (SMA). If close is above the SMA, it opens long next session at the next open and closes that session. It is otherwise flat. The signal cannot buy the closing price that generated it.",
        "Chỉ báo tóm tắt thông tin; quy tắc giao dịch ánh xạ tín hiệu đã biết sang vị thế, thời điểm vào và thoát. Ở đây quan sát giá đóng cửa và trung bình trượt đơn (SMA). Nếu giá trên SMA, mua ở giá mở phiên sau và thoát lúc đóng phiên đó; nếu không thì đứng ngoài. Không thể mua ở chính giá đóng tạo tín hiệu.",
      ],
      method: [
        "1. Sort dates and calculate a trailing mean including the signal close, never using a centered window. Begin evaluation after the training cutoff and when the SMA exists.\n2. Assign the signal from row i to execution and payoff on row i+1. A flat position earns zero in this example.\n3. Apply two fees per traded day: if cost is k basis points per side (100 bp = 1%), net growth is (1−k/10000)² times gross growth. Compare to an always-long open-to-close baseline with identical fees and targets.",
        "1. Sắp ngày và tính trung bình lùi gồm giá đóng tạo tín hiệu, không dùng cửa sổ giữa. Bắt đầu đánh giá sau mốc huấn luyện và khi đủ SMA.\n2. Gán tín hiệu dòng i cho khớp lệnh và kết quả ở i+1. Đứng ngoài có lợi suất 0 trong ví dụ.\n3. Áp hai lượt phí mỗi ngày giao dịch: nếu chi phí k điểm cơ bản mỗi lượt (100 bp = 1%), hệ số ròng bằng (1−k/10000)² nhân hệ số gộp. So với chuẩn luôn mua từ mở tới đóng, cùng phí và ngày đích.",
      ],
      read: [
        "Traded days count actual positions taken. The two net cumulative returns compound daily growth factors, including flat days. The first signal date must precede the first target date.",
        "Số ngày giao dịch đếm vị thế thực sự mở. Hai lợi suất ròng lũy kế nhân các hệ số mỗi ngày, gồm ngày đứng ngoài. Ngày tín hiệu đầu phải trước ngày đích đầu.",
      ],
      limits: [
        "This simplified comparison ignores bid–ask spread beyond the assumed fee, latency, liquidity, and whether a stated daily open is attainable. Tuning on the test dates makes the reported score a development result.",
        "Ví dụ đơn giản bỏ chênh giá ngoài phí giả định, độ trễ, thanh khoản và khả năng khớp ở mức mở ghi nhận. Tinh chỉnh trên ngày kiểm tra biến điểm báo cáo thành kết quả phát triển.",
      ],
      source: stats("filter", "R stats: One-sided filtering"),
      code: `${load}
stopifnot(all(d$open > 0), train >= width)
sma <- as.numeric(stats::filter(x, rep(1 / width, width), sides = 1))
target <- seq.int(train + 1, nrow(d))
position <- as.integer(x[target - 1] > sma[target - 1])
g <- d$close[target] / d$open[target]
gain <- (1 - cost_bp / 10000)^2 * g
net <- ifelse(position == 1, gain, 1)
show("First signal / first target", d$date[c(target[1] - 1, target[1])])
show("Scored sessions / positions taken", c(length(target), sum(position)))
show("Strategy / always-long net cumulative (%)", 100 * (c(prod(net), prod(gain)) - 1))`,
    },
    average: {
      concept: [
        "A simple moving average gives equal weight to the current and previous k−1 closes. An exponential moving average (EMA) uses EMA_t = a P_t + (1−a) EMA_(t−1), with a = 2/(k+1) here. It weights recent closes more but depends on its initialization. Neither value uses a future close.",
        "Trung bình trượt đơn cho trọng số bằng nhau với giá đóng hiện tại và k−1 giá trước. Trung bình trượt hàm mũ (EMA) dùng EMA_t = a P_t + (1−a) EMA_(t−1), ở đây a = 2/(k+1). Nó ưu tiên giá gần nhưng phụ thuộc khởi tạo. Không cách nào dùng giá đóng tương lai.",
      ],
      method: [
        "1. Compute the SMA with a one-sided filter. Before the k-th observation the full window does not exist.\n2. Initialize EMA at that row using the first SMA, then update recursively with only the current price and previous EMA.\n3. On one selected close compare observed price, SMA, EMA, and both price gaps. A gap is in price units, not a return or compounded growth measure.",
        "1. Tính SMA bằng bộ lọc một phía. Trước quan sát thứ k chưa đủ cửa sổ.\n2. Khởi tạo EMA tại dòng đó bằng SMA đầu, rồi cập nhật từ giá hiện tại và EMA trước.\n3. Tại một giá đóng chọn trước, so giá, SMA, EMA và hai hiệu. Hiệu tính theo đơn vị giá, không phải lợi suất hay tăng trưởng lũy kế.",
      ],
      read: [
        "The two gaps are close minus SMA and close minus EMA in that order. A short window may register a crossing early, but it can also switch signs frequently.",
        "Hai hiệu là giá đóng trừ SMA rồi trừ EMA. Cửa sổ ngắn có thể phát hiện cắt sớm nhưng cũng có thể đổi dấu thường xuyên.",
      ],
      limits: [
        "Centered filters use future data and must not serve as live signals. EMA values from different platforms can differ around the start if one starts at the first price and another at the first full-window mean.",
        "Bộ lọc giữa dùng dữ liệu tương lai và không làm tín hiệu trực tiếp được. EMA giữa nền tảng có thể khác lúc đầu nếu một bên lấy giá đầu, bên kia lấy trung bình cửa sổ đủ đầu.",
      ],
      source: stats("filter", "R stats: Linear filtering and sides argument"),
      code: `${load}
stopifnot(row >= width, row <= length(x), width >= 2, width < length(x))
sma <- as.numeric(stats::filter(x, rep(1 / width, width), sides = 1))
ema <- rep(NA_real_, length(x))
ema[width] <- sma[width]
a <- 2 / (width + 1)
for (j in seq.int(width + 1, length(x))) ema[j] <- a * x[j] + (1 - a) * ema[j - 1]
show("Selected signal date", d$date[row])
show("Close / SMA / EMA", c(x[row], sma[row], ema[row]))
show("Close less SMA / EMA", c(x[row] - sma[row], x[row] - ema[row]))`,
    },
    oscillators: {
      concept: [
        "The Relative Strength Index (RSI) compares positive and negative changes. This lesson uses simple averages of gains and loss magnitudes over k changes, not Wilder's smoothing. With gain G and loss L, RSI = 100G/(G+L). A different indicator, close-range position, places the last close within the range of the same closes; it is not the classic stochastic oscillator, which uses intraday highs and lows.",
        "Chỉ số sức mạnh tương đối (RSI) so thay đổi tăng với giảm. Bài dùng trung bình đơn của độ tăng và độ lớn giảm qua k thay đổi, không dùng làm mượt Wilder. Với tăng G và giảm L, RSI = 100G/(G+L). Chỉ báo khác là vị trí giá đóng trong biên độ các giá đóng; không phải stochastic cổ điển dùng giá cao và thấp nội phiên.",
      ],
      method: [
        "1. Use k+1 trailing closes to get k signed differences. Gains are max(change,0), losses max(−change,0). Treat a fully flat window as undefined; a no-loss window with gains has RSI 100.\n2. Separately compute 100 × (last close − min close)/(max close − min close). A zero-range window is undefined.\n3. Compare on fixed dates and windows before associating the two scales. Same bounds do not mean same information.",
        "1. Lấy k+1 giá đóng lùi để có k sai phân có dấu. Tăng là max(đổi,0), giảm là max(−đổi,0). Đoạn phẳng hoàn toàn không xác định; có tăng không giảm cho RSI bằng 100.\n2. Tính riêng 100 × (giá cuối − giá thấp nhất)/(giá cao nhất − giá thấp nhất). Biên bằng 0 thì không xác định.\n3. So trên đúng ngày và cửa sổ trước khi liên hệ hai thang. Cùng cận không nghĩa cùng thông tin.",
      ],
      read: [
        "Mean gains and losses are positive-side magnitudes in price units. The scores are unitless on a 0–100 scale. A high score does not supply a reversal date.",
        "Trung bình tăng và giảm là độ lớn không âm theo đơn vị giá. Điểm không đơn vị, thang 0–100. Điểm cao không cho ngày đảo chiều.",
      ],
      limits: [
        "Different smoothing, tie handling, and high/low fields make platform values differ. Thresholds such as 70/30 are conventions, not probabilities or proof of overvaluation.",
        "Làm mượt, xử lý hòa và cột cao/thấp khác nhau khiến nền tảng ra số khác. Ngưỡng 70/30 là quy ước, không phải xác suất hay bằng chứng đắt rẻ.",
      ],
      source: [
        "Fidelity indicator guide: Relative Strength Index",
        `${guide}/RSI`,
      ],
      code: `${load}
stopifnot(row > width, row <= length(x))
p <- x[seq.int(row - width, row)]
j <- diff(p)
g <- mean(pmax(j, 0))
ell <- mean(pmax(-j, 0))
rsi <- if (g + ell > 0) 100 * g / (g + ell) else NA_real_
range_pos <- if (diff(range(p)) > 0) 100 * (tail(p, 1) - min(p)) / diff(range(p)) else NA_real_
show("Signal date", d$date[row])
show("Mean gain / mean loss magnitude", c(g, ell))
show("Simple-window RSI / close-range position", c(rsi, range_pos))`,
    },
    bands: {
      concept: [
        "A Bollinger-style envelope uses a trailing central SMA and adds/subtracts k sample standard deviations. The plotted bands measure recent price dispersion; they are not prediction intervals for the next price. This audit compares a current close against bands fixed from prior closes, whereas some charting tools include the current close when plotting the same day's band.",
        "Dải kiểu Bollinger dùng SMA lùi ở giữa và cộng/trừ k độ lệch chuẩn mẫu. Dải đo phân tán giá gần đây, không phải khoảng dự báo giá tiếp theo. Bài rà so giá hiện tại với dải cố định từ giá trước; một số công cụ đồ thị đưa cả giá hiện tại vào dải của cùng ngày.",
      ],
      method: [
        "1. For each target i, use exactly rows i−width through i−1. Calculate mean and sample SD of those closes.\n2. Set the upper and lower thresholds as center ± k × SD. Count upper and lower breaches over identical target dates.\n3. Read width as 2k × SD and compare it with the price scale. Estimate how often closes exceed the bands using a later sample rather than assuming normal coverage.",
        "1. Với đích i dùng đúng dòng i−width đến i−1. Tính trung bình và độ lệch chuẩn mẫu của giá đóng đó.\n2. Đặt cận trên dưới bằng giữa ± k × độ lệch chuẩn. Đếm lần vượt trên dưới trên cùng ngày đích.\n3. Đọc độ rộng là 2k × độ lệch chuẩn và so với thang giá. Ước tần suất vượt trên mẫu sau thay vì mặc định độ phủ chuẩn.",
      ],
      read: [
        "The final interval and final close refer to one target day. Breach totals count strict exceedances; the last width is in price units, not a percentage return.",
        "Khoảng cuối và giá đóng cuối thuộc một ngày đích. Số vượt đếm bất đẳng thức nghiêm, độ rộng cuối theo đơn vị giá, không phải lợi suất phần trăm.",
      ],
      limits: [
        "Overlapping windows and price trends invalidate the simple independent normal coverage story. A narrow band is not a prediction of an imminent move. Treat it as a descriptive input to a pre-specified test.",
        "Cửa sổ chồng và xu thế giá không phù hợp câu chuyện độ phủ chuẩn độc lập. Dải hẹp không dự báo sắp biến động. Dùng chỉ như đầu vào mô tả cho phép thử đặt trước.",
      ],
      source: [
        "Fidelity indicator guide: Bollinger Bands",
        `${guide}/bollinger-bands`,
      ],
      code: `${load}
stopifnot(first > width, width >= 2, k > 0)
i <- seq.int(first, length(x))
roll <- t(vapply(i, function(j) {
  window <- x[seq.int(j - width, j - 1)]
  c(mean(window), sd(window))
}, numeric(2)))
upper <- roll[, 1] + k * roll[, 2]
lower <- roll[, 1] - k * roll[, 2]
show("Target count / upper / lower breaches", c(length(i), sum(x[i] > upper), sum(x[i] < lower)))
show("Last lower / close / upper / width", c(tail(lower, 1), tail(x, 1), tail(upper, 1), tail(upper - lower, 1)))`,
    },
  },
  lessons: {
    brief: w(
      "signals",
      ["Indicator validation brief", "Yêu cầu kiểm định chỉ báo"],
      signal(12, 112, 8),
      signal(12, 112, 20),
      [
        "Trade and signal times are distinct. First determine whether a rule can be tested fairly.",
        "Thời điểm khớp và tín hiệu khác nhau. Trước hết xem quy tắc có thể kiểm công bằng không.",
      ],
      [
        "Higher fees do not change the signal dates and lower net returns for nonzero trading. The effect depends on frequency.",
        "Phí cao không đổi ngày tín hiệu và làm giảm lợi suất ròng khi có giao dịch. Tác động tùy tần suất.",
      ],
    ),
    "signals-concept": w(
      "signals",
      [
        "Separate the close signal from next-session execution",
        "Tách tín hiệu giá đóng khỏi khớp phiên sau",
      ],
      signal(10, 106, 10),
      signal(10, 126, 10),
      [
        "First prove the signal row precedes the target.",
        "Trước hết chứng minh dòng tín hiệu trước ngày đích.",
      ],
      [
        "Delaying the split changes the dates, not the temporal rule. Compare always-long and signal results only on matched days.",
        "Lùi mốc chia đổi tập ngày, không đổi quy tắc thời gian. Chỉ so chuẩn luôn mua với tín hiệu trên cùng ngày.",
      ],
    ),
    "signals-worked": w(
      "signals",
      [
        "Quantify round-trip fees on a trading rule",
        "Định lượng phí vào và thoát trên quy tắc",
      ],
      signal(8, 104, 0),
      signal(8, 104, 16),
      [
        "Change only per-side cost. Keep the execution rule fixed.",
        "Chỉ đổi phí mỗi lượt; giữ quy tắc khớp.",
      ],
      [
        "The count of positions is identical. A gross edge over cash may disappear at plausible transaction costs.",
        "Số vị thế giữ nguyên. Khoảng hơn tiền mặt trước phí có thể biến mất ở chi phí hợp lý.",
      ],
    ),
    "signals-practice": w(
      "signals",
      [
        "Distinguish turnover from days available",
        "Phân biệt số lần giao dịch với số phiên sẵn có",
      ],
      signal(5, 115, 10),
      signal(18, 115, 10),
      [
        "Both rules face the same test dates and pay only when traded.",
        "Hai quy tắc gặp cùng ngày kiểm và chỉ trả phí khi giao dịch.",
      ],
      [
        "The always-long baseline is unchanged. Trade counts help explain cost exposure, but the ranking also depends on the open-to-close outcomes on selected days.",
        "Chuẩn luôn mua không đổi. Số giao dịch giải thích độ nhạy phí nhưng xếp hạng còn tùy kết quả mở–đóng của ngày được chọn.",
      ],
    ),
    reading: w(
      "average",
      [
        "Read two trailing estimates of price trend",
        "Đọc hai ước lượng xu thế lùi",
      ],
      moving(12, 84),
      moving(24, 84),
      [
        "Hold the selected date fixed to expose the effect of lookback.",
        "Giữ ngày chọn để thấy ảnh hưởng độ dài cửa sổ.",
      ],
      [
        "The observed close stays fixed. Signed gaps tell whether that close is above each estimate, not whether tomorrow will rise.",
        "Giá đóng giữ nguyên. Hiệu có dấu cho biết giá trên mỗi ước lượng không, không dự báo ngày mai tăng.",
      ],
    ),
    lab: w(
      "average",
      [
        "Lab: Change responsiveness without looking ahead",
        "Thực hành: Đổi độ nhạy mà không nhìn trước",
      ],
      moving(8, 98),
      moving(20, 98),
      [
        "Use the calculator for a single local comparison, then use the trailing estimates on the full file.",
        "Dùng công cụ so một lần, rồi chạy ước lượng lùi trên tệp đầy đủ.",
      ],
      [
        "The longer lookback gives smaller EMA update weight and makes both averages depend more on prior observations.",
        "Cửa sổ dài cho trọng số cập nhật EMA nhỏ hơn và làm cả hai trung bình phụ thuộc nhiều hơn vào quá khứ.",
      ],
    ),
    "average-concept": w(
      "average",
      [
        "Build a one-sided simple moving average",
        "Tạo trung bình trượt đơn một phía",
      ],
      moving(12, 12),
      moving(12, 13),
      [
        "Start exactly on the first row with a full window.",
        "Bắt đầu đúng dòng đầu đủ cửa sổ.",
      ],
      [
        "At the first eligible row EMA and SMA agree by initialization. Next row updates use different weighting rules.",
        "Dòng đầu đủ mẫu có EMA bằng SMA theo khởi tạo. Dòng sau cập nhật với quy tắc trọng số khác.",
      ],
    ),
    "average-worked": w(
      "average",
      [
        "Trace how EMA and SMA respond to the same close",
        "Xem EMA và SMA phản ứng với cùng giá",
      ],
      moving(16, 111),
      moving(16, 112),
      [
        "Follow two consecutive closes after initialization has faded.",
        "Theo hai giá đóng liền nhau sau khi hiệu ứng khởi tạo mờ.",
      ],
      [
        "SMA replaces the oldest observation; EMA reduces the previous summary by a fixed fraction. Even on the same dates their changes need not match.",
        "SMA thay quan sát cũ nhất; EMA giảm phần trung bình trước theo tỷ lệ cố định. Cùng ngày thay đổi của hai số vẫn có thể khác.",
      ],
    ),
    "average-practice": w(
      "average",
      [
        "Check signal disagreement near a turning point",
        "Kiểm khi tín hiệu bất đồng gần điểm đổi hướng",
      ],
      moving(14, 146),
      moving(28, 146),
      [
        "Read close-minus-average signs on one date rather than visual crossing alone.",
        "Đọc dấu hiệu giá đóng trừ trung bình cùng ngày thay vì chỉ nhìn giao nhau.",
      ],
      [
        "A change in sign when switching the lookback is sensitivity to the rule. Freeze a choice before testing later returns.",
        "Đổi dấu khi đổi cửa sổ là độ nhạy với quy tắc. Chốt lựa chọn trước khi kiểm lợi suất sau.",
      ],
    ),
    "oscillators-concept": w(
      "oscillators",
      ["Compute a simple-window RSI", "Tính RSI theo cửa sổ trung bình đơn"],
      moving(14, 88),
      moving(14, 89),
      [
        "Keep losses as magnitudes rather than negative terms in the denominator.",
        "Giữ mức giảm là độ lớn dương trong mẫu số.",
      ],
      [
        "Adding one close also drops one change. RSI can rise because an old loss left the window, even when today's close falls.",
        "Thêm giá mới cũng làm rời một sai phân. RSI có thể tăng vì mức giảm cũ rời cửa sổ dù giá hôm nay giảm.",
      ],
    ),
    "oscillators-worked": w(
      "oscillators",
      [
        "Compare direction balance with range position",
        "So cân bằng hướng với vị trí trong biên độ",
      ],
      moving(14, 139),
      moving(22, 139),
      [
        "Two scores live on the same scale but summarize different features.",
        "Hai điểm cùng thang nhưng tóm tắt đặc trưng khác.",
      ],
      [
        "The range score depends strongly on the window extremes; RSI depends on all included signed changes. They can move differently.",
        "Vị trí phụ thuộc mạnh vào cực trị cửa sổ; RSI phụ thuộc mọi thay đổi có dấu. Hai số có thể dịch khác hướng.",
      ],
    ),
    "oscillators-practice": w(
      "oscillators",
      [
        "Inspect instability of a short oscillator window",
        "Xem độ bất ổn của cửa sổ động lượng ngắn",
      ],
      moving(5, 159),
      moving(20, 159),
      [
        "A few moves dominate a short indicator.",
        "Vài biến động có thể chi phối chỉ báo ngắn.",
      ],
      [
        "Check the mean gain and loss as well as the composite score. Neither a 70 nor a 30 crossing proves a reversal.",
        "Kiểm trung bình tăng và giảm cùng điểm tổng hợp. Vượt 70 hay 30 đều không chứng minh đảo chiều.",
      ],
    ),
    practice: w(
      "signals",
      [
        "Backtest a preselected rule on an untouched tail",
        "Kiểm một quy tắc chốt trước trên đoạn sau chưa xem",
      ],
      signal(16, 127, 12),
      signal(16, 143, 12),
      [
        "Report any comparison window in the time you actually traded.",
        "Báo đúng kỳ đã thực hiện mô phỏng giao dịch.",
      ],
      [
        "Shifting the target set makes this a period sensitivity analysis, not proof of an improvement. Preserve the final unused months when selecting parameters.",
        "Đổi tập ngày đích là kiểm độ nhạy theo kỳ, không chứng minh cải thiện. Giữ đoạn cuối chưa dùng khi chọn tham số.",
      ],
    ),
    "r-trace": w(
      "bands",
      [
        "Trace the prior close window before the target",
        "Theo vết cửa sổ giá đóng trước ngày đích",
      ],
      bands(20, 2, 110),
      bands(20, 2, 120),
      [
        "Check row i−1 is the last value used in the threshold.",
        "Kiểm dòng i−1 là số cuối dùng tính ngưỡng.",
      ],
      [
        "Changing the starting evaluation row changes the number scored but does not change the final day's bounds.",
        "Đổi dòng đầu chấm làm đổi số phiên, không đổi cận của ngày cuối.",
      ],
    ),
    "r-code": w(
      "signals",
      [
        "Code an executable entry and exit timeline",
        "Viết mốc vào và thoát khả thi",
      ],
      signal(14, 120, 6),
      signal(14, 120, 14),
      [
        "Use the next open for entry so the known close cannot set its own execution price.",
        "Dùng giá mở sau để giá đóng đã biết không tự làm giá khớp.",
      ],
      [
        "Both net returns account for trading fees; never subtract fees from flat periods in this setup.",
        "Hai lợi suất ròng có phí; không trừ phí trong ngày đứng ngoài theo thiết lập này.",
      ],
    ),
    "bands-concept": w(
      "bands",
      [
        "Interpret a trailing price envelope",
        "Diễn giải dải giá theo cửa sổ lùi",
      ],
      bands(20, 2, 101),
      bands(20, 1.5, 101),
      [
        "Changing only the multiplier changes width, not the center.",
        "Chỉ đổi hệ số nhân đổi độ rộng, không đổi đường giữa.",
      ],
      [
        "A narrower envelope cannot reduce the strict exceedance count on either side for these same targets.",
        "Dải hẹp hơn không thể làm giảm số vượt nghiêm ở mỗi phía trên cùng ngày đích.",
      ],
    ),
    "bands-worked": w(
      "bands",
      [
        "Compare lookback effects on band width",
        "So ảnh hưởng độ dài cửa sổ lên độ rộng dải",
      ],
      bands(10, 2, 99),
      bands(35, 2, 99),
      [
        "The chart overlays the observed close with upper and lower thresholds fixed one session earlier.",
        "Hình đặt giá đóng quan sát cạnh hai ngưỡng cố định trước một phiên.",
      ],
      [
        "A longer lookback does not always widen a band: both the sample SD and its center can rise or fall.",
        "Đoạn dài hơn không luôn làm dải rộng hơn: cả độ lệch chuẩn mẫu và đường giữa có thể tăng hoặc giảm.",
      ],
    ),
    "bands-practice": w(
      "bands",
      [
        "Reject a guaranteed-coverage interpretation",
        "Bác bỏ diễn giải độ phủ được bảo đảm",
      ],
      bands(18, 2, 119),
      bands(18, 2.5, 119),
      [
        "Measure observed coverage instead of asserting a textbook probability.",
        "Đo độ phủ quan sát thay vì khẳng định xác suất sách giáo khoa.",
      ],
      [
        "The wider band counts weakly fewer violations; it still does not imply any fixed population probability or trade guarantee.",
        "Dải rộng không tăng số vượt; vẫn không hàm ý xác suất tổng thể cố định hay bảo đảm giao dịch.",
      ],
    ),
    "decision-memo": w(
      "signals",
      [
        "Write a defensible indicator test report",
        "Viết báo cáo kiểm chỉ báo có thể giải trình",
      ],
      signal(20, 108, 10),
      signal(20, 108, 25),
      [
        "State the signal timestamp, exact target payoff, baseline, fee and evaluation dates.",
        "Nêu thời điểm tín hiệu, dòng tiền đích, chuẩn, phí và ngày đánh giá.",
      ],
      [
        "Report the effect of costs rather than a marketing claim about profitability. A simulated positive result still needs independent validation.",
        "Báo tác động chi phí thay vì quảng bá sinh lời. Kết quả giả lập dương vẫn cần kiểm độc lập.",
      ],
    ),
  },
  check: check(
    [
      "Print the next-open-to-close return in percent after two fees of 10 basis points.",
      "In lợi suất từ mở đến đóng theo phần trăm sau hai lượt phí 10 điểm cơ bản.",
    ],
    "open <- 100\nclose <- 103\ncost_bp <- 10",
    'cat(round(answer, 4), "\\n")',
    "2.7941",
    "100 * ((1 - cost_bp/10000)^2 * close/open - 1)",
  ),
  figure: {
    lesson: "bands-worked",
    description: [
      "Observed closes against bands estimated from prior sessions only; the lines are descriptive thresholds, not prediction intervals.",
      "Giá đóng quan sát so với dải chỉ ước từ phiên trước; các đường là ngưỡng mô tả, không phải khoảng dự báo.",
    ],
    code: `date <- as.Date(d$date[i])
matplot(date, cbind(x[i], lower, upper), type = "l", lwd = c(2, 1.5, 1.5),
        col = c("#306582", "#a6462c", "#a6462c"), lty = c(1, 2, 2), xaxt = "n",
        xlab = "Target session", ylab = "Price", main = "Compare the close with prior-only bands")
axis.Date(1, date, at = date[seq(1, length(date), by = 15)], format = "%b %d")
legend("topleft", c("Close", "Prior-only limits"), col = c("#306582", "#a6462c"),
       lty = c(1, 2), bty = "n")`,
  },
};
