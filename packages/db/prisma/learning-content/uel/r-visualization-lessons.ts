import { check } from "./r-returns-examples";
import type { VizExample } from "./r-visualization-examples";
import type { VizTopic } from "./r-visualization-topics";
import type { Text } from "./types";

const print = 'cat(round(answer, 4), "\\n")';

export type VizLesson = {
  topic: VizTopic;
  title: Text;
  minutes: number;
  example: VizExample;
  context: Text;
  interpretation: Text;
  variation: Text;
  task: Text;
  solution: Text;
  check: ReturnType<typeof check>;
};

export const vizLessons: Record<string, VizLesson> = {
  "hist-concept": {
    topic: "hist",
    title: [
      "Read a return histogram without losing the missing days",
      "Đọc histogram lợi suất mà không bỏ qua ngày thiếu",
    ],
    minutes: 19,
    example: "histogram",
    context: [
      "Riverbank wants to know how often recorded portfolio returns were negative, not which specific date came first. A histogram answers the distribution question; a line across the same returns would answer a timing question.",
      "Riverbank muốn biết lợi suất danh mục ghi nhận âm thường đến mức nào, không phải ngày nào đến trước. Histogram trả lời câu hỏi về phân phối; đồ thị đường trên cùng dữ liệu trả lời câu hỏi về thời điểm.",
    ],
    interpretation: [
      "Read the output from left to right: one observed day is in [−3, −2), two in [−2, −1), two in [−1, 0), four in [0, 1), and two in the last interval. Add the first three bars to get five negative days. Their share is 5 ÷ 11 = 45.45%, not 5 ÷ 12. The one missing day is reported separately. The dashed line marks the policy threshold; the exact threshold count comes from the raw days, not from guessing the height of a nearby bar.",
      "Đọc từ trái sang phải: một ngày thuộc [−3, −2), hai ngày thuộc [−2, −1), hai ngày thuộc [−1, 0), bốn ngày thuộc [0, 1) và hai ngày ở khoảng cuối. Cộng ba cột đầu được năm ngày âm. Tỷ trọng là 5 ÷ 11 = 45,45%, không phải 5 ÷ 12. Một ngày thiếu được báo riêng. Đường đứt là ngưỡng quản trị; số ngày chạm ngưỡng được đếm trực tiếp từ dữ liệu, không ước lượng theo chiều cao cột gần đó.",
    ],
    variation: [
      "A new return of exactly −1% belongs in [−1, 0) but still qualifies as a breach of an 'at or below −1%' policy. A chart bin and a policy inequality use different boundary rules.",
      "Lợi suất mới đúng −1% nằm trong [−1, 0) nhưng vẫn chạm ngưỡng “không cao hơn −1%”. Khoảng của biểu đồ và bất đẳng thức quản trị dùng hai quy ước biên khác nhau.",
    ],
    task: [
      "Change the missing April 15 return to −1% in a copy of the CSV. Predict the affected bar and both the observed and threshold counts, then verify in R.",
      "Trong bản sao CSV, thay lợi suất thiếu ngày 15/4 bằng −1%. Dự đoán cột thay đổi, số quan sát và số chạm ngưỡng rồi kiểm tra trong R.",
    ],
    solution: [
      "The [−1, 0) bar grows from 2 to 3, and the totals become 12 observed, zero missing, and 4 days at or below −1%. The breach share becomes 4/12 = 33.33%.",
      "Cột [−1, 0) tăng từ 2 lên 3; có 12 ngày quan sát, không còn ngày thiếu và 4 ngày không cao hơn −1%. Tỷ trọng chạm ngưỡng là 4/12 = 33,33%.",
    ],
    check: check(
      [
        "Print the number of finite returns in [−1, 0).",
        "In số lợi suất hữu hạn thuộc [−1, 0).",
      ],
      "x <- c(-1.3, -1, -.25, 0, .7, NA)",
      print,
      "2",
      "sum(is.finite(x) & x >= -1 & x < 0)",
    ),
  },
  "hist-worked": {
    topic: "hist",
    title: [
      "Compare two bin widths on the same returns",
      "So hai độ rộng khoảng trên cùng lợi suất",
    ],
    minutes: 17,
    example: "bins",
    context: [
      "Two analysts see the same 11 observed returns. One says the middle is split into loss and gain clusters; the other draws a single tall middle bar. Reconcile the pictures before making a risk claim.",
      "Hai chuyên viên xem cùng 11 lợi suất quan sát. Một người thấy vùng giữa tách thành cụm lỗ và lãi; người kia vẽ một cột giữa cao. Hãy đối chiếu trước khi kết luận về rủi ro.",
    ],
    interpretation: [
      "The middle 2 percentage-point bin [−1, 1) has six days. It combines the two days in [−1, 0) with four days in [0, 1). No extra observations appeared. Both plots use a common vertical maximum of six days, but wider bins necessarily aggregate more returns. Report the breaks along with the figure if someone must reproduce the comparison.",
      "Khoảng giữa rộng 2 điểm phần trăm [−1, 1) có sáu ngày. Nó gộp hai ngày thuộc [−1, 0) với bốn ngày thuộc [0, 1). Không phát sinh quan sát mới. Hai hình cùng dùng trục đứng tối đa sáu ngày nhưng khoảng rộng tất nhiên gom nhiều lợi suất hơn. Báo rõ các điểm cắt để người khác tái lập hình.",
    ],
    variation: [
      "The -1% threshold count is three in both plots. Unlike the visual impression of the center, it is invariant to a change in bin width. Looking at both plots is a sensitivity check, not a reason to pick the prettier answer.",
      "Số ngày chạm ngưỡng −1% là ba trên cả hai hình. Khác cảm nhận về phần giữa, số này không đổi khi đổi độ rộng. Xem hai hình là kiểm tra độ nhạy, không phải chọn đáp án đẹp hơn.",
    ],
    task: [
      "Using explicit breaks −3, 0, 3 in the same CSV, predict the two counts and explain one detail the two-bar chart would hide.",
      "Với điểm cắt −3, 0, 3 trên cùng CSV, dự đoán hai số đếm và nêu một chi tiết mất đi khi chỉ vẽ hai cột.",
    ],
    solution: [
      "The counts are five negative and six zero or positive. This hides the distinction between a −0.2% day and a −2.3% day, so the plot cannot support a claim about the severity of losses.",
      "Có năm ngày âm và sáu ngày bằng 0 hoặc dương. Hình che khác biệt giữa ngày −0,2% và −2,3%, nên không hỗ trợ kết luận về mức độ lỗ.",
    ],
    check: check(
      [
        "Use right-open bins with breaks −2, 0, 2. Print the two counts in ascending order.",
        "Dùng khoảng mở bên phải với các mốc −2, 0, 2. In hai số đếm theo thứ tự tăng của khoảng.",
      ],
      "x <- c(-1.8, -.2, 0, .4, 1.2)",
      print,
      "2 3",
      "hist(x, breaks = c(-2, 0, 2), right = FALSE, plot = FALSE)$counts",
    ),
  },
  "hist-practice": {
    topic: "hist",
    title: [
      "Audit a loss-threshold statement",
      "Kiểm tra phát biểu về ngưỡng lỗ",
    ],
    minutes: 16,
    example: "tail",
    context: [
      "A risk note says 25% of days breached a −1% limit. The analyst used 3 ÷ 12. Determine whether the note describes observed frequency or silently assumes an outcome for a day with no record.",
      "Bản tin rủi ro ghi 25% số ngày chạm ngưỡng −1%. Người phân tích lấy 3 ÷ 12. Hãy xác định bản tin đo tần suất quan sát hay ngầm gán kết quả cho một ngày thiếu.",
    ],
    interpretation: [
      "At −1%, the hits are −1.5%, −2.3% and −1.1%. The correct denominator for the observed-day claim is 11, giving 27.27%. At −2% only −2.3% qualifies, so the frequency is 9.09%. Neither figure estimates loss probability reliably from just 11 observations.",
      "Ở ngưỡng −1%, ba ngày đạt là −1,5%, −2,3% và −1,1%. Mẫu số cho phát biểu trên ngày quan sát là 11, cho 27,27%. Ở ngưỡng −2% chỉ −2,3% đạt, nên tần suất là 9,09%. Không thể dùng 11 quan sát này để ước lượng xác suất lỗ đáng tin cậy.",
    ],
    variation: [
      "If a committee insists on using all 12 scheduled days, give bounds instead of an invented return. Three known breaches give a minimum of 25%; four if the missing day breached give a maximum of 33.33%. This answers a different question from 3 of 11 observed.",
      "Nếu hội đồng muốn tính trên đủ 12 ngày dự kiến, hãy báo khoảng thay vì tự đặt lợi suất: tối thiểu 3/12 = 25%; tối đa 4/12 = 33,33% nếu ngày thiếu có vượt ngưỡng. Đây là câu hỏi khác với 3 trong 11 ngày quan sát.",
    ],
    task: [
      "Change the threshold to −1.5%. Write a two-sentence report giving count, denominator and the status of the missing observation.",
      "Đổi ngưỡng thành −1,5%. Viết bản tin hai câu nêu số đếm, mẫu số và tình trạng quan sát thiếu.",
    ],
    solution: [
      "Two days meet the inclusive limit, −1.5% and −2.3%. Report 2 of 11 observed days (18.18%) and one unobserved day; excluding exactly −1.5% would answer a strictly-below question.",
      "Có hai ngày chạm ngưỡng bao gồm mút: −1,5% và −2,3%. Báo 2/11 ngày quan sát (18,18%) và một ngày thiếu; loại −1,5% là trả lời câu hỏi “thấp hơn” nghiêm ngặt.",
    ],
    check: check(
      [
        "Print the percentage of the observed values at or below −2%.",
        "In tỷ lệ phần trăm quan sát không cao hơn −2%.",
      ],
      "x <- c(-2.8, -2, -1.9, .6, NA)",
      print,
      "50",
      "100 * mean(x <= -2, na.rm = TRUE)",
    ),
  },
  "paths-concept": {
    topic: "paths",
    title: [
      "Rebase two prices to the same date",
      "Quy hai chuỗi giá về cùng ngày gốc",
    ],
    minutes: 20,
    example: "path",
    context: [
      "Riverbank compares a bond and an equity. The bond opens at 120 thousand VND and the equity at 80. A raw-price chart would make the bond look higher even if the equity grows faster. For this question start both series at 100 on April 13, 2026.",
      "Riverbank so trái phiếu và cổ phiếu. Giá đầu lần lượt là 120 và 80 nghìn đồng. Biểu đồ giá gốc sẽ cho trái phiếu cao hơn kể cả khi cổ phiếu tăng nhanh hơn. Với câu hỏi này, đặt hai chuỗi ở 100 ngày 13/4/2026.",
    ],
    interpretation: [
      "On April 14 the bond is 100 × 120.6/120 = 100.5 and the equity is 100 × 84/80 = 105. At the end, 123/120 and 82.8/80 become 102.5 and 103.5. The equity leads by 1 percentage point on that window, even though the bond still costs more per unit. The gap on April 15 is not an equity crash; there is no observed equity price that day.",
      "Ngày 14/4, chỉ số trái phiếu là 100 × 120,6/120 = 100,5 và cổ phiếu là 100 × 84/80 = 105. Cuối kỳ, 123/120 và 82,8/80 cho 102,5 và 103,5. Cổ phiếu hơn 1 điểm phần trăm trong kỳ dù giá mỗi đơn vị trái phiếu vẫn cao hơn. Đứt đoạn 15/4 không phải cổ phiếu sụp giá; hôm đó không có giá quan sát.",
    ],
    variation: [
      "A raw-price chart is still appropriate for an affordability or transaction question. The indexed chart is for relative growth. Do not label its vertical axis in VND or treat the 100 line as the current market price.",
      "Biểu đồ giá gốc vẫn phù hợp với câu hỏi khả năng mua hay giá giao dịch. Biểu đồ chỉ số dùng để so tăng trưởng tương đối. Không ghi trục đứng theo đồng hoặc xem mốc 100 là giá thị trường hiện tại.",
    ],
    task: [
      "Read April 16 from the file, divide by the April 13 prices, and report both indices and the signed equity lead.",
      "Đọc giá ngày 16/4, chia cho giá 13/4 rồi báo hai chỉ số và mức cổ phiếu dẫn có dấu.",
    ],
    solution: [
      "121.2/120 × 100 = 101 and 78/80 × 100 = 97.5. Equity is below the bond by 3.5 percentage points that day, despite finishing ahead.",
      "121,2/120 × 100 = 101 và 78/80 × 100 = 97,5. Hôm đó cổ phiếu thấp hơn 3,5 điểm phần trăm dù cuối kỳ lại dẫn.",
    ],
    check: check(
      [
        "Compute the two end indices from opening and ending prices. Print Bond then Equity.",
        "Tính hai chỉ số cuối từ giá đầu và cuối. In trái phiếu rồi cổ phiếu.",
      ],
      "opening <- c(96, 75)\nending <- c(102, 81)",
      print,
      "106.25 108",
      "100 * ending / opening",
    ),
  },
  "paths-worked": {
    topic: "paths",
    title: [
      "Detect a missing price without inventing a daily return",
      "Phát hiện giá thiếu mà không tự tạo lợi suất ngày",
    ],
    minutes: 17,
    example: "gap",
    context: [
      "A reviewer finds a gap and wants a daily return on each side. A one-interval simple return is closing price divided by the previous scheduled price minus 1. If either price is missing, that interval's return is missing. This is different from an endpoint return over two intervals.",
      "Người kiểm tra thấy đường đứt và muốn tính lợi suất từng ngày hai bên. Lợi suất đơn một khoảng là giá cuối chia giá phiên dự kiến trước đó rồi trừ 1. Nếu một giá thiếu, lợi suất khoảng đó cũng thiếu. Khác với lợi suất từ hai đầu mút qua hai khoảng.",
    ],
    interpretation: [
      "The sorted equity sequence around April 15 is 84, NA, 78. Both 84 → NA and NA → 78 are undefined. The code counts those two missing returns. A return of 100 × (78/84 − 1) = −7.14% is valid from April 14 to 16, but it is not a daily observation. Backfilling 84 would assign all movement to the second interval without evidence.",
      "Chuỗi cổ phiếu quanh 15/4 sau sắp xếp là 84, NA, 78. Cả 84 → NA và NA → 78 đều không xác định. Mã đếm hai lợi suất thiếu. Lợi suất 100 × (78/84 − 1) = −7,14% có nghĩa từ 14 đến 16/4, nhưng không phải lợi suất ngày. Điền 84 sẽ dồn toàn bộ biến động vào khoảng sau mà không có bằng chứng.",
    ],
    variation: [
      "A holiday is not missing if the exchange was not scheduled to trade. In market data, join to the actual exchange calendar before deciding that a gap represents a missing quote; this synthetic file already contains its scheduled rows.",
      "Ngày nghỉ không phải ngày thiếu nếu sàn không giao dịch theo lịch. Với dữ liệu thật, đối chiếu lịch sàn trước khi xem khoảng trống là thiếu giá; tệp giả lập đã có các dòng theo lịch dự kiến.",
    ],
    task: [
      "Suppose a confirmed quote of 80 is recovered on April 15. Calculate both daily returns, then multiply the two growth factors and reconcile with the two-interval result.",
      "Giả sử xác nhận lại được giá 80 ngày 15/4. Tính hai lợi suất ngày, nhân hai hệ số tăng trưởng rồi đối chiếu kết quả hai khoảng.",
    ],
    solution: [
      "The returns are 80/84 − 1 = −4.7619% and 78/80 − 1 = −2.5%. The product (80/84) × (78/80) = 78/84, so the combined loss is still −7.1429%; adding the percentages would be wrong.",
      "Hai lợi suất là 80/84 − 1 = −4,7619% và 78/80 − 1 = −2,5%. Tích (80/84) × (78/80) = 78/84, nên lỗ gộp vẫn −7,1429%; không cộng hai phần trăm.",
    ],
    check: check(
      [
        "Count missing one-interval returns in the supplied price series.",
        "Đếm lợi suất một khoảng bị thiếu trong chuỗi giá.",
      ],
      "p <- c(NA, 80, 82, NA, 84, 86)",
      print,
      "3",
      "sum(is.na(p[-1] / p[-length(p)] - 1))",
    ),
  },
  "paths-practice": {
    topic: "paths",
    title: [
      "Choose a defensible benchmark date",
      "Chọn ngày gốc có thể giải trình",
    ],
    minutes: 16,
    example: "window",
    context: [
      "The portfolio committee requests a short report starting on April 16. This is a new performance window, not a formatting adjustment. Both instruments must start at their own price on April 16 and end together on April 21.",
      "Hội đồng danh mục yêu cầu báo cáo ngắn từ 16/4. Đây là kỳ đo mới, không phải sửa định dạng. Cả hai tài sản phải bắt đầu từ giá của mình ngày 16/4 và cùng kết thúc ngày 21/4.",
    ],
    interpretation: [
      "The bond grows from 121.2 to 123, or 1.4851%. The equity grows from 78 to 82.8, or 6.1538%. The signed equity lead is 6.1538 − 1.4851 ≈ 4.6687 percentage points. The April 13 window gave only 1 percentage point. The difference comes from the denominator and horizon, not a contradiction between plots.",
      "Trái phiếu tăng từ 121,2 lên 123, tức 1,4851%. Cổ phiếu tăng từ 78 lên 82,8, tức 6,1538%. Mức dẫn có dấu của cổ phiếu là 6,1538 − 1,4851 ≈ 4,6687 điểm phần trăm. Kỳ từ 13/4 chỉ chênh 1 điểm. Khác biệt do mẫu số và kỳ đo, không phải hai hình mâu thuẫn.",
    ],
    variation: [
      "April 15 is not a valid shared baseline because the equity price is missing. A defensible choice is the next common observed date, explicitly noted. Do not quietly rebase each series on a different date.",
      "Ngày 15/4 không dùng làm gốc chung được vì thiếu giá cổ phiếu. Có thể chọn ngày tiếp theo có đủ hai quan sát và ghi rõ. Không âm thầm dùng hai ngày gốc khác nhau.",
    ],
    task: [
      "Use April 14 as a new baseline and retain April 21 as the common end. Does the ranking reverse?",
      "Dùng 14/4 làm gốc mới và giữ 21/4 làm ngày cuối chung. Thứ hạng có đảo không?",
    ],
    solution: [
      "Bond return is 100 × (123/120.6 − 1) ≈ 1.99%; equity is 100 × (82.8/84 − 1) ≈ −1.43%. Yes: equity lags by about 3.42 percentage points. Both statements are valid with the dates disclosed.",
      "Lợi suất trái phiếu là 100 × (123/120,6 − 1) ≈ 1,99%; cổ phiếu là 100 × (82,8/84 − 1) ≈ −1,43%. Có đảo: cổ phiếu kém khoảng 3,42 điểm phần trăm. Cả hai kết quả đều đúng nếu ghi rõ ngày.",
    ],
    check: check(
      [
        "Print the equity return minus the bond return in percentage points for the given common window.",
        "In lợi suất cổ phiếu trừ lợi suất trái phiếu theo điểm phần trăm trong kỳ chung.",
      ],
      "base <- c(200, 50)\nlast <- c(204, 53)",
      print,
      "4",
      "100 * diff(last / base)",
    ),
  },
};
