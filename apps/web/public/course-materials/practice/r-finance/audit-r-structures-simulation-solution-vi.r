# R cho tài chính. Chạy trong RStudio.
# Mỗi cột là một đường. Chỉ tính giá trị cuối thấp hơn vốn đầu; đây là bài mô phỏng, không phải ước lượng rủi ro thực tế.

# 1. Dữ liệu gốc của bài thực hành
start <- 100
shocks <- cbind(c(-2,3,0),c(-3,0,2),c(0,-3,0),c(2,2,2))

# 2. Phép tính và kết quả
terminal <- start * apply(1 + shocks/100, 2, prod)
answer <- c(terminal, mean(terminal < start))
cat(round(answer,4), "\n")
# Kết quả dự kiến: 100.94 98.94 97 106.1208 0.5
