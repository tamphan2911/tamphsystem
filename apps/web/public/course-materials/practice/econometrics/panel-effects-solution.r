# Econometrics I: Lab solution.
# Put this file and panel-effects.r in the same folder.
# Set RStudio's working directory to that folder before running the full script.
source("panel-effects.r", encoding = "UTF-8")

# Compare a missing firm-year and a separate predictor that varies only by year.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

data <- make_panel()
base <- compare_panel(data)
unbalanced <- compare_panel(data[!(data$firm == "C" & data$year == 2023), ])
print(rbind(baseline = base$slopes, unbalanced = unbalanced$slopes))
print(unbalanced$rows_per_firm)
stopifnot(identical(as.integer(unbalanced$rows_per_firm), c(4L, 4L, 3L, 4L)),
          abs(unbalanced$slopes[4] - 2) < 0.0001)
year_only <- data
year_only$training_hours <- year_only$year
message <- tryCatch(compare_panel(year_only), error = conditionMessage)
print(message)
stopifnot(identical(message, "Separate training, firm and year effects cannot be estimated."))
