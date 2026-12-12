# Econometrics I: Lab solution.
# Put this file and regression-diagnostics.r in the same folder.
# Set RStudio's working directory to that folder before running the full script.
source("regression-diagnostics.r", encoding = "UTF-8")

# Hold the spread setting fixed when comparing curvature; the first case measures a different issue.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

spread <- check_fit(make_deliveries(spread = 0.4))
curved <- check_fit(make_deliveries(curvature = 0.25))
reduced <- check_fit(make_deliveries(curvature = 0.10))
print(list(conventional = spread$conventional["km"], hc1 = spread$hc1["km"],
           f_at_025 = curved$reset_f, f_at_010 = reduced$reset_f))
stopifnot(abs(reduced$reset_f - 40.04) < 0.0001,
          reduced$reset_f < curved$reset_f)
