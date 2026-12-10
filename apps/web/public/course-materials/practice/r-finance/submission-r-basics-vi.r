# Riverbank tính lãi một lần rồi trừ phí. Với mỗi tài khoản, hãy tính số dư cuối kỳ, đơn vị nghìn đồng. Lãi suất trong bảng tính theo phần trăm cho một kỳ.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Số dư đầu kỳ (nghìn đồng)
# x[2]: Lãi suất (%)
# x[3]: Phí (nghìn đồng)

x <- c(100, 6, 2)

solve <- function(x) {
  # Thay NA bằng kết quả tính từ x.
  NA_real_
}

# Dòng kết quả mẫu: 104

cat(round(solve(x), 4), "\n")
