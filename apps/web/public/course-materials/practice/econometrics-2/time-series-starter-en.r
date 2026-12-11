# Applied time series: forecast evaluation and causal assumptions
# Use base R from the folder containing this script and the CSV.

# ---- 1. Build lags and forecast on historical information only ----
data <- read.csv("monthly-demand-time-series.csv")
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
check_calendar <- function(data) {
  dates <- as.Date(paste0(data$month, "-01"))
  stopifnot(nrow(data) > 2L, !anyNA(data), !anyNA(dates), !anyDuplicated(dates),
            identical(dates, seq(dates[1], by = "month", length.out = nrow(data))),
            all(data$period == seq_len(nrow(data))))
}
lag_by <- function(x, n = 1L) c(rep(NA_real_, n), head(x, -n))
check_calendar(data)
stopifnot(nrow(data) == 144L)

forecast_inputs <- function(data) {
  check_calendar(data)
  # TODO 1: Use the signal available at the forecast origin.
  data$signal_lag <- data$released_signal
  data$demand_lag <- lag_by(data$demand_change)
  data
}
inputs <- forecast_inputs(data)
stopifnot(near(inputs$signal_lag[81], data$released_signal[80]))
print(inputs[81, c("period", "month", "signal_lag")])

rolling <- function(inputs, start_at) {
  stopifnot(start_at >= 10L, start_at <= nrow(inputs))
  do.call(rbind, lapply(seq.int(start_at, nrow(inputs)), function(i) {
    # TODO 2: Fit only up to the forecast origin, without the target observation.
    train <- inputs[inputs$period <= i, ]
    stopifnot(max(train$period) == i - 1L)
    target <- inputs[i, ]
    data.frame(period = i, actual = target$demand_change, last = target$demand_lag,
               ar = unname(predict(lm(demand_change ~ demand_lag, train), target)),
               adl = unname(predict(lm(demand_change ~ demand_lag + signal_lag, train), target)))
  }))
}
fc <- rolling(inputs, 81L)

# ---- 2. Score the same forecasts before and after the break ----
scores <- function(d) {
  vapply(c("last", "ar", "adl"), function(model) {
    e <- d$actual - d[[model]]
    c(MAE = mean(abs(e)), RMSE = sqrt(mean(e^2)))
  }, numeric(2))
}
early <- scores(subset(fc, period < 113L))
late <- scores(subset(fc, period >= 113L))
stopifnot(nrow(fc) == 64L, all(is.finite(as.matrix(fc))), early["RMSE", "adl"] < early["RMSE", "ar"],
          late["RMSE", "adl"] > late["RMSE", "ar"])
print(early)
print(late)

# ---- 3. Estimate impacts and cumulative responses in a separate simulation ----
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

# ---- 4. Use a Bartlett HAC covariance for the same OLS coefficients ----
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
  # TODO 3: Include covariance terms in the variance of a contrast.
  variance <- sum(contrast^2 * diag(v))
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
cat("Report forecast errors by block. HAC changes uncertainty, not the source of identification.
")
