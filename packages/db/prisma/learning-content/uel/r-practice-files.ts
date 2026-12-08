import { rExample } from "./r-foundations-format";
import { bilingual } from "../economics-sessions";
import type { Text } from "./types";

export const rPracticePath = "/course-materials/practice/r-finance/";
export const rPracticeFiles = {
  balancesSample: "balances-example.csv",
  balances: "balances-report.csv",
  balanceIds: "balances-id-check.csv",
  balanceTypes: "balances-types-check.csv",
  balancesRevised: "balances-revised.csv",
  excel: "expenses.xlsx",
  tsv: "expenses.tsv",
  notes: "expense-notes.txt",
  deposits: "daily-deposits.csv",
  depositsRevised: "daily-deposits-revised.csv",
  prices: "portfolio-prices.csv",
  positions: "positions.csv",
  sleeves: "sleeves.csv",
} as const;

type File = keyof typeof rPracticeFiles;
const filename = (file: File) => rPracticeFiles[file];
const download = (file: File) =>
  `[${filename(file)}](${rPracticePath}${filename(file)})`;
const folder: Text = [
  "Save the downloads unchanged in your R working folder (`getwd()` shows the path). Alternatively, open that folder as an RStudio project or replace each filename with its full path. Run the complete snippet in desktop R from a fresh session. The browser editor still uses the data already in the page.",
  "Lưu nguyên các tệp vào thư mục làm việc của R (chạy `getwd()` để xem đường dẫn). Bạn cũng có thể mở thư mục đó dưới dạng dự án RStudio hoặc thay tên tệp bằng đường dẫn đầy đủ. Chạy toàn bộ đoạn mã trong phiên R mới trên máy. Trình soạn mã trên web vẫn dùng dữ liệu có sẵn trong bài.",
];

function practice(
  files: readonly File[],
  task: Text,
  sample: { code: string; output: string },
  variant?: Text,
): Text {
  const list = files.map(download).join(", ");
  const example = rExample(sample.code, sample.output);
  return bilingual((lang) =>
    [
      lang
        ? "## Thực hành bằng tệp trên máy"
        : "## Practice with files in desktop R",
      `**${lang ? "Tải dữ liệu thực hành (giả lập)" : "Download the practice data (synthetic)"}:** ${list}.`,
      task[lang],
      folder[lang],
      example,
      variant?.[lang],
    ]
      .filter(Boolean)
      .join("\n\n"),
  );
}

function balanceSample(file: File, output: string) {
  return {
    code: `ledger <- read.csv(
  "${filename(file)}",
  colClasses = c(account_id = "character", balance = "numeric"),
  na.strings = "NA"
)
cat(ledger$account_id[1], sum(is.na(ledger$balance)),
    sum(ledger$balance, na.rm = TRUE), sep = " ")
cat("\\n")`,
    output,
  };
}

const balanceTask: Text = [
  "The comma-separated values (CSV) file has one row per account. `account_id` is a text label even when it contains only digits. `balance` is numeric in thousand VND; `NA` means unreported, while 0 is a known balance. The code prints the first ID, number of missing balances, and observed total in that order.",
  "Tệp phân cách bằng dấu phẩy (CSV) có mỗi tài khoản một dòng. `account_id` là mã kiểu ký tự dù chỉ gồm chữ số. `balance` là số dư tính bằng nghìn đồng; `NA` nghĩa là chưa báo cáo, còn 0 là số dư đã biết. Mã lần lượt in mã đầu tiên, số tài khoản thiếu số dư và tổng các số dư đã biết.",
];

const depositsCode = `daily <- read.csv("daily-deposits.csv",
  colClasses = c(date = "character", deposits = "numeric"),
  na.strings = "NA")
daily$date <- as.Date(daily$date, format = "%Y-%m-%d")
daily <- daily[order(daily$date), ]
plot(daily$date, daily$deposits, type = "b",
     xlab = "Date", ylab = "Deposits (thousand VND)")`;

const pricesCode = `feed <- read.csv("portfolio-prices.csv", check.names = FALSE,
  colClasses = c("character", "numeric", "numeric"),
  na.strings = "NA")
feed$date <- as.Date(feed$date, format = "%Y-%m-%d")
feed <- feed[order(feed$date), ]
prices <- as.matrix(feed[c("0007", "0012")])
rownames(prices) <- as.character(feed$date)`;

const previousPrices = `prior <- prices[-nrow(prices), , drop = FALSE]
later <- prices[-1, , drop = FALSE]
daily_pct <- 100 * (later / prior - 1)`;

export const rFileExamples = {
  smallBalances: balanceSample("balancesSample", "0012 1 104"),
  balances: balanceSample("balances", "0012 1 354"),
  fileFormats: {
    code: `# If needed once, run install.packages("readxl") separately.
xlsx <- readxl::read_excel("expenses.xlsx", sheet = "Costs",
                           col_types = c("text", "numeric"))
tsv <- read.delim("expenses.tsv", colClasses = c("character", "numeric"))
notes <- readLines("expense-notes.txt", encoding = "UTF-8")
stopifnot(identical(xlsx$code, tsv$code),
          identical(xlsx$amount, tsv$amount))
cat(xlsx$code, sep = " ")
cat("\\n")
cat(nrow(tsv), sum(tsv$amount), sep = " ")
cat("\\n", notes[1], "\\n", sep = "")`,
    output: "001 002\n2 43\nLunch receipt",
  },
  deposits: {
    code: `${depositsCode}
cat(sum(!is.na(daily$deposits)), mean(daily$deposits, na.rm = TRUE), sep = " ")
cat("\\n")`,
    output: "2 101",
  },
  prices: {
    code: `${pricesCode}
cat(dim(prices), sep = " ")
cat("\\n")
cat(colSums(is.na(prices)), sep = " ")
cat("\\n")`,
    output: "4 2\n0 1",
  },
  joins: {
    code: `positions <- read.csv("positions.csv",
  colClasses = c(id = "character", shares = "numeric"))
sleeves <- read.csv("sleeves.csv", colClasses = "character")
stopifnot(anyDuplicated(sleeves$id) == 0L)
report <- merge(positions, sleeves, by = "id", all.x = TRUE)
cat(nrow(report), sum(is.na(report$sleeve)), sep = " ")
cat("\\n")
cat(report$id[is.na(report$sleeve)], "\\n", sep = "")`,
    output: "3 1\n0045",
  },
  returns: {
    code: `${pricesCode}
${previousPrices}
cat(round(daily_pct[, "0007"], 4), sep = " ")
cat("\\n")
cat(round(daily_pct[, "0012"], 4), sep = " ")
cat("\\n")`,
    output: "5 -4 2\n1 NA NA",
  },
  logReturns: {
    code: `${pricesCode}
px <- prices[, "0007"]
stopifnot(all(is.finite(px)), all(px > 0))
log_moves <- diff(log(px))
cat(round(log_moves, 6), sep = " ")
cat("\\n")
cat(round(100 * expm1(sum(log_moves)), 4), "\\n", sep = "")`,
    output: "0.04879 -0.040822 0.019803\n2.816",
  },
  returnReport: {
    code: `${pricesCode}
${previousPrices}
start <- prices[1, ]
end <- prices[nrow(prices), ]
stopifnot(all(is.finite(start)), all(start > 0), all(is.finite(end)))
cat(round(100 * (end / start - 1), 4), sep = " ")
cat("\\n")
cat(colSums(!is.na(daily_pct)), sep = " ")
cat("\\n")`,
    output: "2.816 3.02\n3 1",
  },
};

const pricesTask: Text = [
  "The CSV has one row per scheduled session. `date` uses YYYY-MM-DD; columns `0007` and `0012` are comparable prices in thousand VND per unit. `check.names = FALSE` retains numeric-looking column labels, and `NA` marks the missing quote on March 11 for 0012.",
  "Tệp CSV có một dòng mỗi phiên dự kiến. `date` theo định dạng năm-tháng-ngày; hai cột `0007` và `0012` là giá có thể so sánh, tính bằng nghìn đồng mỗi đơn vị. `check.names = FALSE` giữ nguyên nhãn cột trông giống số; `NA` là giá thiếu của mã 0012 vào 11/03.",
];
const importJoinTask: Text = [
  "The position file lists an ID and a share count. The lookup file lists one sleeve per known ID. Keep IDs as text and require unique lookup keys before a left join. The console verifies three rows, one unmatched sleeve, and the missing classification's ID.",
  "Bảng vị thế ghi mã và số lượng; bảng tra cứu gắn tối đa một nhóm cho mỗi mã đã biết. Giữ mã dạng ký tự và kiểm tra khóa tra cứu duy nhất trước khi nối trái. Kết quả có ba dòng, một nhóm chưa khớp, và mã của vị thế đó.",
];

export const rOfflinePractice = {
  importConcept: practice(
    ["balancesSample", "balanceIds"],
    balanceTask,
    rFileExamples.smallBalances,
    [
      "Next, change the filename to `balances-id-check.csv` and inspect whether the first printed identifier still has four characters.",
      "Sau đó đổi tên tệp thành `balances-id-check.csv` và kiểm tra mã đầu tiên được in có còn đủ bốn ký tự không.",
    ],
  ),
  importWorked: practice(
    ["balances", "balanceTypes"],
    balanceTask,
    rFileExamples.balances,
    [
      "Repeat with `balances-types-check.csv`. Use `str(ledger)` to verify that IDs stay character and amounts stay numeric. The files do not change the quick check in the browser.",
      "Đọc lại với `balances-types-check.csv`. Dùng `str(ledger)` để xác nhận mã là ký tự và số dư là số. Hai tệp không thay đổi bài kiểm tra trên web.",
    ],
  ),
  importPractice: practice(
    ["balances", "balancesRevised"],
    balanceTask,
    rFileExamples.balances,
    [
      "Switch to `balances-revised.csv`. Report how many accounts are present, how many still lack a balance, and whether a new row with zero adds any money to the observed total.",
      "Đổi sang `balances-revised.csv`. Báo số tài khoản trong tệp, số tài khoản vẫn thiếu số dư và cho biết dòng có số 0 làm tổng số tiền quan sát đổi hay không.",
    ],
  ),
  memo: practice(
    ["balances", "deposits"],
    balanceTask,
    rFileExamples.balances,
    [
      "The daily file is for the chart appendix. It has columns `date` (YYYY-MM-DD) and `deposits` (thousand VND); keep its missing amount and sort whole rows before plotting. Follow the appendix script in this session.",
      "Tệp theo ngày dùng cho phụ lục biểu đồ, gồm `date` (năm-tháng-ngày) và `deposits` (nghìn đồng). Giữ ngày thiếu số tiền và xếp theo cả dòng trước khi vẽ. Dùng đoạn mã phụ lục trong chính buổi này.",
    ],
  ),
  fileFormats: practice(
    ["excel", "tsv", "notes"],
    [
      'Use the supplied workbook instead of creating one. The workbook\'s `Costs` sheet and the tab-separated values (TSV) file both contain text codes 001 and 002 with amounts 18 and 25 thousand VND. The text file contains one note per line, with no header. Desktop R needs `readxl` for the workbook; if missing, run `install.packages("readxl")` once before the snippet.',
      'Dùng sổ tính đã cung cấp, không cần tự tạo. Trang `Costs` và tệp phân cách bằng tab (TSV) đều có hai mã kiểu ký tự 001, 002 và số tiền 18, 25 nghìn đồng. Tệp văn bản có một ghi chú mỗi dòng và không có tiêu đề cột. Muốn đọc Excel trên máy, cài `readxl` một lần bằng `install.packages("readxl")` nếu chưa có.',
    ],
    rFileExamples.fileFormats,
    [
      "Add a third row to a copy of the TSV file and rerun the TSV import by itself. Predict `nrow(tsv)` and the new total. The parity check in the full example is only for the original matching files.",
      "Thêm dòng thứ ba vào bản sao của tệp TSV, rồi chỉ chạy lại phần đọc tệp TSV. Dự đoán `nrow(tsv)` và tổng mới. Lệnh kiểm tra hai bảng trùng nhau chỉ áp dụng cho hai tệp mẫu ban đầu.",
    ],
  ),
  deposits: practice(
    ["deposits", "depositsRevised"],
    [
      "The CSV stores one date and deposit amount per row. Dates in the first file arrive out of order (March 11, 9, 10); amounts are 112, 90, and unknown. Sort rows by date, rather than sorting dates and amounts independently. The first plot should have a gap at March 10.",
      "Tệp CSV có một ngày và một số tiền gửi trên mỗi dòng. Tệp đầu chưa theo thứ tự (11, 09, 10/03), với số tiền 112, 90 và chưa có dữ liệu. Sắp theo cả dòng thay vì sắp từng cột riêng. Biểu đồ đầu phải có khoảng trống ngày 10/03.",
    ],
    rFileExamples.deposits,
    [
      "Run the same code on `daily-deposits-revised.csv`. March 10 is confirmed at zero, and the other two amounts are corrected to 120 and 75. Compare the observed-day count and mean. The change in the total comes from the corrected amounts, not from adding a zero.",
      "Chạy lại với `daily-deposits-revised.csv`. Ngày 10/03 được xác nhận bằng 0, còn hai số tiền kia được sửa thành 120 và 75. So số ngày có dữ liệu và trung bình. Tổng thay đổi do hai số tiền được sửa, không phải vì cộng thêm số 0.",
    ],
  ),
  prices: practice(["prices"], pricesTask, rFileExamples.prices),
  joins: practice(
    ["positions", "sleeves"],
    importJoinTask,
    rFileExamples.joins,
  ),
  returns: practice(["prices"], pricesTask, rFileExamples.returns, [
    "The printed rows list one-session returns ending March 10, 11, and 12. Compare these to the holding-period endpoint return `100 * (prices[4, ] / prices[1, ] - 1)`. A missing interior price stops the daily calculations that touch it, but need not invalidate an endpoint comparison.",
    "Hai dòng in lần lượt là lợi suất một phiên, kết thúc ngày 10, 11 và 12/03. So với lợi suất cả kỳ `100 * (prices[4, ] / prices[1, ] - 1)`. Một giá giữa kỳ bị thiếu làm mất lợi suất ngày cần đến giá đó, nhưng không nhất thiết cản phép tính từ hai đầu mút.",
  ]),
  logReturns: practice(["prices"], pricesTask, rFileExamples.logReturns, [
    "This example deliberately selects only the complete, positive series for 0007. The first line shows three log returns as decimals. The second turns their sum into a simple return in percent. Verify it independently from the first and last price.",
    "Ví dụ chỉ chọn riêng chuỗi đủ dữ liệu và có giá dương của mã 0007. Dòng đầu in ba lợi suất log dạng thập phân. Dòng hai đổi tổng của chúng thành lợi suất đơn theo phần trăm. Đối chiếu độc lập bằng giá đầu và giá cuối.",
  ]),
  returnReport: practice(["prices"], pricesTask, rFileExamples.returnReport, [
    "The first line has endpoint returns in percent, and the second has counts of valid one-session returns, both in instrument order. Explain why 0012 has an endpoint return but only one observed daily return.",
    "Dòng đầu là lợi suất cả kỳ dạng phần trăm, dòng hai là số lợi suất một phiên hợp lệ, đều theo thứ tự mã. Giải thích vì sao mã 0012 có lợi suất cả kỳ nhưng chỉ có một lợi suất ngày quan sát được.",
  ]),
  memoJoins: practice(
    ["positions", "sleeves"],
    importJoinTask,
    rFileExamples.joins,
    [
      "If you add a sleeve breakdown to the memo, use this table to retain unclassified positions, and keep the return calculation separate.",
      "Nếu báo cáo thêm kết quả theo nhóm, dùng bảng này để giữ vị thế chưa phân nhóm và tính lợi suất riêng.",
    ],
  ),
};
