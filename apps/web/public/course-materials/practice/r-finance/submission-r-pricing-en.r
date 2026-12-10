# A fitted model gives the fund's excess return. First subtract the risk-free rate from the market return. Apply the slope to that difference and add the intercept. All rates are for the same month.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Alpha (pp)
# x[2]: Beta
# x[3]: Market (%)
# x[4]: Risk-free (%)

x <- c(0.1, 1.2, 3, 0.5)

solve <- function(x) {
  # Replace NA with the calculation from x.
  NA_real_
}

# Expected sample line: 3.1

cat(round(solve(x), 4), "\n")
