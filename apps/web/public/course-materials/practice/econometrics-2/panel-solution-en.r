# Panel data: staffing and weekly orders
# Use base R. Set the working directory to the folder with this script and the CSV.

# ---- 1. Audit unit-week keys and compare three models ----
data <- read.csv("warehouse-staffing-panel.csv")
panel_shape <- function(data) {
  if (anyNA(data[c("warehouse", "period")]) || anyDuplicated(data[c("warehouse", "period")])) {
    stop("Missing or duplicate unit-period keys.")
  }
  cells <- with(data, table(warehouse, period))
  list(cells = cells, balanced = all(cells == 1L), units = nrow(cells), periods = ncol(cells))
}
shape <- panel_shape(data)
print(shape$cells)
stopifnot(nrow(data) == 36L, shape$balanced, shape$units == 6L, shape$periods == 6L, !anyNA(data))
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
coef_hours <- function(model) unname(coef(model)["extra_hours"])
pooled <- lm(orders_base ~ extra_hours, data)
unit <- lm(orders_base ~ extra_hours + factor(warehouse), data)
# Period is categorical; do not impose a linear trend.
two_way <- lm(orders_base ~ extra_hours + factor(warehouse) + factor(period), data)
slopes <- c(pooled = coef_hours(pooled), warehouse = coef_hours(unit), two_way = coef_hours(two_way))
print(slopes)
stopifnot(near(slopes, c(119/27, 29/7, 2)))

# ---- 2. Transform both variables, then drop one row ----
within_one <- function(values, units) values - ave(values, units)
within_two_balanced <- function(values, data) {
  stopifnot(length(values) == nrow(data), panel_shape(data)$balanced)
  # Adding back the overall mean avoids subtracting the level twice.
  values - ave(values, data$warehouse) - ave(values, data$period) + mean(values)
}
residualized <- function(values, data) {
  stopifnot(length(values) == nrow(data), !anyNA(values))
  residuals(lm(values ~ factor(warehouse) + factor(period), data))
}
slope <- function(y, x) {
  if (sum(x^2) < 1e-12) stop("No identifying staffing variation remains.")
  unname(coef(lm(y ~ 0 + x))[1])
}
check_one <- with(data, slope(within_one(orders_base, warehouse), within_one(extra_hours, warehouse)))
yd <- within_two_balanced(data$orders_base, data)
xd <- within_two_balanced(data$extra_hours, data)
check_two <- slope(yd, xd)
stopifnot(near(check_one, slopes["warehouse"]), near(check_two, slopes["two_way"]),
          near(yd, residualized(data$orders_base, data)), near(xd, residualized(data$extra_hours, data)))
missing <- data[-1, ]
missing_slope <- slope(residualized(missing$orders_base, missing), residualized(missing$extra_hours, missing))
stopifnot(!panel_shape(missing)$balanced,
          inherits(try(within_two_balanced(missing$extra_hours, missing), silent = TRUE), "try-error"),
          near(missing_slope, 2), near(missing_slope, coef_hours(lm(orders_base ~ extra_hours + factor(warehouse) + factor(period), missing))))
print(c(within_one = check_one, within_two = check_two, unbalanced_projection = missing_slope))

# ---- 3. A demand change that is neither a warehouse nor a week effect ----
busy <- lm(orders_busy ~ extra_hours + factor(warehouse) + factor(period), data)
# Use the pre-scheduling demand measure for the busy scenario.
adjusted <- lm(orders_busy ~ extra_hours + factor(warehouse) + factor(period) + demand_index, data)
busy_slopes <- c(unadjusted = coef_hours(busy), adjusted = coef_hours(adjusted))
print(busy_slopes)
stopifnot(near(busy_slopes, c(5,2)))

# ---- 4. Check what the two fixed effects absorb ----
for (absorbed in list(ave(data$extra_hours, data$warehouse), data$period)) {
  trial <- transform(data, extra_hours = absorbed)
  stopifnot(inherits(try(slope(residualized(trial$orders_base, trial), residualized(trial$extra_hours, trial)), silent = TRUE), "try-error"))
}
print(c(rows = nrow(data), warehouses = shape$units, weeks = shape$periods))
cat("These slopes illustrate identification. Do not treat six warehouses as a large number of independent clusters.
")
