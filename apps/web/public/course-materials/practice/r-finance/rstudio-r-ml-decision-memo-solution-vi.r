# Viết ghi chú triển khai và dự phòng dự báo

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Khóa hai mô hình từ nhãn đã biết trước đánh giá. Chấm đoạn xác thực sớm và đoạn kiểm tra sau không khớp lại. Thiếu biến dùng cùng quy tắc dự phòng cố định.
# 2. Tính sai lệch có dấu và RMSE theo kỳ đích. So mô hình nhiều biến có dự phòng với số dư cuối quan sát trên đúng ngày.
# 3. Vẽ sai số có dấu theo thứ tự. Dùng phần chia và độ phủ biến để điều tra trôi. Nếu sửa sau khi thấy đoạn cuối, dành dữ liệu tương lai mới.

d <- read.csv("riverbank-prediction.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cut <- 96
middle <- 124

d$date <- as.Date(d$date)
stopifnot(!anyNA(d$date), !anyDuplicated(d$date))
d <- d[order(d$date), ]
stopifnot(all(diff(d$date) == 7))
z <- head(d, -1)
z$target <- tail(d$balance_bn, -1)
z$target_date <- tail(d$date, -1)
z$gain <- z$target - z$balance_bn
z$origin <- seq_len(nrow(z))
training <- z[z$origin < cut, ]
known <- complete.cases(training[c("balance_bn", "spread_bp", "flow_bn", "campaign", "target")])
training <- training[known, ]
simple <- lm(target ~ balance_bn, training)
multi <- lm(target ~ balance_bn + spread_bp + flow_bn + campaign, training)
stopifnot(multi$rank == 5)
mae <- function(e) mean(abs(e))
rmse <- function(e) sqrt(mean(e^2))
test <- z[z$origin >= cut, ]
ok <- complete.cases(test[c("balance_bn", "spread_bp", "flow_bn", "campaign")])
pred <- predict(simple, newdata = test)
pred[ok] <- predict(multi, newdata = test[ok, ])
error <- test$target - pred
base <- test$target - test$balance_bn
group <- ifelse(test$origin < middle, "validation", "final")
for (label in c("validation", "final")) {
  j <- group == label
  show(paste(label, "count / complete"), c(sum(j), sum(ok[j])))
  show(paste(label, "bias / model RMSE / naive RMSE"), c(mean(error[j]), rmse(error[j]), rmse(base[j])))
}

# Nếu áp quy trình cập nhật hay biến mới, đánh giá trên tuần chưa dùng. Ví dụ để dự báo, không ước tác động chương trình.
