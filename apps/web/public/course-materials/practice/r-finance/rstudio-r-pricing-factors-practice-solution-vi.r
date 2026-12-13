# Đánh giá nhân tố tương quan và độ ổn định độ nhạy

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Tạo lợi suất vượt trội tháng của quỹ và thị trường; chọn một lần các dòng có đủ biến của mọi ứng viên.
# 2. Khớp mô hình một nhân tố và mô hình thị trường/quy mô/giá trị trên cùng tháng. So hệ số thị trường và độ lệch chuẩn phần dư.
# 3. Kiểm đồng biến giữa nhân tố, bất định hệ số và ý nghĩa kinh tế trước diễn giải. Phần dư nội mẫu nhỏ hơn không phải chứng cứ ngoài mẫu.

d <- read.csv("riverbank-pricing.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

first <- 56
last <- 95

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
d$fund_excess <- d$fund_pct - d$rf_pct
d$mkt <- d$market_pct - d$rf_pct
keep <- complete.cases(d[c("fund_excess", "mkt", "size_pct", "value_pct")])
i <- seq.int(first, last)
z <- d[i[keep[i]], ]
one <- lm(fund_excess ~ mkt, z)
many <- lm(fund_excess ~ mkt + size_pct + value_pct, z)
stopifnot(many$rank == 4)
show("Matched months", nrow(z))
show("One-factor beta; market / size / value slopes", c(coef(one)[["mkt"]], coef(many)[-1]))
show("One / multiple residual SD (pp)", c(sd(residuals(one)), sd(residuals(many))))
show("Size-value correlation", cor(z$size_pct, z$value_pct))

# Đọc tương quan nhân tố và hệ số riêng phần cạnh nhau. Đổi độ nhạy là giả thuyết cần kiểm, không tự là lỗi định nghĩa biến.
