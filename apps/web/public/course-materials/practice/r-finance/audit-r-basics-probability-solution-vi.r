# R cho tài chính. Chạy trong RStudio.
# Ba đầu vào cùng trên thang phần trăm. Giữ kết quả là xác suất từ 0 đến 1.

# 1. Dữ liệu gốc của bài thực hành
average <- 2
spread <- 4
target <- 1

# 2. Phép tính và kết quả
answer <- pnorm(target, mean=average, sd=spread)
cat(round(answer,4), "\n")
# Kết quả dự kiến: 0.4013
