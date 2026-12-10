# Mỗi dòng gồm ba giá đóng cửa trước đó và giá đóng cửa hôm nay, tính bằng nghìn đồng mỗi cổ phiếu. Tính giá trung bình của ba phiên trước. Trả về mức trung bình, rồi trả về 1 nếu giá hôm nay cao hơn mức đó, hoặc 0 trong các trường hợp còn lại.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Giá phiên trước 1
# x[2]: Giá phiên trước 2
# x[3]: Giá phiên trước 3
# x[4]: Giá hôm nay

x <- c(10, 11, 12, 12)

solve <- function(x) {
level <- mean(x[1:3])
  c(level, as.integer(x[4] > level))
}

# Dòng kết quả mẫu: 11 1

cat(round(solve(x), 4), "\n")
