for (file in c("joint-f.r", "joint-f-vi.r")) {
  env <- new.env()
  sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file), envir = env)
  near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE, tolerance = 1e-6))
  full <- env$compare_nested(env$shops)
  stopifnot(length(full$used) == 12, length(full$excluded) == 0,
            identical(unname(full$df), c(2L, 8L)),
            near(full$F, 35.97122), near(full$p, 0.0001002883),
            near(full$intervals["reminders", ], c(1.231301, 4.435366)))
  updated <- env$shops
  updated$reminders[12] <- NA
  revised <- env$compare_nested(updated)
  stopifnot(identical(revised$excluded, "L"),
            identical(unname(revised$df), c(2L, 7L)),
            near(revised$F, 25.36804), near(revised$p, 0.000620551))
  updated$reminders <- updated$signs
  failure <- tryCatch(env$compare_nested(updated), error = conditionMessage)
  stopifnot(identical(failure, "The specified restrictions lack full rank."))
}
