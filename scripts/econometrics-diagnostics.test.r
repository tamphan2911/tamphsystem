for (file in c("regression-diagnostics.r", "regression-diagnostics-vi.r")) {
  env <- new.env()
  sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file), envir = env)
  near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE, tolerance = 1e-6))
  wide <- env$check_fit(env$make_deliveries(spread = 0.4))
  stopifnot(near(wide$coefficients, c(18, 3)),
            near(wide$conventional["km"], 0.1841219),
            near(wide$hc1["km"], 0.1931481),
            wide$residual_rms["longer"] > 1.9 * wide$residual_rms["shorter"],
            near(wide$reset_f, 0))
  curved <- env$check_fit(env$make_deliveries(curvature = 0.25))
  stopifnot(near(curved$reset_f, 250.25),
            near(curved$residual_rms["longer"], curved$residual_rms["shorter"]))
  reduced <- env$check_fit(env$make_deliveries(curvature = 0.1))
  stopifnot(near(reduced$reset_f, 40.04),
            reduced$reset_f < curved$reset_f)
  invalid <- env$make_deliveries()
  invalid$km <- rep(c(1, 2), nrow(invalid) / 2L)
  stopifnot(identical(tryCatch(env$check_fit(invalid), error = conditionMessage),
                      "Three distinct distances are needed for the square term."))
}
