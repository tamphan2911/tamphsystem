# R for Finance. Run in RStudio.
# A left join keeps all holdings. Count unknown sleeve assignments; do not drop those IDs.

# 1. Original practice inputs
positions <- data.frame(id=c("0007","0012","0045","0099"),shares=c(10,15,8,9))
lookup <- data.frame(id=c("0007","0012"),sleeve=c("Equity","Income"))

# 2. Calculation and result
# Write your code here, then check output order and units.
