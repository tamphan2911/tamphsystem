# So ảnh hưởng độ dài cửa sổ lên độ rộng dải

# Giữ nguyên tên tệp CSV trong thư mục làm việc của R (xem bằng getwd()). Chạy tệp khởi đầu một lần rồi chỉ sửa các dòng thiết lập cho đúng với tình huống tự luyện.

# 1. Với đích i dùng đúng dòng i−width đến i−1. Tính trung bình và độ lệch chuẩn mẫu của giá đóng đó.
# 2. Đặt cận trên dưới bằng giữa ± k × độ lệch chuẩn. Đếm lần vượt trên dưới trên cùng ngày đích.
# 3. Đọc độ rộng là 2k × độ lệch chuẩn và so với thang giá. Ước tần suất vượt trên mẫu sau thay vì mặc định độ phủ chuẩn.

d <- read.csv("riverbank-indicators.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 10
k <- 2
first <- 99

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

date <- as.Date(d$date[i])
matplot(date, cbind(x[i], lower, upper), type = "l", lwd = c(2, 1.5, 1.5),
        col = c("#306582", "#a6462c", "#a6462c"), lty = c(1, 2, 2), xaxt = "n",
        xlab = "Target session", ylab = "Price", main = "Compare the close with prior-only bands")
axis.Date(1, date, at = date[seq(1, length(date), by = 15)], format = "%b %d")
legend("topleft", c("Close", "Prior-only limits"), col = c("#306582", "#a6462c"),
       lty = c(1, 2), bty = "n")
