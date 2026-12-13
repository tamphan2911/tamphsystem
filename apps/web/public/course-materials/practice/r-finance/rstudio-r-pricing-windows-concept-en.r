# Read a rolling market beta chart

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. Specify a width and a last available month. For end j, fit on j−width+1 through j. Exclude no observations unless the full-model input is missing, and require the full width here.
# 2. End-label each market slope; compare first, last and range with the chosen window length.
# 3. Compare shorter and longer windows using the same last month. A shorter one reacts faster but can drift more from random errors.

d <- read.csv("riverbank-pricing.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 36
last <- 96

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
d$fund_excess <- d$fund_pct - d$rf_pct
d$mkt <- d$market_pct - d$rf_pct
keep <- complete.cases(d[c("fund_excess", "mkt", "size_pct", "value_pct")])
ends <- seq.int(width, last)
betas <- vapply(ends, function(j) {
  i <- seq.int(j - width + 1, j)
  stopifnot(all(keep[i]))
  coef(lm(fund_excess ~ mkt + size_pct + value_pct, d[i, ]))[["mkt"]]
}, numeric(1))
show("First / last window ends", d$date[ends[c(1, length(ends))]])
show("First / last beta", c(betas[1], tail(betas, 1)))
show("Minimum / maximum beta", range(betas))

plot(as.Date(d$date[ends]), betas, type = "l", lwd = 2, col = "#306582",
     xlab = "Last month available", ylab = "Market slope",
     main = "The estimated exposure depends on the window")
abline(h = 1, col = "#a6462c", lty = 2)
