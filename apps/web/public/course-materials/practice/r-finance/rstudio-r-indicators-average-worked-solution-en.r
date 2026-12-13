# Trace how EMA and SMA respond to the same close

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Compute the SMA with a one-sided filter. Before the k-th observation the full window does not exist.
# 2. Initialize EMA at that row using the first SMA, then update recursively with only the current price and previous EMA.
# 3. On one selected close compare observed price, SMA, EMA, and both price gaps. A gap is in price units, not a return or compounded growth measure.

d <- read.csv("riverbank-indicators.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 16
row <- 112

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
x <- d$close
stopifnot(all(is.finite(x) & x > 0))
stopifnot(row >= width, row <= length(x), width >= 2, width < length(x))
sma <- as.numeric(stats::filter(x, rep(1 / width, width), sides = 1))
ema <- rep(NA_real_, length(x))
ema[width] <- sma[width]
a <- 2 / (width + 1)
for (j in seq.int(width + 1, length(x))) ema[j] <- a * x[j] + (1 - a) * ema[j - 1]
show("Selected signal date", d$date[row])
show("Close / SMA / EMA", c(x[row], sma[row], ema[row]))
show("Close less SMA / EMA", c(x[row] - sma[row], x[row] - ema[row]))

# SMA replaces the oldest observation; EMA reduces the previous summary by a fixed fraction. Even on the same dates their changes need not match.
