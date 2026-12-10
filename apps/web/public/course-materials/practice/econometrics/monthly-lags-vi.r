# Hai chuỗi giả lập không có quan hệ nhân quả, nhưng cùng tăng theo thời gian.
make_months <- function() {
  index <- 1:24
  data.frame(
    month = seq(as.Date("2024-01-01"), by = "month", length.out = length(index)),
    loads = 150 + 4 * index + rep(c(-5, -2, 4, 6, 1, -4), 4),
    orders = 400 + 10 * index + rep(c(0, 13, -6, 8, -9, -6, 3, -3), 3)
  )
}

add_lags <- function(data) {
  if (!all(c("month", "loads", "orders") %in% names(data))) stop("Required columns are missing.")
  if (!inherits(data$month, "Date") || anyNA(data$month) ||
      any(format(data$month, "%d") != "01")) stop("Use first-of-month dates.")
  if (anyDuplicated(data$month)) stop("Duplicate month.")
  if (!all(vapply(data[c("loads", "orders")], is.numeric, logical(1)))) stop("Use numeric series.")
  rows <- data[order(data$month), , drop = FALSE]
  id <- 12L * as.integer(format(rows$month, "%Y")) + as.integer(format(rows$month, "%m"))
  # Ghép theo tháng lịch, không lấy dòng ngay phía trên.
  previous <- match(id - 1L, id)
  rows$previous_month <- rows$month[previous]
  rows$orders_lag <- rows$orders[previous]
  rows$loads_lag <- rows$loads[previous]
  rows$orders_change <- rows$orders - rows$orders_lag
  rows$loads_change <- rows$loads - rows$loads_lag
  rows
}

compare_series <- function(data) {
  aligned <- add_lags(data)
  fields <- c("orders", "loads", "orders_change", "loads_change")
  finite <- Reduce(`&`, lapply(aligned[fields], is.finite))
  fit_rows <- aligned[finite, , drop = FALSE]
  if (nrow(fit_rows) < 5L ||
      any(vapply(fit_rows[fields], function(x) length(unique(x)) < 2L, logical(1)))) {
    stop("Need five comparable months and variation in both levels and changes.")
  }

  # Dùng cùng các tháng hiện tại trong hai mô hình minh họa.
  levels <- lm(orders ~ loads, data = fit_rows)
  changes <- lm(orders_change ~ loads_change, data = fit_rows)
  fit_rows$level_residual <- residuals(levels)
  earlier <- match(fit_rows$previous_month, fit_rows$month)
  available <- !is.na(earlier)
  past <- fit_rows$level_residual[earlier[available]]
  current <- fit_rows$level_residual[available]
  adjacent <- if (length(past) > 2L && sd(past) > 0 && sd(current) > 0) cor(current, past) else NA_real_
  list(aligned = aligned, used = fit_rows$month,
       excluded = aligned$month[!finite],
       slopes = c(levels = unname(coef(levels)["loads"]),
                  changes = unname(coef(changes)["loads_change"])),
       r_squared = c(levels = summary(levels)$r.squared,
                     changes = summary(changes)$r.squared),
       residual_adjacent_pairs = sum(available),
       residual_pair_correlation = adjacent)
}

result <- compare_series(make_months())
print(head(result$aligned))
print(result[setdiff(names(result), "aligned")])
