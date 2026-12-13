# Check benchmark sensitivity across early and late samples

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Check one row per month and sort before slicing. Subtract cash from both gross returns. Do not subtract it again from long-minus-short factor spreads.
# 2. Fit `lm(fund_excess ~ mkt)` with an intercept. As a check on the resulting slope compute covariance(fund, market)/variance(market) on exactly the same rows.
# 3. Use a forecast slope in the declared units: if the market input goes from 2% to 3%, the fitted excess fund change rises by beta points, not by beta times the level of the fund.

d <- read.csv("riverbank-pricing.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

first <- 65
last <- 96

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
d$fund_excess <- d$fund_pct - d$rf_pct
d$mkt <- d$market_pct - d$rf_pct
keep <- complete.cases(d[c("fund_excess", "mkt", "size_pct", "value_pct")])
z <- d[seq.int(first, last), ]
stopifnot(all(is.finite(z$fund_excess)), all(is.finite(z$mkt)))
fit <- lm(fund_excess ~ mkt, z)
show("First fund / market excess (%)", c(z$fund_excess[1], z$mkt[1]))
show("Regression beta / covariance beta / correlation",
     c(coef(fit)[["mkt"]], cov(z$fund_excess, z$mkt) / var(z$mkt), cor(z$fund_excess, z$mkt)))

# Compare lower exposure with all other outputs before assuming the fund has no market risk. Both periods contain market variation.
