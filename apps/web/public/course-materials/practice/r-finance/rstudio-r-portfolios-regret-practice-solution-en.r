# Compare choices without inventing scenario probabilities

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Define three adjacent scenario blocks of equal length and three fixed feasible portfolios. Treat each block's arithmetic mean monthly return as its scenario payoff, not its compounded performance.
# 2. Compute the matrix with rows as scenarios and columns as alternatives. Find the maximum within each row, then subtract each candidate from that row's best.
# 3. Compare column maxima of those nonnegative shortfalls, retaining the exact scenario dates and alternatives in the report.

d <- read.csv("riverbank-portfolios.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

start <- 70
span <- 8

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
R <- as.matrix(d[c("a_pct", "b_pct", "c_pct")])
stopifnot(all(is.finite(R)))
W <- rbind(balanced = c(.34, .33, .33), defensive = c(.15, .65, .20),
           growth = c(.65, .10, .25))
pay <- t(vapply(0:2, function(j) {
  i <- seq.int(start + j * span, start + (j + 1) * span - 1)
  stopifnot(max(i) <= nrow(R))
  drop(W %*% colMeans(R[i, ]))
}, numeric(3)))
best <- apply(pay, 1, max)
gap <- best - pay
worst <- apply(gap, 2, max)
show("Scenario best payoffs (pp)", best)
show("Worst regret: balanced / defensive / growth (pp)", worst)
show("Minimax candidate", rownames(W)[which.min(worst)])

# Minimax does not average the payoffs as if equally likely. It summarizes the largest opportunity loss in exactly the listed states.
