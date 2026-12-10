for (file in c("monthly-lags.r", "monthly-lags-vi.r")) {
  env <- new.env()
  invisible(capture.output(sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file), envir = env)))
  months <- env$make_months()
  full <- env$compare_series(months)
  near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE, tolerance = 1e-6))
  stopifnot(length(full$used) == 23L, full$residual_adjacent_pairs == 22L,
            near(full$r_squared, c(0.9657601, 7.139182e-6)),
            near(full$residual_pair_correlation, 0.1134603),
            full$aligned$orders_change[2L] == 23)
  stopifnot(identical(env$compare_series(months[24:1, ])$used, full$used))

  missing_month <- months[months$month != as.Date("2024-06-01"), ]
  compared <- env$compare_series(missing_month)
  july <- compared$aligned[compared$aligned$month == as.Date("2024-07-01"), ]
  august <- compared$aligned[compared$aligned$month == as.Date("2024-08-01"), ]
  stopifnot(length(compared$used) == 21L, compared$residual_adjacent_pairs == 19L,
            is.na(july$previous_month), is.na(july$orders_change),
            identical(august$previous_month, as.Date("2024-07-01")),
            august$orders_change == 4)
  stopifnot(identical(tryCatch(env$add_lags(rbind(months, months[1L, ])), error = conditionMessage),
                      "Duplicate month."))
  january_2025 <- env$add_lags(months)[13L, ]
  stopifnot(identical(january_2025$previous_month, as.Date("2024-12-01")))
}
