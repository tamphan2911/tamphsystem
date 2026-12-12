# Econometrics I: Lab solution.
# Put this file and joint-f.r in the same folder.
# Set RStudio's working directory to that folder before running the full script.
source("joint-f.r", encoding = "UTF-8")

# Fit both equations again after marking the reminder entry missing.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

original <- compare_nested(shops)
updated <- shops
updated$reminders[12] <- NA
revised <- compare_nested(updated)
print(list(original_F = original$F, original_df = original$df,
           original_p = original$p, reminder_interval = original$intervals["reminders", ],
           revised_F = revised$F, revised_df = revised$df, revised_p = revised$p))
stopifnot(identical(revised$excluded, "L"),
          identical(unname(revised$df), c(2L, 7L)),
          abs(revised$F - 25.36804) < 0.0001)
