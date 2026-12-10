# The dates are in order. For each adjacent pair, return the change in balance, later minus earlier, in million VND. Keep an NA when either balance is missing.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Day 1 balance
# x[2]: Day 2 balance
# x[3]: Day 3 balance
# x[4]: Day 4 balance

x <- c(100, 105, 103, 103)

solve <- function(x) {
  # Replace NA with the calculation from x.
  NA_real_
}

# Expected sample line: 5 -2 0

cat(round(solve(x), 4), "\n")
