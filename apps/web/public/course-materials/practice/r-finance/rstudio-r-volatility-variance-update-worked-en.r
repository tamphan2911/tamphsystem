# Read a conditional variance path after large shocks

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. Fix ω = 0.2 squared percentage points and validate α, β and their sum. Use the implied long-run variance only as an explicit initialization choice.
# 2. Recursively update with the previous day's squared innovation. Array index t is the variance forecast for day t; the last element forecasts the day after the final observed shock.
# 3. Square root converts a variance to volatility. Compare the levels for different coefficients while holding the data fixed. These coefficients are provided, not fitted.

d <- read.csv("riverbank-volatility.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

alpha <- 0.14
beta <- 0.76
last <- 145

omega <- 0.2
stopifnot(omega > 0, alpha >= 0, beta >= 0, alpha + beta < 1)
e <- d$shock_pct[seq_len(last)]
long_run <- omega / (1 - alpha - beta)
h <- c(long_run, rep(NA_real_, last))
for (j in seq_along(e)) h[j + 1] <- omega + alpha * e[j]^2 + beta * h[j]
show("Long-run / prior / next variance", c(long_run, tail(h, 2)))
show("Final innovation / next volatility (pp)", c(tail(e, 1), sqrt(tail(h, 1))))

plot(seq_along(h), h, type = "l", lwd = 2, col = "#306582",
     main = "Conditional variance after observed shocks",
     xlab = "Forecast session", ylab = "Variance (squared percentage points)")
abline(h = long_run, col = "#a6462c", lty = 2)
