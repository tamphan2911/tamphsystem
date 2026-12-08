import { foundationReading, rExample } from "./r-foundations-format";

const importCode = rExample(
  'csv <- "id,balance\n0012,400\n0045,NA"\nledger <- read.csv(\n  text = csv,\n  colClasses = c(id = "character", balance = "numeric"),\n  na.strings = "NA"\n)\nprint(ledger$id[1])\nprint(is.na(ledger$balance))\nprint(sum(ledger$balance, na.rm = TRUE))',
  '[1] "0012"\n[1] FALSE  TRUE\n[1] 400',
);
const importing = foundationReading(
  17,
  [
    `A savings ledger often arrives as a CSV file. A CSV stores text separated into columns. R has to decide what those columns mean before it can do any arithmetic. An account ID and a balance might both look like numbers, but the ID is a label. If R converts 0012 into 12, it can no longer match the original account reference exactly.

## Decide the types before importing

Keep identifiers as character strings and balances as numeric values with a known unit. Declare the marker for a missing balance. A zero is an observed value, whereas \`NA\` means the value is unavailable. These choices should be made when reading the file, before totals or joins depend on them.

## Worked example

The sample covers two accounts. The balance column is measured in thousand VND.

| Account ID | Reported balance |
| --- | ---: |
| 0012 | 400 |
| 0045 | Missing |

${importCode}

Passing \`text = csv\` makes the example run without a separate file. In the text, \`\\n\` starts a new row. \`colClasses\` tells \`read.csv()\` how to parse each column. \`ledger$id[1]\` reads the first value of the ID column. \`is.na()\` returns one flag per balance, so the second flag identifies the missing value. The sum uses \`na.rm = TRUE\` to count only observed amounts. Report 400 as the **observed total**, covering one of two accounts.

## Notes

- Check column names and types with \`str(ledger)\` and the row count with \`nrow(ledger)\`.
- Confirm the separator and decimal convention for each source. Read comma-decimal, semicolon-separated data with an appropriate separator and decimal setting.
- Quote account IDs in explanatory code and preserve them as text during import. Adding quotes after numeric conversion cannot recover lost zeros.`,
    `Sổ tiết kiệm thường được gửi dưới dạng tệp CSV. CSV lưu văn bản phân thành các cột. R cần hiểu ý nghĩa của từng cột trước khi làm phép tính. Mã tài khoản và số dư đều có thể trông giống số, nhưng mã là nhãn. Nếu R đổi 0012 thành 12, giá trị đó không còn khớp chính xác với mã gốc.

## Chọn kiểu dữ liệu trước khi nhập

Giữ mã dưới dạng chuỗi ký tự và số dư dưới dạng số với đơn vị rõ ràng. Khai báo ký hiệu cho số dư bị thiếu. Số 0 là giá trị đã quan sát, còn \`NA\` là giá trị chưa biết. Hãy chọn quy ước khi đọc tệp, trước khi tính tổng hoặc ghép bảng.

## Ví dụ có lời giải

Mẫu gồm hai tài khoản. Cột số dư tính bằng nghìn đồng.

| Mã tài khoản | Số dư báo cáo |
| --- | ---: |
| 0012 | 400 |
| 0045 | Thiếu |

${importCode}

Đối số \`text = csv\` cho phép chạy ví dụ mà không cần tệp riêng. Trong chuỗi, \`\\n\` bắt đầu một dòng mới. \`colClasses\` cho \`read.csv()\` biết cách đọc từng cột. \`ledger$id[1]\` lấy giá trị đầu của cột mã. \`is.na()\` trả về một cờ cho mỗi số dư, nên cờ thứ hai cho biết giá trị bị thiếu. Phép tính tổng dùng \`na.rm = TRUE\` để chỉ cộng các khoản đã quan sát. Báo cáo 400 là **tổng quan sát được**, bao phủ một trong hai tài khoản.

## Ghi chú

- Dùng \`str(ledger)\` để kiểm tra tên, kiểu cột và \`nrow(ledger)\` để kiểm tra số dòng.
- Xác nhận dấu phân cách và quy ước thập phân của mỗi nguồn. Chọn thiết lập phù hợp nếu dữ liệu dùng dấu chấm phẩy giữa các cột và dấu phẩy thập phân.
- Viết mã tài khoản trong dấu ngoặc kép khi minh họa và giữ dạng văn bản khi nhập. Thêm dấu ngoặc kép sau khi chuyển kiểu không khôi phục được số 0 đã mất.`,
  ],
  [
    "1. Add the row 0007,250 to the CSV text by appending `\\n0007,250` inside the closing quote. Keep both column types.\n2. Run the script. Report the number of rows, the third account ID, the number of missing balances, and the observed total. Use `nrow(ledger)` and `sum(is.na(ledger$balance))` for the two counts.",
    "1. Thêm dòng 0007,250 vào chuỗi CSV bằng cách chèn `\\n0007,250` ngay trước dấu ngoặc kép cuối. Giữ nguyên kiểu hai cột.\n2. Chạy mã. Ghi số dòng, mã thứ ba, số số dư bị thiếu và tổng quan sát được. Dùng `nrow(ledger)` và `sum(is.na(ledger$balance))` để đếm.",
  ],
  [
    "An updated file gives account 0045 a confirmed balance of zero. Change its value from NA to 0. What changes in the missing count? What changes in the observed total? Explain why those answers differ.",
    "Tệp cập nhật xác nhận tài khoản 0045 có số dư bằng 0. Đổi NA thành 0 ở dòng đó. Số ô thiếu đổi ra sao? Tổng các số dư quan sát được đổi ra sao? Giải thích vì sao.",
  ],
  [
    "### Verify identity and coverage\n\nThere are 3 rows, the third ID is **0007**, 1 balance is missing, and the observed total is **650 thousand VND** from two accounts. After entering the confirmed zero, the missing count drops to 0. The total stays 650 but now covers all three accounts. If the third ID prints as 7, check that the ID was imported as character.",
    "### Kiểm tra mã và độ bao phủ\n\nCó 3 dòng, mã thứ ba là **0007**, 1 số dư bị thiếu và tổng quan sát được là **650 nghìn đồng** từ hai tài khoản. Sau khi nhập số 0 đã xác nhận, số giá trị thiếu giảm về 0. Tổng vẫn là 650 nhưng nay bao phủ cả ba tài khoản. Nếu mã thứ ba in thành 7, hãy kiểm xem cột mã có được nhập dưới dạng ký tự không.",
  ],
  {
    prompt: [
      "A CSV contains account ID 0012 and a balance of 400 thousand VND. You need to match IDs with the original file and add the balances.\n\nHow should you import the two columns?",
      "CSV có mã tài khoản 0012 và số dư 400 nghìn đồng. Bạn cần đối chiếu mã với tệp gốc và tính tổng số dư.\n\nNên nhập hai cột theo kiểu nào?",
    ],
    options: [
      ["ID as character, balance as numeric", "Mã dạng ký tự, số dư dạng số"],
      ["Both as numeric", "Cả hai dạng số"],
      ["ID as numeric, balance as character", "Mã dạng số, số dư dạng ký tự"],
    ],
    correct: 0,
    explanation: [
      "Keeping the ID as text preserves its leading zeros. The numeric balance is ready for arithmetic.",
      "Mã dạng văn bản giữ được các số 0 đầu. Số dư dạng số dùng được để tính toán.",
    ],
  },
);

const normalCode = rExample(
  "cutoff <- qnorm(p = 0.05, mean = 2, sd = 4)\nprint(round(cutoff, 4))\nprint(pnorm(q = cutoff, mean = 2, sd = 4))",
  "[1] -4.5794\n[1] 0.05",
);
const probability = foundationReading(
  17,
  [
    `A risk report can start with either a loss threshold or a probability. If the threshold is fixed, you ask how often the model falls below it. If the probability is fixed, you look for the threshold that leaves that fraction of the model below it. Distinguishing these two questions is the first step in choosing an R function.

## Choose a function by what you know

In the normal family, \`pnorm()\` takes a threshold and gives cumulative probability at or below it. \`qnorm()\` takes a cumulative probability and gives the threshold. The other prefixes answer different questions: \`dnorm()\` gives the density at a point and \`rnorm()\` generates simulated values. For a quick reference, \`pnorm(0)\` is 0.5 for the standard normal, and \`qnorm(0.5)\` returns 0.

## Worked example

Assume weekly returns are normally distributed with mean 2% and standard deviation 4 percentage points. Work in percentage points, so the inputs to R are 2 and 4. Find the return threshold with 5% of the model below it.

${normalCode}

In the first line, \`p = 0.05\` gives the left-tail probability as a decimal. The result is about **−4.58%**. In the final line, pass the unrounded threshold back as \`q\` with the same mean and standard deviation. Getting 0.05 confirms you used the intended tail and units. Under this model, about five in 100 weekly returns fall at or below the cutoff over many repetitions.

## Notes

- Use the same units for the threshold, mean, and standard deviation. Convert all three together when moving to decimal returns.
- Density is a curve height. For a continuous model, the probability of a range is the area under the curve over that range.
- A model quantile depends on your assumptions. Observed financial returns can have more extreme losses than a normal model predicts.`,
    `Báo cáo rủi ro có thể bắt đầu với một ngưỡng lỗ hoặc một xác suất. Khi đã biết ngưỡng, bạn hỏi mô hình cho bao nhiêu xác suất bên dưới ngưỡng đó. Khi đã biết xác suất, bạn tìm ngưỡng để phần bên dưới có đúng xác suất yêu cầu. Phân biệt hai câu hỏi giúp bạn chọn đúng hàm R.

## Chọn hàm theo đại lượng đã biết

Trong họ phân phối chuẩn, \`pnorm()\` nhận một ngưỡng và trả về xác suất tích lũy đến ngưỡng đó. \`qnorm()\` nhận xác suất tích lũy và trả về ngưỡng. Hai tiền tố còn lại dùng cho việc khác: \`dnorm()\` cho mật độ tại một điểm và \`rnorm()\` sinh giá trị mô phỏng. Với phân phối chuẩn tắc, \`pnorm(0)\` bằng 0,5 và \`qnorm(0.5)\` trả về 0.

## Ví dụ có lời giải

Giả sử lợi suất tuần có phân phối chuẩn với trung bình 2% và độ lệch chuẩn 4 điểm phần trăm. Dùng thang điểm phần trăm, nên đầu vào R là 2 và 4. Hãy tìm ngưỡng lợi suất có 5% xác suất ở phía dưới.

${normalCode}

Trong dòng đầu, \`p = 0.05\` nhập xác suất đuôi trái ở dạng thập phân. Kết quả xấp xỉ **−4,58%**. Dòng cuối truyền ngưỡng chưa làm tròn vào \`q\` và giữ nguyên trung bình, độ lệch chuẩn. Giá trị 0,05 xác nhận đúng phía đuôi và đơn vị. Nếu mô hình phù hợp, về lâu dài khoảng 5 trong 100 lợi suất tuần bằng hoặc thấp hơn ngưỡng này.

## Ghi chú

- Dùng cùng thang đo cho ngưỡng, trung bình và độ lệch chuẩn. Nếu đổi sang lợi suất thập phân, hãy đổi cả ba.
- Mật độ là chiều cao của đường cong. Với mô hình liên tục, xác suất của một khoảng là diện tích dưới đường cong trên khoảng đó.
- Phân vị phụ thuộc vào giả định mô hình. Lỗ thực tế có thể cực đoan hơn dự báo theo phân phối chuẩn.`,
  ],
  [
    "1. Keep the mean at 2 and standard deviation at 4. Change the target probability to 0.10.\n2. Predict whether the cutoff rises or falls compared with the 5% cutoff. Run the code and report the new cutoff to two decimal places.\n3. Confirm the probability with `pnorm()` using the unrounded result.",
    "1. Giữ trung bình 2 và độ lệch chuẩn 4. Đổi xác suất mục tiêu thành 0,10.\n2. Dự đoán ngưỡng tăng hay giảm so với ngưỡng 5%. Chạy mã và ghi ngưỡng mới với hai chữ số thập phân.\n3. Xác nhận xác suất bằng `pnorm()` với ngưỡng chưa làm tròn.",
  ],
  [
    "A colleague instead asks for the probability of a weekly return at or below 0%. Keep the original model. Which function takes 0 as the input threshold? Report the probability and what it means.",
    "Đồng nghiệp muốn biết xác suất lợi suất tuần bằng hoặc thấp hơn 0%. Giữ mô hình ban đầu. Hàm nào nhận 0 làm ngưỡng? Ghi xác suất và giải thích ý nghĩa.",
  ],
  [
    "### Check the direction\n\nThe 10% cutoff is about **−3.13%**, higher than the 5% cutoff because it includes more of the left tail. Feeding the unrounded cutoff into pnorm returns 0.10. For the fixed 0% threshold, pnorm with q = 0, mean = 2 and sd = 4 gives about **0.3085**, or **30.85%** at or below zero under the model.",
    "### Kiểm tra chiều thay đổi\n\nNgưỡng 10% xấp xỉ **−3,13%**, cao hơn ngưỡng 5% vì nó bao phủ phần lớn hơn của đuôi trái. Đưa ngưỡng chưa làm tròn vào pnorm cho 0,10. Với ngưỡng cố định 0%, pnorm dùng q = 0, mean = 2 và sd = 4 cho khoảng **0,3085**, tức **30,85%** bằng hoặc thấp hơn 0 theo mô hình.",
  ],
  {
    prompt: [
      "You know the mean and standard deviation of a normal model. You want the return threshold with exactly 5% of model outcomes at or below it.\n\nWhich function gives that threshold?",
      "Bạn biết trung bình và độ lệch chuẩn của mô hình chuẩn. Bạn cần ngưỡng lợi suất sao cho đúng 5% kết quả của mô hình bằng hoặc thấp hơn ngưỡng.\n\nHàm nào trả về ngưỡng đó?",
    ],
    options: [
      ["pnorm()", "pnorm()"],
      ["dnorm()", "dnorm()"],
      ["qnorm()", "qnorm()"],
    ],
    correct: 2,
    explanation: [
      "You started with a cumulative probability and solved for its threshold, which is what qnorm() does.",
      "Bạn bắt đầu với xác suất tích lũy và tìm ngưỡng tương ứng, đúng chức năng của qnorm().",
    ],
  },
);

const plotCode = rExample(
  'days <- as.Date(c("2026-03-11", "2026-03-09", "2026-03-10"))\nvalues <- c(112, 90, NA)\nrows <- order(days)\ndays <- days[rows]\nvalues <- values[rows]\n\nprint(sum(!is.na(values)))\nprint(mean(values, na.rm = TRUE))\nplot(days, values, type = "b", xlab = "Date", ylab = "Volume (shares)")',
  "[1] 2\n[1] 101",
);
const firstPlots = foundationReading(
  18,
  [
    `You receive a short extract of daily trading volumes. The rows arrived out of order, and one day has no recorded volume. A quick chart can help you spot the gap, but only if you put the dates in order and preserve the missing observation. First count how many days you can summarize, then show which days those are.

## Keep each date paired with its value

In R, \`as.Date()\` converts date text into dates, while \`order(days)\` returns the positions that put them in chronological order. Apply those positions to both dates and volumes. If you sort only the dates, the volumes become attached to the wrong dates. Use \`is.na()\` to find missing entries, and use \`summary(values)\` for a quick look at the spread and the number missing.

## Worked example

| Date in time order | Volume (shares) |
| --- | ---: |
| March 9 | 90 |
| March 10 | Missing |
| March 11 | 112 |

> **Observed-day mean**
>
> (90 + 112) ÷ 2 = **101 shares per observed day**

${plotCode}

\`!is.na(values)\` is true for each available observation, and \`sum()\` counts those true values. \`mean(..., na.rm = TRUE)\` averages those same two observations. In the plot, \`type = "b"\` asks for points and connecting lines. With the middle observation missing, the two visible dots are separate. Each dot represents the recorded share volume on one date.

![Volume points at 90 shares on March 9 and 112 shares on March 11, with a gap on March 10.](/course-materials/code-output/r-foundations-missing-volume.png)

## Notes

- Put a missing date on the axis with an NA value if the day should be in scope and the source omitted the row.
- Treat a confirmed zero as an observation. Replacing a missing entry with zero changes the mean and draws a dip that the source does not support.
- Report how many dates are observed and what the vertical axis measures.`,
    `Bạn nhận được một bảng ngắn về khối lượng giao dịch theo ngày. Các dòng không theo thứ tự thời gian và một ngày thiếu số liệu. Biểu đồ giúp thấy khoảng trống nếu bạn sắp đúng ngày và giữ nguyên quan sát thiếu. Trước hết, đếm số ngày có thể dùng để tóm tắt, sau đó chỉ rõ đó là những ngày nào.

## Giữ mỗi ngày đi cùng giá trị tương ứng

Trong R, \`as.Date()\` đổi chuỗi ngày thành kiểu ngày, còn \`order(days)\` trả về các vị trí theo thứ tự thời gian. Dùng cùng các vị trí để sắp ngày và khối lượng. Nếu chỉ sắp ngày, khối lượng sẽ bị ghép sai ngày. Dùng \`is.na()\` để tìm ô thiếu và \`summary(values)\` để xem nhanh độ phân tán và số giá trị thiếu.

## Ví dụ có lời giải

| Ngày theo thứ tự | Khối lượng (cổ phiếu) |
| --- | ---: |
| 9 tháng 3 | 90 |
| 10 tháng 3 | Thiếu |
| 11 tháng 3 | 112 |

> **Trung bình trên ngày quan sát được**
>
> (90 + 112) ÷ 2 = **101 cổ phiếu mỗi ngày có quan sát**

${plotCode}

\`!is.na(values)\` đúng với từng quan sát có dữ liệu và \`sum()\` đếm các giá trị đúng đó. \`mean(..., na.rm = TRUE)\` tính trung bình của đúng hai quan sát này. Khi vẽ, \`type = "b"\` yêu cầu cả điểm và đường nối. Vì thiếu quan sát ở giữa, hai điểm hiện riêng rẽ. Mỗi điểm biểu diễn khối lượng cổ phiếu ghi nhận trong một ngày.

![Hai điểm ở mức 90 cổ phiếu ngày 9 tháng 3 và 112 cổ phiếu ngày 11 tháng 3, cách nhau bởi ngày 10 tháng 3 bị thiếu.](/course-materials/code-output/r-foundations-missing-volume-vi.png)

## Ghi chú

- Nếu một ngày thuộc phạm vi nhưng tệp không có dòng tương ứng, hãy đưa ngày đó lên trục với giá trị NA.
- Coi số 0 đã xác nhận là một quan sát. Thay giá trị thiếu bằng 0 sẽ đổi trung bình và tạo một điểm giảm mà nguồn không xác nhận.
- Ghi số ngày có quan sát và đại lượng trên trục tung.`,
  ],
  [
    "1. Replace the raw volume values with `c(120, 75, NA)`. Keep the original date order and rerun the script.\n2. List each date with its matching volume after sorting. Record how many days are observed and calculate their average by hand.\n3. Describe what appears in the plot at the middle date and compare the printed mean with your calculation.",
    "1. Thay khối lượng gốc bằng `c(120, 75, NA)`. Giữ thứ tự ngày gốc và chạy lại mã.\n2. Liệt kê từng ngày và khối lượng tương ứng sau khi sắp. Ghi số ngày có quan sát và tính trung bình bằng tay.\n3. Mô tả biểu đồ ở ngày giữa và đối chiếu kết quả in với phép tính tay.",
  ],
  [
    "The source confirms that no shares traded on March 10. Replace only the missing value with 0. Recompute the mean, then explain what the new dot and line segments represent.",
    "Nguồn xác nhận không có cổ phiếu nào giao dịch ngày 10 tháng 3. Chỉ thay giá trị thiếu bằng 0. Tính lại trung bình và giải thích ý nghĩa điểm mới cùng các đoạn nối.",
  ],
  [
    "### Reconcile the table, summary, and plot\n\nThe sorted values are 75, missing, and 120. The average over the two observed days is **97.5**. The chart has a gap at the middle date. With the confirmed zero, all three days are observed and the mean is **65 shares per day**. The lines now connect the two positive recorded values to an observed zero. If your first mean was already 65, look for a zero you added before the source confirmed it.",
    "### Đối chiếu bảng, thống kê và biểu đồ\n\nSau khi sắp, giá trị lần lượt là 75, thiếu và 120. Trung bình trên hai ngày có quan sát là **97,5**. Biểu đồ có khoảng trống ở ngày giữa. Khi xác nhận số 0, cả ba ngày đều có quan sát và trung bình là **65 cổ phiếu mỗi ngày**. Đường nối hai giá trị dương qua số 0 đã quan sát. Nếu trung bình ngay từ đầu đã là 65, hãy kiểm xem bạn có điền 0 trước khi nguồn xác nhận không.",
  ],
  {
    prompt: [
      "You have trading volumes of 90 and 112 shares for Monday and Wednesday. Tuesday's volume is unknown.\n\nHow should Tuesday appear in a chart of this three-day period?",
      "Bạn có khối lượng 90 và 112 cổ phiếu vào thứ Hai và thứ Tư. Khối lượng thứ Ba chưa biết.\n\nNên thể hiện thứ Ba thế nào trên biểu đồ ba ngày?",
    ],
    options: [
      ["A dot at zero shares", "Một điểm ở mức 0 cổ phiếu"],
      [
        "A date with no dot and a break in the line",
        "Một ngày không có điểm và đường nối bị ngắt",
      ],
      [
        "A dot halfway between the two observations",
        "Một điểm nằm giữa hai giá trị đã quan sát",
      ],
    ],
    correct: 1,
    explanation: [
      "You kept the missing day in view and avoided inventing a volume for it.",
      "Bạn giữ ngày thiếu trên trục mà không tự đặt ra khối lượng cho ngày đó.",
    ],
  },
);

export const rFoundationsData = {
  "import-concept": importing,
  "probability-concept": probability,
  "first-plots-concept": firstPlots,
};
