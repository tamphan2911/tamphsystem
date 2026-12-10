# Người mua quyền chọn mua có thể mua tài sản theo giá thực hiện vào ngày đáo hạn. Tính lần lượt hai khoản: khoản nhận khi đáo hạn, rồi lãi hoặc lỗ sau khi trừ phí quyền chọn. Nếu giá thị trường không cao hơn giá thực hiện, khoản nhận bằng 0. Cả số liệu đầu vào và kết quả đều tính bằng nghìn đồng trên mỗi đơn vị tài sản.

# Mở tệp trong RStudio. Chạy phần dữ liệu, định nghĩa hàm rồi đối chiếu kết quả mẫu.

# x[1]: Giá tài sản lúc đáo hạn
# x[2]: Giá thực hiện
# x[3]: Phí trên mỗi đơn vị

x <- c(113, 100, 6)

solve <- function(x) {
payoff <- max(x[1] - x[2], 0)
  c(payoff, payoff - x[3])
}

# Dòng kết quả mẫu: 13 7

cat(round(solve(x), 4), "\n")
