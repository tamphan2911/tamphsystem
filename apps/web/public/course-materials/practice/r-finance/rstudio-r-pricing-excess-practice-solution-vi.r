# Kiểm độ nhạy theo chuẩn trên mẫu sớm và muộn

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Kiểm mỗi tháng một dòng và sắp trước khi cắt đoạn. Trừ tiền mặt khỏi cả hai lợi suất gộp; không trừ lần nữa khỏi chênh lệch nhân tố mua–bán.
# 2. Khớp `lm(fund_excess ~ mkt)` có hệ số chặn. Kiểm hệ số góc bằng hiệp phương sai(quỹ, thị trường)/phương sai(thị trường) trên đúng các dòng ấy.
# 3. Diễn giải theo đơn vị: nếu thị trường từ 2% lên 3%, lợi suất vượt trội khớp của quỹ tăng beta điểm, không phải beta nhân mức giá quỹ.

d <- read.csv("riverbank-pricing.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

first <- 65
last <- 96

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
d$fund_excess <- d$fund_pct - d$rf_pct
d$mkt <- d$market_pct - d$rf_pct
keep <- complete.cases(d[c("fund_excess", "mkt", "size_pct", "value_pct")])
z <- d[seq.int(first, last), ]
stopifnot(all(is.finite(z$fund_excess)), all(is.finite(z$mkt)))
fit <- lm(fund_excess ~ mkt, z)
show("First fund / market excess (%)", c(z$fund_excess[1], z$mkt[1]))
show("Regression beta / covariance beta / correlation",
     c(coef(fit)[["mkt"]], cov(z$fund_excess, z$mkt) / var(z$mkt), cor(z$fund_excess, z$mkt)))

# Đối chiếu độ nhạy thấp với số khác trước khi cho rằng quỹ hết rủi ro thị trường. Cả hai đoạn đều còn biến động thị trường.
