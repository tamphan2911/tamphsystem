# Bác bỏ diễn giải độ phủ được bảo đảm

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Với đích i dùng đúng dòng i−width đến i−1. Tính trung bình và độ lệch chuẩn mẫu của giá đóng đó.
# 2. Đặt cận trên dưới bằng giữa ± k × độ lệch chuẩn. Đếm lần vượt trên dưới trên cùng ngày đích.
# 3. Đọc độ rộng là 2k × độ lệch chuẩn và so với thang giá. Ước tần suất vượt trên mẫu sau thay vì mặc định độ phủ chuẩn.

d <- read.csv("riverbank-indicators.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 18
k <- 2.5
first <- 119

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
x <- d$close
stopifnot(all(is.finite(x) & x > 0))
stopifnot(first > width, width >= 2, k > 0)
i <- seq.int(first, length(x))
roll <- t(vapply(i, function(j) {
  window <- x[seq.int(j - width, j - 1)]
  c(mean(window), sd(window))
}, numeric(2)))
upper <- roll[, 1] + k * roll[, 2]
lower <- roll[, 1] - k * roll[, 2]
show("Target count / upper / lower breaches", c(length(i), sum(x[i] > upper), sum(x[i] < lower)))
show("Last lower / close / upper / width", c(tail(lower, 1), tail(x, 1), tail(upper, 1), tail(upper - lower, 1)))

# Dải rộng không tăng số vượt; vẫn không hàm ý xác suất tổng thể cố định hay bảo đảm giao dịch.
