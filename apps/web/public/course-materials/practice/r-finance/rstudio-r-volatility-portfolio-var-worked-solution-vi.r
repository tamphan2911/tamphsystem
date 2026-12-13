# Cô lập ảnh hưởng phụ thuộc khi lợi suất riêng không đổi

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Lập lỗ có trọng số rồi lấy phân vị thực nghiệm kiểu 1. Đối chiếu độ lệch chuẩn bằng căn của w² Var(A) + (1−w)² Var(B) + 2w(1−w) Cov(A,B).
# 2. Tính VaR riêng có trọng số chỉ để đối chiếu.
# 3. Đảo thứ tự B như kịch bản phản thực. Histogram B không đổi, nhưng mất ghép cùng ngày. Không dùng ghép đảo làm dự báo lịch sử.

d <- read.csv("riverbank-volatility.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

weight_a <- 0.5
p <- 0.95
reverse <- TRUE

a <- d$shock_pct
b <- if (reverse) rev(d$second_pct) else d$second_pct
v <- c(weight_a, 1 - weight_a)
returns <- cbind(a, b)
port <- drop(returns %*% v)
q <- function(x) as.numeric(quantile(-x, p, type = 1))
show("A-B correlation", cor(a, b))
show("Direct / covariance portfolio SD (pp)", c(sd(port), sqrt(drop(t(v) %*% cov(returns) %*% v))))
show("Portfolio VaR / weighted marginal VaR (%)", c(q(port), sum(v * c(q(a), q(b)))))

# VaR riêng có trọng số giữ nguyên, nhưng hiệp phương sai và có thể đuôi lỗ tổng thay đổi. Đảo ngày không phải kiểm định thực thi được.
