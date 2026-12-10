# Compare two days with forecast errors of the same size but opposite signs. Compute the next variance as the constant plus the error coefficient times the squared error plus the previous-variance coefficient times the previous variance. Return the variance in squared percentage points.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Constant
# x[2]: Error coefficient
# x[3]: Variance coefficient
# x[4]: Error (pp)
# x[5]: Previous variance (pp²)

x <- c(0.2, 0.1, 0.8, -2, 4)

solve <- function(x) {
  # Replace NA with the calculation from x.
  NA_real_
}

# Expected sample line: 3.8

cat(round(solve(x), 4), "\n")
