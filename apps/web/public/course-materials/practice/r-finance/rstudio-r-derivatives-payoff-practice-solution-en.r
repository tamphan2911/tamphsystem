# Evaluate expiry scenarios without assigning probabilities

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Use the quoted strike and expiry price from one contract case. Choose call or put and compute the nonnegative long payoff.
# 2. Multiply both payoff and premium by signed position units. For negative position the premium has been received, so profit becomes premium less payoff for one written unit.
# 3. Solve long profit = 0. The call break-even is K+premium; the put break-even is K−premium if it is nonnegative. Separate a payoff chart from a profit chart.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D08"
kind <- "call"
position <- 4

z <- d[d$case_id == case_id, ]
stopifnot(nrow(z) == 1)
stopifnot(kind %in% c("call", "put"))
pay <- function(s) if (kind == "call") pmax(s - z$strike, 0) else pmax(z$strike - s, 0)
cash <- position * pay(z$expiry_spot)
profit <- cash - position * z$premium
show("Strike / expiry underlying price", c(z$strike, z$expiry_spot))
show("Position payoff / initial premium paid / nominal profit", c(cash, position * z$premium, profit))
show("Long break-even underlying price", z$strike + if (kind == "call") z$premium else -z$premium)

# Four units multiply cash payoffs and premium but do not multiply the underlying break-even. These cases give outcomes, not expected values.
