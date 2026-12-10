# Mô hình dự báo lợi suất vượt lãi suất phi rủi ro của quỹ. Lấy lợi suất thị trường trừ lãi suất phi rủi ro, nhân phần chênh lệch với beta rồi cộng alpha. Nhập các tỷ lệ phần trăm như trong bảng; kết quả tính bằng điểm phần trăm. Mọi số liệu đều thuộc cùng một tháng.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Alpha (điểm %)
# x[2]: Beta
# x[3]: Thị trường (%)
# x[4]: Phi rủi ro (%)

x <- c(0.1, 1.2, 3, 0.5)

solve <- function(x) {
  # Thay NA bằng kết quả tính từ x.
  NA_real_
}

# Dòng kết quả mẫu: 3.1

cat(round(solve(x), 4), "\n")
