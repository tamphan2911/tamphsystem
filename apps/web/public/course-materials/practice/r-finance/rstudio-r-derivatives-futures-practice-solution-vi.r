# Giải thích vì sao khớp số đơn vị vẫn còn rủi ro cơ sở

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Xác định hai giá thanh toán tương lai và hệ số nhân của cùng hợp đồng. Tính thay đổi có dấu và dòng tiền thanh toán.
# 2. Trong phòng hộ minh họa, ghép thay đổi giá giao ngay giả định từ spot đến expiry_spot với hai giá đánh dấu tương lai đã chọn. Lãi lỗ cơ sở là số đơn vị nắm giữ × thay đổi giá; cộng lãi lỗ tương lai.
# 3. Giữ dấu nhất quán và phân biệt lãi lỗ tiền với lợi suất trên ký quỹ, không tính ở đây.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D04"
contracts <- 0
physical <- 100

z <- d[d$case_id == case_id, ]
stopifnot(nrow(z) == 1)
dF <- z$fut_close - z$fut_open
dS <- z$expiry_spot - z$spot
future <- contracts * z$multiplier * dF
cash <- physical * dS
show("Futures / spot price change", c(dF, dS))
show("Futures mark-to-market / physical / net cash", c(future, cash, future + cash))
show("Change in spot-minus-futures basis", dS - dF)

# Bỏ vế tương lai còn toàn bộ biến động cơ sở. Hiệu với phòng hộ là tiền tương lai, không phải báo giá mới.
