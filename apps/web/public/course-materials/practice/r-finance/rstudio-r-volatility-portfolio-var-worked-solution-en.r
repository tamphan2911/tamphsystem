# Isolate the effect of dependence with unchanged marginal returns

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Form weighted losses before applying the type-1 empirical quantile. Check the portfolio SD against the square root of w² Var(A) + (1−w)² Var(B) + 2w(1−w) Cov(A,B).
# 2. Compute weighted marginal VaRs separately only as a contrast.
# 3. As a counterfactual, reverse the order of asset B. This keeps its observed histogram the same and destroys the date pairing. Do not use the reversed pairing as a historical forecast.

d <- read.csv("riverbank-volatility.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

weight_a <- 0.5
p <- 0.95
reverse <- TRUE

a <- d$shock_pct
b <- if (reverse) rev(d$second_pct) else d$second_pct
v <- c(weight_a, 1 - weight_a)
returns <- cbind(a, b)
port <- drop(returns %*% v)
q <- function(x) as.numeric(quantile(-x, p, type = 1))
show("A-B correlation", cor(a, b))
show("Direct / covariance portfolio SD (pp)", c(sd(port), sqrt(drop(t(v) %*% cov(returns) %*% v))))
show("Portfolio VaR / weighted marginal VaR (%)", c(q(port), sum(v * c(q(a), q(b)))))

# Weighted marginal VaR stays fixed, but covariance and potentially aggregate tail loss change. Reversed dates are not a realizable backtest.
