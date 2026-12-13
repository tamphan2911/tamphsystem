# Explain the difference between valuation and settlement cash

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Convert r and σ from annual percent to decimals and keep T in years. Compute d1 and d2 from log moneyness log(S/K), then use the normal cumulative function.
# 2. Use European put–call parity P = C − S + Kexp(−rT) in this no-dividend setup. Reconcile C−P with S−present-value(strike).
# 3. Estimate call delta and gamma with symmetric spot bumps. Estimate call vega per +1 volatility percentage point with centered bumps of ±0.005 in decimal volatility, a total width of one point.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D07"
step <- 0.2

z <- d[d$case_id == case_id, ]
stopifnot(nrow(z) == 1)
S <- z$spot
K <- z$strike
r <- z$rate_pct / 100
sigma <- z$vol_pct / 100
T <- z$tenor_years
stopifnot(S > 0, K > 0, sigma > 0, T > 0)
call <- function(s, v) {
  d1 <- (log(s / K) + (r + v^2 / 2) * T) / (v * sqrt(T))
  d2 <- d1 - v * sqrt(T)
  s * pnorm(d1) - K * exp(-r * T) * pnorm(d2)
}
stopifnot(S > step, sigma > .005)
C <- call(S, sigma)
P <- C - S + K * exp(-r * T)
above <- call(S + step, sigma)
below <- call(S - step, sigma)
show("Call / put per unit", c(C, P))
show("Parity C minus P / spot minus discounted strike", c(C - P, S - K * exp(-r * T)))
show("Delta / gamma / vega per volatility point",
     c((above - below) / (2 * step), (above - 2 * C + below) / step^2,
       call(S, sigma + .005) - call(S, sigma - .005)))

# Neither valuation number replaces the futures cash flow or option's observed expiry profit. State no dividends, European exercise, inputs and uncertainty.
