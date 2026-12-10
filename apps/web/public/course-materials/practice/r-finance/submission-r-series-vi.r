# Các ngày đã được sắp theo thứ tự. Với mỗi cặp ngày liền nhau, lấy số dư ngày sau trừ ngày trước, đơn vị triệu đồng. Nếu thiếu một trong hai số dư, giữ kết quả là NA.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Số dư ngày 1
# x[2]: Số dư ngày 2
# x[3]: Số dư ngày 3
# x[4]: Số dư ngày 4

x <- c(100, 105, 103, 103)

solve <- function(x) {
  # Thay NA bằng kết quả tính từ x.
  NA_real_
}

# Dòng kết quả mẫu: 5 -2 0

cat(round(solve(x), 4), "\n")
