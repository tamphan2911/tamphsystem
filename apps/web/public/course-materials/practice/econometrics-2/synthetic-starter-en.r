# Synthetic control: port scheduling
# Base R. Set the working directory to the folder with this script and the CSV.

# ---- 1. Audit the calendar and fit on unaffected dates and donors ----
data <- read.csv("port-scheduling-control.csv")
start <- 7L
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
rmspe <- function(residual) sqrt(mean(residual^2))
ratio <- function(post, pre) if (pre < 1e-10) NA_real_ else post/pre
port_matrix <- function(data) {
  stopifnot(nrow(data) > 0L, !anyNA(data), !anyDuplicated(data[c("port", "period")]),
            all(with(data, table(port, period)) == 1L),
            all(tapply(data$role, data$port, function(r) length(unique(r))) == 1L))
  with(data, tapply(wait_minutes, list(period, port), mean))
}
paths <- port_matrix(data)
period <- as.integer(rownames(paths))
stopifnot(identical(period, 1:10), nrow(data) == 60L)

# Enumerate integer shares summing to 20, then divide by 20.
shares <- function(sum_left, k) {
  if (k == 1L) return(matrix(sum_left, ncol = 1L))
  do.call(rbind, lapply(0:sum_left, function(w) cbind(w, shares(sum_left - w, k - 1L))))
}
fit_control <- function(paths, target, donors, train, start) {
  stopifnot(length(donors) > 0L, !anyDuplicated(donors), !(target %in% donors),
            all(c(target, donors) %in% colnames(paths)), length(train) > 1L,
            !anyDuplicated(train), all(train %in% seq_len(nrow(paths))),
            all(as.integer(rownames(paths)[train]) < start))
  donors <- sort(donors)
  candidates <- shares(20L, length(donors))/20
  # TODO 1: Use the pre-policy training rows for both target and donor paths.
  for_fit <- seq_len(nrow(paths))
  predictions <- paths[for_fit, donors, drop = FALSE] %*% t(candidates)
  loss <- colMeans((paths[for_fit, target] - predictions)^2)
  w <- candidates[which.min(loss), ]
  names(w) <- donors
  fitted <- drop(paths[, donors, drop = FALSE] %*% w)
  # TODO 2: Return the signed effect as observed minus synthetic.
  gap <- fitted - paths[, target]
  stopifnot(all(w >= 0), near(sum(w), 1))
  list(weights = w, fitted = fitted, gap = gap)
}

# TODO 3: Keep only eligible donors; a close prefit does not excuse spillovers.
donor_names <- sort(unique(data$port[data$role != "treated"]))
pre <- which(period < start)
post <- which(period >= start)
base <- fit_control(paths, "Harbor", donor_names, pre, start)
metrics <- function(fit, pre, post) {
  before <- rmspe(fit$gap[pre])
  after <- rmspe(fit$gap[post])
  c(pre_rmspe = before, post_rmspe = after, ratio = ratio(after, before), post_mean = mean(fit$gap[post]))
}
report <- metrics(base, pre, post)
print(base$weights)
print(data.frame(period, observed = paths[, "Harbor"], synthetic = base$fitted, gap = base$gap))
print(report)
stopifnot(identical(donor_names, c("East", "North", "South", "West")), near(base$weights, c(0,0.6,0.4,0)),
          near(report["pre_rmspe"], sqrt(0.16/6)), near(report["post_mean"], -4.5), near(base$gap[post], -(3:6)))
bad <- fit_control(paths, "Harbor", c(donor_names, "Neighbor"), pre, start)
stopifnot(near(bad$weights["Neighbor"], 1), near(rmspe(bad$gap[pre]), 0),
          near(mean(bad$gap[post]), -6.5), is.na(metrics(bad, pre, post)["ratio"]))

# ---- 2. Hold out two unaffected periods; drop a donor and refit ----
early <- which(period < 5L)
held_out <- which(period %in% 5:6)
short_fit <- fit_control(paths, "Harbor", donor_names, early, 5L)
pre_validation <- metrics(short_fit, early, held_out)
leave_out <- t(vapply(c("North", "South"), function(drop) {
  metrics(fit_control(paths, "Harbor", setdiff(donor_names, drop), pre, start), pre, post)
}, numeric(4)))
print(pre_validation)
print(leave_out)
stopifnot(near(pre_validation["post_mean"], -0.1), all(leave_out[, "pre_rmspe"] > report["pre_rmspe"]))

# ---- 3. Use only unaffected units for in-space placebos ----
placebos <- t(vapply(donor_names, function(unit) {
  metrics(fit_control(paths, unit, setdiff(donor_names, unit), pre, start), pre, post)
}, numeric(4)))
print(placebos)
stopifnot(nrow(placebos) == 4, all(is.finite(placebos)),
          all(placebos[, "pre_rmspe"] > report["pre_rmspe"]), all(placebos[, "ratio"] < report["ratio"]))

# ---- 4. Report the target and sensitivity, not a p-value ----
cat("Report the waiting-time unit, timing, donor eligibility and sensitivity alongside the mean gap. The placebos are descriptive.
")
