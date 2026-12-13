# So chuẩn gộp và mô hình ngưỡng trên ngày sau

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Dịch điểm cuối ngày sang cột trễ một kỳ để đích chỉ biết điểm hôm trước. Bỏ đích đầu vì chưa có độ trễ.
# 2. Chia theo ngày. Ước bình phương trung bình từng chế độ trên huấn luyện, yêu cầu ít nhất 10 dòng mỗi nhóm và tính chuẩn gộp.
# 3. Dự báo bình phương trên mẫu sau bằng số ước lượng cố định; so sai số tuyệt đối trung bình với bình phương nhiễu thực tế trên cùng ngày.

d <- read.csv("riverbank-volatility.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cut <- 1.25
train <- 112

lag_score <- c(NA, head(d$stress_idx, -1))
state <- lag_score > cut
y <- d$shock_pct^2
learn <- seq.int(2, train)
test <- seq.int(train + 1, nrow(d))
n <- table(factor(state[learn], levels = c(FALSE, TRUE)))
stopifnot(all(n >= 10))
h <- tapply(y[learn], state[learn], mean)
pred <- ifelse(state[test], h[["TRUE"]], h[["FALSE"]])
show("Training low / high counts", as.numeric(n))
show("Low / high / pooled estimated variance", c(h, mean(y[learn])))
show("Regime / pooled test MAE", c(mean(abs(y[test] - pred)), mean(abs(y[test] - mean(y[learn])))))

# Chỉ so ngưỡng với chuẩn gộp trong cùng lượt. Khác giữa lượt có thể do đoạn chấm, không phải cải thiện.
