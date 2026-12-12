# Econometrics I: Lab solution.
# Put this file and monthly-lags.r in the same folder.
# Set RStudio's working directory to that folder before running the full script.
source("monthly-lags.r", encoding = "UTF-8")

# Remove June and check calendar gaps instead of using the prior row as the prior month.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

months <- make_months()
baseline <- compare_series(months)
gapped <- compare_series(months[months$month != as.Date("2024-06-01"), ])
aligned <- gapped$aligned[gapped$aligned$month %in% as.Date(c("2024-07-01", "2024-08-01")), ]
print(aligned)
print(c(baseline_rows = length(baseline$used), revised_rows = length(gapped$used),
        baseline_pairs = baseline$residual_adjacent_pairs,
        revised_pairs = gapped$residual_adjacent_pairs))
stopifnot(length(gapped$used) == 21L, gapped$residual_adjacent_pairs == 19L,
          is.na(aligned$previous_month[1]), aligned$orders_change[2] == 4)
