for (file in c("panel-effects.r", "panel-effects-vi.r")) {
  env <- new.env()
  invisible(capture.output(sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file), envir = env)))
  near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE, tolerance = 1e-6))
  data <- env$make_panel()
  baseline <- env$compare_panel(data)
  stopifnot(near(baseline$slopes, c(9.17, 10.8, 2.65, 2)),
            identical(as.integer(baseline$rows_per_firm), rep(4L, 4)))
  removed <- data[!(data$firm == "C" & data$year == 2023), ]
  unbalanced <- env$compare_panel(removed)
  stopifnot(identical(as.integer(unbalanced$rows_per_firm), c(4L, 4L, 3L, 4L)),
            near(unbalanced$slopes, c(9.546429, 10.991857, 3.205882, 2)))
  stopifnot(near(env$compare_panel(data[nrow(data):1, ])$slopes, baseline$slopes))
  failure <- function(records) tryCatch(env$compare_panel(records), error = conditionMessage)
  stopifnot(identical(failure(rbind(data, data[1L, ])), "Duplicate firm-year."))
  constants <- data
  constants$training_hours <- as.integer(factor(constants$firm))
  stopifnot(identical(failure(constants), "Training hours do not vary within firms."))
  same_by_year <- data
  same_by_year$training_hours <- same_by_year$year
  stopifnot(identical(failure(same_by_year), "Separate training, firm and year effects cannot be estimated."))
}
