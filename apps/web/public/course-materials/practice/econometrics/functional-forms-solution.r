# Econometrics I: Lab solution.
# Put this file and functional-forms.r in the same folder.
# Set RStudio's working directory to that folder before running the full script.
source("functional-forms.r", encoding = "UTF-8")

# Verify predictions survive releveling, then compare finite changes from 120 to 150 square meters.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

standard <- fit_forms(shops)
compact <- fit_forms(shops, reference = "compact")
stopifnot(near(fitted(standard), fitted(compact)))
result <- make_contrasts(compact, area = 120, growth = 0.25)
print(coef(compact))
print(result)
stopifnot(near(result$growth_percent, 100 * (1.25^c(0.4, 0.7) - 1)),
          near(result$compact_gap_percent, 100 * expm1(0.15 + 0.3 * log(1.2))))
