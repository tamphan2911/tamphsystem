# Construct one-day loss VaR

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. Sort the N sample losses. For 0 < p < 1, the inverse empirical distribution selects rank ceil(p × N) with R type 1.
# 2. Compare it to the normal model's quantile, mean(L) + qnorm(p) × sd(L). The latter is valid as a fitted model estimate under its distribution assumptions, not another empirical order statistic.
# 3. Translate a percent threshold to cash only after fixing the position value. For a 20-billion-VND position, 2% corresponds to 0.4 billion VND.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 1
to <- 100
p <- 0.95
field <- "audit_pct"

loss <- -d[[field]][seq.int(from, to)]
n <- length(loss)
v <- as.numeric(quantile(loss, p, type = 1))
normal <- mean(loss) + qnorm(p) * sd(loss)
show("Observations / quantile rank", c(n, ceiling(p * n)))
show("Historical / normal / maximum loss (%)", c(v, normal, max(loss)))
show("Strictly above historical VaR", sum(loss > v))

hist(loss, breaks = "Sturges", col = "#306582", border = "white",
     xlab = "One-day loss (%)", main = "Historical VaR is a cutoff, not a ceiling")
abline(v = v, col = "#a6462c", lty = 2, lwd = 2)
legend("topleft", "Historical VaR", lty = 2, col = "#a6462c", bty = "n")
