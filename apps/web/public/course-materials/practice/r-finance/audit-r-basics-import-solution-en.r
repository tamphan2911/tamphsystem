# R for Finance. Run in RStudio.
# Keep the identifier as text. One balance is missing; the confirmed zero is observed and adds nothing.

# 1. Original practice inputs
raw <- "account_id,balance\n0012,104\n0045,0\n0007,250\n0030,NA"

# 2. Calculation and result
ledger <- read.csv(text = raw, colClasses = c(account_id="character", balance="numeric"), na.strings="NA")
cat(sum(is.na(ledger$balance)), sum(ledger$balance, na.rm=TRUE), "\n")
# Expected output: 1 354
