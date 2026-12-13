# Code a portfolio risk calculation with a cross term

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. Align all three returns by month before taking means or covariances. Choose weights A and B and assign the remainder to C. Verify long-only weights are nonnegative and sum to one.
# 2. Compute the covariance matrix on the chosen window. Calculate variance by the quadratic form and independently by `var(R %*% w)`.
# 3. Compare the diagonal-only expression with total variance; the difference is the net covariance contribution. Take square root before reporting volatility.

d <- read.csv("riverbank-portfolios.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

a <- 0.5
b <- 0.5
end <- 64

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
R <- as.matrix(d[c("a_pct", "b_pct", "c_pct")])
stopifnot(all(is.finite(R)))
w <- c(a, b, 1 - a - b)
stopifnot(all(w >= -1e-10), abs(sum(w) - 1) < 1e-10)
X <- R[seq_len(end), ]
S <- cov(X)
v <- drop(t(w) %*% S %*% w)
show("Weights A / B / C", w)
show("Matrix / direct / diagonal-only variance", c(v, var(drop(X %*% w)), sum(w^2 * diag(S))))
show("Expected monthly return / SD (pp)", c(sum(colMeans(X) * w), sqrt(v)))
