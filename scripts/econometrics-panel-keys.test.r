for (file in c("panel-keys.r", "panel-keys-vi.r")) {
  fixture <- new.env()
  sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file),
             envir = fixture)
  input <- fixture$records
  comparison <- fixture$compare_years(input, 2024L, 2025L)
  stopifnot(identical(comparison$firm_id, c("A", "B", "C")),
            identical(comparison$change, c(12, 6, NA_real_)))
  addition <- data.frame(firm_id = "C", year = 2025L, output = 58)
  changed <- rbind(input, addition)
  stopifnot(identical(fixture$compare_years(changed, 2024L, 2025L)$change,
                      c(12, 6, 8)))
  duplicate <- tryCatch(fixture$compare_years(rbind(changed, addition), 2024L, 2025L),
                        error = conditionMessage)
  stopifnot(identical(duplicate, "Duplicate firm-year key"))
  input$firm_id[1] <- NA
  missing <- tryCatch(fixture$compare_years(input, 2024L, 2025L),
                      error = conditionMessage)
  stopifnot(identical(missing, "Missing firm-year key"))
}
