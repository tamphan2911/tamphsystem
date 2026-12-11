# Biến công cụ và ngưỡng đủ điều kiện mềm
# Đặt thư mục làm việc là nơi chứa tệp này và CSV.

# ---- 1. Giai đoạn một, dạng rút gọn và ước lượng điểm 2SLS ----
firms <- read.csv("training-instrument-designs.csv")
stopifnot(!anyNA(firms), !anyDuplicated(firms$firm_id), all(firms$offer %in% 0:1), all(firms$trained %in% 0:1),
          all(table(firms$design)[c("strong", "weak", "fuzzy")] == c(144, 144, 192)))
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
wald_ratio <- function(reduced_form, first_stage) {
  if (!is.finite(first_stage) || abs(first_stage) < 1e-10) stop("Không có chênh lệch giai đoạn một dùng được.")
  # VIỆC 1: Dùng chênh lệch kết quả làm tử số, chia theo chênh lệch tỷ lệ tập huấn.
  reduced_form
}
lottery <- function(data) {
  stopifnot(length(unique(data$offer)) == 2L)
  means <- aggregate(cbind(trained, orders) ~ offer, data, mean)
  first <- lm(trained ~ offer, data)
  delta_d <- diff(means$trained)
  delta_y <- diff(means$orders)
  ratio <- wald_ratio(delta_y, delta_d)
  data$predicted <- fitted(first)
  # VIỆC 2: Tính hệ số điểm IV, không dùng lại OLS theo trạng thái tham gia quan sát được.
  second <- lm(orders ~ trained, data)
  c(first_stage = delta_d, reduced_form = delta_y, Wald = ratio,
    two_stage = unname(coef(second)[2]), OLS = unname(coef(lm(orders ~ trained, data))[2]),
    first_F = unname(summary(first)$fstatistic[1]))
}
strong <- subset(firms, design == "strong")
weak <- subset(firms, design == "weak")
print(aggregate(cbind(trained, orders) ~ design + offer, rbind(strong, weak), mean))
s <- lottery(strong)
w <- lottery(weak)
print(rbind(strong = s, weak = w))
stopifnot(near(s[1:4], c(0.5,3,6,6)), near(w[1:4], c(0.125,0.75,6,6)),
          !near(s["OLS"], 6), !near(w["OLS"], 6),
          near(s["first_F"], 142/3), near(w["first_F"], 71/27))

# ---- 2. Kiểm tra khi điều kiện loại trừ sai hoặc giai đoạn một bằng 0 ----
direct <- function(data) transform(data, orders = orders + offer)
direct_ratios <- c(lottery(direct(strong))["Wald"], lottery(direct(weak))["Wald"])
print(direct_ratios)
zero <- transform(strong, trained = 0L)
stopifnot(near(direct_ratios, c(8,14)), inherits(try(lottery(zero), silent = TRUE), "try-error"))

# Mở rộng: xem cùng các giá trị tác động giả định làm đổi chênh lệch Y - b*D theo lời mời ra sao.
# Đây là chênh lệch trung bình sau biến đổi, không phải giá trị p hay giới hạn tin cậy của dữ liệu dựng sẵn.
ar_component <- function(data, candidate) {
  transformed <- transform(data, adjusted = orders - candidate * trained)
  unname(coef(lm(adjusted ~ offer, transformed))["offer"])
}
candidates <- c(0, 3, 6, 9, 12)
ar_grid <- cbind(candidate = candidates,
                 strong = vapply(candidates, function(b) ar_component(strong, b), 0),
                 weak = vapply(candidates, function(b) ar_component(weak, b), 0))
print(ar_grid)
stopifnot(near(ar_grid[,"strong"], 3 - 0.5 * candidates), near(ar_grid[,"weak"], 0.75 - 0.125 * candidates))

# ---- 3. Khớp cả hai cặp giới hạn trong cùng cửa sổ ----
fuzzy <- subset(firms, design == "fuzzy")
fuzzy$x <- fuzzy$score - 60
stopifnot(all(fuzzy$offer == as.integer(fuzzy$x >= 0)))
fuzzy_rd <- function(data, h) {
  stopifnot(is.finite(h), h > 0)
  local <- data[abs(data$x) <= h, ]
  counts <- vapply(0:1, function(z) length(unique(local$x[local$offer == z])), 0L)
  if (any(counts < 2L)) stop("Mỗi phía cần ít nhất hai mức điểm phân biệt.")
  at_cutoff <- data.frame(offer = 0:1, x = c(0,0))
  uptake <- unname(predict(lm(trained ~ offer * x, local), at_cutoff))
  # VIỆC 3: Dùng giới hạn kết quả từ hồi quy, không lấy trung bình nhóm đủ điều kiện trên toàn mẫu.
  outcome <- unname(tapply(data$orders, data$offer, mean))
  c(left_n = sum(local$offer == 0), right_n = sum(local$offer == 1),
    left_uptake = uptake[1], right_uptake = uptake[2],
    left_outcome = outcome[1], right_outcome = outcome[2],
    first_stage = diff(uptake), reduced_form = diff(outcome),
    cutoff_Wald = wald_ratio(diff(outcome), diff(uptake)))
}
r2 <- fuzzy_rd(fuzzy, 2)
r4 <- fuzzy_rd(fuzzy, 4)
raw <- diff(with(fuzzy, tapply(orders, offer, mean)))
print(rbind(window_2 = r2, window_4 = r4))
print(c(raw_eligibility_gap = raw))
stopifnot(near(r2[1:2], c(32,32)), near(r4[1:2], c(64,64)), near(raw, 6.25),
          near(r2[-(1:2)], c(0.25,0.75,21.5,24.5,0.5,3,6)), near(r2[-(1:2)], r4[-(1:2)]))

# ---- 4. Báo từng thành phần, rồi nêu giả định và nhóm được mô tả ----
cat("Báo riêng thay đổi do lời mời hoặc đủ điều kiện, tỷ lệ tham gia và kết quả. Không dùng dữ liệu dựng sẵn để suy luận về thực tế.
")
