# Distinguish turnover from days available

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Sort dates and calculate a trailing mean including the signal close, never using a centered window. Begin evaluation after the training cutoff and when the SMA exists.
# 2. Assign the signal from row i to execution and payoff on row i+1. A flat position earns zero in this example.
# 3. Apply two fees per traded day: if cost is k basis points per side (100 bp = 1%), net growth is (1−k/10000)² times gross growth. Compare to an always-long open-to-close baseline with identical fees and targets.

d <- read.csv("riverbank-indicators.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

width <- 18
train <- 115
cost_bp <- 10

stopifnot(!anyDuplicated(d$date))
d <- d[order(d$date), ]
x <- d$close
stopifnot(all(is.finite(x) & x > 0))
stopifnot(all(d$open > 0), train >= width)
sma <- as.numeric(stats::filter(x, rep(1 / width, width), sides = 1))
target <- seq.int(train + 1, nrow(d))
position <- as.integer(x[target - 1] > sma[target - 1])
g <- d$close[target] / d$open[target]
gain <- (1 - cost_bp / 10000)^2 * g
net <- ifelse(position == 1, gain, 1)
show("First signal / first target", d$date[c(target[1] - 1, target[1])])
show("Scored sessions / positions taken", c(length(target), sum(position)))
show("Strategy / always-long net cumulative (%)", 100 * (c(prod(net), prod(gain)) - 1))

# The always-long baseline is unchanged. Trade counts help explain cost exposure, but the ranking also depends on the open-to-close outcomes on selected days.
