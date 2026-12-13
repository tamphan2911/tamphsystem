# Mã tham khảo so sánh mối liên hệ và dự báo có điều kiện, không đo tác động của đào tạo. Dùng để đối chiếu hệ số, số dòng và đơn vị trong bài làm.
# 1. Kiểm tra khóa chi nhánh–năm và cố định mẫu huấn luyện
# 2. Ước lượng mô hình gộp và mô hình có biến chỉ báo trên cùng các dòng
# 3. Đánh giá trên mẫu 2024 riêng rồi so sánh chênh lệch xác suất
source("branch-study-vi.r")

stopifnot(!anyDuplicated(branch_study[c("branch_id", "year")]))
stopifnot(all(branch_study$target_met %in% 0:1))
print(table(branch_study$year))
print(colSums(is.na(branch_study)))
model_fields <- c("training_hours_staff", "open_hours_week", "completed_week", "target_met")
earlier <- subset(branch_study, year < 2024)
train <- earlier[complete.cases(earlier[model_fields]), ]
print(earlier[!complete.cases(earlier[model_fields]), c("branch_id", "year")])
stopifnot(nrow(train) == 59)

fit_completions <- function(rows) {
  pooled <- lm(completed_week ~ training_hours_staff + open_hours_week, rows)
  fixed <- lm(completed_week ~ training_hours_staff + open_hours_week + factor(branch_id) + factor(year), rows)
  stopifnot(nobs(pooled) == nobs(fixed), nobs(pooled) == nrow(rows))
  list(pooled = pooled, slopes = c(pooled = unname(coef(pooled)["training_hours_staff"]),
                                  indicators = unname(coef(fixed)["training_hours_staff"])))
}
fits <- fit_completions(train)
stopifnot(isTRUE(all.equal(fits$slopes, fit_completions(train[nrow(train):1, ])$slopes)))
revised <- subset(train, !(branch_id == "B07" & year == 2021))
print(rbind(original = fits$slopes, excluding_B07_2021 = fit_completions(revised)$slopes))
stopifnot(nrow(revised) == 58)

past <- earlier[order(earlier$branch_id, -earlier$year), ]
last <- past[!duplicated(past$branch_id) & !is.na(past$completed_week), ]
future <- subset(branch_study, year == 2024)
future <- future[complete.cases(future[model_fields]), ]
baseline <- last$completed_week[match(future$branch_id, last$branch_id)]
forecast <- predict(fits$pooled, newdata = future)
stopifnot(length(baseline) == nrow(future), all(is.finite(c(forecast, baseline))))
mae <- function(x) mean(abs(x - future$completed_week))
print(c(scored = nrow(future), pooled_MAE = mae(forecast), baseline_MAE = mae(baseline)))

predictors <- data.frame(open_hours_week = c(38, 38), training_hours_staff = c(10, 15))
print(sapply(train[names(predictors)], range))
lpm <- lm(target_met ~ open_hours_week + training_hours_staff, train)
logit <- glm(target_met ~ open_hours_week + training_hours_staff, train, family = binomial())
stopifnot(nobs(lpm) == nobs(logit), logit$converged)
lpm_values <- predict(lpm, predictors)
logit_values <- predict(logit, predictors, type = "response")
print(rbind(lpm = c(lpm_values, 100 * diff(lpm_values)), logit = c(logit_values, 100 * diff(logit_values))))
sessionInfo()
