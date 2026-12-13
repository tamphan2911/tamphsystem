# Ghi lý do dòng có nhãn vẫn thiếu biến

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Đọc và sắp ngày. Kiểm hai nhãn liền kề cách đúng bảy ngày để dịch một dòng nghĩa là một tuần.
# 2. Ghép đầu vào dòng t với số dư và ngày đích ở t+1. Lưu riêng ngày gốc và ngày đích.
# 3. Chỉ huấn luyện với nhãn đã quan sát tới mốc cắt. Nếu tuần cuối đã biết là cut thì cặp huấn luyện có gốc < cut; dự báo phát hành tại cut nhắm tuần sau.

d <- read.csv("riverbank-prediction.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

origin <- 9
cut <- 90

d$date <- as.Date(d$date)
stopifnot(!anyNA(d$date), !anyDuplicated(d$date))
d <- d[order(d$date), ]
stopifnot(all(diff(d$date) == 7))
z <- head(d, -1)
z$target <- tail(d$balance_bn, -1)
z$target_date <- tail(d$date, -1)
z$gain <- z$target - z$balance_bn
z$origin <- seq_len(nrow(z))
stopifnot(origin >= 1, origin <= nrow(z))
j <- z[origin, ]
show("Origin / target date", format(c(j$date, j$target_date)))
show("Current / next balance / change (bn VND)", c(j$balance_bn, j$target, j$gain))
show("Complete flow at origin", if (is.na(j$flow_bn)) "no" else "yes")
show("Training pairs available by cutoff / evaluation pairs", c(sum(z$origin < cut), sum(z$origin >= cut)))

# Dòng 9 thiếu dòng tiền. Về sau vẫn chấm được số dư, nhưng dự báo đa biến nghiêm cần dự phòng tuần đó.
