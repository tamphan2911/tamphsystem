# Investigate cancellation across intraday segments

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. In the same window compute RVₜ = firstₜ² + secondₜ² in squared percentage points. Take the square root of mean(RV) to express typical daily realized volatility in percentage points.
# 2. Separately calculate sample SD of combined daily log changes; it centers their mean rather than summing within-day squares.
# 3. Count opposite-sign intraday moves. In a day with +2 and −2 log points, the full-day change is zero while realized variance is 8.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

from <- 100
to <- 111

i <- seq.int(from, to)
a <- d$first_log_pct[i]
b <- d$second_log_pct[i]
rv <- a^2 + b^2
show("Daily realized volatility / close-to-close SD (pp)", c(sqrt(mean(rv)), sd(a + b)))
show("Mean realized variance (pp squared)", mean(rv))
show("Opposite-sign days", sum(a * b < 0))
