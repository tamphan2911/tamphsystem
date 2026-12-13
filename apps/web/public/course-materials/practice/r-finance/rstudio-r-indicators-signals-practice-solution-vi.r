# Phân biệt số lần giao dịch với số phiên sẵn có

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Sắp ngày và tính trung bình lùi gồm giá đóng tạo tín hiệu, không dùng cửa sổ giữa. Bắt đầu đánh giá sau mốc huấn luyện và khi đủ SMA.
# 2. Gán tín hiệu dòng i cho khớp lệnh và kết quả ở i+1. Đứng ngoài có lợi suất 0 trong ví dụ.
# 3. Áp hai lượt phí mỗi ngày giao dịch: nếu chi phí k điểm cơ bản mỗi lượt (100 bp = 1%), hệ số ròng bằng (1−k/10000)² nhân hệ số gộp. So với chuẩn luôn mua từ mở tới đóng, cùng phí và ngày đích.

d <- read.csv("riverbank-indicators.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 18
train <- 115
cost_bp <- 10

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
x <- d$close
stopifnot(all(is.finite(x) & x > 0))
stopifnot(all(d$open > 0), train >= width)
sma <- as.numeric(stats::filter(x, rep(1 / width, width), sides = 1))
target <- seq.int(train + 1, nrow(d))
position <- as.integer(x[target - 1] > sma[target - 1])
g <- d$close[target] / d$open[target]
gain <- (1 - cost_bp / 10000)^2 * g
net <- ifelse(position == 1, gain, 1)
show("First signal / first target", d$date[c(target[1] - 1, target[1])])
show("Scored sessions / positions taken", c(length(target), sum(position)))
show("Strategy / always-long net cumulative (%)", 100 * (c(prod(net), prod(gain)) - 1))

# Chuẩn luôn mua không đổi. Số giao dịch giải thích độ nhạy phí nhưng xếp hạng còn tùy kết quả mở–đóng của ngày được chọn.
