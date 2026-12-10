# Mỗi dòng là một doanh nghiệp giả lập trong một năm.
make_panel <- function() {
  panel <- data.frame(firm = rep(LETTERS[1:4], each = 4), year = rep(2021:2024, 4),
                      training_hours = c(1, 2, 4, 3, 3, 5, 4, 6, 6, 5, 8, 7, 8, 10, 7, 9))
  baseline <- rep(c(20, 38, 55, 73), each = 4)
  common_year <- rep(c(0, 4, -2, 5), 4)
  panel$output <- baseline + 2 * panel$training_hours + common_year
  panel
}

compare_panel <- function(data) {
  fields <- c("firm", "year", "training_hours", "output")
  if (!all(fields %in% names(data)) || anyNA(data[c("firm", "year")])) stop("Missing panel keys or columns.")
  if (anyDuplicated(data[c("firm", "year")])) stop("Duplicate firm-year.")
  numeric <- c("year", "training_hours", "output")
  if (!all(vapply(data[numeric], is.numeric, logical(1))) || any(!is.finite(as.matrix(data[numeric])))) {
    stop("Use complete numeric years, hours, and output.")
  }
  data <- data[order(data$firm, data$year), , drop = FALSE]
  firm <- factor(data$firm)
  if (nlevels(firm) < 2L || length(unique(data$year)) < 2L) stop("Observe multiple firms and periods.")
  hours_within <- data$training_hours - ave(data$training_hours, firm)
  output_within <- data$output - ave(data$output, firm)
  if (all(abs(hours_within) < 1e-10)) stop("Training hours do not vary within firms.")

  # Trừ trung bình theo doanh nghiệp và dùng biến chỉ báo doanh nghiệp cho cùng hệ số góc một chiều.
  within <- lm(output_within ~ hours_within - 1)
  firms <- lm(output ~ training_hours + factor(firm), data = data)
  stopifnot(isTRUE(all.equal(unname(coef(within)), unname(coef(firms)["training_hours"]))))
  both <- lm(output ~ factor(firm) + factor(year) + training_hours, data = data)
  if (both$rank != ncol(model.matrix(both))) stop("Separate training, firm and year effects cannot be estimated.")
  pooled <- lm(output ~ training_hours, data = data)
  means <- aggregate(cbind(training_hours, output) ~ firm, data = data, FUN = mean)
  between <- lm(output ~ training_hours, data = means)
  slopes <- vapply(list(pooled = pooled, between = between, firm = firms, firm_year = both),
                   function(model) unname(coef(model)["training_hours"]), numeric(1))
  list(rows_per_firm = table(firm), slopes = slopes)
}

print(compare_panel(make_panel()))
