import { p } from "./module-kit";

type Plan = readonly [suffix: string, inputs: string, solution: string, output: string, note: readonly [string, string]];
export const rAuditPractice: readonly Plan[] = [
  ["r-basics-objects", "opening <- 150\nrate_percent <- 8\nfee <- 5", `interest <- opening * rate_percent / 100
closing <- opening + interest - fee
answer <- closing - opening
cat(answer, "\\n")`, "7", p("Convert the rate only once. Print net change, not the closing balance.", "Chỉ đổi lãi suất một lần. In mức tăng ròng, không in số dư cuối kỳ.")],
  ["r-basics-import", `raw <- "account_id,balance\\n0012,104\\n0045,0\\n0007,250\\n0030,NA"`, `ledger <- read.csv(text = raw, colClasses = c(account_id="character", balance="numeric"), na.strings="NA")
cat(sum(is.na(ledger$balance)), sum(ledger$balance, na.rm=TRUE), "\\n")`, "1 354", p("Keep the identifier as text. One balance is missing; the confirmed zero is observed and adds nothing.", "Giữ mã dưới dạng ký tự. Có một số dư thiếu; số 0 đã xác nhận vẫn là dữ liệu nhưng không làm tăng tổng.")],
  ["r-basics-probability", "average <- 2\nspread <- 4\ntarget <- 1", `answer <- pnorm(target, mean=average, sd=spread)
cat(round(answer,4), "\\n")`, "0.4013", p("All three inputs use the percent scale. Keep the output as a probability between zero and one.", "Ba đầu vào cùng trên thang phần trăm. Giữ kết quả là xác suất từ 0 đến 1.")],
  ["r-basics-uel-finance-r-r-basics", "opening <- 100\nrate_percent <- 6\nfees <- c(9,2)", `closing <- opening * (1 + rate_percent / 100) - fees
cat(closing[1], closing[2], closing[2]-closing[1], "\\n")`, "97 104 7", p("Subtract both fees from the same gross balance. The last number is second minus first.", "Trừ hai mức phí khỏi cùng số dư trước phí. Số cuối là kết quả thứ hai trừ thứ nhất.")],
  ["r-basics-first-plots", `dates <- as.Date(c("2026-03-11","2026-03-09","2026-03-10"))
deposits <- c(120,75,0)`, `index <- order(dates)
plot(dates[index], deposits[index], type="b", xlab="Date", ylab="Deposits (thousand VND)")
cat(sum(!is.na(deposits)), sum(deposits, na.rm=TRUE), "\\n")`, "3 195", p("Reorder amounts with their dates. The revised total is 195 and the mean is 65 across three observed days.", "Sắp số tiền đi cùng ngày. Tổng mới là 195, trung bình là 65 trên ba ngày có dữ liệu.")],
  ["r-structures-containers", `prices <- cbind("0007"=c(NA,98,NA,100),"0012"=c(78,79,80,NA))`, `answer <- colSums(is.na(prices))
cat(unname(answer), "\\n")`, "2 1", p("Count missing closes by column in the printed instrument order. The matrix here is the editor case, not the other CSV example.", "Đếm giá đóng cửa thiếu theo từng cột, giữ thứ tự mã. Ma trận này dùng dữ liệu của trình soạn mã, khác ví dụ CSV.")],
  ["r-structures-different-types", `positions <- data.frame(id=c("0007","0012","0045","0099"),shares=c(10,15,8,9))
lookup <- data.frame(id=c("0007","0012"),sleeve=c("Equity","Income"))`, `stopifnot(anyDuplicated(lookup$id) == 0)
report <- merge(positions, lookup, by="id", all.x=TRUE)
cat(nrow(report), sum(is.na(report$sleeve)), "\\n")`, "4 2", p("A left join keeps all holdings. Count unknown sleeve assignments; do not drop those IDs.", "Nối trái giữ mọi vị thế. Đếm vị thế chưa xác định nhóm, không bỏ các mã đó.")],
  ["r-structures-returns", "prices <- c(84,NA,NA,87.36)", `last <- length(prices)
unit_returns <- prices[-1] / prices[-last] - 1
answer <- c(100 * (prices[last] / prices[1] - 1), sum(is.na(unit_returns)))
cat(round(answer,4), "\\n")`, "4 3", p("The endpoint return is 4%. Every one-step pair touches at least one missing price, so all three daily returns are unknown.", "Lợi suất hai đầu mút là 4%. Cả ba cặp phiên liền nhau đều có giá thiếu nên không tính được lợi suất ngày nào.")],
  ["r-structures-uel-finance-r-r-structures", "move_pct <- c(-12,12,1)", `compound <- 100 * (prod(1 + move_pct/100) - 1)
answer <- compound - sum(move_pct)
cat(round(answer,4), "\\n")`, "-1.4544", p("The two results are −0.4544% and +1%; the subtraction is in percentage points, not percent of the arithmetic sum.", "Hai kết quả là −0,4544% và +1%. Hiệu tính bằng điểm phần trăm, không phải tỷ lệ phần trăm của tổng số học.")],
  ["r-structures-simulation", "start <- 100\nshocks <- cbind(c(-2,3,0),c(-3,0,2),c(0,-3,0),c(2,2,2))", `terminal <- start * apply(1 + shocks/100, 2, prod)
answer <- c(terminal, mean(terminal < start))
cat(round(answer,4), "\\n")`, "100.94 98.94 97 106.1208 0.5", p("Each path is one column. Count only terminal values strictly below starting wealth; this is a synthetic exercise, not a risk estimate.", "Mỗi cột là một đường. Chỉ tính giá trị cuối thấp hơn vốn đầu; đây là bài mô phỏng, không phải ước lượng rủi ro thực tế.")],
];

export const rAuditFile = (suffix: string, lang: 0 | 1, solution = false) =>
  `/course-materials/practice/r-finance/audit-${suffix}${solution ? "-solution" : ""}-${lang ? "vi" : "en"}.r`;
