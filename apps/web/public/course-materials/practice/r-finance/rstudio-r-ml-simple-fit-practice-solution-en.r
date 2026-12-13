# Flag input values beyond the training range

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Fit only origins whose target was known by cut. Set evaluation origins from cut through end; every row's outcome is the next week.
# 2. Predict without updating the fit or using future target values. Compute mean absolute error (MAE), and training/test root mean squared error (RMSE) as sqrt(mean(error²)). Use actual−forecast with both models.
# 3. Count cases outside the training input range. A linear point forecast remains computable there, but extrapolation is not validated by algebra.

d <- read.csv("riverbank-prediction.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cut <- 72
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

# As the window extends, out-of-range counts cannot fall. A large miss on extrapolation should be tracked without removing that row from the score.
