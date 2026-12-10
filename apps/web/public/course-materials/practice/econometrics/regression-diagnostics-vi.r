# Dữ liệu giao hàng giả lập: có thể thay đổi riêng phần trung bình và phương sai.
make_deliveries <- function(curvature = 0, spread = 0) {
  km <- rep(1:12, each = 4)
  centered <- km - mean(km)
  shock <- rep(c(-1.5, -0.5, 0.5, 1.5), 12)
  minutes <- 18 + 3 * km + curvature * centered^2 + (1 + spread * km) * shock
  data.frame(km, minutes)
}

check_fit <- function(data) {
  fields <- c("minutes", "km")
  if (!all(fields %in% names(data))) stop("Missing regression inputs.")
  if (nrow(data) < 5L || !all(vapply(data[fields], is.numeric, logical(1))) ||
      any(!is.finite(as.matrix(data[fields])))) stop("Use at least five complete numeric rows.")
  if (length(unique(data$km)) < 3L) stop("Three distinct distances are needed for the square term.")
  fit <- lm(minutes ~ km, data = data, na.action = na.fail)
  x <- model.matrix(fit)
  u <- residuals(fit)
  n <- nrow(x)
  # HC1 đổi ước lượng hiệp phương sai, không đổi hệ số đã ước lượng.
  bread <- summary(fit)$cov.unscaled
  meat <- crossprod(x * u)
  hc1 <- (n / df.residual(fit)) * bread %*% meat %*% bread
  conventional <- coef(summary(fit))[, "Std. Error"]

  # Bản minh họa RESET thêm bình phương giá trị dự đoán.
  # Phân phối F tham chiếu ở đây là loại cổ điển, không phải kiểm định vững cho phương sai.
  data$fitted_sq <- fitted(fit)^2
  expanded <- lm(minutes ~ km + fitted_sq, data = data, na.action = na.fail)
  if (expanded$rank != 3L) stop("The fitted square adds no independent variation.")
  comparison <- anova(fit, expanded)
  split_km <- median(data$km)
  list(coefficients = coef(fit), conventional = conventional, hc1 = sqrt(diag(hc1)),
       reset_f = comparison$F[2], reset_p = comparison[["Pr(>F)"]][2],
       residual_rms = c(shorter = sqrt(mean(u[data$km <= split_km]^2)),
                        longer = sqrt(mean(u[data$km > split_km]^2))))
}

print(check_fit(make_deliveries(spread = 0.4)))
print(check_fit(make_deliveries(curvature = 0.25)))
