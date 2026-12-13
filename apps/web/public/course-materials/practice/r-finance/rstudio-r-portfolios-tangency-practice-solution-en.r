# Measure sensitivity to estimated means

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Use the same feasible grid, monthly mean and covariance. Reject a near-zero volatility before dividing. Use rf in monthly percentage points; 0.16 means 0.16%, not 16%.
# 2. Maximize the ratio on the grid. Separately solve the unrestricted linear system and normalize if the sum is positive. Compare constraints and ratios.
# 3. Re-estimate carefully when the sample changes. A difference in apparently optimal weights can be caused by small mean errors, even with a stable covariance matrix.

d <- read.csv("riverbank-portfolios.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

rf <- 0.16
cap <- 0.75
end <- 80

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
R <- as.matrix(d[c("a_pct", "b_pct", "c_pct")])
stopifnot(all(is.finite(R)))
W <- as.matrix(expand.grid(A = (0:20) / 20, B = (0:20) / 20))
W <- cbind(W, C = round(1 - rowSums(W), 8))
W <- W[apply(W, 1, function(w) all(w >= 0 & w <= cap + 1e-8)), , drop = FALSE]
stopifnot(nrow(W) > 0)
mu <- colMeans(R[seq_len(end), ])
S <- cov(R[seq_len(end), ])
m <- drop(W %*% mu)
s <- sqrt(rowSums((W %*% S) * W))
stopifnot(all(s > 1e-8))
ratios <- (m - rf) / s
j <- which.max(ratios)
show("Grid weights A / B / C", W[j, ])
show("Grid mean / SD / Sharpe", c(m[j], s[j], ratios[j]))
x <- if (rcond(S) > 1e-8) drop(solve(S, mu - rf)) else rep(NA_real_, 3)
if (all(is.finite(x)) && sum(x) > 1e-8) {
  v <- x / sum(x)
  show("Unrestricted weights A / B / C", v)
  show("Unrestricted weight cap violations", sum(v < 0 | v > cap))
} else show("Unrestricted candidate", "not applicable")

# Compare the weights and their measured ratios, but do not score one fit against another's training covariance as if it were held-out evidence.
