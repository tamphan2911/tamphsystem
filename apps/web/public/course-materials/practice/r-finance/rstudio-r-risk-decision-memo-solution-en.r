# Recommend monitoring without a guarantee of safety

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Fix the initial train/test division and confidence level. Compute the fixed threshold from days 1 through train.
# 2. For target day j compute rolling VaR from j−W through j−1. Use the same quantile convention in both methods and never include j in its own threshold.
# 3. Count total breaches and the longest run of consecutive breaches. Report counts and test length together. Compare with N(1 − p) only as a diagnostic reference, not a pass rule.

d <- read.csv("riverbank-risk.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

train <- 72
window <- 48
p <- 0.9

loss <- -d$audit_pct
q <- function(x) as.numeric(quantile(x, p, type = 1))
target <- seq.int(train + 1, length(loss))
stopifnot(window <= train)
fixed <- q(loss[seq_len(train)])
rolling <- vapply(target, function(j) q(loss[seq.int(j - window, j - 1)]), numeric(1))
a <- loss[target] > fixed
b <- loss[target] > rolling
run <- function(x) { runs <- rle(x); max(c(0L, runs$lengths[runs$values])) }
show("Test days / nominal exceptions", c(length(target), length(target) * (1 - p)))
show("Fixed / rolling exceptions", c(sum(a), sum(b)))
show("Longest fixed / rolling breach run", c(run(a), run(b)))

# Lower confidence creates a different monitoring objective. Report both dates and error rates at their own confidence levels rather than endorsing the version with fewer exceptions.
