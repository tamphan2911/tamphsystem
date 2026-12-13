# Theo vết kích thước ma trận và đơn vị phương sai

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Căn ba lợi suất theo tháng trước khi lấy trung bình hay hiệp phương sai. Chọn trọng số A và B rồi giao phần còn lại cho C. Kiểm trọng số không bán khống không âm và tổng bằng một.
# 2. Tính ma trận trên kỳ chọn. Tính phương sai theo dạng toàn phương và độc lập bằng `var(R %*% w)`.
# 3. So cách chỉ lấy đường chéo với phương sai tổng; hiệu là đóng góp hiệp phương sai ròng. Lấy căn trước khi báo biến động.

d <- read.csv("riverbank-portfolios.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

a <- 0.35
b <- 0.45
end <- 56

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
R <- as.matrix(d[c("a_pct", "b_pct", "c_pct")])
stopifnot(all(is.finite(R)))
w <- c(a, b, 1 - a - b)
stopifnot(all(w >= -1e-10), abs(sum(w) - 1) < 1e-10)
X <- R[seq_len(end), ]
S <- cov(X)
v <- drop(t(w) %*% S %*% w)
show("Weights A / B / C", w)
show("Matrix / direct / diagonal-only variance", c(v, var(drop(X %*% w)), sum(w^2 * diag(S))))
show("Expected monthly return / SD (pp)", c(sum(colMeans(X) * w), sqrt(v)))

# Hoán đổi trọng số đổi vectơ danh mục nhưng không đổi ma trận đầu vào. Dạng toàn phương vô hướng vẫn ở đơn vị bình phương.
