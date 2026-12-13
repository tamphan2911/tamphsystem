# Document why a labeled row may lack a feature

# The settings below are for the independent case. Compare matching output lines with the starter and explain what changed in the units stated in the lesson.

# 1. Parse and sort the dates. Check every consecutive label is seven days apart so a one-row shift actually means one week.
# 2. Pair each row t's features with row t+1's balance and target date. Store the current and target dates separately.
# 3. Use only training labels already observed by the cutoff. If the latest available week is cut, permissible training pairs have origin < cut; the forecast issued at cut targets the next week.

d <- read.csv("riverbank-prediction.csv", stringsAsFactors = FALSE)
show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\n", sep = "")
}

origin <- 9
cut <- 90

d$date <- as.Date(d$date)
stopifnot(!anyNA(d$date), !anyDuplicated(d$date))
d <- d[order(d$date), ]
stopifnot(all(diff(d$date) == 7))
z <- head(d, -1)
z$target <- tail(d$balance_bn, -1)
z$target_date <- tail(d$date, -1)
z$gain <- z$target - z$balance_bn
z$origin <- seq_len(nrow(z))
stopifnot(origin >= 1, origin <= nrow(z))
j <- z[origin, ]
show("Origin / target date", format(c(j$date, j$target_date)))
show("Current / next balance / change (bn VND)", c(j$balance_bn, j$target, j$gain))
show("Complete flow at origin", if (is.na(j$flow_bn)) "no" else "yes")
show("Training pairs available by cutoff / evaluation pairs", c(sum(z$origin < cut), sum(z$origin >= cut)))

# Flow is absent on row 9. The future balance can be scored eventually, but strict multi-feature prediction requires fallback that week.
