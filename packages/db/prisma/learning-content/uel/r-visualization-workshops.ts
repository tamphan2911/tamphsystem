import { check } from "./r-returns-examples";
import type { VizLesson } from "./r-visualization-lessons";

const print = 'cat(round(answer, 4), "\\n")';

export const vizWorkshops: Record<string, VizLesson> = {
  "uel-finance-r-r-charts-reading": {
    topic: "paths",
    title: [
      "Explain the gap between two return paths",
      "Giải thích chênh lệch giữa hai đường lợi suất",
    ],
    minutes: 19,
    example: "path",
    context: [
      "A chart reader sees a wider gap midweek but wants one number for the end of the window. Distinguish the difference between indices on a date from the change in that difference between two dates. Use the same April 13 baseline for both quantities.",
      "Người đọc thấy hai đường xa nhau hơn giữa tuần nhưng muốn một con số cuối kỳ. Phân biệt hiệu hai chỉ số tại một ngày với thay đổi của hiệu đó giữa hai ngày. Cả hai phép tính dùng cùng ngày gốc 13/4.",
    ],
    interpretation: [
      "On April 14 the difference is 105 − 100.5 = +4.5 percentage points. On April 21 it is 103.5 − 102.5 = +1 point. The lead contracted by 3.5 points; equity did not necessarily lose 3.5% over those dates. The contraction uses two already-rebased lines, whereas an April 14-to-21 return requires April 14 prices as new denominators.",
      "Ngày 14/4, hiệu là 105 − 100,5 = +4,5 điểm phần trăm. Ngày 21/4 hiệu là 103,5 − 102,5 = +1 điểm. Mức dẫn thu hẹp 3,5 điểm; không suy ra cổ phiếu lỗ 3,5% giữa hai ngày. Thu hẹp mức dẫn dùng hai đường cùng gốc; lợi suất từ 14 đến 21/4 phải lấy giá 14/4 làm mẫu số mới.",
    ],
    variation: [
      "On April 15 the bond index is 99.5 but the equity observation is absent. A difference cannot be computed for that day, even though the bond has an observed index.",
      "Ngày 15/4 chỉ số trái phiếu là 99,5 nhưng thiếu quan sát cổ phiếu. Không tính được hiệu cho ngày đó dù chỉ số trái phiếu có số liệu.",
    ],
    task: [
      "Compute the April 16 and April 21 spreads from the original April 13 baseline. Describe the signed change in the equity lead.",
      "Tính hiệu ngày 16 và 21/4 từ cùng gốc 13/4. Mô tả mức thay đổi có dấu của mức dẫn cổ phiếu.",
    ],
    solution: [
      "April 16: 97.5 − 101 = −3.5 points; April 21: 103.5 − 102.5 = +1. The spread increased by 4.5 points and changed sign.",
      "Ngày 16/4: 97,5 − 101 = −3,5 điểm; ngày 21/4: 103,5 − 102,5 = +1. Hiệu tăng 4,5 điểm và đổi dấu.",
    ],
    check: check(
      [
        "The two rows are index values for Bond and Equity in two sessions. Print the signed change in the Equity-minus-Bond spread.",
        "Hai dòng là chỉ số trái phiếu và cổ phiếu ở hai phiên. In thay đổi có dấu của hiệu cổ phiếu trừ trái phiếu.",
      ],
      "a <- c(102, 106)\nb <- c(104, 105)",
      print,
      "-3",
      "diff(b) - diff(a)",
    ),
  },
  "uel-finance-r-r-charts-lab": {
    topic: "paths",
    title: [
      "Lab: Compare the same end date under two baselines",
      "Thực hành: So cùng ngày cuối với hai ngày gốc",
    ],
    minutes: 22,
    example: "window",
    context: [
      "Run a controlled comparison: keep all seven prices and the end date fixed and change only the common baseline. A period return compares an ending price with a specified starting price. Change that denominator and you are asking a new performance question.",
      "Làm phép so có kiểm soát: giữ nguyên bảy dòng giá và ngày cuối, chỉ đổi ngày gốc chung. Lợi suất kỳ so giá cuối với giá đầu xác định. Đổi mẫu số là đổi kỳ và câu hỏi hiệu quả.",
    ],
    interpretation: [
      "Run the script with April 16. It cuts off earlier rows and divides by the first prices remaining, not by the first row in the original CSV. It reports a +4.6687-point equity lead. Change only the date to April 13 and rerun: the lead is +1 point, a 3.6687-point difference between measures with different bases.",
      "Chạy với 16/4. Mã bỏ các dòng trước đó và chia cho giá đầu còn lại, không lấy dòng đầu tệp CSV. Mức dẫn là +4,6687 điểm. Chỉ đổi ngày thành 13/4 rồi chạy lại: mức dẫn là +1 điểm, chênh 3,6687 điểm giữa hai phép đo khác gốc.",
    ],
    variation: [
      "Try April 15. The script should stop rather than base the bond on April 15 and equity on April 16. This is a designed guard, not a failure of the index formula.",
      "Thử ngày 15/4. Mã phải dừng thay vì dùng 15/4 cho trái phiếu và 16/4 cho cổ phiếu. Đây là bước chặn chủ ý, không phải công thức chỉ số sai.",
    ],
    task: [
      "Predict the equity-minus-bond gap with April 20 as the baseline, then edit the date and verify it. Explain whether changing the baseline created a new April 21 price.",
      "Dự đoán hiệu cổ phiếu trừ trái phiếu khi lấy 20/4 làm gốc, rồi sửa ngày và kiểm tra. Giải thích việc đổi gốc có tạo giá 21/4 mới không.",
    ],
    solution: [
      "123/123.6 × 100 ≈ 99.5146; 82.8/81.6 × 100 ≈ 101.4706. Equity leads by about 1.9560 points. The end prices are unchanged.",
      "123/123,6 × 100 ≈ 99,5146; 82,8/81,6 × 100 ≈ 101,4706. Cổ phiếu dẫn khoảng 1,9560 điểm. Giá cuối không đổi.",
    ],
    check: check(
      [
        "Both windows end at the same prices. Print the Equity-minus-Bond lead for the late window minus the lead for the early window, in percentage points.",
        "Hai kỳ có cùng giá cuối. In mức dẫn cổ phiếu của kỳ bắt đầu muộn trừ mức dẫn kỳ bắt đầu sớm, theo điểm phần trăm.",
      ],
      "early <- c(100, 50)\nlate <- c(102, 48)\nending <- c(102, 54)",
      print,
      "6.5",
      "100 * (diff(ending / late) - diff(ending / early))",
    ),
  },
  "scatter-concept": {
    topic: "scatter",
    title: [
      "Read co-movement from paired daily returns",
      "Đọc đồng biến từ các cặp lợi suất ngày",
    ],
    minutes: 21,
    example: "scatter",
    context: [
      "Riverbank asks whether the portfolio tends to rise when its benchmark rises. A benchmark is the reference series used for comparison. Plot returns, not the two price levels, because trending price levels may move together even when day-to-day returns do not.",
      "Riverbank hỏi danh mục có xu hướng tăng khi chuẩn so sánh tăng không. Chuẩn so sánh là chuỗi dùng làm mốc đối chiếu. Vẽ lợi suất, không vẽ hai mức giá vì các chuỗi giá theo xu thế có thể cùng đi lên dù lợi suất ngày không đồng biến.",
    ],
    interpretation: [
      "The lower-left point at about (−1.0, −2.3) is a down day for both. The tagged April 21 point at (0.9, −1.1) is a disagreement, not an observation to discard. Across 11 pairs, correlation 0.7774 describes positive association; a slope of 1.2912 means a one-point increase in benchmark return corresponds to an estimated 1.2912-point increase along the fitted line.",
      "Điểm góc dưới trái xấp xỉ (−1,0; −2,3) là ngày cả hai giảm. Điểm 21/4 tại (0,9; −1,1) là ngày trái dấu, không phải quan sát để loại tùy ý. Trên 11 cặp, tương quan 0,7774 biểu thị liên hệ dương. Hệ số góc 1,2912 nghĩa là chuẩn tăng 1 điểm thì trên đường ước lượng danh mục tăng 1,2912 điểm.",
    ],
    variation: [
      "If x is entered as a decimal return instead of percent and y stays in percent, the slope is multiplied by 100. The correlation does not change because multiplication by a positive constant does not change standardized co-movement.",
      "Nếu đổi x sang tỷ lệ thập phân nhưng giữ y theo phần trăm, hệ số góc tăng gấp 100. Tương quan không đổi vì nhân với hằng số dương không đổi mức đồng biến chuẩn hóa.",
    ],
    task: [
      "Divide the benchmark column by 100, refit, and check the two statistics. State the slope unit and why the fit hasn’t improved.",
      "Chia cột chuẩn cho 100, ước lượng lại và kiểm tra hai thống kê. Nêu đơn vị hệ số góc và vì sao mức độ phù hợp không tăng.",
    ],
    solution: [
      "Correlation is still about 0.7774. Slope is about 129.12 portfolio percentage points per 1.00 decimal benchmark return. The x-axis unit changed; the observations and fitted y values did not.",
      "Tương quan vẫn khoảng 0,7774. Hệ số góc khoảng 129,12 điểm phần trăm danh mục trên 1,00 lợi suất thập phân chuẩn. Chỉ đổi đơn vị trục x; quan sát và y ước lượng không đổi.",
    ],
    check: check(
      [
        "Print the number of dates with finite observations in both input series.",
        "In số ngày có quan sát hữu hạn ở cả hai chuỗi.",
      ],
      "x <- c(-1, 0, NA, 2, 3)\ny <- c(-2, NA, 1, 2, 4)",
      print,
      "3",
      "sum(is.finite(x) & is.finite(y))",
    ),
  },
  "scatter-worked": {
    topic: "scatter",
    title: [
      "Report sensitivity without hiding an unusual day",
      "Báo cáo độ nhạy mà không che ngày bất thường",
    ],
    minutes: 19,
    example: "influence",
    context: [
      "A sensitivity check asks how much a result depends on a transparent change. It is not a justification for removing any point that weakens the story. Riverbank has confirmed April 21 as valid, but wants to know whether results rely on that one point.",
      "Kiểm tra độ nhạy hỏi kết quả phụ thuộc đến mức nào vào một thay đổi minh bạch. Đây không phải lý do bỏ điểm làm câu chuyện kém đẹp. Riverbank xác nhận 21/4 hợp lệ nhưng muốn biết số liệu nhạy thế nào với điểm đó.",
    ],
    interpretation: [
      "One line gives 11 pairs, correlation 0.7774 and slope 1.2912. The second gives 10 pairs, correlation 0.9659 and slope 1.6358. On April 21 the benchmark rose 0.9% while the portfolio fell 1.1%, pulling the right side of the fitted line down relative to the other days. Keeping both rows of results shows why the stronger alternative is not an unbiased replacement.",
      "Dòng đầu có 11 cặp, tương quan 0,7774 và hệ số góc 1,2912. Dòng sau có 10 cặp, tương quan 0,9659 và hệ số góc 1,6358. Ngày 21/4 chuẩn tăng 0,9% còn danh mục giảm 1,1%, kéo phía phải đường ước lượng xuống so với các ngày khác. Giữ cả hai dòng kết quả cho thấy vì sao phương án mạnh hơn không thay thế được mẫu đầy đủ.",
    ],
    variation: [
      "If a date were verified as a data error, correct it at the source and document the change. That is a data-quality intervention, different from temporarily excluding a valid row to measure sensitivity.",
      "Nếu xác minh một ngày là lỗi dữ liệu, sửa ở nguồn và ghi nhận thay đổi. Đó là xử lý chất lượng dữ liệu, khác với tạm bỏ một dòng hợp lệ để đo độ nhạy.",
    ],
    task: [
      "Calculate how much the correlation and slope increase without April 21. Write a one-sentence caveat for a report that keeps the full data.",
      "Tính mức tăng tương quan và hệ số góc khi bỏ 21/4. Viết một câu lưu ý cho báo cáo giữ mẫu đầy đủ.",
    ],
    solution: [
      "The reported differences are about 0.1885 in correlation and 0.3446 slope units. A defensible note: both full-sample statistics indicate positive association, but a single valid opposite-direction day materially lowers the estimates.",
      "Tương quan tăng khoảng 0,1885 và hệ số góc tăng 0,3446 đơn vị. Câu phù hợp: cả hai thống kê mẫu đầy đủ cho thấy liên hệ dương, nhưng một ngày trái dấu hợp lệ làm mức ước lượng giảm đáng kể.",
    ],
    check: check(
      [
        "Print the slope obtained from the three confirmed pairs after omitting the flagged fourth row for sensitivity only.",
        "In hệ số góc từ ba cặp đã xác nhận sau khi tạm bỏ dòng thứ tư để kiểm tra độ nhạy.",
      ],
      "x <- c(-1, 0, 1, 2)\ny <- c(-2, 0, 2, -1)",
      print,
      "2",
      "coef(lm(y[-4] ~ x[-4]))[[2]]",
    ),
  },
  "scatter-practice": {
    topic: "scatter",
    title: [
      "Find days the portfolio and benchmark disagree",
      "Tìm ngày danh mục và chuẩn biến động trái dấu",
    ],
    minutes: 16,
    example: "signs",
    context: [
      "A positive overall relationship doesn't mean the series agree every day. The upper-left and lower-right quadrants indicate opposite signs when both returns are nonzero. Counting these days answers a different question from correlation.",
      "Liên hệ chung dương không có nghĩa hai chuỗi cùng dấu mọi ngày. Hai góc trên trái và dưới phải biểu thị trái dấu khi cả hai khác 0. Đếm ngày như vậy trả lời câu hỏi khác với tương quan.",
    ],
    interpretation: [
      "April 14 has a positive portfolio return and negative benchmark; April 17 and April 21 have the reverse. The code multiplies the signs and flags a negative product, finding 3 of 11 complete pairs. Zero and missing must not be counted as an opposite-direction observation.",
      "Ngày 14/4 danh mục dương và chuẩn âm; 17 và 21/4 thì ngược lại. Mã nhân hai dấu rồi đánh dấu tích âm, ra 3 trong 11 cặp đầy đủ. Không được đếm 0 hoặc ngày thiếu thành một ngày trái dấu.",
    ],
    variation: [
      "Counting discordant signs ignores the size of each disagreement. If magnitude matters, pair the direction count with the largest portfolio-minus-benchmark difference and its date.",
      "Đếm trái dấu bỏ qua mức độ chênh. Nếu độ lớn quan trọng, báo thêm chênh lệch danh mục trừ chuẩn lớn nhất theo trị tuyệt đối và ngày tương ứng.",
    ],
    task: [
      "For the three disagreement dates, calculate portfolio return minus benchmark return. Which has the largest absolute gap?",
      "Trên ba ngày trái dấu, tính lợi suất danh mục trừ chuẩn. Ngày nào có trị tuyệt đối của hiệu lớn nhất?",
    ],
    solution: [
      "April 14 and 17 each differ by 0.3 points in absolute terms; April 21 differs by −2.0 points (−1.1 − 0.9) and has the largest absolute gap.",
      "Ngày 14 và 17/4 đều chênh 0,3 điểm theo trị tuyệt đối; 21/4 có hiệu −2,0 điểm (−1,1 − 0,9), trị tuyệt đối lớn nhất.",
    ],
    check: check(
      [
        "Print the count of paired nonzero returns with opposite signs.",
        "In số cặp lợi suất khác 0 và trái dấu.",
      ],
      "x <- c(-1, .5, 0, .4, NA)\ny <- c(.2, .7, -.8, -.6, -.2)",
      print,
      "2",
      "sum(sign(x) * sign(y) < 0, na.rm = TRUE)",
    ),
  },
  "uel-finance-r-r-charts-practice": {
    topic: "paths",
    title: [
      "Audit a time plot before sharing it",
      "Rà soát đồ thị thời gian trước khi gửi",
    ],
    minutes: 20,
    example: "path",
    context: [
      "Treat the figure as a deliverable for someone who has not seen the data. The date axis, observable baseline, unit and missing price should be recoverable from the plot and caption, without requiring a separate explanation.",
      "Xem hình như sản phẩm gửi người chưa thấy dữ liệu. Trục ngày, mốc gốc có quan sát, đơn vị và giá thiếu phải thấy được từ hình và chú thích, không cần lời giải thích riêng.",
    ],
    interpretation: [
      "Sorting restores April 13 as the true start, despite April 17 being first in the file. The line and marker difference identifies each series without depending on color. The guide at 100 marks no change. Equity has one missing price, so there is a data gap even as bond values remain visible. The end gap is +1 point in favor of equity.",
      "Sắp xếp xác định 13/4 là đầu kỳ dù tệp mở bằng 17/4. Kiểu đường và ký hiệu phân biệt hai chuỗi mà không phụ thuộc màu. Đường 100 là mốc không đổi. Cổ phiếu thiếu một giá nên đứt đoạn dù trái phiếu vẫn có số liệu. Cuối kỳ cổ phiếu hơn 1 điểm.",
    ],
    variation: [
      "If only the x-axis says 'date' and the y-axis says 'price', the figure is not self-explanatory: 102.5 is an index, not 102.5 thousand VND. Use the actual unit and baseline even if the reader has seen other Riverbank charts.",
      "Nếu trục ngang chỉ ghi “ngày” và trục đứng “giá”, hình chưa tự giải thích: 102,5 là chỉ số, không phải 102,5 nghìn đồng. Ghi đúng đơn vị và gốc dù người đọc đã thấy hình Riverbank khác.",
    ],
    task: [
      "Write a 25–40 word caption for the file, with the baseline, end comparison, missing date and synthetic status. Read it without looking at the exercise prompt.",
      "Viết chú thích 25–40 từ nêu gốc, so sánh cuối, ngày thiếu và tính giả lập. Đọc lại mà không xem đề bài.",
    ],
    solution: [
      "Example: 'Synthetic prices indexed to April 13 = 100. On April 21, equity reached 103.5 versus bond at 102.5. The equity line breaks on April 15 because no price was observed.'",
      "Ví dụ: “Giá giả lập, 13/4 = 100. Ngày 21/4, chỉ số cổ phiếu 103,5 so với 102,5 của trái phiếu; đường cổ phiếu đứt ngày 15/4 do thiếu giá.”",
    ],
    check: check(
      [
        "Sort the dates and use the earliest price as the denominator. Print the index on the latest date.",
        "Sắp ngày rồi lấy giá sớm nhất làm mẫu số. In chỉ số ngày muộn nhất.",
      ],
      'date <- as.Date(c("2026-04-09", "2026-04-07", "2026-04-08"))\np <- c(105, 100, 98)',
      print,
      "105",
      "100 * p[which.max(date)] / p[which.min(date)]",
    ),
  },
  "r-charts-r-trace": {
    topic: "paths",
    title: [
      "Trace column-by-column rebasing in R",
      "Theo vết quy gốc theo cột trong R",
    ],
    minutes: 21,
    example: "path",
    context: [
      "A matrix in R has rows and columns of one storage type. This price matrix has dates represented by row order and two numeric asset columns. Giving `sweep()` margin 2 divides columns, which is different from dividing dates row by row or flattening the whole matrix.",
      "Ma trận R có các dòng và cột cùng kiểu lưu trữ. Ma trận giá có ngày theo thứ tự dòng và hai cột tài sản dạng số. Dùng chiều 2 cho `sweep()` để chia theo cột, khác với chia theo dòng ngày hoặc làm phẳng ma trận.",
    ],
    interpretation: [
      "The first sorted row passed as the divisor is (120, 80). `sweep(price, 2, price[1, ], '/')` applies 120 to the bond column and 80 to equity. Multiplying by 100 makes the first row (100, 100); row 3 becomes (99.5, NA). `tail(idx, 1)[1, ]` selects the final row as a vector in Bond, Equity order; `diff()` subtracts the first value from the second.",
      "Dòng đầu đã sắp dùng làm số chia là (120; 80). `sweep(price, 2, price[1, ], '/')` dùng 120 cho cột trái phiếu và 80 cho cổ phiếu. Nhân 100 cho dòng đầu (100; 100); dòng 3 là (99,5; NA). `tail(idx, 1)[1, ]` lấy dòng cuối dạng vector theo thứ tự trái phiếu, cổ phiếu; `diff()` lấy số thứ hai trừ số đầu.",
    ],
    variation: [
      "If both columns were divided by 120, the equity baseline would be 66.67, not 100. The end value 69 would then reflect a mixture of scale and performance. The equality of both starting indices is an easy invariant to test.",
      "Nếu chia cả hai cột cho 120, gốc cổ phiếu thành 66,67 thay vì 100. Mức cuối 69 trộn thang đo với hiệu quả. Hai chỉ số đầu đều bằng 100 là điều kiện dễ dùng để kiểm tra.",
    ],
    task: [
      "Use the incorrect common divisor 120 just once in a local copy. Predict both final indices, then restore the correct column-specific divisors.",
      "Thử mẫu số chung sai 120 trong bản sao cục bộ. Dự đoán hai chỉ số cuối rồi khôi phục mẫu số riêng cho từng cột.",
    ],
    solution: [
      "The erroneous final pair would be (102.5, 69.0). Restoring 80 for the equity gives (102.5, 103.5) and returns both baseline indices to 100.",
      "Cặp cuối sai là (102,5; 69,0). Khôi phục 80 cho cổ phiếu được (102,5; 103,5) và đưa cả hai chỉ số gốc về 100.",
    ],
    check: check(
      [
        "Use column-wise rebasing and print the two indices on row 2: Bond, then Equity.",
        "Quy gốc theo cột rồi in hai chỉ số dòng 2: trái phiếu trước, cổ phiếu sau.",
      ],
      "p <- cbind(c(96, 100, 104), c(80, 84, 86))",
      print,
      "104.1667 105",
      "100 * sweep(p, 2, p[1, ], '/')[2, ]",
    ),
  },
  "r-charts-r-code": {
    topic: "paths",
    title: [
      "Code a signed performance gap for a new window",
      "Viết mã tính chênh lệch hiệu quả có dấu cho kỳ mới",
    ],
    minutes: 24,
    example: "window",
    context: [
      "Write a numerical check that another analyst can run next to a chart. A signed spread is equity's percentage return minus bond's over exactly the same dates. The sign indicates the leader; the absolute value measures the distance.",
      "Viết phép kiểm tra số để người phân tích khác chạy đối chiếu với hình. Chênh có dấu là lợi suất phần trăm cổ phiếu trừ trái phiếu trên đúng cùng hai đầu kỳ. Dấu chỉ bên dẫn; trị tuyệt đối cho độ lớn chênh.",
    ],
    interpretation: [
      "Start the local script on April 16: both baseline observations are finite. The equity index is 106.1538, the bond index 101.4851, so the final spread rounds to +4.6687 points. Assign the indices or growth factors first, then subtract; don't round each underlying price ratio before taking the difference.",
      "Bắt đầu mã ngày 16/4: hai giá gốc hữu hạn. Chỉ số cổ phiếu 106,1538, trái phiếu 101,4851, nên hiệu cuối làm tròn +4,6687 điểm. Tính chỉ số hoặc hệ số tăng trưởng trước rồi trừ; không làm tròn từng tỷ số giá trước khi lấy hiệu.",
    ],
    variation: [
      "Output exactly one signed value for the editor check. In a real report attach both dates and both indices. For a missing end price, stop or report unavailable rather than incorrectly returning zero.",
      "Ô kiểm tra cần đúng một số có dấu. Trong báo cáo thật ghi hai ngày và hai chỉ số. Nếu thiếu giá cuối, dừng hoặc báo không có số liệu thay vì trả 0.",
    ],
    task: [
      "Change the local end date to April 17 and retain April 16 as the baseline. Limit the selected rows to that window, then check the sign of the result.",
      "Đổi ngày cuối thành 17/4 và giữ 16/4 làm gốc. Chỉ chọn các dòng trong kỳ đó rồi kiểm tra dấu kết quả.",
    ],
    solution: [
      "Bond grows 100 × (122/121.2 − 1) ≈ 0.6601%; equity grows 100 × (82/78 − 1) ≈ 5.1282%. Equity leads by about +4.4681 percentage points.",
      "Trái phiếu tăng 100 × (122/121,2 − 1) ≈ 0,6601%; cổ phiếu tăng 100 × (82/78 − 1) ≈ 5,1282%. Cổ phiếu dẫn khoảng +4,4681 điểm phần trăm.",
    ],
    check: check(
      [
        "Use row 2 as the common start and row 4 as the end. Print Equity minus Bond in percentage points.",
        "Dùng dòng 2 làm gốc chung và dòng 4 làm cuối kỳ. In cổ phiếu trừ trái phiếu theo điểm phần trăm.",
      ],
      "p <- cbind(Bond = c(95, 100, 101, 104), Equity = c(75, 80, NA, 82))",
      print,
      "-1.5",
      "100 * diff(p[4, ] / p[2, ])",
    ),
  },
  "comparisons-concept": {
    topic: "comparisons",
    title: [
      "Choose counts or rates for a grouped chart",
      "Chọn số đếm hay tỷ lệ cho biểu đồ cột ghép",
    ],
    minutes: 20,
    example: "groups",
    context: [
      "Operations asks which desk should expect more breach files to process. Risk surveillance asks which desk used a greater share of eligible days above its limit. The same spreadsheet answers these questions with different numerators and denominators.",
      "Vận hành hỏi bộ phận nào phải xử lý nhiều hồ sơ vượt hạn mức hơn. Giám sát hỏi bộ phận nào có tỷ trọng ngày vượt trên số ngày theo dõi lớn hơn. Cùng bảng tính nhưng hai câu hỏi dùng số đếm và tỷ lệ khác nhau.",
    ],
    interpretation: [
      "March Bond has 5 breaches versus Equity's 4, but rates reverse: 5/20 = 25% vs 4/10 = 40%. April shows 6/20 = 30% for Bond vs 3/15 = 20% for Equity. Denominators above bars let readers reconcile the ranking and judge how much observation supports each rate.",
      "Tháng 3 trái phiếu có 5 ngày vượt so với 4 của cổ phiếu, nhưng tỷ lệ đảo: 5/20 = 25% so với 4/10 = 40%. Tháng 4 là 6/20 = 30% ở trái phiếu so với 3/15 = 20% ở cổ phiếu. Mẫu số trên cột giúp giải thích thứ hạng và cho biết độ bao phủ của từng tỷ lệ.",
    ],
    variation: [
      "For staffing use counts instead with clearly labeled units; for surveillance use rates. Starting the rate bars at 20% would make a 25% bar look only one quarter as tall as a 40% bar, exaggerating a 15-point difference.",
      "Lập lịch nhân sự dùng số đếm với đơn vị rõ; giám sát dùng tỷ lệ. Nếu bắt đầu trục ở 20%, cột 25% chỉ cao bằng một phần tư cột 40%, phóng đại chênh lệch 15 điểm.",
    ],
    task: [
      "Assume March Equity had 20 monitored days and still four breaches. Change only its denominator, compare March rates, and explain the ranking.",
      "Giả sử tháng 3 cổ phiếu có 20 ngày theo dõi và vẫn bốn ngày vượt. Chỉ đổi mẫu số rồi so tỷ lệ tháng 3 và giải thích thứ hạng.",
    ],
    solution: [
      "The Equity rate falls to 4/20 = 20%, below Bond's 25%. Counts never changed; once the denominator is equal the count and rate rankings agree.",
      "Cổ phiếu giảm còn 4/20 = 20%, thấp hơn 25% của trái phiếu. Số đếm không đổi; khi cùng mẫu số, thứ hạng theo số đếm và tỷ lệ trùng nhau.",
    ],
    check: check(
      [
        "Print the second desk's rate minus the first desk's rate in percentage points.",
        "In tỷ lệ bộ phận thứ hai trừ bộ phận thứ nhất theo điểm phần trăm.",
      ],
      "hits <- c(8, 5)\ndays <- c(40, 20)",
      print,
      "5",
      "100 * diff(hits / days)",
    ),
  },
  "comparisons-worked": {
    topic: "comparisons",
    title: [
      "Pool windows without averaging away exposure",
      "Gộp kỳ mà vẫn phản ánh số ngày theo dõi",
    ],
    minutes: 18,
    example: "pooling",
    context: [
      "A pooled rate describes a monitored day selected from both months. It weights each month by its monitored days. An unweighted monthly mean describes an average month, with March and April counted equally regardless of observation days.",
      "Tỷ lệ gộp mô tả một ngày theo dõi lấy từ hai tháng. Trọng số của mỗi tháng là số ngày theo dõi. Trung bình theo tháng không trọng số mô tả một tháng trung bình, cho tháng 3 và tháng 4 trọng số bằng nhau dù số ngày khác nhau.",
    ],
    interpretation: [
      "For Equity, March is 4/10 = 40% and April is 3/15 = 20%. The unweighted mean is (40 + 20)/2 = 30%, but the pooled rate is (4 + 3)/(10 + 15) = 28%. Bond has equal denominators (20 and 20), so both calculations give 27.5%. In the output, `aggregate()` creates the pooled numerators and denominators; `tapply()` averages the already-computed monthly rates.",
      "Cổ phiếu tháng 3 là 4/10 = 40%, tháng 4 là 3/15 = 20%. Trung bình không trọng số là (40 + 20)/2 = 30%, còn tỷ lệ gộp là (4 + 3)/(10 + 15) = 28%. Trái phiếu cùng mẫu số 20 nên cả hai cách cho 27,5%. Trong mã, `aggregate()` cộng tử số và mẫu số; `tapply()` lấy trung bình các tỷ lệ tháng đã tính.",
    ],
    variation: [
      "Desk-days are the unit for an across-desk pooled rate. If both desks breach on one calendar date, that contributes two desk-day breaches, not necessarily two distinct calendar days. The aggregated file cannot identify unique breach dates.",
      "Đơn vị khi gộp hai bộ phận là ngày–bộ phận. Hai bộ phận cùng vượt trong một ngày tạo hai lần ngày–bộ phận, không phải hai ngày lịch khác nhau. Tệp tổng hợp không xác định được ngày vượt duy nhất.",
    ],
    task: [
      "Hypothetically add an Equity window with 2 breach days out of 5 monitored. Calculate the new pooled rate and the mean of the three rates.",
      "Giả sử thêm một kỳ cổ phiếu với 2 ngày vượt trên 5 ngày theo dõi. Tính tỷ lệ gộp mới và trung bình ba tỷ lệ.",
    ],
    solution: [
      "The pooled rate is 9/30 = 30%. The window mean is (40 + 20 + 40)/3 ≈ 33.33%. The short third window weighs less in the pooled calculation.",
      "Tỷ lệ gộp là 9/30 = 30%. Trung bình kỳ là (40 + 20 + 40)/3 ≈ 33,33%. Kỳ ba ngắn có trọng số nhỏ hơn trong phép gộp.",
    ],
    check: check(
      [
        "Pool the two windows and print the rate in percent, rather than the average of percentages.",
        "Gộp hai kỳ và in tỷ lệ phần trăm, không lấy trung bình hai phần trăm.",
      ],
      "hits <- c(2, 7)\ndays <- c(10, 35)",
      print,
      "20",
      "100 * sum(hits) / sum(days)",
    ),
  },
  "comparisons-practice": {
    topic: "comparisons",
    title: [
      "Build a chart that survives a grayscale printout",
      "Thiết kế biểu đồ vẫn đọc được khi in đen trắng",
    ],
    minutes: 18,
    example: "groups",
    context: [
      "A desk report may be printed or viewed with limited color discrimination. An accessible comparison provides redundant cues: consistent left/right placement, readable labels and a descriptive caption. A legend that only says blue or orange is not redundant.",
      "Báo cáo có thể được in hoặc đọc khi người xem khó phân biệt màu. So sánh dễ tiếp cận dùng tín hiệu bổ sung: vị trí trái/phải thống nhất, nhãn dễ đọc và chú thích. Chú giải chỉ ghi xanh hay cam không đủ.",
    ],
    interpretation: [
      "The first matrix row becomes the left bar of each month. Bond is left in March and April because the factor order is explicit. Count-over-days labels explain why March Equity is tallest. April Bond's 30% and Equity's 20% share the same scale. This preserves both the month comparison and the within-month comparison.",
      "Dòng đầu ma trận là cột bên trái mỗi tháng. Trái phiếu nằm trái ở cả hai tháng vì thứ tự factor đã xác định. Nhãn tử/mẫu giải thích vì sao cổ phiếu tháng 3 cao nhất. Trái phiếu tháng 4 là 30%, cổ phiếu 20% trên cùng thang. Cách này giữ cả so sánh giữa tháng và trong tháng.",
    ],
    variation: [
      "With dozens of desks, grouped bars become hard to label. Use a dot plot with a common horizontal percentage axis or small multiples with a shared scale. Do not create a separate scale for each panel to make differences look bigger.",
      "Nếu có hàng chục bộ phận, cột ghép khó gắn nhãn. Dùng biểu đồ chấm trên cùng trục phần trăm ngang hoặc các ô nhỏ chung thang. Không tự đổi thang từng ô để chênh lệch trông lớn hơn.",
    ],
    task: [
      "Set both colors to the same gray and rerun. Can a reader still identify March Equity and April Bond from position and labels? Write equivalent text for those two values.",
      "Đổi cả hai màu thành cùng xám rồi chạy lại. Người đọc có nhận ra cổ phiếu tháng 3 và trái phiếu tháng 4 từ vị trí và nhãn không? Viết nội dung tương đương cho hai giá trị.",
    ],
    solution: [
      "Yes: March's right bar is Equity, 4 of 10 or 40%; April's left bar is Bond, 6 of 20 or 30%. The result is unchanged by removing color.",
      "Có: cột phải tháng 3 là cổ phiếu, 4/10 hay 40%; cột trái tháng 4 là trái phiếu, 6/20 hay 30%. Bỏ màu không thay đổi kết quả.",
    ],
    check: check(
      [
        "For this rate matrix (rows: Bond, Equity; columns: March, April), print the April-minus-March difference for Equity in percentage points.",
        "Trong ma trận tỷ lệ (dòng: trái phiếu, cổ phiếu; cột: tháng 3, tháng 4), in hiệu tháng 4 trừ tháng 3 của cổ phiếu theo điểm phần trăm.",
      ],
      "rates <- rbind(Bond = c(20, 30), Equity = c(35, 25))",
      print,
      "-10",
      "diff(rates['Equity', ])",
    ),
  },
  "r-charts-decision-memo": {
    topic: "comparisons",
    title: [
      "Write a portfolio dashboard note with auditable claims",
      "Viết ghi chú danh mục có thể đối chiếu số liệu",
    ],
    minutes: 26,
    example: "groups",
    context: [
      "Prepare a short memo for the risk committee. A chart should support a claim, not replace it. In this report, use a histogram for distribution, a dated index for relative performance, a scatter plot for paired association, and grouped rates for monitoring coverage. The three files describe separate synthetic examples, not a single joined trading book.",
      "Soạn ghi chú ngắn cho hội đồng rủi ro. Biểu đồ hỗ trợ phát biểu chứ không thay cho phát biểu. Dùng histogram cho phân phối, chỉ số theo ngày cho hiệu quả tương đối, biểu đồ phân tán cho liên hệ từng cặp và cột tỷ lệ cho giám sát. Ba tệp là các ví dụ giả lập riêng, không phải cùng một sổ giao dịch để nối.",
    ],
    interpretation: [
      "Use the grouped chart to say 'In March, Equity breached on 4 of 10 monitored days (40%); Bond breached on 5 of 20 (25%).' It says more than 'Equity is riskier': with short, unequal monitoring windows, the comparison is descriptive, and timing or eligibility could explain the gap.",
      "Dùng cột ghép để nói “Tháng 3, cổ phiếu vượt 4 trong 10 ngày (40%); trái phiếu vượt 5 trong 20 ngày (25%).” Cụ thể hơn “cổ phiếu rủi ro hơn”: kỳ theo dõi ngắn và không đều, so sánh chỉ mang tính mô tả và thời điểm hay điều kiện được theo dõi có thể giải thích chênh lệch.",
    ],
    variation: [
      "For an audit, check each figure against a direct calculation from its file. If the plotted rate and table disagree, reconcile its denominator before designing a new chart. For cross-period statements put the two group–month denominators in the caption.",
      "Khi rà soát, kiểm tra từng hình với phép tính trực tiếp từ tệp. Nếu tỷ lệ trên hình khác bảng, đối chiếu mẫu số trước khi vẽ lại. Khi so qua các tháng, ghi hai mẫu số bộ phận–tháng trong chú thích.",
    ],
    task: [
      "Use the three attached files. Write one finding each about loss frequency (portfolio at or below −1%), end performance (April 13–21), and benchmark agreement (same-date pairs). Add an April monitoring finding and one caveat per source; then decide which four graphics would support the memo.",
      "Dùng ba tệp đính kèm. Viết mỗi phát hiện cho tần suất lỗ (lợi suất danh mục không cao hơn −1%), hiệu quả cuối (13–21/4) và quan hệ với chuẩn (cặp cùng ngày). Thêm phát hiện giám sát tháng 4 và một giới hạn mỗi nguồn; chọn bốn hình hỗ trợ.",
    ],
    solution: [
      "Return file: 3 of 11 observed days breach, with one missing day (histogram); 11 matched pairs have correlation about 0.7774, sensitive to April 21 (scatter). Price file: equity leads by 1 point from a common April 13 baseline, with one missing equity price (dated lines). Monitoring file: April Bond is 6/20 = 30% vs Equity 3/15 = 20%, based on short windows (grouped bars). None establishes future performance or causality.",
      "Tệp lợi suất: 3/11 ngày quan sát chạm ngưỡng, thiếu một ngày (histogram); 11 cặp có tương quan khoảng 0,7774, nhạy với 21/4 (phân tán). Tệp giá: cổ phiếu dẫn 1 điểm từ gốc chung 13/4, có một giá thiếu (đồ thị đường). Tệp giám sát: tháng 4 trái phiếu 6/20 = 30% và cổ phiếu 3/15 = 20%, kỳ ngắn (cột ghép). Không kết luận hiệu quả tương lai hay nhân quả.",
    ],
    check: check(
      [
        "Print the rate difference in percentage points: second desk less first desk. Use observed days (scheduled minus missing) for each denominator.",
        "In chênh lệch tỷ lệ theo điểm phần trăm: bộ phận thứ hai trừ bộ phận thứ nhất. Mẫu số là số ngày dự kiến trừ ngày thiếu.",
      ],
      "scheduled <- c(20, 20)\nmissing <- c(0, 4)\nhits <- c(6, 4)",
      print,
      "-5",
      "100 * diff(hits / (scheduled - missing))",
    ),
  },
};
