# Đánh giá kịch bản đáo hạn không gán xác suất

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Lấy giá thực hiện và giá đáo hạn từ một hợp đồng. Chọn quyền mua hoặc bán và tính dòng tiền bên mua không âm.
# 2. Nhân cả dòng tiền và phí với số đơn vị có dấu. Với vị thế âm, phí đã thu nên lợi nhuận của một đơn vị bán là phí trừ dòng tiền phải trả.
# 3. Giải lợi nhuận bên mua bằng 0. Hòa vốn quyền mua K+phí; quyền bán K−phí nếu không âm. Tách hình dòng tiền quyền khỏi hình lợi nhuận.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D08"
kind <- "call"
position <- 4

z <- d[d$case_id == case_id, ]
stopifnot(nrow(z) == 1)
stopifnot(kind %in% c("call", "put"))
pay <- function(s) if (kind == "call") pmax(s - z$strike, 0) else pmax(z$strike - s, 0)
cash <- position * pay(z$expiry_spot)
profit <- cash - position * z$premium
show("Strike / expiry underlying price", c(z$strike, z$expiry_spot))
show("Position payoff / initial premium paid / nominal profit", c(cash, position * z$premium, profit))
show("Long break-even underlying price", z$strike + if (kind == "call") z$premium else -z$premium)

# Bốn đơn vị nhân dòng tiền và phí, không nhân giá cơ sở hòa vốn. Đây là kết quả kịch bản, không phải giá trị kỳ vọng.
