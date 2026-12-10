# Mỗi cửa hàng có số đơn bình quân trong cùng khoảng thời gian quan sát.
shops <- data.frame(
  shop_id = LETTERS[1:12],
  width = rep(c(2, 4, 6), each = 4),
  signs = rep(c(0, 0, 1, 1), times = 3),
  reminders = rep(c(0, 1, 0, 1), times = 3),
  orders = c(22, 23, 26, 29, 27, 31, 34, 35, 31, 35, 36, 40)
)

compare_nested <- function(data) {
  variables <- c("orders", "width", "signs", "reminders")
  if (!all(variables %in% names(data))) stop("Required columns are missing.")
  if (!all(vapply(data[variables], is.numeric, logical(1)))) stop("Use numeric inputs.")
  keep <- Reduce(`&`, lapply(data[variables], is.finite))
  rows <- data[keep, , drop = FALSE]
  if (nrow(rows) <= 4L) stop("More complete rows are needed for inference.")

  # Theo H0, hệ số của biển giới thiệu và lời nhắc đều bằng 0.
  restricted <- lm(orders ~ width, data = rows, na.action = na.fail)
  full <- lm(orders ~ width + signs + reminders, data = rows, na.action = na.fail)
  if (restricted$rank != 2L || full$rank != 4L) stop("The specified restrictions lack full rank.")
  q <- df.residual(restricted) - df.residual(full)
  denominator_df <- df.residual(full)
  rss_full <- deviance(full)
  if (rss_full <= .Machine$double.eps * deviance(restricted)) stop("Residual variance cannot be estimated reliably.")
  f <- ((deviance(restricted) - rss_full) / q) / (rss_full / denominator_df)
  p <- pf(f, q, denominator_df, lower.tail = FALSE)
  table <- anova(restricted, full)
  stopifnot(isTRUE(all.equal(f, table$F[2])), isTRUE(all.equal(p, table[["Pr(>F)"]][2])))

  list(used = rows$shop_id, excluded = data$shop_id[!keep],
       df = c(numerator = q, denominator = denominator_df),
       F = f, p = p, intervals = confint(full, level = 0.95),
       term_tests = coef(summary(full)))
}

print(compare_nested(shops))
