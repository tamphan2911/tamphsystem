# Thử độ nhạy đặc tả gần tích hợp

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Cố định ω = 0,2 điểm phần trăm bình phương và kiểm α, β cùng tổng. Dùng phương sai dài hạn hàm ý chỉ như lựa chọn khởi tạo tường minh.
# 2. Cập nhật đệ quy từ nhiễu bình phương ngày trước. Chỉ số t là dự báo phương sai ngày t; phần tử cuối dự báo ngày sau sốc cuối đã quan sát.
# 3. Lấy căn để đổi sang độ biến động. So khi giữ dữ liệu và đổi hệ số. Đây là tham số cho sẵn, không phải ước lượng.

d <- read.csv("riverbank-volatility.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

alpha <- 0.1
beta <- 0.89
last <- 135

omega <- 0.2
stopifnot(omega > 0, alpha >= 0, beta >= 0, alpha + beta < 1)
e <- d$shock_pct[seq_len(last)]
long_run <- omega / (1 - alpha - beta)
h <- c(long_run, rep(NA_real_, last))
for (j in seq_along(e)) h[j + 1] <- omega + alpha * e[j]^2 + beta * h[j]
show("Long-run / prior / next variance", c(long_run, tail(h, 2)))
show("Final innovation / next volatility (pp)", c(tail(e, 1), sqrt(tail(h, 1))))

# Phương sai dài hạn tăng mạnh khi mẫu số gần 0. Đây là độ nhạy với ràng buộc tham số, không chứng minh cú sốc vĩnh viễn.
