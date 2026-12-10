for (file in c("functional-forms.r", "functional-forms-vi.r")) {
  env <- new.env()
  sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file), envir = env)
  near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))
  standard <- env$fit_forms(env$shops)
  compact <- env$fit_forms(env$shops, reference = "compact")
  stopifnot(near(coef(standard), c(log(80), 0.4, 0.15, 0.3)),
            near(coef(compact), c(log(80) + 0.15, 0.7, -0.15, -0.3)),
            near(fitted(standard), fitted(compact)))
  first <- env$make_contrasts(standard, 100, 0.1)
  second <- env$make_contrasts(compact, 120, 0.25)
  stopifnot(near(first$compact_gap_percent, 100 * expm1(0.15)),
            near(first$growth_percent, 100 * (1.1^c(0.4, 0.7) - 1)),
            near(second$growth_percent, 100 * (1.25^c(0.4, 0.7) - 1)),
            near(second$compact_gap_percent, 100 * expm1(0.15 + 0.3 * log(1.2))),
            second$compact_gap_percent > first$compact_gap_percent)
  invalid <- env$shops
  invalid$turnover_million[1] <- 0
  stopifnot(identical(tryCatch(env$fit_forms(invalid), error = conditionMessage),
                      "Log variables must be finite and positive."))
  invalid <- env$shops
  invalid$area_m2[invalid$format == "compact"] <- 100
  stopifnot(identical(tryCatch(env$fit_forms(invalid), error = conditionMessage),
                      "Estimate each format's slope using area variation."))
}
