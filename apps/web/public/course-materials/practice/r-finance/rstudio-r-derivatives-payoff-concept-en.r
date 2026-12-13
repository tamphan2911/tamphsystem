# Draw payoff and profit on separate lines

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. Use the quoted strike and expiry price from one contract case. Choose call or put and compute the nonnegative long payoff.
# 2. Multiply both payoff and premium by signed position units. For negative position the premium has been received, so profit becomes premium less payoff for one written unit.
# 3. Solve long profit = 0. The call break-even is K+premium; the put break-even is K−premium if it is nonnegative. Separate a payoff chart from a profit chart.

d <- read.csv("riverbank-derivatives.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

case_id <- "D01"
kind <- "call"
position <- 1

z <- d[d$case_id == case_id, ]
stopifnot(nrow(z) == 1)
stopifnot(kind %in% c("call", "put"))
pay <- function(s) if (kind == "call") pmax(s - z$strike, 0) else pmax(z$strike - s, 0)
cash <- position * pay(z$expiry_spot)
profit <- cash - position * z$premium
show("Strike / expiry underlying price", c(z$strike, z$expiry_spot))
show("Position payoff / initial premium paid / nominal profit", c(cash, position * z$premium, profit))
show("Long break-even underlying price", z$strike + if (kind == "call") z$premium else -z$premium)

s <- seq(.75 * z$strike, 1.35 * z$strike, length.out = 160)
payoff <- position * pay(s)
net <- payoff - position * z$premium
matplot(s, cbind(payoff, net), type = "l", lwd = 2, lty = c(1, 2),
        col = c("#306582", "#a6462c"), xlab = "Underlying price at expiry",
        ylab = "Position cash", main = "Payoff and profit are distinct")
abline(h = 0, col = "gray65")
legend("topleft", c("Payoff", "Profit after premium"), col = c("#306582", "#a6462c"),
       lty = c(1, 2), lwd = 2, bty = "n")
