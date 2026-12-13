# Bài kèm video: Kiểm sai số dự báo một biến

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Chỉ khớp mốc gốc có nhãn biết tới cut. Đánh giá từ gốc cut đến end; kết quả mỗi dòng là tuần kế.
# 2. Dự báo không cập nhật mô hình hay dùng giá trị đích tương lai. Tính sai số tuyệt đối trung bình (MAE) và căn sai số bình phương trung bình (RMSE) nội/ngoại mẫu bằng căn trung bình bình phương sai số. Hai mô hình đều lấy thực tế trừ dự báo.
# 3. Đếm trường hợp ngoài miền đầu vào huấn luyện. Tuyến tính vẫn tính được nhưng phép đại số không xác thực ngoại suy.

d <- read.csv("riverbank-prediction.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cut <- 88
end <- 130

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
test <- z[z$origin >= cut & z$origin <= end, ]
fit <- lm(target ~ balance_bn, training)
est <- predict(fit, newdata = test)
rmse <- function(e) sqrt(mean(e^2))
base <- test$target - test$balance_bn
err <- test$target - est
show("Intercept / slope", coef(fit))
show("Training RMSE; test model / naive RMSE", c(rmse(residuals(fit)), rmse(err), rmse(base)))
show("Test model / naive MAE", c(mean(abs(err)), mean(abs(base))))
show("Out-of-range inputs", sum(test$balance_bn < min(training$balance_bn) | test$balance_bn > max(training$balance_bn)))

# Mô hình cố định còn ngày chấm đổi. Giải thích đơn vị sai số và vì sao một đoạn thuận lợi chưa đủ.
