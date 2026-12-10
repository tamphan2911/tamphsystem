# Danh mục có hai tài sản. Tỷ trọng tài sản thứ hai bằng 1 trừ tỷ trọng tài sản thứ nhất. Tính phương sai danh mục theo (điểm phần trăm)². Nhớ tính cả hai số hạng ngoài đường chéo của ma trận hiệp phương sai.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Tỷ trọng A (0–1)
# x[2]: Phương sai A
# x[3]: Phương sai B
# x[4]: Hiệp phương sai

x <- c(0.5, 4, 9, 1)

solve <- function(x) {
w <- c(x[1], 1 - x[1])
  s <- matrix(c(x[2], x[4], x[4], x[3]), 2)
  drop(t(w) %*% s %*% w)
}

# Dòng kết quả mẫu: 3.75

cat(round(solve(x), 4), "\n")
