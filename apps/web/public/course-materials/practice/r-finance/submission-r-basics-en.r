# Riverbank credits interest once, then deducts a fee. For each account, return the closing balance in thousand VND. The interest rate is given as a percentage for one period.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Opening balance (thousand VND)
# x[2]: Interest rate (%)
# x[3]: Fee (thousand VND)

x <- c(100, 6, 2)

solve <- function(x) {
  # Replace NA with the calculation from x.
  NA_real_
}

# Expected sample line: 104

cat(round(solve(x), 4), "\n")
