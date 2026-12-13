# So biến động qua hai giai đoạn

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Trong cùng đoạn tính RVₜ = firstₜ² + secondₜ² theo điểm phần trăm bình phương. Lấy căn trung bình RV để có biến động thực hiện ngày theo điểm phần trăm.
# 2. Tính riêng độ lệch chuẩn mẫu của lợi suất log gộp ngày; nó trừ trung bình thay vì cộng bình phương trong ngày.
# 3. Đếm lần hai phần trái dấu. Nếu một ngày có +2 và −2 điểm log, thay đổi cả ngày bằng 0 nhưng phương sai thực hiện bằng 8.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 80
to <- 96

i <- seq.int(from, to)
a <- d$first_log_pct[i]
b <- d$second_log_pct[i]
rv <- a^2 + b^2
show("Daily realized volatility / close-to-close SD (pp)", c(sqrt(mean(rv)), sd(a + b)))
show("Mean realized variance (pp squared)", mean(rv))
show("Opposite-sign days", sum(a * b < 0))

# So độ lệch chuẩn và biến động thực hiện trên hai đoạn bằng nhau. Hai số không nhất thiết tăng cùng tỷ lệ vì tích chéo giữa các phần trong ngày có ảnh hưởng.
