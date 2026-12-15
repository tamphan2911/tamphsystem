# R for Finance. Run in RStudio.
# Each path is one column. Count only terminal values strictly below starting wealth; this is a synthetic exercise, not a risk estimate.

# 1. Original practice inputs
start <- 100
shocks <- cbind(c(-2,3,0),c(-3,0,2),c(0,-3,0),c(2,2,2))

# 2. Calculation and result
terminal <- start * apply(1 + shocks/100, 2, prod)
answer <- c(terminal, mean(terminal < start))
cat(round(answer,4), "\n")
# Expected output: 100.94 98.94 97 106.1208 0.5
