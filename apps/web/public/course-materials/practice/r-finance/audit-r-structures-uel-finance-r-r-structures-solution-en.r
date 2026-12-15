# R for Finance. Run in RStudio.
# The two results are −0.4544% and +1%; the subtraction is in percentage points, not percent of the arithmetic sum.

# 1. Original practice inputs
move_pct <- c(-12,12,1)

# 2. Calculation and result
compound <- 100 * (prod(1 + move_pct/100) - 1)
answer <- compound - sum(move_pct)
cat(round(answer,4), "\n")
# Expected output: -1.4544
