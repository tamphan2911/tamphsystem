# Compare normal and empirical VaR under stress

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Sort the N sample losses. For 0 < p < 1, the inverse empirical distribution selects rank ceil(p × N) with R type 1.
# 2. Compare it to the normal model's quantile, mean(L) + qnorm(p) × sd(L). The latter is valid as a fitted model estimate under its distribution assumptions, not another empirical order statistic.
# 3. Translate a percent threshold to cash only after fixing the position value. For a 20-billion-VND position, 2% corresponds to 0.4 billion VND.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 73
to <- 144
p <- 0.95
field <- "stress_pct"

loss <- -d[[field]][seq.int(from, to)]
n <- length(loss)
v <- as.numeric(quantile(loss, p, type = 1))
normal <- mean(loss) + qnorm(p) * sd(loss)
show("Observations / quantile rank", c(n, ceiling(p * n)))
show("Historical / normal / maximum loss (%)", c(v, normal, max(loss)))
show("Strictly above historical VaR", sum(loss > v))

# Stress losses weakly increase at every date. Empirical VaR cannot decrease; normal VaR may respond differently because it uses the loss mean and SD rather than ranks.
