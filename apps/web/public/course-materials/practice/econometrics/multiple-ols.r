# Each of the first eight rows is a shop with measured hours, staff and orders.
shops <- data.frame(
  shop_id = LETTERS[1:9],
  hours = c(1, 1, 2, 2, 3, 3, 4, 4, 5),
  staff = c(1, 2, 2, 3, 3, 4, 4, 5, NA),
  orders = c(17, 21, 21, 25, 27, 31, 35, 39, 50)
)

compare_models <- function(data) {
  variables <- c("orders", "hours", "staff")
  if (!all(variables %in% names(data))) stop("Required columns are missing.")
  if (!all(vapply(data[variables], is.numeric, logical(1)))) {
    stop("Model variables must be numeric.")
  }
  keep <- Reduce(`&`, lapply(data[variables], is.finite))
  same_rows <- data[keep, , drop = FALSE]
  if (nrow(same_rows) < 4L) stop("Keep at least four complete rows.")

  # Both regressions answer questions about the same estimation sample.
  simple <- lm(orders ~ hours, data = same_rows)
  multiple <- lm(orders ~ hours + staff, data = same_rows)
  if (multiple$rank < 3L) stop("The model cannot estimate separate slopes.")

  # Remove the variation described by staff from both hours and orders.
  hours_residual <- residuals(lm(hours ~ staff, data = same_rows))
  orders_residual <- residuals(lm(orders ~ staff, data = same_rows))
  partial <- unname(coef(lm(orders_residual ~ hours_residual))[2])
  stopifnot(isTRUE(all.equal(partial, unname(coef(multiple)["hours"]))))

  list(
    used = same_rows$shop_id, excluded = data$shop_id[!keep],
    hours_simple = unname(coef(simple)["hours"]), hours_adjusted = partial,
    staff_adjusted = unname(coef(multiple)["staff"]),
    r_squared = c(simple = summary(simple)$r.squared, multiple = summary(multiple)$r.squared),
    adjusted_r_squared = c(simple = summary(simple)$adj.r.squared,
                           multiple = summary(multiple)$adj.r.squared)
  )
}

print(compare_models(shops))
