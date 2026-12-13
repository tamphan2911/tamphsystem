# So biến động đã đối soát trước và sau dòng lỗi

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Chọn cùng đoạn có thứ tự cho cột gốc và xác nhận. Cả hai là lợi suất đơn theo phần trăm.
# 2. Gắn cờ dòng có trị tuyệt đối lợi suất gốc đạt ngưỡng và đếm riêng dòng đã sửa từ đối soát. `sum()` trên vectơ logic đếm số TRUE.
# 3. So độ lệch chuẩn mẫu trên cùng ngày. Chênh lệch ở đây do các giá trị sửa, không phải do bỏ quan sát.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 30
to <- 48
limit <- 2.5

i <- seq.int(from, to)
raw <- d$raw_pct[i]
clean <- d$audit_pct[i]
flag <- abs(raw) >= limit
changed <- raw != clean
show("Sessions / flags / corrected", c(length(i), sum(flag), sum(changed)))
show("Confirmed among flags", sum(flag & !changed))
show("Raw / audited daily SD (pp)", c(sd(raw), sd(clean)))

# Dòng gốc mới có thể chi phối độ lệch chuẩn gốc. Cách đã đối soát dùng số xác nhận và giữ cùng số phiên để so.
