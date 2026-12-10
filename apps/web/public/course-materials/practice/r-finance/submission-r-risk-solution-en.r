# Turn each daily return into a loss by reversing its sign. Report the number of days whose loss is strictly greater than 2% and the number of days with a known return. A return of −2% is exactly at the limit.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Day 1 (%)
# x[2]: Day 2 (%)
# x[3]: Day 3 (%)
# x[4]: Day 4 (%)

x <- c(-2, -3, 1, NA_real_)

solve <- function(x) {
c(sum(-x > 2, na.rm = TRUE), sum(!is.na(x)))
}

# Expected sample line: 1 3

cat(round(solve(x), 4), "\n")
