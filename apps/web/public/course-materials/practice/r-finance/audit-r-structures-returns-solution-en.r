# R for Finance. Run in RStudio.
# The endpoint return is 4%. Every one-step pair touches at least one missing price, so all three daily returns are unknown.

# 1. Original practice inputs
prices <- c(84,NA,NA,87.36)

# 2. Calculation and result
last <- length(prices)
unit_returns <- prices[-1] / prices[-last] - 1
answer <- c(100 * (prices[last] / prices[1] - 1), sum(is.na(unit_returns)))
cat(round(answer,4), "\n")
# Expected output: 4 3
