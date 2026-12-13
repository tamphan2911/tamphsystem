# Đánh giá phương án dự phòng khi thiếu dòng tiền

# Các dòng thiết lập bên dưới dùng cho tình huống tự luyện. So các dòng kết quả cùng nhãn với tệp khởi đầu và giải thích thay đổi theo đơn vị nêu trong bài.

# 1. Hạn chế hai khớp trên cùng dòng huấn luyện đủ biến. Ước mô hình đơn và mô hình dùng số dư, chênh lãi, dòng tiền và chỉ báo chương trình.
# 2. Chấm cả hai trên đúng cùng dòng kiểm tra đủ biến và báo độ phủ trên mọi đích đủ điều kiện.
# 3. Khi so vận hành, quay về mô hình đơn nếu thiếu biến rồi chấm toàn bộ quy tắc trên mọi đích. Không khớp lại trong đoạn giữ lại.

d <- read.csv("riverbank-prediction.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cut <- 100
end <- 147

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
test <- z[z$origin >= cut & z$origin <= end, ]
eligible <- complete.cases(test[c("balance_bn", "spread_bp", "flow_bn", "campaign")])
base <- predict(simple, newdata = test)
enriched <- predict(multi, newdata = test[eligible, ])
fallback <- base
fallback[eligible] <- enriched
show("All / matched targets", c(nrow(test), sum(eligible)))
show("Matched simple / multi MAE", c(mae(test$target[eligible] - base[eligible]), mae(test$target[eligible] - enriched)))
show("All-target simple / fallback MAE", c(mae(test$target - base), mae(test$target - fallback)))

# Phương án dùng cả hai mô hình nhưng cho một dự báo mỗi ngày đích. Đây là đại lượng vận hành, khác so trường hợp thuận lợi đủ biến.
