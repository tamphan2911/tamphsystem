# Each row gives actual cash needs for two months, then the forecasts for those months. Return signed mean error (actual minus forecast), then mean absolute error, in million VND. A signed mean of zero can hide errors that cancel.

# Open this file in RStudio. Run the input, define the function, then compare the sample result.

# x[1]: Actual month 1
# x[2]: Actual month 2
# x[3]: Forecast month 1
# x[4]: Forecast month 2

x <- c(20, 24, 22, 22)

solve <- function(x) {
error <- x[1:2] - x[3:4]
  c(mean(error), mean(abs(error)))
}

# Expected sample line: 0 2

cat(round(solve(x), 4), "\n")
