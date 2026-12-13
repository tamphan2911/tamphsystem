# Tái lập định giá quyền chọn trong sổ tay R cục bộ

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Đặt hạt giống, lấy nhiễu chuẩn độc lập và mô phỏng giá cuối. Không lấy trung bình giá cuối trước khi áp dòng tiền phi tuyến.
# 2. Chiết khấu từng dòng tiền rồi lấy trung bình. Sai số chuẩn Monte Carlo là độ lệch chuẩn mẫu của dòng tiền chiết khấu chia √số mẫu.
# 3. So với công thức đóng cùng đầu vào. Khoảng mô phỏng 95% gần đúng là ước lượng ±1,96 SE; nó phản ánh nhiễu tính toán, không phản ánh sai mô hình hay sai hiệu chỉnh.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D03"
paths <- 12000
seed <- 21

z <- d[d$case_id == case_id, ]
stopifnot(nrow(z) == 1)
S <- z$spot
K <- z$strike
r <- z$rate_pct / 100
sigma <- z$vol_pct / 100
T <- z$tenor_years
stopifnot(S > 0, K > 0, sigma > 0, T > 0)
call <- function(s, v) {
  d1 <- (log(s / K) + (r + v^2 / 2) * T) / (v * sqrt(T))
  d2 <- d1 - v * sqrt(T)
  s * pnorm(d1) - K * exp(-r * T) * pnorm(d2)
}
stopifnot(paths >= 2)
RNGkind("Mersenne-Twister", "Inversion")
set.seed(seed)
ST <- S * exp((r - sigma^2 / 2) * T + sigma * sqrt(T) * rnorm(paths))
discounted <- exp(-r * T) * pmax(ST - K, 0)
est <- mean(discounted)
se <- sd(discounted) / sqrt(paths)
exact <- call(S, sigma)
show("MC price / closed form / SE", c(est, exact, se))
show("Price minus closed form", est - exact)
show("Approx. simulation interval", est + c(-1, 1) * 1.96 * se)

# Gấp bốn số mẫu thì SE xấp xỉ một nửa, không đúng tuyệt đối. Giữ so sánh công thức đóng và không làm tròn dòng tiền trước trung bình.
