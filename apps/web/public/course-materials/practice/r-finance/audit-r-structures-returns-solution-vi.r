# R cho tài chính. Chạy trong RStudio.
# Lợi suất hai đầu mút là 4%. Cả ba cặp phiên liền nhau đều có giá thiếu nên không tính được lợi suất ngày nào.

# 1. Dữ liệu gốc của bài thực hành
prices <- c(84,NA,NA,87.36)

# 2. Phép tính và kết quả
last <- length(prices)
unit_returns <- prices[-1] / prices[-last] - 1
answer <- c(100 * (prices[last] / prices[1] - 1), sum(is.na(unit_returns)))
cat(round(answer,4), "\n")
# Kết quả dự kiến: 4 3
