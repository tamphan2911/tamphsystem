# R for Finance. Run in RStudio.
# Convert the rate only once. Print net change, not the closing balance.

# 1. Original practice inputs
opening <- 150
rate_percent <- 8
fee <- 5

# 2. Calculation and result
interest <- opening * rate_percent / 100
closing <- opening + interest - fee
answer <- closing - opening
cat(answer, "\n")
# Expected output: 7
