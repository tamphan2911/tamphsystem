# Diagnose a persistent underprediction episode

# Keep the CSV filename unchanged in your R working directory (getwd()). Run the starter once, then edit only the settings to match the independent case.

# 1. Freeze both fits using labels known before evaluation begins. Score an early validation block and a later test block without refitting. For missing features use the same fixed fallback rule.
# 2. Compute signed bias and RMSE by target period. Compare multiple predictors with fallback against last observed balance on exactly the same dates.
# 3. Plot signed errors in order. Use the period split and missing feature coverage to investigate drift. If you change the model after examining the final period, reserve new future data.

d <- read.csv("riverbank-prediction.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

cut <- 86
middle <- 112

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
test <- z[z$origin >= cut, ]
ok <- complete.cases(test[c("balance_bn", "spread_bp", "flow_bn", "campaign")])
pred <- predict(simple, newdata = test)
pred[ok] <- predict(multi, newdata = test[ok, ])
error <- test$target - pred
base <- test$target - test$balance_bn
group <- ifelse(test$origin < middle, "validation", "final")
for (label in c("validation", "final")) {
  j <- group == label
  show(paste(label, "count / complete"), c(sum(j), sum(ok[j])))
  show(paste(label, "bias / model RMSE / naive RMSE"), c(mean(error[j]), rmse(error[j]), rmse(base[j])))
}

plot(test$target_date, error, type = "b", pch = 16, col = "#306582",
     ylab = "Forecast error (billion VND)", xlab = "Target week",
     main = "Positive errors indicate underprediction")
abline(h = 0, col = "gray50", lty = 2)
abline(v = test$target_date[which(group == "final")[1]], col = "#a6462c", lty = 3, lwd = 2)
legend("topleft", "Final test begins", col = "#a6462c", lty = 3, bty = "n")
