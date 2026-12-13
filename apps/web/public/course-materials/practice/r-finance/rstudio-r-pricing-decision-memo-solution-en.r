# Write a bounded claim about fund outperformance

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Fit market, size and value on the chosen dates. Use `summary(fit)$coefficients` to extract the intercept estimate and conventional standard error.
# 2. Read the interval from `confint(fit, level = ...)`. It uses the regression's classical inference; its interpretation depends on the specification and error assumptions.
# 3. Locate the largest absolute residual but report its signed value and month. A large residual may justify investigation, not automatic deletion.

d <- read.csv("riverbank-pricing.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

first <- 65
last <- 96
level <- 0.95

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
d$fund_excess <- d$fund_pct - d$rf_pct
d$mkt <- d$market_pct - d$rf_pct
keep <- complete.cases(d[c("fund_excess", "mkt", "size_pct", "value_pct")])
i <- seq.int(first, last)
z <- d[i[keep[i]], ]
fit <- lm(fund_excess ~ mkt + size_pct + value_pct, z)
a <- summary(fit)$coefficients["(Intercept)", ]
e <- residuals(fit)
j <- which.max(abs(e))
show("Alpha / SE (pp)", a[1:2])
show("Lower / upper interval (pp)", confint(fit, level = level)["(Intercept)", ])
show("Largest residual month", z$date[j])
show("Signed residual (pp)", e[j])

# Compare full-period and recent estimates as two questions. A sign or confidence interval alone cannot establish skill, causality, or future excess returns.
