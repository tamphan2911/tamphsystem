# So lựa chọn không tự đặt xác suất kịch bản

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Định ba đoạn kịch bản kế nhau cùng độ dài và ba danh mục khả thi cố định. Kết quả kịch bản là trung bình số học lợi suất tháng của đoạn, không phải lợi suất lũy kế.
# 2. Lập ma trận dòng kịch bản, cột phương án. Tìm lớn nhất từng dòng rồi lấy mức tốt nhất trừ kết quả từng ứng viên.
# 3. So cực đại theo cột của các mức hụt không âm; báo đúng ngày và tập phương án.

d <- read.csv("riverbank-portfolios.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

start <- 70
span <- 8

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
R <- as.matrix(d[c("a_pct", "b_pct", "c_pct")])
stopifnot(all(is.finite(R)))
W <- rbind(balanced = c(.34, .33, .33), defensive = c(.15, .65, .20),
           growth = c(.65, .10, .25))
pay <- t(vapply(0:2, function(j) {
  i <- seq.int(start + j * span, start + (j + 1) * span - 1)
  stopifnot(max(i) <= nrow(R))
  drop(W %*% colMeans(R[i, ]))
}, numeric(3)))
best <- apply(pay, 1, max)
gap <- best - pay
worst <- apply(gap, 2, max)
show("Scenario best payoffs (pp)", best)
show("Worst regret: balanced / defensive / growth (pp)", worst)
show("Minimax candidate", rownames(W)[which.min(worst)])

# Minimax không lấy trung bình như thể xác suất bằng nhau. Nó tóm tắt hụt cơ hội lớn nhất trong đúng các trạng thái xét.
