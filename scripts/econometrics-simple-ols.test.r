for (file in c("simple-ols.r", "simple-ols-vi.r")) {
  env <- new.env()
  sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file), envir = env)
  runs <- env$runs
  kg <- env$fit_simple(runs)
  near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))
  stopifnot(near(kg$slope, 3), near(kg$intercept, 9),
            near(kg$r_squared, 315 / 347), near(kg$residual_sd, 2),
            near(sum(kg$rows$residual), 0),
            near(sum(runs$machine_hours * kg$rows$residual), 0),
            kg$rows$residual[kg$rows$run_id == "B"] < 0)

  runs$output_g <- 1000 * runs$output_kg
  g <- env$fit_simple(runs, "output_g")
  stopifnot(near(g$r_squared, kg$r_squared), near(g$slope, 1000 * kg$slope),
            near(g$intercept, 1000 * kg$intercept),
            near(g$rows$fit, 1000 * kg$rows$fit),
            near(g$rows$residual, 1000 * kg$rows$residual),
            near(g$residual_sd, 1000 * kg$residual_sd))

  runs$machine_hours <- rep(3, nrow(runs))
  failure <- tryCatch(env$fit_simple(runs), error = conditionMessage)
  stopifnot(identical(failure, "Machine hours do not vary."))
  runs <- env$runs
  runs$output_kg[1] <- NA
  failure <- tryCatch(env$fit_simple(runs), error = conditionMessage)
  stopifnot(identical(failure, "Supply at least three complete numeric runs."))
  runs$output_kg <- 5
  failure <- tryCatch(env$fit_simple(runs), error = conditionMessage)
  stopifnot(identical(failure, "Output does not vary; R-squared is undefined."))
}
