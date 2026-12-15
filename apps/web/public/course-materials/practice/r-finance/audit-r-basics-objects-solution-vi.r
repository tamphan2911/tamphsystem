# R cho tài chính. Chạy trong RStudio.
# Chỉ đổi lãi suất một lần. In mức tăng ròng, không in số dư cuối kỳ.

# 1. Dữ liệu gốc của bài thực hành
opening <- 150
rate_percent <- 8
fee <- 5

# 2. Phép tính và kết quả
interest <- opening * rate_percent / 100
closing <- opening + interest - fee
answer <- closing - opening
cat(answer, "\n")
# Kết quả dự kiến: 7
