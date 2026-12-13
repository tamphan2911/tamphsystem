# Khuyến nghị giám sát mà không cam kết an toàn

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Chốt mốc chia huấn luyện–kiểm tra ban đầu và mức tin cậy. Tính ngưỡng cố định từ ngày 1 đến train.
# 2. Với ngày đích j, tính VaR cuốn chiếu từ j−W đến j−1. Cùng quy ước phân vị cho hai cách và không lấy j để tính ngưỡng của chính nó.
# 3. Đếm tổng số vượt và chuỗi vượt liên tục dài nhất. Báo số đếm cùng độ dài đoạn kiểm tra. Chỉ so N(1 − p) làm mốc chẩn đoán, không phải chuẩn đạt.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

train <- 72
window <- 48
p <- 0.9

loss <- -d$audit_pct
q <- function(x) as.numeric(quantile(x, p, type = 1))
target <- seq.int(train + 1, length(loss))
stopifnot(window <= train)
fixed <- q(loss[seq_len(train)])
rolling <- vapply(target, function(j) q(loss[seq.int(j - window, j - 1)]), numeric(1))
a <- loss[target] > fixed
b <- loss[target] > rolling
run <- function(x) { runs <- rle(x); max(c(0L, runs$lengths[runs$values])) }
show("Test days / nominal exceptions", c(length(target), length(target) * (1 - p)))
show("Fixed / rolling exceptions", c(sum(a), sum(b)))
show("Longest fixed / rolling breach run", c(run(a), run(b)))

# Mức tin cậy thấp đặt mục tiêu giám sát khác. Báo số ngày và tỷ lệ vượt tại đúng mức của mỗi cách, không chọn chỉ vì ít lượt vượt.
