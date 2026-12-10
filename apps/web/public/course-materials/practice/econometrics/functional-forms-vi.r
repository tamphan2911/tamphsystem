# Mỗi tổ hợp loại cửa hàng và diện tích có hai cửa hàng giả lập. Doanh thu tính bằng triệu đồng/tuần.
shops <- expand.grid(
  repeat_id = 1:2, area_m2 = c(80, 100, 120, 160),
  format = c("standard", "compact"), KEEP.OUT.ATTRS = FALSE
)
compact <- as.integer(shops$format == "compact")
log_area <- log(shops$area_m2 / 100)
shops$turnover_million <- 80 * exp(
  0.4 * log_area + compact * (0.15 + 0.3 * log_area) +
  ifelse(shops$repeat_id == 1L, -0.02, 0.02)
)

fit_forms <- function(data, reference = "standard") {
  groups <- c("standard", "compact")
  if (any(!is.finite(data$area_m2) | data$area_m2 <= 0) ||
      any(!is.finite(data$turnover_million) | data$turnover_million <= 0)) {
    stop("Log variables must be finite and positive.")
  }
  if (!reference %in% groups || anyNA(data$format) ||
      !setequal(as.character(data$format), groups)) stop("Both known formats must be represented.")
  data$format <- relevel(factor(data$format), ref = reference)
  model <- lm(log(turnover_million) ~ log(area_m2 / 100) * format, data = data)
  if (model$rank != 4L) stop("Estimate each format's slope using area variation.")
  model
}

make_contrasts <- function(model, area = 100, growth = 0.10) {
  grid <- expand.grid(area_m2 = c(area, area * (1 + growth)),
                      format = c("standard", "compact"), KEEP.OUT.ATTRS = FALSE)
  # Lấy exp của log dự đoán cho mức trên thang trung bình nhân, không phải dự báo trung bình cộng.
  grid$fitted_log <- unname(predict(model, newdata = grid))
  grid$geometric_turnover <- exp(grid$fitted_log)
  group_percent <- 100 * expm1(grid$fitted_log[3] - grid$fitted_log[1])
  growth_percent <- 100 * expm1(grid$fitted_log[c(2, 4)] - grid$fitted_log[c(1, 3)])
  list(predictions = grid, compact_gap_percent = group_percent,
       growth_percent = setNames(growth_percent, c("standard", "compact")))
}

model <- fit_forms(shops)
print(coef(model))
print(make_contrasts(model))
