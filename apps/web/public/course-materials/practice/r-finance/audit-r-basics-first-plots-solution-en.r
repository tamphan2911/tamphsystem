# R for Finance. Run in RStudio.
# Reorder amounts with their dates. The revised total is 195 and the mean is 65 across three observed days.

# 1. Original practice inputs
dates <- as.Date(c("2026-03-11","2026-03-09","2026-03-10"))
deposits <- c(120,75,0)

# 2. Calculation and result
index <- order(dates)
plot(dates[index], deposits[index], type="b", xlab="Date", ylab="Deposits (thousand VND)")
cat(sum(!is.na(deposits)), sum(deposits, na.rm=TRUE), "\n")
# Expected output: 3 195
