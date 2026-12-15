# R cho tài chính. Chạy trong RStudio.
# Hai kết quả là −0,4544% và +1%. Hiệu tính bằng điểm phần trăm, không phải tỷ lệ phần trăm của tổng số học.

# 1. Dữ liệu gốc của bài thực hành
move_pct <- c(-12,12,1)

# 2. Phép tính và kết quả
compound <- 100 * (prod(1 + move_pct/100) - 1)
answer <- compound - sum(move_pct)
cat(round(answer,4), "\n")
# Kết quả dự kiến: -1.4544
