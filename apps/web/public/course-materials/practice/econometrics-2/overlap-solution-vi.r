# Điều chỉnh dữ liệu quan sát: chồng lấp, cân bằng và tổng thể đích
# Chạy từ thư mục chứa CSV và tệp mã. Chỉ cần R cơ bản.

# ---- 1. Kiểm tra các ô quan sát ----
shops <- read.csv("shop-promotion-overlap.csv", stringsAsFactors = FALSE)
stopifnot(nrow(shops) == 32L, !anyNA(shops), !anyDuplicated(shops$shop_id),
          all(shops$demand %in% c("low", "high")), all(shops$offer %in% 0:1), all(shops$orders >= 0))
counts <- function(data) table(data$demand, factor(data$offer, levels = 0:1))
print(counts(shops))
raw <- mean(shops$orders[shops$offer == 1]) - mean(shops$orders[shops$offer == 0])
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))

target_rows <- function(data, target) {
  target <- match.arg(target, c("ATE", "ATT"))
  if (target == "ATE") data else data[data$offer == 1, , drop = FALSE]
}
require_support <- function(data, target) {
  sample <- target_rows(data, target)
  if (nrow(sample) == 0L) stop("Empty target population.")
  cells <- counts(data)
  support <- cells[unique(sample$demand), , drop = FALSE]
  if (any(support == 0)) stop("A target stratum lacks an observed comparison.")
  invisible(sample)
}

# ---- 2. Chia nhóm và ghép theo nhu cầu ----
stratify <- function(data, target) {
  sample <- require_support(data, target)
  shares <- prop.table(table(sample$demand))
  differences <- vapply(names(shares), function(level) {
    cell <- data[data$demand == level, ]
    mean(cell$orders[cell$offer == 1]) - mean(cell$orders[cell$offer == 0])
  }, numeric(1))
  # Lấy trung bình theo tỷ trọng của tổng thể đích đã chọn.
  sum(shares * differences)
}
exact_att <- function(data) {
  recipients <- require_support(data, "ATT")
  control_means <- with(data[data$offer == 0, ], tapply(orders, demand, mean))
  mean(recipients$orders - control_means[recipients$demand])
}

# ---- 3. Chuẩn hóa trọng số và kiểm tra tổng thể sau điều chỉnh ----
weighted <- function(data, target) {
  require_support(data, target)
  if (target == "ATT") data <- data[data$demand %in% data$demand[data$offer == 1], ]
  e <- with(data, tapply(offer, demand, mean))[data$demand]
  treated <- data$offer == 1
  # Thay trọng số bằng nhau bằng quy tắc ATE hoặc ATT phù hợp.
  w <- if (target == "ATE") ifelse(treated, 1/e, 1/(1-e)) else ifelse(treated, 1, e/(1-e))
  arms <- list(control = which(!treated), treated = which(treated))
  summarize <- function(fun) vapply(arms, function(idx) fun(idx, w[idx]), numeric(1))
  arms_mean <- summarize(function(i, weight) weighted.mean(data$orders[i], weight))
  balance <- summarize(function(i, weight) weighted.mean(data$demand[i] == "high", weight))
  effective_n <- summarize(function(i, weight) sum(weight)^2/sum(weight^2))
  list(effect = unname(arms_mean["treated"] - arms_mean["control"]),
       balance = balance, effective_n = effective_n, weights = w, score = e)
}

# ---- 4. Dự đoán hai trạng thái cho cùng tổng thể đích ----
standardize <- function(data, target) {
  sample <- require_support(data, target)
  training <- data[data$demand %in% sample$demand, ]
  if (length(unique(training$demand)) == 1L) return(stratify(training, target))
  # Cho phép tác động khác nhau theo nhóm nhu cầu.
  outcome <- lm(orders ~ offer * demand, data = training)
  mean(predict(outcome, newdata = transform(sample, offer = 1)) -
       predict(outcome, newdata = transform(sample, offer = 0)))
}

ate_w <- weighted(shops, "ATE")
att_w <- weighted(shops, "ATT")
raw_balance <- with(shops, tapply(demand == "high", offer, mean))
ate_s <- stratify(shops, "ATE")
att_s <- stratify(shops, "ATT")
additive <- unname(coef(lm(orders ~ offer + demand, data = shops))["offer"])
stopifnot(near(raw, 820/63), near(c(ate_s, att_s, exact_att(shops)), c(5, 20/3, 20/3)))
stopifnot(near(c(ate_w$effect, att_w$effect), c(5,20/3)))
stopifnot(near(raw_balance, c(1/7,7/9)), near(ate_w$balance, c(.5,.5)), near(att_w$balance, rep(7/9,2)))
stopifnot(near(max(ate_w$weights), 8), near(ate_w$effective_n["control"], 48/7))
stopifnot(near(c(standardize(shops,"ATE"), standardize(shops,"ATT"), additive), c(5,20/3,80/19)))
print(c(raw = raw, ATE = ate_s, ATT = att_s, additive = additive))
print(rbind(raw_high_share = raw_balance, ATE_high_share = ate_w$balance, ATT_high_share = att_w$balance,
            ATE_effective_n = ate_w$effective_n, ATT_effective_n = att_w$effective_n))

# ---- 5. Bỏ đối chứng nhu cầu cao khỏi bản sao ----
stress <- subset(shops, !(demand == "high" & offer == 0))
stopifnot(nrow(shops) == 32L, nrow(stress) == 30L)
print(counts(stress))
for (method in list(stratify, weighted, standardize)) {
  for (target in c("ATE","ATT")) stopifnot(inherits(try(method(stress,target), silent = TRUE), "try-error"))
}
stopifnot(inherits(try(exact_att(stress), silent = TRUE), "try-error"))
supported_only <- subset(stress, demand == "low")
stopifnot(near(stratify(supported_only,"ATE"), 2),
          near(weighted(supported_only,"ATE")$effect, 2),
          near(standardize(supported_only,"ATE"), 2))
print(c(low_demand_effect = stratify(supported_only,"ATE")))
# Chênh lệch 2 chỉ áp dụng cho nhóm còn đối chiếu, không phải cả tổng thể.
