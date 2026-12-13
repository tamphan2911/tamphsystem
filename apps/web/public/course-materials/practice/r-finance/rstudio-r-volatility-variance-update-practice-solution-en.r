# Stress-test an almost persistent specification

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Fix ω = 0.2 squared percentage points and validate α, β and their sum. Use the implied long-run variance only as an explicit initialization choice.
# 2. Recursively update with the previous day's squared innovation. Array index t is the variance forecast for day t; the last element forecasts the day after the final observed shock.
# 3. Square root converts a variance to volatility. Compare the levels for different coefficients while holding the data fixed. These coefficients are provided, not fitted.

d <- read.csv("riverbank-volatility.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

alpha <- 0.1
beta <- 0.89
last <- 135

omega <- 0.2
stopifnot(omega > 0, alpha >= 0, beta >= 0, alpha + beta < 1)
e <- d$shock_pct[seq_len(last)]
long_run <- omega / (1 - alpha - beta)
h <- c(long_run, rep(NA_real_, last))
for (j in seq_along(e)) h[j + 1] <- omega + alpha * e[j]^2 + beta * h[j]
show("Long-run / prior / next variance", c(long_run, tail(h, 2)))
show("Final innovation / next volatility (pp)", c(tail(e, 1), sqrt(tail(h, 1))))

# The long-run variance rises sharply as the denominator nears zero. This is sensitivity to a parameter restriction, not evidence of a permanent shock.
