# Econometrics I: Lab solution.
# Put this file and binary-probability.r in the same folder.
# Set RStudio's working directory to that folder before running the full script.
source("binary-probability.r", encoding = "UTF-8")

# Inspect both within-range profiles before using the deliberately unsupported 15-day comparison.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

fit <- fit_binary(make_requests())
days3 <- compare_probabilities(fit, 3)
days7 <- compare_probabilities(fit, 7)
days15 <- compare_probabilities(fit, 15)
print(rbind(days3 = days3$gap_pp, days7 = days7$gap_pp))
print(days15$probabilities)
stopifnot(days3$inside_both_wait_ranges, days7$inside_both_wait_ranges,
          !days15$inside_both_wait_ranges, days15$probabilities["no_reminder", "lpm"] < 0)
