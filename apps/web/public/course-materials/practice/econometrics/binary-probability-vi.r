# Bảng số đếm tạo kết quả giả lập cho từng tổ hợp lời nhắc và thời gian chờ.
make_requests <- function() {
  cells <- expand.grid(days = c(1, 3, 5, 7, 9), reminder = 0:1, KEEP.OUT.ATTRS = FALSE)
  cells$completed <- c(22L, 19L, 16L, 11L, 8L, 26L, 24L, 20L, 16L, 12L)
  data <- cells[rep(seq_len(nrow(cells)), each = 30L), c("days", "reminder")]
  data$done <- as.integer(rep(seq_len(30L), nrow(cells)) <= rep(cells$completed, each = 30L))
  rownames(data) <- NULL
  data
}

fit_binary <- function(data) {
  fields <- c("days", "reminder", "done")
  if (!all(fields %in% names(data)) || anyNA(data[fields]) ||
      !all(vapply(data[fields], is.numeric, logical(1)))) stop("Use complete numeric model fields.")
  if (any(!is.finite(data$days) | data$days < 0) ||
      !all(data$reminder %in% 0:1) || !all(data$done %in% 0:1)) stop("Use valid days and 0/1 labels.")
  if (length(unique(data$days)) < 2L || length(unique(data$reminder)) < 2L ||
      length(unique(data$done)) < 2L) stop("Variation in days, reminder and outcome is required.")

  # Bài này chỉ so các mô hình khi mỗi tổ hợp dùng để ước lượng có cả hai loại kết quả.
  cells <- split(data$done, interaction(data$days, data$reminder, drop = TRUE))
  if (any(vapply(cells, function(x) length(unique(x)) < 2L, logical(1)))) {
    stop("This lab expects both outcomes in each fitted profile.")
  }
  formula <- done ~ days + reminder
  lpm <- lm(formula, data = data)
  if (lpm$rank != 3L) stop("The predictors are redundant.")
  logit <- glm(formula, data = data, family = binomial(link = "logit"))
  probit <- glm(formula, data = data, family = binomial(link = "probit"))
  if (!logit$converged || !probit$converged) stop("Check convergence before interpreting probabilities.")
  list(models = list(lpm = lpm, logit = logit, probit = probit),
       profiles = unique(data[c("days", "reminder")]))
}

compare_probabilities <- function(fit, days) {
  if (!is.numeric(days) || length(days) != 1L || !is.finite(days) || days < 0) stop("Use one nonnegative wait.")
  grid <- data.frame(days = c(days, days), reminder = 0:1)
  # type = "response" chuyển điểm số logit và probit thành xác suất.
  probabilities <- vapply(fit$models, predict, numeric(nrow(grid)), newdata = grid, type = "response")
  rownames(probabilities) <- c("no_reminder", "reminder")
  observed <- vapply(0:1, function(group) {
    limits <- range(fit$profiles$days[fit$profiles$reminder == group])
    days >= limits[1] && days <= limits[2]
  }, logical(1))
  list(probabilities = probabilities, gap_pp = 100 * (probabilities[2, ] - probabilities[1, ]),
       inside_both_wait_ranges = all(observed))
}

fit <- fit_binary(make_requests())
print(compare_probabilities(fit, 3))
print(compare_probabilities(fit, 7))
