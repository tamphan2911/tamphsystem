# Hồi quy gián đoạn tại ngưỡng cấp tài trợ
# Chỉ cần R cơ bản; đặt thư mục làm việc là nơi chứa tệp này và CSV.

# ---- 1. Biến điểm, quy tắc và dữ liệu sát ngưỡng ----
firms <- read.csv("grant-score-discontinuity.csv")
cutoff <- 50
stopifnot(nrow(firms) == 160L, !anyNA(firms), !anyDuplicated(firms$firm_id),
          all(firms$grant == as.integer(firms$score >= cutoff)))
# VIỆC 1: Trừ ngưỡng để điểm 0 biểu diễn đúng ngưỡng.
firms$x <- firms$score
print(table(firms$score))
nearest <- with(firms, c(left = max(score[grant == 0]), right = min(score[grant == 1])))
stopifnot(all(nearest == c(49.5, 50.5)), all(firms$grant == as.integer(firms$x >= 0)))
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
side_counts <- function(data, h) as.integer(table(factor(data$grant[abs(data$x) <= h], levels = 0:1)))

# ---- 2. Ước lượng hai giới hạn tại 0 ----
fit_rd <- function(data, h, outcome = "orders", quadratic = FALSE) {
  stopifnot(is.finite(h), h > 0, outcome %in% c("orders", "prior_orders"))
  window <- data[abs(data$x) <= h, ]
  unique_scores <- vapply(0:1, function(d) length(unique(window$x[window$grant == d])), 0L)
  if (any(unique_scores < if (quadratic) 3L else 2L)) stop("Ít mức điểm phân biệt ở ít nhất một phía.")
  window$y <- window[[outcome]]
  # VIỆC 2: Cho phép đường thẳng mỗi phía có độ dốc riêng.
  formula <- if (quadratic) y ~ grant * (x + I(x^2)) else y ~ grant + x
  model <- lm(formula, data = window)
  right_left <- unname(predict(model, newdata = data.frame(x = c(0,0), grant = 0:1)))
  # VIỆC 3: Trả về bước nhảy phải trừ trái, không phải giới hạn bên phải.
  jump <- right_left[2]
  list(model = model, jump = jump, limits = right_left, n = side_counts(data,h))
}

raw_gap <- with(firms, mean(orders[grant == 1]) - mean(orders[grant == 0]))
h_values <- c(1.5, 3, 6)
estimates <- t(vapply(h_values, function(h) {
  local <- fit_rd(firms, h)
  curved <- fit_rd(firms, h, quadratic = TRUE)
  c(left_n = local$n[1], right_n = local$n[2], left = local$limits[1],
    right = local$limits[2], jump = local$jump, quadratic = curved$jump)
}, numeric(6)))
print(c(raw_gap = raw_gap))
print(cbind(bandwidth = h_values, estimates))
stopifnot(near(raw_gap, 12.695), all(estimates[,1] == c(12,24,48)), all(estimates[,2] == c(12,24,48)),
          near(estimates[,5], c(44/15, 211/75, 359/150)), near(estimates[,6], rep(3,3)),
          near(estimates[2,3:4], c(1868/75, 27.72)))

plot_rd <- function(data, h, file) {
  model <- fit_rd(data, h)$model
  observed <- aggregate(orders ~ x + grant, data[abs(data$x) <= h, ], mean)
  png(file, width = 940, height = 530)
  on.exit(dev.off())
  color <- c("#155E75", "#A33C19")
  plot(observed$x, observed$orders, pch = 16 + observed$grant, col = color[observed$grant + 1],
       xlab = "Điểm trừ ngưỡng", ylab = "Số đơn trung bình mỗi tuần",
       ylim = range(observed$orders, predict(model, newdata = data.frame(x = c(0, 0), grant = 0:1))))
  abline(v = 0, lty = 2, col = "#626A73")
  for (d in 0:1) {
    xs <- if (d == 0) c(-h, 0) else c(0, h)
    lines(xs, predict(model, newdata = data.frame(x = xs, grant = d)), col = color[d + 1], lwd = 2)
  }
  legend("topleft", legend = c("Dưới ngưỡng", "Từ ngưỡng trở lên"),
         col = color, pch = 16:17, bty = "n")
}

# ---- 3. Kiểm tra dữ liệu thực sự có sát ngưỡng không ----
sparse <- subset(firms, !(grant == 0 & x >= -1))
counts <- rbind(original = side_counts(firms, 1), missing_left = side_counts(sparse, 1))
print(counts)
stopifnot(all(counts[1, ] == c(8,8)), all(counts[2, ] == c(0,8)),
          inherits(try(fit_rd(sparse, 1), silent = TRUE), "try-error"))

# ---- 4. Kiểm tra kết quả trước can thiệp và chính sách trùng ngưỡng ----
baseline_shift <- transform(firms, prior_orders = prior_orders + 2 * grant)
second_policy <- transform(firms, orders = orders + 2 * grant)
diagnostics <- c(original_baseline = fit_rd(firms, 3, "prior_orders")$jump,
                 altered_baseline = fit_rd(baseline_shift, 3, "prior_orders")$jump,
                 simultaneous_policy = fit_rd(second_policy, 3)$jump)
print(diagnostics)
stopifnot(near(diagnostics, c(0,2,361/75)), near(fit_rd(second_policy, 3, "prior_orders")$jump, 0),
          all(side_counts(second_policy, 1) == c(8,8)))
plot_rd(firms, 3, "grant-local-fit-vi.png")
