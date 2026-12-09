import type { Text } from "./types";

export const rFinanceCourseId = "financial-software-r";
export const rFinanceTextbook = {
  author: "Eric Zivot",
  title:
    "Introduction to Computational Finance and Financial Econometrics with R",
  url: "https://bookdown.org/compfinezbook/introFinRbook/",
};

function section(
  topics: readonly Text[],
  reading: string,
  chapter: Text,
  task: Text,
  columns: readonly [readonly string[], readonly string[]],
  cases: readonly number[][],
  expected: readonly string[],
  solution: string,
) {
  return { topics, reading, chapter, task, columns, cases, expected, solution };
}

export const rFinanceSections = {
  "r-basics": section(
    [
      [
        "Name values and calculate a balance",
        "Đặt tên cho số liệu và tính số dư",
      ],
      [
        "Read a CSV and check missing values",
        "Đọc tệp CSV và kiểm tra dữ liệu thiếu",
      ],
      [
        "Use normal probabilities and plot deposits by date",
        "Tính xác suất theo phân phối chuẩn và vẽ biểu đồ tiền gửi theo ngày",
      ],
    ],
    "Return-Calculations.html",
    ["§1.1: Time value of money", "Mục 1.1: Giá trị thời gian của tiền"],
    [
      "Riverbank credits interest once, then deducts a fee. For each account, return the closing balance in thousand VND. The interest rate is given as a percentage for one period.",
      "Riverbank tính lãi một lần rồi trừ phí. Với mỗi tài khoản, hãy tính số dư cuối kỳ, đơn vị nghìn đồng. Lãi suất trong bảng tính theo phần trăm cho một kỳ.",
    ],
    [
      [
        "Opening balance (thousand VND)",
        "Interest rate (%)",
        "Fee (thousand VND)",
      ],
      ["Số dư đầu kỳ (nghìn đồng)", "Lãi suất (%)", "Phí (nghìn đồng)"],
    ],
    [
      [100, 6, 2],
      [200, 5, 10],
      [150, 4, 8],
    ],
    ["104", "200", "148"],
    "x[1] * (1 + x[2] / 100) - x[3]",
  ),
  "r-structures": section(
    [
      [
        "Store prices and quantities in vectors and matrices",
        "Lưu giá và số lượng bằng vectơ và ma trận",
      ],
      [
        "Join tables using asset codes and dates",
        "Ghép bảng theo mã tài sản và ngày",
      ],
      [
        "Compound returns and simulate paths",
        "Tính lợi suất lũy kế và mô phỏng diễn biến giá",
      ],
    ],
    "Return-Calculations.html",
    ["§§1.2 and 1.4: Returns and R", "Mục 1.2 và 1.4: Tính lợi suất bằng R"],
    [
      "Each row gives three successive returns. Start with one unit of wealth. Multiply the three growth factors and return the total percentage gain or loss.",
      "Mỗi dòng cho biết lợi suất của ba kỳ liên tiếp. Hãy lấy 1 làm giá trị đầu tư ban đầu, nhân ba hệ số tăng trưởng rồi tính khoản lãi hoặc lỗ lũy kế theo phần trăm.",
    ],
    [
      ["Period 1 (%)", "Period 2 (%)", "Period 3 (%)"],
      ["Kỳ 1 (%)", "Kỳ 2 (%)", "Kỳ 3 (%)"],
    ],
    [
      [10, -10, 0],
      [5, 4, -5],
      [-20, 25, 0],
    ],
    ["-1", "3.74", "0"],
    "100 * (prod(1 + x / 100) - 1)",
  ),
  "r-charts": section(
    [
      [
        "Read the distribution with a histogram",
        "Xem phân phối bằng biểu đồ tần số (histogram)",
      ],
      [
        "Compare price paths from a shared starting point",
        "So sánh diễn biến giá từ cùng một mốc",
      ],
      [
        "Inspect paired returns and compare group rates",
        "Xem các cặp lợi suất và so sánh tỷ lệ giữa các nhóm",
      ],
    ],
    "Descriptive-Statistics-for-Financial-Data.html",
    ["Chapter 5: Describing return data", "Chương 5: Thống kê mô tả lợi suất"],
    [
      "Before you draw the histogram, count observed returns at or below −1%. Return the count and the number of observed days, in that order. Skip missing values.",
      "Trước khi vẽ biểu đồ, hãy đếm số ngày có lợi suất từ −1% trở xuống. Trả về hai số theo thứ tự: số ngày đạt điều kiện, rồi tổng số ngày có dữ liệu. Bỏ qua ô thiếu.",
    ],
    [
      ["Day 1 (%)", "Day 2 (%)", "Day 3 (%)", "Day 4 (%)"],
      ["Ngày 1 (%)", "Ngày 2 (%)", "Ngày 3 (%)", "Ngày 4 (%)"],
    ],
    [
      [-2, -1, 0, NaN],
      [2, 0, -0.5, -1],
      [NaN, NaN, NaN, NaN],
    ],
    ["2 3", "1 4", "0 0"],
    "c(sum(x <= -1, na.rm = TRUE), sum(!is.na(x)))",
  ),
  "r-series": section(
    [
      [
        "Align observations to a calendar and identify gaps",
        "Đối chiếu ngày có dữ liệu với lịch dự kiến",
      ],
      [
        "Distinguish levels, changes, and lagged values",
        "Phân biệt mức quan sát, mức thay đổi và giá trị kỳ trước",
      ],
      [
        "Compare forecasts with a baseline on later dates",
        "So sánh dự báo với một cách dự báo đơn giản trên các kỳ sau",
      ],
    ],
    "Time-Series-Concepts.html",
    [
      "Chapter 4: Time ordering and dependence",
      "Chương 4: Thứ tự thời gian và sự phụ thuộc giữa các kỳ",
    ],
    [
      "The dates are in order. For each adjacent pair, return the change in balance, later minus earlier, in million VND. Keep an NA when either balance is missing.",
      "Các ngày đã được sắp theo thứ tự. Với mỗi cặp ngày liền nhau, lấy số dư ngày sau trừ ngày trước, đơn vị triệu đồng. Nếu thiếu một trong hai số dư, giữ kết quả là NA.",
    ],
    [
      ["Day 1 balance", "Day 2 balance", "Day 3 balance", "Day 4 balance"],
      ["Số dư ngày 1", "Số dư ngày 2", "Số dư ngày 3", "Số dư ngày 4"],
    ],
    [
      [100, 105, 103, 103],
      [100, NaN, 104, 110],
      [8, 2, 0, -1],
    ],
    ["5 -2 0", "NA NA 6", "-6 -2 -1"],
    "diff(x)",
  ),
  "r-risk": section(
    [
      [
        "Check large moves against the source data",
        "Đối chiếu biến động lớn với số liệu gốc",
      ],
      [
        "Estimate a loss threshold and count breaches",
        "Ước lượng ngưỡng lỗ và đếm số phiên vượt ngưỡng",
      ],
      [
        "Compare volatility and test thresholds on later days",
        "So sánh độ biến động và kiểm tra ngưỡng trên các phiên sau",
      ],
    ],
    "Introduction-to-Portfolio-Theory.html",
    [
      "§11.2: Return, variance and Value at Risk",
      "Mục 11.2: Lợi suất, phương sai và ngưỡng tổn thất VaR",
    ],
    [
      "Turn each daily return into a loss by reversing its sign. Report the number of days whose loss is strictly greater than 2% and the number of days with a known return. A return of −2% is exactly at the limit.",
      "Đổi dấu lợi suất để tính tỷ lệ lỗ. Trả về số phiên lỗ trên 2%, rồi đến số phiên có dữ liệu. Lợi suất −2% nghĩa là lỗ đúng 2%, nên phiên đó không được tính là vượt ngưỡng.",
    ],
    [
      ["Day 1 (%)", "Day 2 (%)", "Day 3 (%)", "Day 4 (%)"],
      ["Phiên 1 (%)", "Phiên 2 (%)", "Phiên 3 (%)", "Phiên 4 (%)"],
    ],
    [
      [-2, -3, 1, NaN],
      [-4, -2.1, 5, 0],
      [-2, 0, 2, 1],
    ],
    ["1 3", "2 4", "0 4"],
    "c(sum(-x > 2, na.rm = TRUE), sum(!is.na(x)))",
  ),
  "r-pricing": section(
    [
      [
        "Subtract the risk-free rate",
        "Tính phần lợi suất cao hơn lãi suất phi rủi ro",
      ],
      [
        "Estimate alpha and market beta",
        "Ước lượng alpha và hệ số beta thị trường",
      ],
      [
        "Compare factor models on the same dates",
        "So sánh mô hình nhân tố trên cùng các kỳ",
      ],
    ],
    "Single-Index-Model.html",
    ["Chapter 16: The single-index model", "Chương 16: Mô hình một chỉ số"],
    [
      "A fitted model gives the fund's excess return. First subtract the risk-free rate from the market return. Apply the slope to that difference and add the intercept. All rates are for the same month.",
      "Mô hình dự báo lợi suất vượt lãi suất phi rủi ro của quỹ. Lấy lợi suất thị trường trừ lãi suất phi rủi ro, nhân phần chênh lệch với beta rồi cộng alpha. Nhập các tỷ lệ phần trăm như trong bảng; kết quả tính bằng điểm phần trăm. Mọi số liệu đều thuộc cùng một tháng.",
    ],
    [
      ["Alpha (pp)", "Beta", "Market (%)", "Risk-free (%)"],
      ["Alpha (điểm %)", "Beta", "Thị trường (%)", "Phi rủi ro (%)"],
    ],
    [
      [0.1, 1.2, 3, 0.5],
      [0.2, 0.8, 0.5, 0.5],
      [0, 1.5, -1, 1],
    ],
    ["3.1", "0.2", "-3"],
    "x[1] + x[2] * (x[3] - x[4])",
  ),
  "r-volatility": section(
    [
      [
        "Compare periods with different levels of volatility",
        "So sánh các giai đoạn có độ biến động khác nhau",
      ],
      [
        "Connect portfolio risk to the return data",
        "Liên hệ rủi ro danh mục với số liệu lợi suất",
      ],
      [
        "Update a variance forecast with the latest surprise",
        "Cập nhật dự báo phương sai khi có sai số mới",
      ],
    ],
    "Descriptive-Statistics-for-Financial-Data.html",
    [
      "Chapter 5: How returns vary over time",
      "Chương 5: Lợi suất biến động thế nào theo thời gian",
    ],
    [
      "Compare two days with forecast errors of the same size but opposite signs. Compute the next variance as the constant plus the error coefficient times the squared error plus the previous-variance coefficient times the previous variance. Return the variance in squared percentage points.",
      "Hãy xem sai số dương và sai số âm, nếu có cùng độ lớn, ảnh hưởng thế nào đến dự báo. Lấy hằng số cộng với hệ số sai số nhân bình phương sai số, rồi cộng hệ số phương sai nhân phương sai kỳ trước. Kết quả tính bằng (điểm phần trăm)².",
    ],
    [
      [
        "Constant",
        "Error coefficient",
        "Variance coefficient",
        "Error (pp)",
        "Previous variance (pp²)",
      ],
      [
        "Hằng số",
        "Hệ số sai số",
        "Hệ số phương sai",
        "Sai số (điểm %)",
        "Phương sai trước (điểm %²)",
      ],
    ],
    [
      [0.2, 0.1, 0.8, -2, 4],
      [0.2, 0.1, 0.8, 2, 4],
      [0.2, 0.1, 0.8, 0, 5],
    ],
    ["3.8", "3.8", "4.2"],
    "x[1] + x[2] * x[4]^2 + x[3] * x[5]",
  ),
  "r-portfolios": section(
    [
      [
        "Connect weights and covariance to portfolio risk",
        "Tính rủi ro danh mục từ tỷ trọng và hiệp phương sai",
      ],
      [
        "Compare allocations that meet a return target",
        "So sánh cách phân bổ đạt mức lợi suất yêu cầu",
      ],
      [
        "Check the effect of changing assumptions",
        "Kiểm tra kết quả khi thay đổi giả định",
      ],
    ],
    "Portfolio-Theory-with-Matrix-Algebra.html",
    [
      "§12.1: Portfolio risk in matrix form",
      "Mục 12.1: Tính rủi ro danh mục bằng ma trận",
    ],
    [
      "For a two-asset portfolio, the second weight is one minus the first. Return the portfolio variance in squared percentage points. Include both cross terms from the covariance.",
      "Danh mục có hai tài sản. Tỷ trọng tài sản thứ hai bằng 1 trừ tỷ trọng tài sản thứ nhất. Tính phương sai danh mục theo (điểm phần trăm)². Nhớ tính cả hai số hạng ngoài đường chéo của ma trận hiệp phương sai.",
    ],
    [
      ["Weight A (0–1)", "Variance A", "Variance B", "Covariance"],
      ["Tỷ trọng A (0–1)", "Phương sai A", "Phương sai B", "Hiệp phương sai"],
    ],
    [
      [0.5, 4, 9, 1],
      [1, 4, 9, 1],
      [0.5, 4, 4, -2],
    ],
    ["3.75", "4", "1"],
    "w <- c(x[1], 1 - x[1])\n  s <- matrix(c(x[2], x[4], x[4], x[3]), 2)\n  drop(t(w) %*% s %*% w)",
  ),
  "r-derivatives": section(
    [
      [
        "Compare futures settlement with an option payoff",
        "Phân biệt thanh toán hợp đồng tương lai với khoản nhận từ quyền chọn",
      ],
      [
        "Separate option payoff from profit after the premium",
        "Phân biệt khoản nhận khi đáo hạn với lãi hoặc lỗ sau phí",
      ],
      [
        "Compare valuation results and simulation error",
        "So sánh kết quả định giá và sai số mô phỏng",
      ],
    ],
    "",
    ["Supplementary topic", "Chủ đề bổ sung"],
    [
      "A call buyer can buy at the strike on the expiry date. Per unit, return two amounts in order: the payoff at expiry and the profit after the premium. If the asset price is at or below the strike, the payoff is zero. The inputs and both outputs are in thousand VND per unit.",
      "Người mua quyền chọn mua có thể mua tài sản theo giá thực hiện vào ngày đáo hạn. Tính lần lượt hai khoản: khoản nhận khi đáo hạn, rồi lãi hoặc lỗ sau khi trừ phí quyền chọn. Nếu giá thị trường không cao hơn giá thực hiện, khoản nhận bằng 0. Cả số liệu đầu vào và kết quả đều tính bằng nghìn đồng trên mỗi đơn vị tài sản.",
    ],
    [
      ["Asset price at expiry", "Strike price", "Premium per unit"],
      ["Giá tài sản lúc đáo hạn", "Giá thực hiện", "Phí trên mỗi đơn vị"],
    ],
    [
      [113, 100, 6],
      [99, 100, 6],
      [100, 100, 2],
    ],
    ["13 7", "0 -6", "0 -2"],
    "payoff <- max(x[1] - x[2], 0)\n  c(payoff, payoff - x[3])",
  ),
  "r-indicators": section(
    [
      [
        "Build indicators from earlier prices",
        "Tính chỉ báo từ các mức giá đã biết",
      ],
      [
        "Compare moving averages, oscillators and price bands",
        "Đọc đường trung bình, chỉ báo dao động và dải giá",
      ],
      [
        "Check when a signal can be traded",
        "Kiểm tra thời điểm có thể giao dịch theo tín hiệu",
      ],
    ],
    "Time-Series-Concepts.html",
    [
      "Chapter 4: Time order as a prerequisite",
      "Chương 4: Vì sao phải giữ đúng thứ tự thời gian",
    ],
    [
      "Rows contain three prior closes followed by today's close. Compute the average of the prior three. Return that average and 1 if today's close is strictly above it, or 0 otherwise. Prices use thousand VND per share.",
      "Mỗi dòng gồm ba giá đóng cửa trước đó và giá đóng cửa hôm nay, tính bằng nghìn đồng mỗi cổ phiếu. Tính giá trung bình của ba phiên trước. Trả về mức trung bình, rồi trả về 1 nếu giá hôm nay cao hơn mức đó, hoặc 0 trong các trường hợp còn lại.",
    ],
    [
      ["Prior close 1", "Prior close 2", "Prior close 3", "Today's close"],
      [
        "Giá phiên trước 1",
        "Giá phiên trước 2",
        "Giá phiên trước 3",
        "Giá hôm nay",
      ],
    ],
    [
      [10, 11, 12, 12],
      [12, 14, 16, 14],
      [6, 9, 12, 8],
    ],
    ["11 1", "14 0", "9 0"],
    "level <- mean(x[1:3])\n  c(level, as.integer(x[4] > level))",
  ),
  "r-ml": section(
    [
      [
        "Set the forecast target and a baseline",
        "Xác định đại lượng cần dự báo và cách dự báo để đối chiếu",
      ],
      [
        "Check when each input becomes available",
        "Kiểm tra khi nào từng số liệu có thể dùng",
      ],
      [
        "Compare errors on later dates",
        "So sánh sai số trên các kỳ chưa dùng để xây dựng mô hình",
      ],
    ],
    "Time-Series-Concepts.html",
    [
      "Chapter 4: Forecasting from earlier observations",
      "Chương 4: Dự báo từ những quan sát đã có",
    ],
    [
      "Each row gives actual cash needs for two months, then the forecasts for those months. Return signed mean error (actual minus forecast), then mean absolute error, in million VND. A signed mean of zero can hide errors that cancel.",
      "Mỗi dòng ghi nhu cầu tiền thực tế của hai tháng, sau đó là hai dự báo tương ứng. Hãy tính sai số bằng số thực tế trừ số dự báo. Trả về sai số trung bình có dấu, rồi đến trung bình của trị tuyệt đối các sai số. Đơn vị là triệu đồng.",
    ],
    [
      [
        "Actual month 1",
        "Actual month 2",
        "Forecast month 1",
        "Forecast month 2",
      ],
      [
        "Thực tế tháng 1",
        "Thực tế tháng 2",
        "Dự báo tháng 1",
        "Dự báo tháng 2",
      ],
    ],
    [
      [20, 24, 22, 22],
      [8, 10, 7, 8],
      [5, 5, 5, 5],
    ],
    ["0 2", "1.5 1.5", "0 0"],
    "error <- x[1:2] - x[3:4]\n  c(mean(error), mean(abs(error)))",
  ),
};

type SectionKey = keyof typeof rFinanceSections;

const exampleReadout: Record<SectionKey, Text> = {
  "r-basics": [
    "The account earns 6 thousand VND in interest. After the 2-thousand-VND fee, its closing balance is 104 thousand VND.",
    "Tài khoản được cộng 6 nghìn đồng tiền lãi rồi bị trừ 2 nghìn đồng tiền phí. Số dư cuối kỳ là 104 nghìn đồng.",
  ],
  "r-structures": [
    "An investment of 100 rises to 110, then falls to 99. The third period leaves it at 99, for an overall return of −1%.",
    "Nếu ban đầu có 100 đồng, hết kỳ 1 bạn có 110 đồng. Kỳ 2 giảm 10% tính trên 110 đồng nên còn 99 đồng. Kỳ 3 không thay đổi. Như vậy, cả ba kỳ lỗ 1%.",
  ],
  "r-charts": [
    "Days 1 and 2 are at or below −1%. Day 3 has a reported return of zero, so it is part of the three observed days. Day 4 contributes to neither count.",
    "Ngày 1 và ngày 2 có lợi suất từ −1% trở xuống. Ngày 3 vẫn được tính là có dữ liệu vì lợi suất ghi nhận là 0%. Ngày 4 không được tính vào chỉ tiêu nào.",
  ],
  "r-series": [
    "The three changes in chronological order are an increase of 5 million VND, a decrease of 2 million VND, and no change.",
    "Theo thứ tự ngày, số dư lần lượt tăng 5 triệu đồng, giảm 2 triệu đồng rồi giữ nguyên.",
  ],
  "r-risk": [
    "The first day loses exactly 2%, so it does not count as a breach. The second day loses 3%, so it does. The third day gains 1%, and the fourth is missing. That leaves one breach in three observed days.",
    "Phiên 1 lỗ đúng 2% nên chưa vượt ngưỡng. Phiên 2 lỗ 3% nên được tính. Phiên 3 có lãi, còn phiên 4 thiếu dữ liệu. Kết quả là 1 phiên vượt ngưỡng trên 3 phiên có số liệu.",
  ],
  "r-pricing": [
    "The market exceeds the risk-free rate by 2.5 percentage points. Multiplying by 1.2 and adding 0.1 gives a predicted excess return of 3.1 percentage points.",
    "Lợi suất thị trường cao hơn lãi suất phi rủi ro 2,5 điểm phần trăm. Nhân với beta 1,2 rồi cộng alpha 0,1, ta được dự báo 3,1 điểm phần trăm.",
  ],
  "r-volatility": [
    "The squared error contributes 0.4 and prior variance contributes 3.2. Add the constant 0.2 to get the next forecast variance of 3.8 squared percentage points.",
    "Bình phương sai số nhân với hệ số tương ứng cho 0,4; phần từ phương sai kỳ trước là 3,2. Cộng thêm hằng số 0,2, phương sai dự báo là 3,8 (điểm phần trăm)².",
  ],
  "r-portfolios": [
    "The individual variance terms contribute 1 and 2.25. The two covariance terms contribute 0.25 each, for a total variance of 3.75 squared percentage points.",
    "Hai số hạng phương sai riêng lần lượt là 1 và 2,25. Hai số hạng hiệp phương sai mỗi số là 0,25. Cộng cả bốn số, phương sai danh mục là 3,75 (điểm phần trăm)².",
  ],
  "r-derivatives": [
    "The option pays 13 thousand VND per unit at expiry. After paying the premium of 6 thousand VND, the buyer makes 7 thousand VND per unit.",
    "Khi đáo hạn, người mua nhận 13 nghìn đồng trên mỗi đơn vị tài sản. Trừ 6 nghìn đồng phí quyền chọn, người mua còn lãi 7 nghìn đồng.",
  ],
  "r-indicators": [
    "The three earlier prices average 11 thousand VND per share. Today's close is 12, so the signal is 1.",
    "Giá đóng cửa bình quân của ba phiên trước là 11 nghìn đồng mỗi cổ phiếu. Hôm nay giá đóng cửa là 12 nghìn đồng, cao hơn mức bình quân, nên tín hiệu bằng 1.",
  ],
  "r-ml": [
    "The forecast overstates the first month's needs by 2 million VND and understates the second month's by 2 million VND. The signed errors cancel. Taking their absolute values first shows an average miss of 2 million VND.",
    "Tháng 1 dự báo cao hơn nhu cầu thực tế 2 triệu đồng; tháng 2 dự báo thấp hơn 2 triệu đồng. Hai sai số trái dấu cộng lại bằng 0. Nếu lấy trị tuyệt đối trước khi tính trung bình, mỗi tháng dự báo lệch trung bình 2 triệu đồng.",
  ],
};

export function rFinanceSection(key: string) {
  return Object.hasOwn(rFinanceSections, key)
    ? rFinanceSections[key as SectionKey]
    : undefined;
}

export function rFinanceReading(key: string, lang: 0 | 1) {
  const plan = rFinanceSection(key);
  if (!plan?.reading) return "";
  const heading = lang
    ? "Giáo trình chính (tiếng Anh)"
    : "Main textbook (English)";
  return `## ${heading}\n\n${rFinanceTextbook.author}, *${rFinanceTextbook.title}*. ${plan.chapter[lang]}. [${lang ? "Đọc trực tuyến" : "Read online"}](${rFinanceTextbook.url}${plan.reading})`;
}

export function rFinanceIntro(body: string, key: string, lang: 0 | 1) {
  const plan = rFinanceSection(key);
  if (!plan) return body;
  const heading = lang ? "Nội dung phần học" : "Topics covered";
  const topics = `## ${heading}\n\n${plan.topics.map((topic) => `- ${topic[lang]}`).join("\n")}`;
  if (!body.includes(`## ${heading}\n`)) body = `${topics}\n\n${body}`;
  const reading = rFinanceReading(key, lang);
  return reading && !body.includes(reading) ? `${body}\n\n${reading}` : body;
}

export function rFinanceCodeTask(key: string, lang: 0 | 1) {
  const plan = rFinanceSection(key);
  if (!plan) return;
  const [example] = plan.cases;
  const input = plan.columns[lang];
  const value = (n: number) =>
    Number.isNaN(n) ? "NA" : String(n).replace(".", lang ? "," : ".");
  return [
    lang ? "## Bài nộp: Viết hàm bằng R" : "## Submission: Write an R function",
    plan.task[lang],
    [
      `| ${input.join(" | ")} |`,
      `|${input.map(() => " --- ").join("|")}|`,
      `| ${example!.map(value).join(" | ")} |`,
    ].join("\n"),
    exampleReadout[key as SectionKey][lang],
    lang
      ? `Dòng kết quả R cần in: \`${plan.expected[0]}\`.`
      : `Expected output: \`${plan.expected[0]}\`.`,
    lang
      ? "Viết phần thân của hàm `solve(x)`. Hàm nhận một dòng số liệu dưới dạng vectơ `x`, theo thứ tự cột trong bảng, và trả về kết quả. Giữ nguyên phần đọc dữ liệu và in kết quả. Chọn **Chạy mã** để thử dòng mẫu, rồi chọn **Kiểm thử bài làm**. Hệ thống sẽ chạy cùng một hàm với các dòng khác."
      : "Complete the body of `solve(x)`. It receives one row as a numeric vector in the table's column order and returns the result. Leave the read and print lines in place. Select **Run code** to try the example, then **Check solution** to run the same function on further rows.",
  ].join("\n\n");
}

export function rFinanceCodeTests(key: string) {
  const plan = rFinanceSection(key);
  if (!plan) return;
  const starter = `solve <- function(x) {\n  # TODO\n  NA_real_\n}\n\nx <- scan(text = test_data, what = double(), sep = ",", quiet = TRUE)\ncat(round(solve(x), 4), "\\n")`;
  return {
    initialCode: starter,
    solution: starter.replace("# TODO\n  NA_real_", plan.solution),
    completionTests: plan.cases.map((row, i) => ({
      input: row.map((n) => (Number.isNaN(n) ? "NA" : n)).join(","),
      expectedOutput: plan.expected[i]!,
    })),
  };
}
