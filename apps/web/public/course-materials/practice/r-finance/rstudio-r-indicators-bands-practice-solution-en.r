# Reject a guaranteed-coverage interpretation

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. For each target i, use exactly rows i−width through i−1. Calculate mean and sample SD of those closes.
# 2. Set the upper and lower thresholds as center ± k × SD. Count upper and lower breaches over identical target dates.
# 3. Read width as 2k × SD and compare it with the price scale. Estimate how often closes exceed the bands using a later sample rather than assuming normal coverage.

d <- read.csv("riverbank-indicators.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 18
k <- 2.5
first <- 119

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
x <- d$close
stopifnot(all(is.finite(x) & x > 0))
stopifnot(first > width, width >= 2, k > 0)
i <- seq.int(first, length(x))
roll <- t(vapply(i, function(j) {
  window <- x[seq.int(j - width, j - 1)]
  c(mean(window), sd(window))
}, numeric(2)))
upper <- roll[, 1] + k * roll[, 2]
lower <- roll[, 1] - k * roll[, 2]
show("Target count / upper / lower breaches", c(length(i), sum(x[i] > upper), sum(x[i] < lower)))
show("Last lower / close / upper / width", c(tail(lower, 1), tail(x, 1), tail(upper, 1), tail(upper - lower, 1)))

# The wider band counts weakly fewer violations; it still does not imply any fixed population probability or trade guarantee.
