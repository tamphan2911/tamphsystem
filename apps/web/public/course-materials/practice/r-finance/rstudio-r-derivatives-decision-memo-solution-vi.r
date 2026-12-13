# Giải thích khác biệt giữa định giá và tiền thanh toán

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Đổi r và σ từ phần trăm năm sang thập phân, giữ T theo năm. Tính d1, d2 từ log(S/K), rồi dùng hàm tích lũy chuẩn.
# 2. Dùng ngang bằng quyền bán–mua châu Âu P = C − S + Kexp(−rT) khi không cổ tức. Đối chiếu C−P với S−giá trị hiện tại của giá thực hiện.
# 3. Xấp xỉ delta, gamma quyền mua bằng thay đổi giá cơ sở đối xứng. Ước vega trên +1 điểm phần trăm biến động bằng hai bước ±0,005 theo thập phân, tổng khoảng một điểm.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D07"
step <- 0.2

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
stopifnot(S > step, sigma > .005)
C <- call(S, sigma)
P <- C - S + K * exp(-r * T)
above <- call(S + step, sigma)
below <- call(S - step, sigma)
show("Call / put per unit", c(C, P))
show("Parity C minus P / spot minus discounted strike", c(C - P, S - K * exp(-r * T)))
show("Delta / gamma / vega per volatility point",
     c((above - below) / (2 * step), (above - 2 * C + below) / step^2,
       call(S, sigma + .005) - call(S, sigma - .005)))

# Không số định giá nào thay tiền tương lai hay lợi nhuận quyền đáo hạn. Nêu không cổ tức, thực hiện châu Âu, đầu vào và bất định.
