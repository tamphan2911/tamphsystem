# Each row gives three successive returns. Start with one unit of wealth. Multiply the three growth factors and return the total percentage gain or loss.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Period 1 (%)
# x[2]: Period 2 (%)
# x[3]: Period 3 (%)

x <- c(10, -10, 0)

solve <- function(x) {
  # Replace NA with the calculation from x.
  NA_real_
}

# Expected sample line: -1

cat(round(solve(x), 4), "\n")
