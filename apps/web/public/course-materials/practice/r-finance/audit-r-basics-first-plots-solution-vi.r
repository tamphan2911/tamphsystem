# R cho tài chính. Chạy trong RStudio.
# Sắp số tiền đi cùng ngày. Tổng mới là 195, trung bình là 65 trên ba ngày có dữ liệu.

# 1. Dữ liệu gốc của bài thực hành
dates <- as.Date(c("2026-03-11","2026-03-09","2026-03-10"))
deposits <- c(120,75,0)

# 2. Phép tính và kết quả
index <- order(dates)
plot(dates[index], deposits[index], type="b", xlab="Date", ylab="Deposits (thousand VND)")
cat(sum(!is.na(deposits)), sum(deposits, na.rm=TRUE), "\n")
# Kết quả dự kiến: 3 195
