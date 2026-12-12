# Econometrics I: Lab solution.
# Put this file and panel-keys.r in the same folder.
# Set RStudio's working directory to that folder before running the full script.
source("panel-keys.r", encoding = "UTF-8")

# Add the missing firm-year, then confirm that a second copy fails.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

extra <- data.frame(firm_id = "C", year = 2025L, output = 58)
updated <- rbind(records, extra)
result <- compare_years(updated, 2024L, 2025L)
print(result)
stopifnot(result$change[result$firm_id == "C"] == 8)
message <- tryCatch(compare_years(rbind(updated, extra), 2024L, 2025L),
                    error = conditionMessage)
print(message)
stopifnot(identical(message, "Duplicate firm-year key"))
