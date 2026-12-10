# Đổi dấu lợi suất để tính tỷ lệ lỗ. Trả về số phiên lỗ trên 2%, rồi đến số phiên có dữ liệu. Lợi suất −2% nghĩa là lỗ đúng 2%, nên phiên đó không được tính là vượt ngưỡng.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Phiên 1 (%)
# x[2]: Phiên 2 (%)
# x[3]: Phiên 3 (%)
# x[4]: Phiên 4 (%)

x <- c(-2, -3, 1, NA_real_)

solve <- function(x) {
  # Thay NA bằng kết quả tính từ x.
  NA_real_
}

# Dòng kết quả mẫu: 1 3

cat(round(solve(x), 4), "\n")
