# Trước khi vẽ biểu đồ, hãy đếm số ngày có lợi suất từ −1% trở xuống. Trả về hai số theo thứ tự: số ngày đạt điều kiện, rồi tổng số ngày có dữ liệu. Bỏ qua ô thiếu.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Ngày 1 (%)
# x[2]: Ngày 2 (%)
# x[3]: Ngày 3 (%)
# x[4]: Ngày 4 (%)

x <- c(-2, -1, 0, NA_real_)

solve <- function(x) {
  # Thay NA bằng kết quả tính từ x.
  NA_real_
}

# Dòng kết quả mẫu: 2 3

cat(round(solve(x), 4), "\n")
