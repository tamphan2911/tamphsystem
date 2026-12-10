# A call buyer can buy at the strike on the expiry date. Per unit, return two amounts in order: the payoff at expiry and the profit after the premium. If the asset price is at or below the strike, the payoff is zero. The inputs and both outputs are in thousand VND per unit.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Asset price at expiry
# x[2]: Strike price
# x[3]: Premium per unit

x <- c(113, 100, 6)

solve <- function(x) {
  # Replace NA with the calculation from x.
  NA_real_
}

# Expected sample line: 13 7

cat(round(solve(x), 4), "\n")
