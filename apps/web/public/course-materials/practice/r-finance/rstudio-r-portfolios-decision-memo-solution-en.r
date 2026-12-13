# Recommend a constrained shortlist, not a universal optimum

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Enumerate nonnegative A and B weights, make C the remainder and require every weight ≤ cap.
# 2. Estimate μ and Σ from the first end months; map each feasible weight to sample mean w′μ and SD sqrt(w′Σw).
# 3. Find both the global minimum SD on the grid and the minimum SD among portfolios with mean ≥ target. If there is no grid point at the target, print infeasibility instead of silently accepting less return.

d <- read.csv("riverbank-portfolios.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cap <- 0.5
target <- 0.55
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
j <- which.min(s)
valid <- which(m >= target)
show("Feasible weights / target-eligible weights", c(nrow(W), length(valid)))
show("Global minimum SD / highest mean (pp)", c(s[j], max(m)))
if (length(valid)) {
  k <- valid[which.min(s[valid])]
  show("Target weights A / B / C", W[k, ])
  show("Target portfolio mean / SD (pp)", c(m[k], s[k]))
} else show("Target", "infeasible on this grid")

# Two assumptions changed here: cap and training length. Isolate one at a time before attributing the difference, then use a fresh period to evaluate.
