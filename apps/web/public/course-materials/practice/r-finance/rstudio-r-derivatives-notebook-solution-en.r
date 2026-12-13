# Reproduce an option valuation in a local R notebook

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Set the random seed, draw independent normals and simulate terminal prices. Do not average terminal prices before applying the nonlinear payoff.
# 2. Discount each payoff and take the average. Its estimated Monte Carlo standard error is sample SD of discounted payoffs divided by √paths.
# 3. Compare with the closed-form value under the same inputs. A rough 95% simulation interval is estimate ±1.96 SE; it covers numerical sampling uncertainty, not calibration or model uncertainty.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D03"
paths <- 12000
seed <- 21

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
stopifnot(paths >= 2)
RNGkind("Mersenne-Twister", "Inversion")
set.seed(seed)
ST <- S * exp((r - sigma^2 / 2) * T + sigma * sqrt(T) * rnorm(paths))
discounted <- exp(-r * T) * pmax(ST - K, 0)
est <- mean(discounted)
se <- sd(discounted) / sqrt(paths)
exact <- call(S, sigma)
show("MC price / closed form / SE", c(est, exact, se))
show("Price minus closed form", est - exact)
show("Approx. simulation interval", est + c(-1, 1) * 1.96 * se)

# With four times as many paths, SE should be roughly half, not exactly half. Preserve the closed-form comparison and do not round payoffs before averaging.
