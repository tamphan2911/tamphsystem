import { mkdirSync, writeFileSync } from "node:fs";
import { econometricsTwoMaterials } from "../packages/db/prisma/learning-content/econometrics-2/model";
import { forecastStart, periods, regimeStart, timeSeriesCsv, timeSeriesRows } from "../packages/db/prisma/learning-content/econometrics-2/time-series-data";

const root = new URL(`../apps/web/public${econometricsTwoMaterials}/`, import.meta.url);
mkdirSync(root, { recursive: true });
writeFileSync(new URL(timeSeriesCsv, root), [Object.keys(timeSeriesRows[0]!).join(","), ...timeSeriesRows.map((row) => Object.values(row).join(",")), ""].join("\n"));

for (const locale of ["en", "vi"] as const) {
  const t = (en: string, vi: string) => (locale === "vi" ? vi : en);
  for (const solution of [false, true]) {
    const code = `# ${t("Applied time series: forecast evaluation and causal assumptions", "Chuỗi thời gian ứng dụng: đánh giá dự báo và giả định nhân quả")}
# ${t("Use base R from the folder containing this script and the CSV.", "Dùng R cơ bản trong thư mục chứa tệp mã và CSV.")}

# ---- 1. ${t("Build lags and forecast on historical information only", "Tạo biến trễ và chỉ dự báo từ thông tin quá khứ")} ----
data <- read.csv("${timeSeriesCsv}")
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
check_calendar <- function(data) {
  dates <- as.Date(paste0(data$month, "-01"))
  stopifnot(nrow(data) > 2L, !anyNA(data), !anyNA(dates), !anyDuplicated(dates),
            identical(dates, seq(dates[1], by = "month", length.out = nrow(data))),
            all(data$period == seq_len(nrow(data))))
}
lag_by <- function(x, n = 1L) c(rep(NA_real_, n), head(x, -n))
check_calendar(data)
stopifnot(nrow(data) == ${periods}L)

forecast_inputs <- function(data) {
  check_calendar(data)
  # ${solution ? t("The signal for date t must have been released by date t-1.", "Tín hiệu dùng cho kỳ t phải được công bố muộn nhất ở kỳ t-1.") : t("TODO 1: Use the signal available at the forecast origin.", "VIỆC 1: Dùng tín hiệu đã có tại mốc dự báo.")}
  data$signal_lag <- ${solution ? "lag_by(data$released_signal)" : "data$released_signal"}
  data$demand_lag <- lag_by(data$demand_change)
  data
}
inputs <- forecast_inputs(data)
stopifnot(near(inputs$signal_lag[${forecastStart}], data$released_signal[${forecastStart - 1}]))
print(inputs[${forecastStart}, c("period", "month", "signal_lag")])

rolling <- function(inputs, start_at) {
  stopifnot(start_at >= 10L, start_at <= nrow(inputs))
  do.call(rbind, lapply(seq.int(start_at, nrow(inputs)), function(i) {
    # ${solution ? t("Exclude the target and all later rows when fitting.", "Không dùng kỳ đích hoặc kỳ muộn hơn khi khớp.") : t("TODO 2: Fit only up to the forecast origin, without the target observation.", "VIỆC 2: Chỉ khớp đến mốc dự báo, không dùng quan sát kỳ đích.")}
    train <- inputs[inputs$period ${solution ? "< i" : "<= i"}, ]
    stopifnot(max(train$period) == i - 1L)
    target <- inputs[i, ]
    data.frame(period = i, actual = target$demand_change, last = target$demand_lag,
               ar = unname(predict(lm(demand_change ~ demand_lag, train), target)),
               adl = unname(predict(lm(demand_change ~ demand_lag + signal_lag, train), target)))
  }))
}
fc <- rolling(inputs, ${forecastStart}L)

# ---- 2. ${t("Score the same forecasts before and after the break", "Chấm cùng tầm dự báo trước và sau điểm gãy")} ----
scores <- function(d) {
  vapply(c("last", "ar", "adl"), function(model) {
    e <- d$actual - d[[model]]
    c(MAE = mean(abs(e)), RMSE = sqrt(mean(e^2)))
  }, numeric(2))
}
early <- scores(subset(fc, period < ${regimeStart}L))
late <- scores(subset(fc, period >= ${regimeStart}L))
stopifnot(nrow(fc) == 64L, all(is.finite(as.matrix(fc))), early["RMSE", "adl"] < early["RMSE", "ar"],
          late["RMSE", "adl"] > late["RMSE", "ar"])
print(early)
print(late)

# ---- 3. ${t("Estimate impacts and cumulative responses in a separate simulation", "Ước lượng tác động ngay và cộng dồn trong mô phỏng riêng")} ----
distributed_lag <- function(x, y) lm(y ~ current + lag1 + lag2,
                                     data = data.frame(y, current = x, lag1 = lag_by(x), lag2 = lag_by(x, 2L)))
scheduled <- distributed_lag(data$scheduled_input, data$output_scheduled)
reactive <- distributed_lag(data$reactive_input, data$output_reactive)
impact <- c(0,1,0,0)
total <- c(0,1,1,1)
effects <- function(model) c(impact = sum(impact * coef(model)), cumulative = sum(total * coef(model)))
point_estimates <- rbind(scheduled = effects(scheduled), reactive = effects(reactive))
print(point_estimates)
stopifnot(abs(point_estimates["scheduled", "impact"] - 1.3) < abs(point_estimates["reactive", "impact"] - 1.3),
          abs(point_estimates["scheduled", "cumulative"] - 1.75) < abs(point_estimates["reactive", "cumulative"] - 1.75))

# ---- 4. ${t("Use a Bartlett HAC covariance for the same OLS coefficients", "Dùng hiệp phương sai HAC Bartlett cho cùng hệ số OLS")} ----
hac <- function(model, bandwidth) {
  x <- model.matrix(model)
  n <- nrow(x)
  stopifnot(bandwidth >= 0, bandwidth < n, bandwidth == as.integer(bandwidth), model$rank == ncol(x))
  score <- x * residuals(model)
  meat <- crossprod(score)
  for (k in seq_len(bandwidth)) {
    across <- crossprod(score[(k+1L):n, , drop = FALSE], score[1L:(n-k), , drop = FALSE])
    meat <- meat + (1 - k/(bandwidth+1)) * (across + t(across))
  }
  bread <- solve(crossprod(x))
  bread %*% meat %*% bread
}
contrast_se <- function(v, contrast) {
  # ${solution ? t("A sum of coefficients uses variances and covariances.", "Tổng các hệ số dùng cả phương sai và hiệp phương sai.") : t("TODO 3: Include covariance terms in the variance of a contrast.", "VIỆC 3: Tính cả hiệp phương sai trong phương sai của tổ hợp hệ số.")}
  variance <- ${solution ? "drop(crossprod(contrast, v %*% contrast))" : "sum(contrast^2 * diag(v))"}
  sqrt(max(0, variance))
}
v <- hac(scheduled, 4L)
uncertainty <- rbind(usual = c(impact = contrast_se(vcov(scheduled), impact), cumulative = contrast_se(vcov(scheduled), total)),
                     HAC = c(impact = contrast_se(v, impact), cumulative = contrast_se(v, total)))
residual_acf <- drop(acf(residuals(scheduled), lag.max = 1, plot = FALSE)$acf)[2]
stopifnot(near(v, t(v)), all(is.finite(uncertainty)), residual_acf > 0.4,
          near(uncertainty["HAC", "cumulative"], sqrt(sum(v[2:4, 2:4]))))
print(c(lag_1_residual_acf = residual_acf))
print(uncertainty)
cat("${t("Report forecast errors by block. HAC changes uncertainty, not the source of identification.", "Báo sai số dự báo theo giai đoạn. HAC đổi độ bất định, không đổi nguồn nhận diện.")}\n")
`;
    writeFileSync(new URL(`time-series-${solution ? "solution" : "starter"}-${locale}.r`, root), code);
  }
}
