# For a two-asset portfolio, the second weight is one minus the first. Return the portfolio variance in squared percentage points. Include both cross terms from the covariance.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Weight A (0–1)
# x[2]: Variance A
# x[3]: Variance B
# x[4]: Covariance

x <- c(0.5, 4, 9, 1)

solve <- function(x) {
w <- c(x[1], 1 - x[1])
  s <- matrix(c(x[2], x[4], x[4], x[3]), 2)
  drop(t(w) %*% s %*% w)
}

# Expected sample line: 3.75

cat(round(solve(x), 4), "\n")
