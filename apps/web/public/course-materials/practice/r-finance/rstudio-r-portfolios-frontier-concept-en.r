# Read the constrained opportunity set

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. Enumerate nonnegative A and B weights, make C the remainder and require every weight ≤ cap.
# 2. Estimate μ and Σ from the first end months; map each feasible weight to sample mean w′μ and SD sqrt(w′Σw).
# 3. Find both the global minimum SD on the grid and the minimum SD among portfolios with mean ≥ target. If there is no grid point at the target, print infeasibility instead of silently accepting less return.

d <- read.csv("riverbank-portfolios.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cap <- 0.75
target <- 0.65
end <- 64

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
j <- which.min(s)
valid <- which(m >= target)
show("Feasible weights / target-eligible weights", c(nrow(W), length(valid)))
show("Global minimum SD / highest mean (pp)", c(s[j], max(m)))
if (length(valid)) {
  k <- valid[which.min(s[valid])]
  show("Target weights A / B / C", W[k, ])
  show("Target portfolio mean / SD (pp)", c(m[k], s[k]))
} else show("Target", "infeasible on this grid")

plot(s, m, pch = 19, col = "#306582", xlab = "Monthly SD (%)",
     ylab = "Mean monthly return (%)", main = "Feasible portfolios under a weight cap")
abline(h = target, col = "#a6462c", lty = 2)
if (length(valid)) points(s[k], m[k], pch = 1, cex = 1.7, lwd = 2, col = "#a6462c")
