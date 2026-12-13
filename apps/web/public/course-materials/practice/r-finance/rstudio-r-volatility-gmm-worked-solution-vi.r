# Theo vết ước lượng trọng số cố định khi đổi trọng số

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Lập phần dư mô men g(θ) = mean(Z × (y−Xθ)) với hệ số chặn trong X và Z. Có ba mô men cho hai tham số.
# 2. Với ma trận trọng số chéo W cố định, tối thiểu g′Wg bằng phương trình chuẩn tuyến tính. M = Z′X/n cần hạng hai. Trọng số 0 cố ý bỏ công cụ thứ hai khỏi tiêu chí.
# 3. So độ dốc với bình phương tối thiểu (OLS); OLS giảm bình phương sai số kết quả chứ không tối thiểu sai lệch mô men.

d <- read.csv("riverbank-volatility.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

n <- 140
weight_z2 <- 5

z <- d[seq_len(n), ]
X <- cbind(1, z$x)
Z <- cbind(1, z$z1, z$z2)
M <- crossprod(Z, X) / n
W <- diag(c(1, 1, weight_z2))
m <- drop(crossprod(Z, z$y) / n)
stopifnot(qr(M)$rank == 2)
theta <- drop(solve(t(M) %*% W %*% M, t(M) %*% W %*% m))
g <- m - drop(M %*% theta)
show("GMM intercept / slope; OLS slope", c(theta, coef(lm(y ~ x, z))[["x"]]))
show("Residual moments: constant / z1 / z2", g)
show("Weighted criterion", drop(t(g) %*% W %*% g))

# Mô men phần dư z2 bị phạt nặng hơn. Đọc mô men đã in, không xếp hàm mục tiêu thô từ W khác nhau.
