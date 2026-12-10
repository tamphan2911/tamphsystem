# Before you draw the histogram, count observed returns at or below −1%. Return the count and the number of observed days, in that order. Skip missing values.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Day 1 (%)
# x[2]: Day 2 (%)
# x[3]: Day 3 (%)
# x[4]: Day 4 (%)

x <- c(-2, -1, 0, NA_real_)

solve <- function(x) {
  # Replace NA with the calculation from x.
  NA_real_
}

# Expected sample line: 2 3

cat(round(solve(x), 4), "\n")
