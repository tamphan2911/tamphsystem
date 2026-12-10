# Mỗi dòng ghi nhu cầu tiền thực tế của hai tháng, sau đó là hai dự báo tương ứng. Hãy tính sai số bằng số thực tế trừ số dự báo. Trả về sai số trung bình có dấu, rồi đến trung bình của trị tuyệt đối các sai số. Đơn vị là triệu đồng.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Thực tế tháng 1
# x[2]: Thực tế tháng 2
# x[3]: Dự báo tháng 1
# x[4]: Dự báo tháng 2

x <- c(20, 24, 22, 22)

solve <- function(x) {
error <- x[1:2] - x[3:4]
  c(mean(error), mean(abs(error)))
}

# Dòng kết quả mẫu: 0 2

cat(round(solve(x), 4), "\n")
