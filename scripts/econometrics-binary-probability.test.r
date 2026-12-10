for (file in c("binary-probability.r", "binary-probability-vi.r")) {
  env <- new.env()
  invisible(capture.output(sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file), envir = env)))
  data <- env$make_requests()
  fitted <- env$fit_binary(data)
  at <- function(days) env$compare_probabilities(fitted, days)
  near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE, tolerance = 1e-6))
  stopifnot(nrow(data) == 300L, all(vapply(fitted$models, nobs, integer(1)) == 300L))
  stopifnot(at(3)$inside_both_wait_ranges, at(7)$inside_both_wait_ranges,
            near(at(3)$gap_pp, c(14.666667, 14.02864, 14.28699)),
            near(at(7)$gap_pp, c(14.666667, 17.02012, 16.60245)),
            !at(15)$inside_both_wait_ranges,
            at(15)$probabilities["no_reminder", "lpm"] < 0,
            all(at(15)$probabilities[, c("logit", "probit")] > 0),
            all(at(15)$probabilities[, c("logit", "probit")] < 1))
  boundary <- data
  boundary$done[1L] <- 2L
  failure <- function(input) tryCatch(env$fit_binary(input), error = conditionMessage)
  stopifnot(identical(failure(boundary), "Use valid days and 0/1 labels."))
  boundary <- data
  boundary$done[boundary$days == 1 & boundary$reminder == 0] <- 1L
  stopifnot(identical(failure(boundary), "This lab expects both outcomes in each fitted profile."))
}
