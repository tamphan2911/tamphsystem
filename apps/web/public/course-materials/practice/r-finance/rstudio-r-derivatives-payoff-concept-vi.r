# Vẽ dòng tiền và lợi nhuận thành hai đường

# Giữ nguyên tên tệp CSV trong thư mục làm việc của R (xem bằng getwd()). Chạy tệp khởi đầu một lần rồi chỉ sửa các dòng thiết lập cho đúng với tình huống tự luyện.

# 1. Lấy giá thực hiện và giá đáo hạn từ một hợp đồng. Chọn quyền mua hoặc bán và tính dòng tiền bên mua không âm.
# 2. Nhân cả dòng tiền và phí với số đơn vị có dấu. Với vị thế âm, phí đã thu nên lợi nhuận của một đơn vị bán là phí trừ dòng tiền phải trả.
# 3. Giải lợi nhuận bên mua bằng 0. Hòa vốn quyền mua K+phí; quyền bán K−phí nếu không âm. Tách hình dòng tiền quyền khỏi hình lợi nhuận.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D01"
kind <- "call"
position <- 1

z <- d[d$case_id == case_id, ]
stopifnot(nrow(z) == 1)
stopifnot(kind %in% c("call", "put"))
pay <- function(s) if (kind == "call") pmax(s - z$strike, 0) else pmax(z$strike - s, 0)
cash <- position * pay(z$expiry_spot)
profit <- cash - position * z$premium
show("Strike / expiry underlying price", c(z$strike, z$expiry_spot))
show("Position payoff / initial premium paid / nominal profit", c(cash, position * z$premium, profit))
show("Long break-even underlying price", z$strike + if (kind == "call") z$premium else -z$premium)

s <- seq(.75 * z$strike, 1.35 * z$strike, length.out = 160)
payoff <- position * pay(s)
net <- payoff - position * z$premium
matplot(s, cbind(payoff, net), type = "l", lwd = 2, lty = c(1, 2),
        col = c("#306582", "#a6462c"), xlab = "Underlying price at expiry",
        ylab = "Position cash", main = "Payoff and profit are distinct")
abline(h = 0, col = "gray65")
legend("topleft", c("Payoff", "Profit after premium"), col = c("#306582", "#a6462c"),
       lty = c(1, 2), lwd = 2, bty = "n")
