# Document the scope of a stress-regime recommendation

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Shift the close-of-day score back one row in the feature table so each target sees only yesterday's score. Omit the first target because its lag is unavailable.
# 2. Split by row date. Estimate a mean square for each state on training and require at least 10 training rows in each. Compute a pooled mean square as a benchmark.
# 3. Forecast test mean squares from the fixed training estimates, and compare mean absolute error relative to the realized squared shock on the same test dates.

d <- read.csv("riverbank-volatility.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cut <- 1.5
train <- 102

lag_score <- c(NA, head(d$stress_idx, -1))
state <- lag_score > cut
y <- d$shock_pct^2
learn <- seq.int(2, train)
test <- seq.int(train + 1, nrow(d))
n <- table(factor(state[learn], levels = c(FALSE, TRUE)))
stopifnot(all(n >= 10))
h <- tapply(y[learn], state[learn], mean)
pred <- ifelse(state[test], h[["TRUE"]], h[["FALSE"]])
show("Training low / high counts", as.numeric(n))
show("Low / high / pooled estimated variance", c(h, mean(y[learn])))
show("Regime / pooled test MAE", c(mean(abs(y[test] - pred)), mean(abs(y[test] - mean(y[learn])))))

# Use the sensitivity table to explain the decision. Do not claim a model has been validated on the same period used to choose its threshold.
