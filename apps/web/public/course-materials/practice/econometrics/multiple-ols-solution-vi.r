# Econometrics I: Lời giải bài thực hành.
# Đặt tệp này cùng thư mục với multiple-ols-vi.r.
# Trong RStudio, đặt thư mục làm việc là thư mục chứa hai tệp rồi chạy toàn bộ.
source("multiple-ols-vi.r", encoding = "UTF-8")

# Bổ sung cửa hàng I vào cả hai mô hình, rồi kiểm tra tình huống cố ý tạo cộng tuyến.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

updated <- shops
updated$staff[9L] <- 4
result <- compare_models(updated)
print(result)
stopifnot(length(result$used) == 9, near(result$hours_adjusted, 158 / 23),
          result$r_squared[2] > result$r_squared[1],
          result$adjusted_r_squared[2] < result$adjusted_r_squared[1])
collinear <- updated
collinear$staff <- collinear$hours
message <- tryCatch(compare_models(collinear), error = conditionMessage)
print(message)
stopifnot(identical(message, "The model cannot estimate separate slopes."))
