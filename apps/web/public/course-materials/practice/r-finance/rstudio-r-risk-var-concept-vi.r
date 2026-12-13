# Xây dựng VaR lỗ một ngày

# Giữ nguyên tên tệp CSV trong thư mục làm việc của R (xem bằng getwd()). Chạy tệp khởi đầu một lần rồi chỉ sửa các dòng thiết lập cho đúng với tình huống tự luyện.

# 1. Sắp N quan sát lỗ. Với 0 < p < 1, nghịch đảo phân phối thực nghiệm chọn hạng làm tròn lên p × N theo kiểu 1 của R.
# 2. So với phân vị mô hình chuẩn, mean(L) + qnorm(p) × sd(L). Số sau là ước lượng theo giả định phân phối, không phải một thống kê thứ tự thực nghiệm khác.
# 3. Chỉ đổi ngưỡng phần trăm sang tiền khi cố định giá trị vị thế. Vị thế 20 tỷ đồng, 2% tương ứng 0,4 tỷ đồng.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 1
to <- 100
p <- 0.95
field <- "audit_pct"

loss <- -d[[field]][seq.int(from, to)]
n <- length(loss)
v <- as.numeric(quantile(loss, p, type = 1))
normal <- mean(loss) + qnorm(p) * sd(loss)
show("Observations / quantile rank", c(n, ceiling(p * n)))
show("Historical / normal / maximum loss (%)", c(v, normal, max(loss)))
show("Strictly above historical VaR", sum(loss > v))

hist(loss, breaks = "Sturges", col = "#306582", border = "white",
     xlab = "One-day loss (%)", main = "Historical VaR is a cutoff, not a ceiling")
abline(v = v, col = "#a6462c", lty = 2, lwd = 2)
legend("topleft", "Historical VaR", lty = 2, col = "#a6462c", bty = "n")
