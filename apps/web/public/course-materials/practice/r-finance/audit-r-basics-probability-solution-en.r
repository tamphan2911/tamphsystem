# R for Finance. Run in RStudio.
# All three inputs use the percent scale. Keep the output as a probability between zero and one.

# 1. Original practice inputs
average <- 2
spread <- 4
target <- 1

# 2. Calculation and result
answer <- pnorm(target, mean=average, sd=spread)
cat(round(answer,4), "\n")
# Expected output: 0.4013
