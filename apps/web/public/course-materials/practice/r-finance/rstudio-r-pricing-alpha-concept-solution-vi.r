# Tách alpha, phần dư và bất định

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Khớp thị trường, quy mô và giá trị trên các ngày chọn. Dùng `summary(fit)$coefficients` để lấy hệ số chặn và sai số chuẩn thông thường.
# 2. Đọc khoảng từ `confint(fit, level = ...)`. Khoảng dùng suy diễn hồi quy cổ điển, phụ thuộc đặc tả và giả định về sai số.
# 3. Tìm trị tuyệt đối phần dư lớn nhất nhưng báo giá trị có dấu và tháng. Phần dư lớn là lý do rà soát, không phải tự động loại.

d <- read.csv("riverbank-pricing.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

first <- 1
last <- 64
level <- 0.99

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
d$fund_excess <- d$fund_pct - d$rf_pct
d$mkt <- d$market_pct - d$rf_pct
keep <- complete.cases(d[c("fund_excess", "mkt", "size_pct", "value_pct")])
i <- seq.int(first, last)
z <- d[i[keep[i]], ]
fit <- lm(fund_excess ~ mkt + size_pct + value_pct, z)
a <- summary(fit)$coefficients["(Intercept)", ]
e <- residuals(fit)
j <- which.max(abs(e))
show("Alpha / SE (pp)", a[1:2])
show("Lower / upper interval (pp)", confint(fit, level = level)["(Intercept)", ])
show("Largest residual month", z$date[j])
show("Signed residual (pp)", e[j])

# Khoảng rộng hơn nhưng alpha, SE và phần dư giữ nguyên. Mức tin cậy thuộc thủ tục lập khoảng, không thuộc dấu alpha.
