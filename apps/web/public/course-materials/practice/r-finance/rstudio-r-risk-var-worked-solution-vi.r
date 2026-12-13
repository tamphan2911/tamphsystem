# So VaR chuẩn và thực nghiệm dưới căng thẳng

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Sắp N quan sát lỗ. Với 0 < p < 1, nghịch đảo phân phối thực nghiệm chọn hạng làm tròn lên p × N theo kiểu 1 của R.
# 2. So với phân vị mô hình chuẩn, mean(L) + qnorm(p) × sd(L). Số sau là ước lượng theo giả định phân phối, không phải một thống kê thứ tự thực nghiệm khác.
# 3. Chỉ đổi ngưỡng phần trăm sang tiền khi cố định giá trị vị thế. Vị thế 20 tỷ đồng, 2% tương ứng 0,4 tỷ đồng.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 73
to <- 144
p <- 0.95
field <- "stress_pct"

loss <- -d[[field]][seq.int(from, to)]
n <- length(loss)
v <- as.numeric(quantile(loss, p, type = 1))
normal <- mean(loss) + qnorm(p) * sd(loss)
show("Observations / quantile rank", c(n, ceiling(p * n)))
show("Historical / normal / maximum loss (%)", c(v, normal, max(loss)))
show("Strictly above historical VaR", sum(loss > v))

# Kịch bản làm lỗ không giảm ở bất cứ ngày nào. VaR thực nghiệm không thể giảm; VaR chuẩn có thể đáp ứng khác vì dùng trung bình và độ lệch chuẩn thay cho hạng.
