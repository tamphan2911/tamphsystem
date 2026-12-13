# Xem EMA và SMA phản ứng với cùng giá

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Tính SMA bằng bộ lọc một phía. Trước quan sát thứ k chưa đủ cửa sổ.
# 2. Khởi tạo EMA tại dòng đó bằng SMA đầu, rồi cập nhật từ giá hiện tại và EMA trước.
# 3. Tại một giá đóng chọn trước, so giá, SMA, EMA và hai hiệu. Hiệu tính theo đơn vị giá, không phải lợi suất hay tăng trưởng lũy kế.

d <- read.csv("riverbank-indicators.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 16
row <- 112

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
x <- d$close
stopifnot(all(is.finite(x) & x > 0))
stopifnot(row >= width, row <= length(x), width >= 2, width < length(x))
sma <- as.numeric(stats::filter(x, rep(1 / width, width), sides = 1))
ema <- rep(NA_real_, length(x))
ema[width] <- sma[width]
a <- 2 / (width + 1)
for (j in seq.int(width + 1, length(x))) ema[j] <- a * x[j] + (1 - a) * ema[j - 1]
show("Selected signal date", d$date[row])
show("Close / SMA / EMA", c(x[row], sma[row], ema[row]))
show("Close less SMA / EMA", c(x[row] - sma[row], x[row] - ema[row]))

# SMA thay quan sát cũ nhất; EMA giảm phần trung bình trước theo tỷ lệ cố định. Cùng ngày thay đổi của hai số vẫn có thể khác.
