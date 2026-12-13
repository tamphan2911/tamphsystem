# Assess correlated factors and exposure stability

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Construct the monthly fund and market excess returns, and choose complete rows for all candidate inputs once.
# 2. Fit the single-factor model and the market/size/value model on the same months. Compare their market slopes and residual SDs.
# 3. Check factor co-movement, coefficient uncertainty and economic meaning before interpreting a slope. A smaller in-sample residual SD is not out-of-sample evidence.

d <- read.csv("riverbank-pricing.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

first <- 56
last <- 95

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
d$fund_excess <- d$fund_pct - d$rf_pct
d$mkt <- d$market_pct - d$rf_pct
keep <- complete.cases(d[c("fund_excess", "mkt", "size_pct", "value_pct")])
i <- seq.int(first, last)
z <- d[i[keep[i]], ]
one <- lm(fund_excess ~ mkt, z)
many <- lm(fund_excess ~ mkt + size_pct + value_pct, z)
stopifnot(many$rank == 4)
show("Matched months", nrow(z))
show("One-factor beta; market / size / value slopes", c(coef(one)[["mkt"]], coef(many)[-1]))
show("One / multiple residual SD (pp)", c(sd(residuals(one)), sd(residuals(many))))
show("Size-value correlation", cor(z$size_pct, z$value_pct))

# Read factor correlation and partial coefficients side by side. An exposure shift is a hypothesis to check, not automatically a feature-definition error.
