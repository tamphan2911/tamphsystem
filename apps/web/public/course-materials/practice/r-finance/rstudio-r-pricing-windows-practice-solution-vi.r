# Kiểm độ nhạy theo độ dài cửa sổ

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Đặt độ dài và tháng cuối đã có. Với mốc j, khớp từ j−độ rộng+1 đến j. Chỉ loại quan sát thiếu biến của mô hình đầy đủ; ở đây yêu cầu đủ cửa sổ.
# 2. Gắn mỗi hệ số thị trường vào tháng kết thúc; so giá trị đầu, cuối và khoảng biến thiên theo độ dài đã chọn.
# 3. So cửa sổ ngắn và dài với cùng tháng cuối. Cách ngắn đáp ứng nhanh nhưng dễ dao động hơn vì nhiễu.

d <- read.csv("riverbank-pricing.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 30
last <- 96

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
d$fund_excess <- d$fund_pct - d$rf_pct
d$mkt <- d$market_pct - d$rf_pct
keep <- complete.cases(d[c("fund_excess", "mkt", "size_pct", "value_pct")])
ends <- seq.int(width, last)
betas <- vapply(ends, function(j) {
  i <- seq.int(j - width + 1, j)
  stopifnot(all(keep[i]))
  coef(lm(fund_excess ~ mkt + size_pct + value_pct, d[i, ]))[["mkt"]]
}, numeric(1))
show("First / last window ends", d$date[ends[c(1, length(ends))]])
show("First / last beta", c(betas[1], tail(betas, 1)))
show("Minimum / maximum beta", range(betas))

# Khác biệt cuối do ngày dùng khi khớp, không do đổi định nghĩa nhân tố. Ghi cả hai lựa chọn trước áp dụng quy tắc.
