# Mỗi dòng cho biết lợi suất của ba kỳ liên tiếp. Hãy lấy 1 làm giá trị đầu tư ban đầu, nhân ba hệ số tăng trưởng rồi tính khoản lãi hoặc lỗ lũy kế theo phần trăm.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Kỳ 1 (%)
# x[2]: Kỳ 2 (%)
# x[3]: Kỳ 3 (%)

x <- c(10, -10, 0)

solve <- function(x) {
  # Thay NA bằng kết quả tính từ x.
  NA_real_
}

# Dòng kết quả mẫu: -1

cat(round(solve(x), 4), "\n")
