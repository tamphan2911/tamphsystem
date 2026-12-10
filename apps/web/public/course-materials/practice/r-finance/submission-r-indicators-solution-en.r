# Rows contain three prior closes followed by today's close. Compute the average of the prior three. Return that average and 1 if today's close is strictly above it, or 0 otherwise. Prices use thousand VND per share.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Prior close 1
# x[2]: Prior close 2
# x[3]: Prior close 3
# x[4]: Today's close

x <- c(10, 11, 12, 12)

solve <- function(x) {
level <- mean(x[1:3])
  c(level, as.integer(x[4] > level))
}

# Expected sample line: 11 1

cat(round(solve(x), 4), "\n")
