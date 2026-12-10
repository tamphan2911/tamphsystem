for (file in c("multiple-ols.r", "multiple-ols-vi.r")) {
  env <- new.env()
  sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file), envir = env)
  near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))
  result <- env$compare_models(env$shops)
  stopifnot(identical(result$used, LETTERS[1:8]), identical(result$excluded, "I"),
            near(result$hours_simple, 6), near(result$hours_adjusted, 2),
            near(result$staff_adjusted, 4),
            near(result$r_squared, c(0.90, 0.98)),
            result$adjusted_r_squared[2] > result$adjusted_r_squared[1])

  updated <- env$shops
  updated$staff[9] <- 4
  with_i <- env$compare_models(updated)
  direct <- lm(orders ~ hours + staff, data = updated)
  stopifnot(identical(with_i$used, LETTERS[1:9]), length(with_i$excluded) == 0,
            near(with_i$hours_adjusted, coef(direct)["hours"]),
            near(with_i$hours_adjusted, 158 / 23),
            with_i$r_squared[2] > with_i$r_squared[1],
            with_i$adjusted_r_squared[2] < with_i$adjusted_r_squared[1])

  updated$staff <- updated$hours
  failure <- tryCatch(env$compare_models(updated), error = conditionMessage)
  stopifnot(identical(failure, "The model cannot estimate separate slopes."))
}
