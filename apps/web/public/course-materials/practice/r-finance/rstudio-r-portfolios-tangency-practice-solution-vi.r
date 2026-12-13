# Đo độ nhạy với trung bình ước lượng

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Dùng cùng lưới khả thi, trung bình và hiệp phương sai tháng. Loại biến động gần 0 trước chia. rf theo điểm phần trăm tháng; 0,16 là 0,16%, không phải 16%.
# 2. Tối đa tỷ số trên lưới. Giải riêng hệ tuyến tính không ràng buộc rồi chuẩn hóa nếu tổng dương. So ràng buộc và tỷ số.
# 3. Ước lại cẩn thận khi đổi mẫu. Sai số trung bình nhỏ có thể đổi trọng số tối ưu biểu kiến dù ma trận hiệp phương sai ổn định.

d <- read.csv("riverbank-portfolios.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

rf <- 0.16
cap <- 0.75
end <- 80

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
R <- as.matrix(d[c("a_pct", "b_pct", "c_pct")])
stopifnot(all(is.finite(R)))
W <- as.matrix(expand.grid(A = (0:20) / 20, B = (0:20) / 20))
W <- cbind(W, C = round(1 - rowSums(W), 8))
W <- W[apply(W, 1, function(w) all(w >= 0 & w <= cap + 1e-8)), , drop = FALSE]
stopifnot(nrow(W) > 0)
mu <- colMeans(R[seq_len(end), ])
S <- cov(R[seq_len(end), ])
m <- drop(W %*% mu)
s <- sqrt(rowSums((W %*% S) * W))
stopifnot(all(s > 1e-8))
ratios <- (m - rf) / s
j <- which.max(ratios)
show("Grid weights A / B / C", W[j, ])
show("Grid mean / SD / Sharpe", c(m[j], s[j], ratios[j]))
x <- if (rcond(S) > 1e-8) drop(solve(S, mu - rf)) else rep(NA_real_, 3)
if (all(is.finite(x)) && sum(x) > 1e-8) {
  v <- x / sum(x)
  show("Unrestricted weights A / B / C", v)
  show("Unrestricted weight cap violations", sum(v < 0 | v > cap))
} else show("Unrestricted candidate", "not applicable")

# So trọng số và tỷ số đo được nhưng không dùng hiệp phương sai huấn luyện của cách kia như bằng chứng ngoài mẫu.
