# Each row is one independently recorded production run in the exercise.
runs <- data.frame(
  run_id = c("A", "B", "C", "D", "E", "F"),
  machine_hours = 1:6,
  output_kg = c(14, 13, 18, 21, 22, 29)
)

fit_simple <- function(data, outcome = "output_kg") {
  x <- data$machine_hours
  y <- data[[outcome]]
  if (!is.numeric(x) || !is.numeric(y) || length(x) != length(y) ||
      length(x) < 3L || any(!is.finite(x)) || any(!is.finite(y))) {
    stop("Supply at least three complete numeric runs.")
  }
  if (length(unique(x)) < 2L) stop("Machine hours do not vary.")
  if (length(unique(y)) < 2L) stop("Output does not vary; R-squared is undefined.")

  # Center both variables; the denominator depends only on the predictor.
  x_centered <- x - mean(x)
  slope <- sum(x_centered * (y - mean(y))) / sum(x_centered^2)
  intercept <- mean(y) - slope * mean(x)
  fit <- lm(y ~ x)
  stopifnot(isTRUE(all.equal(unname(coef(fit)), c(intercept, slope))))

  # Use the same fitted rows and show the sign of each residual explicitly.
  rows <- data.frame(run_id = data$run_id, fit = fitted(fit), residual = residuals(fit))
  list(intercept = intercept, slope = slope, r_squared = summary(fit)$r.squared,
       residual_sd = summary(fit)$sigma, rows = rows)
}

print(fit_simple(runs))
