# R for Finance. Run in RStudio.
# Subtract both fees from the same gross balance. The last number is second minus first.

# 1. Original practice inputs
opening <- 100
rate_percent <- 6
fees <- c(9,2)

# 2. Calculation and result
closing <- opening * (1 + rate_percent / 100) - fees
cat(closing[1], closing[2], closing[2]-closing[1], "\n")
# Expected output: 97 104 7
