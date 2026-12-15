# R cho tài chính. Chạy trong RStudio.
# Trừ hai mức phí khỏi cùng số dư trước phí. Số cuối là kết quả thứ hai trừ thứ nhất.

# 1. Dữ liệu gốc của bài thực hành
opening <- 100
rate_percent <- 6
fees <- c(9,2)

# 2. Phép tính và kết quả
closing <- opening * (1 + rate_percent / 100) - fees
cat(closing[1], closing[2], closing[2]-closing[1], "\n")
# Kết quả dự kiến: 97 104 7
