# So biến động đã đối soát trước và sau dòng lỗi

# Giữ nguyên tên tệp CSV trong thư mục làm việc của R (xem bằng getwd()). Chạy tệp khởi đầu một lần rồi chỉ sửa các dòng thiết lập cho đúng với tình huống tự luyện.

# 1. Chọn cùng đoạn có thứ tự cho cột gốc và xác nhận. Cả hai là lợi suất đơn theo phần trăm.
# 2. Gắn cờ dòng có trị tuyệt đối lợi suất gốc đạt ngưỡng và đếm riêng dòng đã sửa từ đối soát. `sum()` trên vectơ logic đếm số TRUE.
# 3. So độ lệch chuẩn mẫu trên cùng ngày. Chênh lệch ở đây do các giá trị sửa, không phải do bỏ quan sát.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 30
to <- 47
limit <- 2.5

i <- seq.int(from, to)
raw <- d$raw_pct[i]
clean <- d$audit_pct[i]
flag <- abs(raw) >= limit
changed <- raw != clean
show("Sessions / flags / corrected", c(length(i), sum(flag), sum(changed)))
show("Confirmed among flags", sum(flag & !changed))
show("Raw / audited daily SD (pp)", c(sd(raw), sd(clean)))
