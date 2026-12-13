# So cân bằng hướng với vị trí trong biên độ

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Lấy k+1 giá đóng lùi để có k sai phân có dấu. Tăng là max(đổi,0), giảm là max(−đổi,0). Đoạn phẳng hoàn toàn không xác định; có tăng không giảm cho RSI bằng 100.
# 2. Tính riêng 100 × (giá cuối − giá thấp nhất)/(giá cao nhất − giá thấp nhất). Biên bằng 0 thì không xác định.
# 3. So trên đúng ngày và cửa sổ trước khi liên hệ hai thang. Cùng cận không nghĩa cùng thông tin.

d <- read.csv("riverbank-indicators.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 22
row <- 139

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
x <- d$close
stopifnot(all(is.finite(x) & x > 0))
stopifnot(row > width, row <= length(x))
p <- x[seq.int(row - width, row)]
j <- diff(p)
g <- mean(pmax(j, 0))
ell <- mean(pmax(-j, 0))
rsi <- if (g + ell > 0) 100 * g / (g + ell) else NA_real_
range_pos <- if (diff(range(p)) > 0) 100 * (tail(p, 1) - min(p)) / diff(range(p)) else NA_real_
show("Signal date", d$date[row])
show("Mean gain / mean loss magnitude", c(g, ell))
show("Simple-window RSI / close-range position", c(rsi, range_pos))

# Vị trí phụ thuộc mạnh vào cực trị cửa sổ; RSI phụ thuộc mọi thay đổi có dấu. Hai số có thể dịch khác hướng.
