# Hãy xem sai số dương và sai số âm, nếu có cùng độ lớn, ảnh hưởng thế nào đến dự báo. Lấy hằng số cộng với hệ số sai số nhân bình phương sai số, rồi cộng hệ số phương sai nhân phương sai kỳ trước. Kết quả tính bằng (điểm phần trăm)².

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Hằng số
# x[2]: Hệ số sai số
# x[3]: Hệ số phương sai
# x[4]: Sai số (điểm %)
# x[5]: Phương sai trước (điểm %²)

x <- c(0.2, 0.1, 0.8, -2, 4)

solve <- function(x) {
  # Thay NA bằng kết quả tính từ x.
  NA_real_
}

# Dòng kết quả mẫu: 3.8

cat(round(solve(x), 4), "\n")
