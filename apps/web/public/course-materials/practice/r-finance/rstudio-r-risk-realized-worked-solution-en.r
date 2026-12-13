# Compare volatility across a changing regime

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. In the same window compute RVₜ = firstₜ² + secondₜ² in squared percentage points. Take the square root of mean(RV) to express typical daily realized volatility in percentage points.
# 2. Separately calculate sample SD of combined daily log changes; it centers their mean rather than summing within-day squares.
# 3. Count opposite-sign intraday moves. In a day with +2 and −2 log points, the full-day change is zero while realized variance is 8.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 80
to <- 96

i <- seq.int(from, to)
a <- d$first_log_pct[i]
b <- d$second_log_pct[i]
rv <- a^2 + b^2
show("Daily realized volatility / close-to-close SD (pp)", c(sqrt(mean(rv)), sd(a + b)))
show("Mean realized variance (pp squared)", mean(rv))
show("Opposite-sign days", sum(a * b < 0))

# Compare standard deviations and realized volatility on equally long windows. They need not rise in the same proportion because the cross term between intraday moves matters.
