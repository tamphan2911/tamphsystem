# R for Finance. Run in RStudio.
# Count missing closes by column in the printed instrument order. The matrix here is the editor case, not the other CSV example.

# 1. Original practice inputs
prices <- cbind("0007"=c(NA,98,NA,100),"0012"=c(78,79,80,NA))

# 2. Calculation and result
answer <- colSums(is.na(prices))
cat(unname(answer), "\n")
# Expected output: 2 1
