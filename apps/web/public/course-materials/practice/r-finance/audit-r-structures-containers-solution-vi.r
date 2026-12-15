# R cho tài chính. Chạy trong RStudio.
# Đếm giá đóng cửa thiếu theo từng cột, giữ thứ tự mã. Ma trận này dùng dữ liệu của trình soạn mã, khác ví dụ CSV.

# 1. Dữ liệu gốc của bài thực hành
prices <- cbind("0007"=c(NA,98,NA,100),"0012"=c(78,79,80,NA))

# 2. Phép tính và kết quả
answer <- colSums(is.na(prices))
cat(unname(answer), "\n")
# Kết quả dự kiến: 2 1
