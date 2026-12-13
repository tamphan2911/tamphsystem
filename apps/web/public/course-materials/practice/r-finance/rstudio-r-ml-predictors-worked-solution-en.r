# Evaluate an explicit missing-flow fallback

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Restrict both fits to the same complete training rows. Estimate the simple model and the model with balance, spread, flow, and program indicator.
# 2. For both models score the exact same complete holdout rows and report coverage out of all eligible targets.
# 3. For an operational comparison, fall back to the simple fit on missing-feature rows, then score the complete deployment rule on all targets. Do not re-fit within the holdout.

d <- read.csv("riverbank-prediction.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cut <- 100
end <- 147

d$date <- as.Date(d$date)
stopifnot(!anyNA(d$date), !anyDuplicated(d$date))
d <- d[order(d$date), ]
stopifnot(all(diff(d$date) == 7))
z <- head(d, -1)
z$target <- tail(d$balance_bn, -1)
z$target_date <- tail(d$date, -1)
z$gain <- z$target - z$balance_bn
z$origin <- seq_len(nrow(z))
training <- z[z$origin < cut, ]
known <- complete.cases(training[c("balance_bn", "spread_bp", "flow_bn", "campaign", "target")])
training <- training[known, ]
simple <- lm(target ~ balance_bn, training)
multi <- lm(target ~ balance_bn + spread_bp + flow_bn + campaign, training)
stopifnot(multi$rank == 5)
mae <- function(e) mean(abs(e))
rmse <- function(e) sqrt(mean(e^2))
test <- z[z$origin >= cut & z$origin <= end, ]
eligible <- complete.cases(test[c("balance_bn", "spread_bp", "flow_bn", "campaign")])
base <- predict(simple, newdata = test)
enriched <- predict(multi, newdata = test[eligible, ])
fallback <- base
fallback[eligible] <- enriched
show("All / matched targets", c(nrow(test), sum(eligible)))
show("Matched simple / multi MAE", c(mae(test$target[eligible] - base[eligible]), mae(test$target[eligible] - enriched)))
show("All-target simple / fallback MAE", c(mae(test$target - base), mae(test$target - fallback)))

# The fallback uses both models yet produces one forecast per eligible date. This is the real deployment quantity, separate from a best-case comparison on complete rows.
