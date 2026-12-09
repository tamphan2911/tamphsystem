import { rFinanceSections } from "./r-finance-remaster";
import type { Text } from "./types";

// Leave existing code, console output and practice assets intact.
const viEdits = [
  [
    "Đối soát nguồn lợi suất trước khi ước rủi ro giảm. Giữ biến động thị trường đã xác nhận, phân biệt phân vị lỗ với biến động, rồi thử ngưỡng lịch sử trên các ngày sau. Viết ghi chú giám sát nêu một lần vượt ngưỡng được tính thế nào và không chứng minh được điều gì.",
    "Bạn phụ trách kiểm tra bảng lợi suất của Riverbank. Trước hết, hãy đối chiếu những phiên tăng hoặc giảm mạnh với số liệu gốc. Sau đó, tính ngưỡng lỗ từ các phiên trước và xem những phiên sau có vượt ngưỡng không. Cuối cùng, giải thích vì sao đếm số phiên vượt ngưỡng vẫn chưa cho biết quỹ đã lỗ bao nhiêu.",
  ],
  [
    "Bộ lọc đặt cờ, không xác định nguyên nhân lợi suất lớn. Trước hết phân biệt độ lớn tuyệt đối với dấu biến động. Đối soát nguồn hỏi quan sát có đúng hay không. Khoản lỗ lớn đã xác nhận vẫn thuộc đuôi. Quan sát bị gắn cờ có thể là sự kiện thật hoặc lỗi giá; biến động thật cũng có thể nằm dưới ngưỡng.",
    "Nếu một phiên tăng hoặc giảm quá mạnh, hãy đánh dấu để kiểm tra. Dùng trị tuyệt đối để tìm cả hai trường hợp, rồi đối chiếu với số liệu gốc. Nếu thị trường thật sự giảm mạnh, giữ số liệu đó vì nó cho biết mức lỗ có thể xảy ra. Chỉ sửa một giá trị khi có căn cứ.",
  ],
  [
    "Chọn cùng đoạn có thứ tự cho cột gốc và xác nhận.",
    "Chọn cùng một khoảng ngày ở hai cột: lợi suất ghi nhận ban đầu và lợi suất đã xác minh.",
  ],
  [
    "Gắn cờ dòng có trị tuyệt đối lợi suất gốc đạt ngưỡng và đếm riêng dòng đã sửa từ đối soát. `sum()` trên vectơ logic đếm số TRUE.",
    "Đánh dấu các dòng có trị tuyệt đối của lợi suất ban đầu từ ngưỡng trở lên. Sau đó đếm riêng số dòng thật sự cần sửa. Trong R, `sum()` đếm số giá trị `TRUE` trong một vectơ logic.",
  ],
  [
    "Xóa mọi cờ sẽ bỏ cả rủi ro thật và làm mô hình trông an toàn hơn theo cách xây dựng. Giữ giá trị gốc, bằng chứng, giá trị sửa và ngày có thông tin. Kiểm định lịch sử chỉ được dùng bản sửa đã biết tại mốc quyết định.",
    "Nếu bỏ mọi dòng đã đánh dấu, bạn có thể xóa cả những ngày thật sự lỗ nặng và đánh giá rủi ro quá thấp. Hãy lưu số cũ, căn cứ sửa, số mới và ngày bản sửa có hiệu lực. Khi kiểm tra lại một quyết định trong quá khứ, chỉ dùng bản sửa có thể biết vào lúc đó.",
  ],
  [
    "Số gắn cờ và số sửa là hai số đếm riêng: đổi ngưỡng có thể đổi số đầu mà không đổi số sau.",
    "Số phiên cần kiểm tra khác với số phiên thật sự sai số liệu. Đổi ngưỡng có thể làm thay đổi danh sách cần kiểm tra mà không làm thay đổi số lỗi đã xác minh.",
  ],
  [
    "Giá trị chịu rủi ro (VaR) là phân vị của tổn thất tại kỳ hạn và mức tin cậy xác định, không phải lỗ tối đa. Đổi lợi suất ngày r (%) thành tỷ lệ lỗ L = −r. Với phân vị kiểu 1 của R, VaR thực nghiệm 95% là ngưỡng lỗ quan sát nhỏ nhất có xác suất tích lũy thực nghiệm đạt 95%. Ở đây chỉ lỗ lớn hơn ngưỡng mới tính là vượt; bằng ngưỡng không tính.",
    "VaR là một ngưỡng lỗ cho một kỳ và mức tin cậy đã chọn, không phải khoản lỗ lớn nhất có thể xảy ra. Để tính theo ngày, đổi dấu lợi suất: lợi suất −3% nghĩa là lỗ 3%. Với `quantile(..., type = 1)`, VaR 95% là mức lỗ nhỏ nhất trong mẫu sao cho ít nhất 95% số phiên có mức lỗ không cao hơn mức đó. Lỗ đúng bằng ngưỡng không tính là vượt.",
  ],
  [
    "Sắp N quan sát lỗ. Với 0 < p < 1, nghịch đảo phân phối thực nghiệm chọn hạng làm tròn lên p × N theo kiểu 1 của R.",
    "Sắp xếp N mức lỗ từ nhỏ đến lớn. Với tỷ lệ p, dùng `ceiling(p * N)` để tìm vị trí cần lấy. Ví dụ, nếu p = 0,95 và có 20 phiên, lấy mức lỗ ở vị trí 19.",
  ],
  [
    "So với phân vị mô hình chuẩn, mean(L) + qnorm(p) × sd(L). Số sau là ước lượng theo giả định phân phối, không phải một thống kê thứ tự thực nghiệm khác.",
    "Để so sánh, ước lượng ngưỡng theo phân phối chuẩn bằng `mean(L) + qnorm(p) * sd(L)`. Cách này giả định các mức lỗ gần với phân phối chuẩn; kết quả không nhất thiết trùng một quan sát trong bảng.",
  ],
  [
    "Vị thế 20 tỷ đồng, 2% tương ứng 0,4 tỷ đồng.",
    "Ví dụ, nếu khoản đầu tư trị giá 20 tỷ đồng, ngưỡng 2% tương ứng 400 triệu đồng.",
  ],
  [
    "Đọc hạng cùng số quan sát. Lỗ lớn nhất có thể cao hơn VaR; đếm số quan sát vượt VaR đo tần suất trên mẫu này chứ không đo độ nghiêm trọng.",
    "Khi đọc kết quả, hãy xem vị trí của VaR và tổng số phiên trong mẫu. Phiên lỗ nặng nhất có thể vượt VaR. Số phiên vượt cho biết việc đó thường xảy ra đến đâu, nhưng không cho biết mỗi phiên lỗ thêm bao nhiêu.",
  ],
  [
    "Phương sai thực hiện biết sau ngày nên không phải dự báo trước. Dữ liệu mịn hơn cũng có thể chứa nhiễu giá.",
    "Chỉ tính được phương sai thực hiện sau khi đã có giá trong ngày. Đây không phải dự báo trước phiên. Khi lấy giá với tần suất cao hơn, chênh lệch giá mua và giá bán cũng có thể làm kết quả nhiễu hơn.",
  ],
  [
    "Hai phương án phải chấm trên cùng ngày.",
    "Để so sánh công bằng, hãy kiểm tra cả hai cách trên cùng một nhóm ngày.",
  ],
  [
    "Chốt mốc chia huấn luyện–kiểm tra ban đầu và mức tin cậy.",
    "Chọn trước mức tin cậy và ngày cuối cùng được dùng để tính ngưỡng ban đầu.",
  ],
  [
    "Với ngày đích j, tính VaR cuốn chiếu từ j−W đến j−1. Cùng quy ước phân vị cho hai cách và không lấy j để tính ngưỡng của chính nó.",
    "Để tính VaR cho ngày j, lấy W ngày ngay trước đó, từ j−W đến j−1. Dùng cùng cách tính phân vị cho cả hai phương án. Không lấy mức lỗ ngày j để đặt ngưỡng cho chính ngày đó.",
  ],
  [
    "Cụm vượt có thể phản ánh đổi biến động dù tổng số trông hợp lý. Cửa sổ ngắn thích nghi nhanh nhưng ước đuôi nhiễu hơn. Phương án sửa sau khi xem mẫu kiểm tra cần xác thực ở kỳ mới.",
    "Nhiều phiên vượt ngưỡng liên tiếp có thể báo hiệu thị trường đang biến động mạnh hơn, dù tổng số phiên vượt không có gì khác thường. Dùng ít ngày gần nhất giúp ngưỡng thay đổi nhanh, nhưng cũng làm ngưỡng dễ dao động. Nếu sửa cách tính sau khi xem kết quả, hãy kiểm tra lại trên một giai đoạn khác.",
  ],
  [
    "Số vượt kỳ vọng là mốc, không phải chỉ tiêu làm tròn. Nếu hai mô hình cho số gần nhau, so ngày vượt thật và độ dài chuỗi, không chỉ xếp hạng từ tổng.",
    "Số phiên vượt dự kiến chỉ để tham khảo. Nếu hai cách cho kết quả gần như nhau, hãy kiểm tra chúng vượt vào ngày nào và có bao nhiêu ngày vượt liên tiếp.",
  ],
  [
    "Đoạn này chứa lỗi nguồn ở dòng 48. Riverbank đã xác nhận riêng số đúng.",
    "Dòng 48 có số liệu bị ghi sai. Riverbank đã kiểm tra lại và lưu giá trị đúng ở cột `audit_pct`.",
  ],
  [
    "Ngưỡng cao vẫn có thể bắt được lỗi lớn. Ít cờ hơn không chứng minh nguồn sạch hơn: số chỉnh theo xác minh không đổi.",
    "Tăng ngưỡng có thể giúp bớt số phiên phải xem lại, nhưng lỗi đã xác minh ở dòng 48 vẫn cần sửa.",
  ],
  [
    "Bài ôn có giới hạn thời gian và dùng câu hỏi rút từ ngân hàng. Trước khi bắt đầu, ôn cách nhận diện phiên thiếu, căn độ trễ, phân biệt mức với thay đổi và so dự báo theo cùng thông tin tại mốc gốc.",
    "Trước khi làm bài, hãy ôn cách tìm ngày thiếu dữ liệu, lấy giá trị kỳ trước và tính mức thay đổi giữa hai kỳ. Khi so sánh hai dự báo, hãy kiểm tra cả hai dùng cùng dữ liệu đã biết vào thời điểm dự báo.",
  ],
  [
    "Ôn cách đọc mã tài khoản có số 0 đứng đầu. Thử thay `NA` bằng một giá trị 0 đã được xác nhận và xem thống kê thay đổi thế nào.",
    "Ôn cách đọc mã tài khoản mà vẫn giữ số 0 ở đầu. Phân biệt ô `NA` (chưa có số liệu) với số 0 đã được xác nhận trước khi tính tổng hoặc tính trung bình.",
  ],
  [
    "Giữ nguyên tệp và phần tính toán. Thay các dòng thiết lập của ví dụ bằng các giá trị sau, dự đoán thay đổi rồi chạy lại và giải thích bằng đơn vị đã ghi.",
    "Giữ nguyên tệp dữ liệu. Trong mã của ví dụ, chỉ thay các dòng dưới đây. Hãy dự đoán kết quả nào sẽ thay đổi, sau đó chạy lại để kiểm tra và nhớ ghi rõ đơn vị khi giải thích.",
  ],
] as const;

export function remasterRProse(body: string, lang: 0 | 1) {
  if (!lang) return body;
  return body
    .split(/(^```[^\n]*\n[\s\S]*?^```[^\n]*)/m)
    .map((part, i) =>
      i % 2
        ? part
        : viEdits.reduce(
            (text, [before, after]) => text.replaceAll(before, after),
            part,
          ),
    )
    .join("");
}

const demos: Record<
  keyof typeof rFinanceSections,
  { goal: Text; code: string; output: string; read: Text }
> = {
  "r-basics": {
    goal: [
      "Check how much remains in a savings account after one interest payment and one fee. Amounts are in thousand VND.",
      "Một tài khoản có 300 nghìn đồng. Ngân hàng cộng lãi một kỳ với lãi suất 5%, sau đó trừ phí 4 nghìn đồng. Hãy xem còn lại bao nhiêu.",
    ],
    code: 'opening <- 300\nrate_pct <- 5\nfee <- 4\ninterest <- opening * rate_pct / 100\ncat(interest, opening + interest - fee, "\\n")',
    output: "15 311",
    read: [
      "R prints the interest first (15 thousand VND) and the closing balance second (311 thousand VND). Change only the fee: which result should stay the same?",
      "Số đầu là tiền lãi: 15 nghìn đồng. Số sau là số dư cuối kỳ: 311 nghìn đồng. Nếu chỉ đổi mức phí, số nào phải giữ nguyên? Thử sửa dòng `fee <- 4` rồi chạy lại.",
    ],
  },
  "r-structures": {
    goal: [
      "A fund rises 20% in the first period and falls 20% in the second. Trace the value of 100 VND invested at the start.",
      "Một quỹ tăng 20% kỳ đầu rồi giảm 20% kỳ sau. Nếu đầu tư 100 đồng lúc đầu, hãy theo dõi giá trị khoản đầu tư qua hai kỳ.",
    ],
    code: 'return_pct <- c(20, -20)\nvalue <- 100 * cumprod(1 + return_pct / 100)\ncat(value, "\\n")',
    output: "120 96",
    read: [
      "The positions give the value after period 1 (120) and after period 2 (96). The loss in period 2 is 20% of 120, not 20% of 100.",
      "Sau kỳ đầu, 100 đồng thành 120 đồng. Kỳ sau giảm 20% tính trên 120 đồng nên còn 96 đồng. Hai mức lợi suất trái dấu không triệt tiêu nhau.",
    ],
  },
  "r-charts": {
    goal: [
      "Find out whether a day with a recorded 0% return and a day without data are both counted as observations.",
      "Trong bốn phiên, có một phiên lợi suất bằng 0% và một phiên không có dữ liệu. Trước khi vẽ, hãy xem có bao nhiêu phiên có số liệu.",
    ],
    code: 'return_pct <- c(1.5, 0, NA, -2)\ncat(sum(!is.na(return_pct)), "\\n")',
    output: "3",
    read: [
      "Three days have known returns. The known zero counts, but NA does not.",
      "Có 3 phiên có số liệu. Phiên lợi suất 0% vẫn được tính; chỉ phiên có `NA` bị bỏ qua.",
    ],
  },
  "r-series": {
    goal: [
      "Balances are 80, 85, unknown, and 90 million VND over four successive days. Calculate daily changes without bridging the gap.",
      "Số dư bốn ngày liên tiếp là 80 triệu, 85 triệu, chưa có số liệu, rồi 90 triệu đồng. Hãy tính thay đổi giữa từng cặp ngày liền nhau.",
    ],
    code: 'balance <- c(80, 85, NA, 90)\ncat(diff(balance), "\\n")',
    output: "5 NA NA",
    read: [
      "Only the change from day 1 to day 2 is known: +5 million VND. The other two differences involve day 3.",
      "Chỉ tính được lượt thay đổi từ ngày 1 sang ngày 2: tăng 5 triệu đồng. Hai lượt còn lại đều cần số dư ngày 3 nên kết quả là `NA`.",
    ],
  },
  "r-risk": {
    goal: [
      "A daily loss limit is 2%. Decide whether each of four sessions exceeded it. One session has an unknown return.",
      "Riverbank đặt ngưỡng lỗ 2% mỗi phiên. Hãy kiểm tra mỗi phiên có vượt ngưỡng hay không. Một phiên chưa có lợi suất.",
    ],
    code: 'return_pct <- c(2, -2, -4, NA)\nloss_pct <- -return_pct\ncat(loss_pct > 2, "\\n")',
    output: "FALSE FALSE TRUE NA",
    read: [
      "The first day gained, the second lost exactly 2%, and the third lost 4%. Only day 3 crossed the limit. Nothing can be concluded for day 4.",
      "Phiên 1 có lãi. Phiên 2 lỗ đúng 2%, chưa vượt ngưỡng. Phiên 3 lỗ 4% nên vượt ngưỡng. Phiên 4 thiếu dữ liệu, chưa thể kết luận.",
    ],
  },
  "r-pricing": {
    goal: [
      "The market returns 2.8% in a month and a risk-free investment returns 0.3%. Compute the market's excess return.",
      "Trong tháng, lợi suất thị trường là 2,8% và lãi suất phi rủi ro là 0,3%. Hãy tính phần lợi suất cao hơn lãi suất phi rủi ro.",
    ],
    code: 'market_pct <- 2.8\nrisk_free_pct <- 0.3\ncat(market_pct - risk_free_pct, "\\n")',
    output: "2.5",
    read: [
      "The difference is 2.5 percentage points. This is the market excess return used as a model input, not a prediction for a particular fund.",
      "Phần chênh lệch là 2,5 điểm phần trăm. Đây là số liệu của thị trường để đưa vào mô hình, chưa phải lợi suất dự báo của một quỹ.",
    ],
  },
  "r-volatility": {
    goal: [
      "A model forecast is off by −3 percentage points on one day and +3 on the next. Compare the squared errors.",
      "Mô hình dự báo lệch −3 điểm phần trăm ngày đầu và +3 điểm phần trăm ngày sau. Hãy so sánh hai bình phương sai số.",
    ],
    code: 'error_pp <- c(-3, 3)\ncat(error_pp^2, "\\n")',
    output: "9 9",
    read: [
      "Each contributes 9 squared percentage points before weighting. A squared-error term reacts to error size, not sign.",
      "Hai sai số đều cho kết quả 9 (điểm phần trăm)² trước khi nhân hệ số. Khi đã bình phương, sai số dương và âm có cùng độ lớn đóng góp như nhau.",
    ],
  },
  "r-portfolios": {
    goal: [
      "A portfolio holds 60% in fund A and 40% in fund B. Their one-period returns are 4% and −1%. Start by computing portfolio return.",
      "Danh mục đầu tư 60% vào quỹ A, 40% vào quỹ B. Lợi suất trong kỳ lần lượt là 4% và −1%. Trước hết, hãy tính lợi suất của cả danh mục.",
    ],
    code: 'weights <- c(0.6, 0.4)\nreturn_pct <- c(4, -1)\ncat(sum(weights * return_pct), "\\n")',
    output: "2",
    read: [
      "The portfolio earns 2%. The same weights are used when measuring portfolio risk, but variance also depends on how the assets move together.",
      "Danh mục lãi 2%. Khi tính phương sai danh mục, vẫn dùng hai tỷ trọng này nhưng còn cần biết lợi suất của hai quỹ biến động cùng nhau thế nào.",
    ],
  },
  "r-derivatives": {
    goal: [
      "A call costs 5 thousand VND per unit, with a strike of 100 thousand VND. At expiry the asset is worth 103 thousand VND per unit.",
      "Một quyền chọn mua có giá thực hiện 100 nghìn đồng và phí 5 nghìn đồng trên mỗi đơn vị tài sản. Đến ngày đáo hạn, giá thị trường là 103 nghìn đồng.",
    ],
    code: 'price <- 103\nstrike <- 100\npremium <- 5\npayoff <- max(price - strike, 0)\ncat(payoff - premium, "\\n")',
    output: "-2",
    read: [
      "Exercising is worthwhile because it yields 3 thousand VND per unit. But after the 5-thousand-VND premium the trade loses 2 thousand VND per unit.",
      "Người mua nên thực hiện quyền vì mua thấp hơn giá thị trường 3 nghìn đồng. Dù vậy, sau khi trừ 5 nghìn đồng phí đã trả, giao dịch vẫn lỗ 2 nghìn đồng trên mỗi đơn vị tài sản.",
    ],
  },
  "r-indicators": {
    goal: [
      "Three earlier closing prices are 21, 18, and 24 thousand VND per share. Today's close is also 21. Compare it with the earlier average.",
      "Ba giá đóng cửa trước là 21, 18 và 24 nghìn đồng mỗi cổ phiếu. Hôm nay giá đóng cửa là 21 nghìn đồng. Hãy xem giá hôm nay có vượt mức bình quân của ba phiên trước không.",
    ],
    code: 'previous <- c(21, 18, 24)\ntoday <- 21\ncat(today > mean(previous), "\\n")',
    output: "FALSE",
    read: [
      "The previous average is 21 thousand VND. Equality does not satisfy a strict above-average rule.",
      "Giá bình quân ba phiên trước là 21 nghìn đồng. Giá hôm nay bằng mức đó, không cao hơn, nên R trả về `FALSE`.",
    ],
  },
  "r-ml": {
    goal: [
      "The actual cash needs for two months are 30 and 36 million VND. The forecast is 33 million VND in both months. Compare signed and absolute errors.",
      "Nhu cầu tiền thực tế hai tháng là 30 và 36 triệu đồng. Mô hình dự báo 33 triệu đồng cho cả hai tháng. Hãy xem sai số trung bình có dấu phản ánh được gì.",
    ],
    code: 'actual <- c(30, 36)\nforecast <- c(33, 33)\nerror <- actual - forecast\ncat(mean(error), mean(abs(error)), "\\n")',
    output: "0 3",
    read: [
      "The signed mean is zero. Each forecast is still off by 3 million VND, which is why the mean absolute error is 3.",
      "Sai số trung bình có dấu bằng 0 vì −3 và +3 triệt tiêu nhau. Tuy nhiên, mỗi dự báo vẫn lệch 3 triệu đồng. Lấy trị tuyệt đối trước khi tính trung bình cho thấy mức lệch đó.",
    ],
  },
};

export function rFinanceWorkedIntro(body: string, key: string, lang: 0 | 1) {
  if (!Object.hasOwn(demos, key)) return body;
  const demo = demos[key as keyof typeof demos];
  const heading = lang ? "Ví dụ mở đầu" : "Opening example";
  if (body.includes(`## ${heading}\n`)) return body;
  return [
    `## ${heading}`,
    demo.goal[lang],
    "```r\n" + demo.code + "\n```",
    "```console\n" + demo.output + "\n```",
    demo.read[lang],
    body,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const rFinanceWorkedExamples = Object.values(demos);
