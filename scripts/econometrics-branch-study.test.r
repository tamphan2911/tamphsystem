for (file in c("branch-study.r", "branch-study-vi.r")) {
  env <- new.env()
  sys.source(file.path("apps/web/public/course-materials/practice/econometrics", file), envir = env)
  d <- env$branch_study
  near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE, tolerance = 1e-6))
  cols <- c("training_hours_staff", "open_hours_week", "completed_week", "target_met")
  stopifnot(nrow(d) == 72L, !anyDuplicated(d[c("branch_id", "year")]),
            all(table(d$year) == 12L), all(sort(unique(d$target_met)) == 0:1),
            sum(!complete.cases(d[cols])) == 1L)
  train <- d[d$year < 2024L & complete.cases(d[cols]), ]
  holdout <- d[d$year == 2024L, ]
  stopifnot(nrow(train) == 59L, nrow(holdout) == 12L)
  pooled <- function(rows) lm(completed_week ~ training_hours_staff + open_hours_week, data = rows)
  effects <- function(rows) lm(completed_week ~ training_hours_staff + open_hours_week +
                                factor(branch_id) + factor(year), data = rows)
  slopes <- function(rows) c(unname(coef(pooled(rows))[2]), unname(coef(effects(rows))[2]))
  assert_matches <- slopes(train)
  stopifnot(near(assert_matches, slopes(train[nrow(train):1, ])),
            all(is.finite(assert_matches)), abs(diff(assert_matches)) > 0.1)
  sensitivity <- train[!(train$branch_id == "B07" & train$year == 2021L), ]
  stopifnot(nrow(sensitivity) == 58L, !near(slopes(sensitivity), assert_matches))
  last <- match(holdout$branch_id, train$branch_id[train$year == 2023L])
  baseline <- train$completed_week[train$year == 2023L][last]
  mae <- c(pooled = mean(abs(predict(pooled(train), holdout) - holdout$completed_week)),
           last = mean(abs(baseline - holdout$completed_week)))
  stopifnot(all(is.finite(mae)), all(mae > 0))
  formula <- target_met ~ training_hours_staff + open_hours_week
  lpm <- lm(formula, data = train)
  logit <- glm(formula, data = train, family = binomial())
  profile <- data.frame(training_hours_staff = c(10, 15), open_hours_week = 38)
  for (column in names(profile)) stopifnot(all(profile[[column]] >= min(train[[column]])),
                                           all(profile[[column]] <= max(train[[column]])))
  gaps <- c(lpm = diff(predict(lpm, profile)), logit = diff(predict(logit, profile, type = "response")))
  stopifnot(logit$converged, nobs(lpm) == nrow(train), nobs(logit) == nrow(train),
            all(is.finite(gaps)), !near(gaps[1], gaps[2]))
}
