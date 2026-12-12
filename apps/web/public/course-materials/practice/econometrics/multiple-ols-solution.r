# Econometrics I: Lab solution.
# Put this file and multiple-ols.r in the same folder.
# Set RStudio's working directory to that folder before running the full script.
source("multiple-ols.r", encoding = "UTF-8")

# Restore shop I on both fits, then inspect a deliberately collinear design.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

updated <- shops
updated$staff[9L] <- 4
result <- compare_models(updated)
print(result)
stopifnot(length(result$used) == 9, near(result$hours_adjusted, 158 / 23),
          result$r_squared[2] > result$r_squared[1],
          result$adjusted_r_squared[2] < result$adjusted_r_squared[1])
collinear <- updated
collinear$staff <- collinear$hours
message <- tryCatch(compare_models(collinear), error = conditionMessage)
print(message)
stopifnot(identical(message, "The model cannot estimate separate slopes."))
