import { foundationReading, rExample } from "./r-foundations-format";

const importCode = rExample(
  'csv <- "account_id,balance\n0012,104\n0045,NA"\nledger <- read.csv(\n  text = csv,\n  colClasses = c(account_id = "character", balance = "numeric"),\n  na.strings = "NA"\n)\nprint(ledger$account_id[1])\nprint(is.na(ledger$balance))\nprint(sum(ledger$balance, na.rm = TRUE))',
  '[1] "0012"\n[1] FALSE  TRUE\n[1] 104',
);
const importing = foundationReading(
  17,
  [
    `Riverbank sends the reconciled balances to its reporting team as a CSV file. The confirmed closing balance for account 0012 is 104 thousand VND, and account 0045 has no reported balance yet. A CSV stores text separated into columns. R has to decide what those columns mean before it can do any arithmetic. An account ID and a balance might both look like numbers, but the ID is a label. If R converts 0012 into 12, it can no longer match the original account reference exactly.

## Decide the types before importing

Keep identifiers as character strings and balances as numeric values with a known unit. Declare the marker for a missing balance. A zero is an observed value, whereas \`NA\` means the value is unavailable. These choices should be made when reading the file, before totals or joins depend on them.

## Worked example

The sample covers two accounts. The balance column is measured in thousand VND.

| Account ID | Reported balance |
| --- | ---: |
| 0012 | 104 |
| 0045 | Missing |

${importCode}

Passing \`text = csv\` makes the example run without a separate file. In the text, \`\\n\` starts a new row. \`colClasses\` tells \`read.csv()\` how to parse each column. \`ledger$account_id[1]\` reads the first value of the ID column. \`is.na()\` returns one flag per balance, so the second flag identifies the missing value. The sum uses \`na.rm = TRUE\` to count only observed amounts. Report 104 as the **observed total**, covering one of two accounts.

## Notes

- Check column names and types with \`str(ledger)\` and the row count with \`nrow(ledger)\`.
- Confirm the separator and decimal convention for each source. Read comma-decimal, semicolon-separated data with an appropriate separator and decimal setting.
- Quote account IDs in explanatory code and preserve them as text during import. Adding quotes after numeric conversion cannot recover lost zeros.`,
    `Sau khi đối chiếu sao kê, Riverbank gửi bảng số dư cho nhóm lập báo cáo. Tài khoản 0012 có 104 nghìn đồng cuối kỳ; tài khoản 0045 chưa có số liệu. Hai cột đều có chữ số, nhưng số dư dùng để tính toán còn mã tài khoản dùng để nhận diện. Nếu R đọc 0012 thành 12, bạn có thể không ghép được dòng này với sao kê gốc.

## Chọn kiểu dữ liệu trước khi nhập

Khi đọc tệp, khai báo mã tài khoản là kiểu ký tự và số dư là kiểu số. \`NA\` chỉ giá trị chưa biết. Số dư bằng \`0\` nghĩa là tài khoản thực sự không còn tiền; số dư bằng \`NA\` nghĩa là bạn chưa có số liệu. Hãy phân biệt hai trường hợp trước khi cộng số dư hoặc ghép bảng.

## Ví dụ có lời giải

Tệp mẫu có hai tài khoản. Số dư tính bằng nghìn đồng.

| Mã tài khoản | Số dư báo cáo |
| --- | ---: |
| 0012 | 104 |
| 0045 | Thiếu |

${importCode}

Dữ liệu nằm sẵn trong chuỗi \`csv\`, nên \`text = csv\` cho phép chạy ví dụ mà không cần tải tệp. Ký hiệu \`\\n\` trong chuỗi báo hiệu xuống dòng. Đối số \`colClasses\` quy định kiểu dữ liệu cho từng cột.

- \`ledger$account_id[1]\` lấy mã ở dòng đầu tiên. Kết quả vẫn có đủ bốn chữ số: **0012**.
- \`is.na()\` kiểm tra từng số dư. Kết quả thứ hai là \`TRUE\` vì tài khoản 0045 chưa có số liệu.
- \`sum(..., na.rm = TRUE)\` bỏ qua giá trị thiếu khi tính tổng. **104 nghìn đồng** là tổng các số dư đã biết, hiện chỉ gồm một trong hai tài khoản.

## Ghi chú

- Dùng \`str(ledger)\` để xem tên và kiểu dữ liệu của các cột. Dùng \`nrow(ledger)\` để kiểm tra số dòng.
- Xem tệp dùng dấu nào để ngăn cách các cột và dấu nào để viết số thập phân. Hai quy ước này có thể khác nhau giữa các nguồn.
- Giữ mã tài khoản ở kiểu ký tự ngay từ lúc đọc tệp. Thêm dấu ngoặc kép sau khi đã đọc mã thành số không khôi phục được các số 0 bị mất.`,
  ],
  [
    "1. Add the row 0007,250 to the CSV text by appending `\\n0007,250` inside the closing quote. Keep both column types.\n2. Run the script. Report the number of rows, the third account ID, the number of missing balances, and the observed total. Use `nrow(ledger)` and `sum(is.na(ledger$balance))` for the two counts.",
    "1. Trong chuỗi CSV, chèn `\\n0007,250` ngay trước dấu ngoặc kép cuối để thêm tài khoản 0007 có số dư 250 nghìn đồng. Giữ nguyên kiểu dữ liệu của hai cột.\n2. Chạy mã và ghi lại bốn kết quả: số dòng, mã ở dòng thứ ba, số tài khoản thiếu số dư và tổng các số dư đã biết. Dùng `nrow(ledger)` để đếm số dòng và `sum(is.na(ledger$balance))` để đếm giá trị thiếu.",
  ],
  [
    "An updated file gives account 0045 a confirmed balance of zero. Change its value from NA to 0. What changes in the missing count? What changes in the observed total? Explain why those answers differ.",
    "Tệp cập nhật xác nhận số dư tài khoản 0045 là 0. Đổi `NA` thành `0` ở dòng đó và chạy lại mã. Số tài khoản thiếu số liệu và tổng các số dư đã biết thay đổi thế nào? Giải thích bằng kết quả in ra.",
  ],
  [
    "### Verify identity and coverage\n\nThere are 3 rows, the third ID is **0007**, 1 balance is missing, and the observed total is **354 thousand VND** from two accounts. After entering the confirmed zero, the missing count drops to 0. The total stays 354 but now covers all three accounts. If the third ID prints as 7, check that the ID was imported as character.",
    "### Đối chiếu mã tài khoản và số dư\n\nBảng có ba dòng và mã ở dòng cuối phải là **0007**. Còn một tài khoản thiếu số liệu; tổng của hai số dư đã biết là **354 nghìn đồng**.\n\nSau khi cập nhật số dư bằng 0 cho tài khoản 0045, cả ba tài khoản đều có số liệu. Tổng vẫn là **354 nghìn đồng** vì giá trị mới thêm vào tổng bằng 0. Nếu R in mã cuối là 7, hãy kiểm tra kiểu dữ liệu của `account_id`.",
  ],
);

const normalCode = rExample(
  "cutoff <- qnorm(p = 0.05, mean = 2, sd = 4)\nprint(round(cutoff, 4))\nprint(pnorm(q = cutoff, mean = 2, sd = 4))",
  "[1] -4.5794\n[1] 0.05",
);
const probability = foundationReading(
  17,
  [
    `Riverbank also wants to flag unusually weak weeks in the same deposit report. The desk uses a simple model of weekly deposit growth. It can start with either a growth cutoff or a probability. If the threshold is fixed, you ask how often the model falls below it. If the probability is fixed, you look for the threshold that leaves that fraction of the model below it. Distinguishing these two questions is the first step in choosing an R function.

## Choose a function by what you know

In the normal family, \`pnorm()\` takes a threshold and gives cumulative probability at or below it. \`qnorm()\` takes a cumulative probability and gives the threshold. The other prefixes answer different questions: \`dnorm()\` gives the density at a point and \`rnorm()\` generates simulated values. For a quick reference, \`pnorm(0)\` is 0.5 for the standard normal, and \`qnorm(0.5)\` returns 0.

## Worked example

Assume weekly deposit growth are normally distributed with mean 2% and standard deviation 4 percentage points. Work in percentage points, so the inputs to R are 2 and 4. Find the deposit-growth threshold with 5% of the model below it.

${normalCode}

In the first line, \`p = 0.05\` gives the left-tail probability as a decimal. The result is about **−4.58%**. In the final line, pass the unrounded threshold back as \`q\` with the same mean and standard deviation. Getting 0.05 confirms you used the intended tail and units. Under this model, about five in 100 weeks have deposit growth at or below the cutoff over many repetitions.

## Notes

- Use the same units for the threshold, mean, and standard deviation. Convert all three together when moving to decimal growth rates.
- Density is a curve height. For a continuous model, the probability of a range is the area under the curve over that range.
- A model quantile depends on your assumptions. The desk should compare the model with actual weekly growth before using it to flag weak weeks.`,
    `Riverbank muốn biết khi nào tăng trưởng tiền gửi trong tuần thấp đến mức cần xem lại. Nếu đã có ngưỡng 0%, câu hỏi là: xác suất tăng trưởng không vượt ngưỡng đó bằng bao nhiêu? Ngược lại, nếu muốn đánh dấu 5% số tuần có tăng trưởng thấp nhất theo mô hình, bạn cần tìm ngưỡng tương ứng. Hai câu hỏi dùng chung mô hình nhưng gọi hai hàm R khác nhau.

## Từ ngưỡng đến xác suất và ngược lại

Với phân phối chuẩn, chọn hàm theo đại lượng bạn đã biết:

- Biết **ngưỡng**: dùng \`pnorm()\` để tính xác suất một giá trị nhỏ hơn hoặc bằng ngưỡng đó. Đây là **xác suất tích lũy**.
- Biết **xác suất tích lũy**: dùng \`qnorm()\` để tìm ngưỡng tương ứng, gọi là **phân vị**.

Hai hàm còn lại có mục đích khác: \`dnorm()\` tính mật độ tại một điểm, còn \`rnorm()\` sinh số ngẫu nhiên theo phân phối chuẩn. Chẳng hạn, với phân phối chuẩn tắc, \`pnorm(0)\` cho 0,5 và \`qnorm(0.5)\` trả lại 0.

## Ví dụ có lời giải

Giả sử tốc độ tăng tiền gửi hằng tuần có phân phối chuẩn với trung bình 2% và độ lệch chuẩn 4 điểm phần trăm. Trong mã dưới đây, mức tăng 2% được biểu diễn bằng số \`2\`, nên nhập \`mean = 2\` và \`sd = 4\`. Hãy tìm mức tăng trưởng mà theo mô hình, chỉ 5% số tuần có kết quả bằng hoặc thấp hơn mức đó.

${normalCode}

Dòng đầu dùng \`qnorm()\` với \`p = 0.05\` để tìm phân vị 5%. Kết quả là khoảng **−4,58%**, tức mức giảm 4,58% so với tuần trước. Dòng in đầu tiên làm tròn kết quả để dễ đọc. Dòng cuối dùng \`pnorm()\` với giá trị \`cutoff\` chưa làm tròn và giữ nguyên tham số của mô hình. Kết quả 0,05 xác nhận đây là ngưỡng cần tìm. Nếu mô hình phù hợp, về dài hạn cứ 100 tuần thì có khoảng 5 tuần có tốc độ tăng trưởng bằng hoặc thấp hơn ngưỡng này.

## Ghi chú

- Ngưỡng, trung bình và độ lệch chuẩn phải dùng cùng thang đo. Nếu đổi từ phần trăm sang số thập phân, hãy chia cả ba cho 100.
- Mật độ là độ cao của đường cong tại một điểm. Xác suất rơi vào một khoảng là diện tích dưới đường cong trên khoảng đó.
- Phân vị thay đổi theo giả định của mô hình. Hãy so sánh với số liệu thực tế trước khi dùng ngưỡng này để cảnh báo.`,
  ],
  [
    "1. Keep the mean at 2 and standard deviation at 4. Change the target probability to 0.10.\n2. Predict whether the cutoff rises or falls compared with the 5% cutoff. Run the code and report the new cutoff to two decimal places.\n3. Confirm the probability with `pnorm()` using the unrounded result.",
    "1. Giữ trung bình và độ lệch chuẩn như ví dụ. Đổi xác suất trong `qnorm()` thành `0.10`.\n2. Chạy mã, ghi ngưỡng mới đến hai chữ số thập phân và so với phân vị 5%.\n3. Dùng ngưỡng chưa làm tròn làm đầu vào của `pnorm()` để kiểm tra lại xác suất.",
  ],
  [
    "A colleague instead asks for the probability of a weekly deposit growth at or below 0%. Keep the original model. Which function takes 0 as the input threshold? Report the probability and what it means.",
    "Giữ nguyên mô hình, nhưng lần này Riverbank muốn biết xác suất tiền gửi không tăng trong tuần, tức mức tăng nhỏ hơn hoặc bằng 0%. Chọn hàm nhận ngưỡng 0 làm đầu vào. Ghi xác suất tính được và diễn giải bằng một câu.",
  ],
  [
    "### Check the direction\n\nThe 10% cutoff is about **−3.13%**, higher than the 5% cutoff because it includes more of the left tail. Feeding the unrounded cutoff into pnorm returns 0.10. For the fixed 0% threshold, pnorm with q = 0, mean = 2 and sd = 4 gives about **0.3085**, or **30.85%** at or below zero under the model.",
    "### Đọc kết quả theo câu hỏi\n\nPhân vị 10% là khoảng **−3,13%**, cao hơn phân vị 5% vì ngưỡng mới để lại nhiều xác suất hơn về phía trái. Dùng giá trị chưa làm tròn trong `pnorm()` sẽ thu lại 0,10.\n\nKhi ngưỡng đã biết là 0%, dùng `pnorm(q = 0, mean = 2, sd = 4)`. Kết quả khoảng **0,3085**, nghĩa là theo mô hình, xác suất tiền gửi không tăng trong tuần là **30,85%**.",
  ],
);

const plotCode = rExample(
  'days <- as.Date(c("2026-03-11", "2026-03-09", "2026-03-10"))\nvalues <- c(112, 90, NA)\nrows <- order(days)\ndays <- days[rows]\nvalues <- values[rows]\n\nprint(sum(!is.na(values)))\nprint(mean(values, na.rm = TRUE))\nplot(days, values, type = "b", xlab = "Date", ylab = "Deposits (thousand VND)")',
  "[1] 2\n[1] 101",
);
const firstPlots = foundationReading(
  18,
  [
    `The last part of Riverbank's report is a three-day extract of new deposits. The rows arrived out of order, and one day has no recorded deposit amount. A quick chart can help you spot the gap, but only if you put the dates in order and preserve the missing observation. First count how many days you can summarize, then show which days those are.

## Keep each date paired with its value

In R, \`as.Date()\` converts date text into dates, while \`order(days)\` returns the positions that put them in chronological order. Apply those positions to both dates and deposit amounts. If you sort only the dates, the deposit amounts become attached to the wrong dates. Use \`is.na()\` to find missing entries, and use \`summary(values)\` for a quick look at the spread and the number missing.

## Worked example

| Date in time order | Deposits (thousand VND) |
| --- | ---: |
| March 9 | 90 |
| March 10 | Missing |
| March 11 | 112 |

> **Observed-day mean**
>
> (90 + 112) ÷ 2 = **101 thousand VND per observed day**

${plotCode}

\`!is.na(values)\` is true for each available observation, and \`sum()\` counts those true values. \`mean(..., na.rm = TRUE)\` averages those same two observations. In the plot, \`type = "b"\` asks for points and connecting lines. With the middle observation missing, the two visible dots are separate. Each dot represents the recorded deposit total on one date.

![Deposit totals of 90 and 112 thousand VND on March 9 and 11, with a gap on March 10.](/course-materials/code-output/r-foundations-missing-volume.png)

## Notes

- Put a missing date on the axis with an NA value if the day should be in scope and the source omitted the row.
- Treat a confirmed zero as an observation. Replacing a missing entry with zero changes the mean and draws a dip that the source does not support.
- Report how many dates are observed and what the vertical axis measures.`,
    `Bảng tổng hợp tiền gửi mới của Riverbank có ba ngày, nhưng các dòng chưa theo thứ tự và ngày 10/03 chưa có số liệu. Trước khi tính trung bình hay vẽ biểu đồ, hãy sắp ngày và số tiền cùng nhau. Nhờ vậy, mỗi khoản tiền vẫn nằm đúng ngày, và khoảng trống trên biểu đồ cho thấy chỗ cần bổ sung dữ liệu.

## Sắp ngày và số tiền cùng nhau

Hàm \`as.Date()\` chuyển chuỗi văn bản thành ngày. Sau đó, \`order(days)\` trả về các vị trí cần lấy để xếp ngày từ sớm đến muộn. Dùng cùng dãy vị trí để sắp số tiền gửi. Nếu chỉ sắp vectơ ngày, số tiền sẽ bị gán nhầm sang ngày khác. Cuối cùng, dùng \`is.na()\` để tìm giá trị thiếu và \`summary(values)\` để xem nhanh các thống kê tóm tắt.

## Ví dụ có lời giải

| Ngày | Tiền gửi (nghìn đồng) |
| --- | ---: |
| 09/03 | 90 |
| 10/03 | Chưa có số liệu |
| 11/03 | 112 |

> **Tiền gửi bình quân trong những ngày có số liệu**
>
> (90 + 112) ÷ 2 = **101 nghìn đồng/ngày**

${plotCode}

\`is.na(values)\` trả về \`TRUE\` ở vị trí bị thiếu. Dấu \`!\` đảo ngược kết quả, nên \`sum(!is.na(values))\` đếm được **hai ngày có số liệu**. Hàm \`mean(..., na.rm = TRUE)\` chỉ lấy hai ngày đó để tính bình quân.

Trong \`plot()\`, \`type = "b"\` vẽ cả điểm lẫn đường nối. Ngày 10/03 có giá trị \`NA\`, vì vậy R không vẽ điểm cho ngày này và không nối đường qua khoảng trống.

![Tiền gửi là 90 nghìn đồng ngày 09/03 và 112 nghìn đồng ngày 11/03. Biểu đồ để trống ngày 10/03.](/course-materials/code-output/r-foundations-missing-volume-vi.png)

## Ghi chú

- Nếu một ngày cần có trong báo cáo nhưng tệp không có dòng tương ứng, hãy bổ sung ngày đó với giá trị \`NA\`.
- Số 0 đã xác nhận là số liệu hợp lệ. Điền 0 vào một ô chưa có số liệu sẽ làm sai số bình quân và tạo một điểm giảm không có căn cứ.
- Khi trình bày biểu đồ, ghi rõ đơn vị trên trục tung và số ngày thực sự có số liệu.`,
  ],
  [
    "1. Replace the raw deposit amount values with `c(120, 75, NA)`. Keep the original date order and rerun the script.\n2. List each date with its matching deposit amount after sorting. Record how many days are observed and compute their average in R.\n3. Describe what appears in the plot at the middle date and compare the printed mean with your calculation.",
    "1. Đổi `values` thành `c(120, 75, NA)` và giữ nguyên thứ tự ngày trong dữ liệu gốc.\n2. Chạy lại mã. Ghi số tiền tương ứng với từng ngày sau khi sắp, số ngày có số liệu và mức tiền gửi bình quân.\n3. Mô tả đoạn giữa của biểu đồ. Giải thích vì sao phép tính bình quân chỉ dùng hai ngày.",
  ],
  [
    "The source confirms that no deposits were made on March 10. Replace only the missing value with 0. Recompute the mean, then explain what the new dot and line segments represent.",
    "Riverbank xác nhận ngày 10/03 không phát sinh tiền gửi. Thay `NA` ở ngày đó bằng `0`, rồi tính lại số bình quân. Điểm mới xuất hiện ở đâu và các đoạn nối thể hiện điều gì?",
  ],
  [
    "### Reconcile the table, summary, and plot\n\nThe sorted values are 75, missing, and 120. The average over the two observed days is **97.5**. The chart has a gap at the middle date. With the confirmed zero, all three days are observed and the mean is **65 thousand VND per day**. The lines now connect the two positive recorded values to an observed zero. If your first mean was already 65, look for a zero you added before the source confirmed it.",
    "### Đọc bảng và biểu đồ cùng nhau\n\nSau khi sắp theo ngày, số liệu lần lượt là 75 nghìn đồng, chưa có số liệu và 120 nghìn đồng. Bình quân của hai ngày đã ghi nhận là **97,5 nghìn đồng/ngày**. Ngày ở giữa vẫn để trống trên biểu đồ.\n\nKhi đã xác nhận giá trị 0, cả ba ngày đều có số liệu. Bình quân giảm còn **65 nghìn đồng/ngày** vì tổng không đổi nhưng mẫu số tăng từ 2 lên 3. Biểu đồ lúc này có điểm ở mức 0 và đường nối tới hai ngày bên cạnh.",
  ],
);

export const rFoundationsData = {
  "import-concept": importing,
  "probability-concept": probability,
  "first-plots-concept": firstPlots,
};
