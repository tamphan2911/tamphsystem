# Sai biệt kép: triển khai phần mềm điều phối
# Đặt thư mục làm việc là nơi chứa tệp này và CSV. Chỉ cần R cơ bản.

# ---- 1. So bốn trung bình và hệ số tương tác ----
centers <- read.csv("dispatch-policy-did.csv")
outcomes <- c("parcels_base", "parcels_early", "parcels_shock", "manual_queue_shock")
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
check_panel <- function(data, outcome) {
  required <- c("center", "week", "rollout", outcome)
  stopifnot(all(required %in% names(data)), nrow(data) > 0L, !anyNA(data[required]),
            !anyDuplicated(data[c("center", "week")]), all(data$rollout %in% 0:1), length(unique(data$rollout)) == 2L,
            all(with(data, table(center, week)) == 1L),
            all(tapply(data$rollout, data$center, function(x) length(unique(x))) == 1L))
}
check_panel(centers, "parcels_base")
stopifnot(nrow(centers) == 48L, length(unique(centers$center)) == 8L)
two_by_two <- function(data, outcome, reference, follow_up) {
  stopifnot(reference < follow_up, all(c(reference, follow_up) %in% data$week))
  d <- data[data$week %in% c(reference, follow_up), ]
  check_panel(d, outcome)
  d$after <- as.integer(d$week == follow_up)
  d$y <- d[[outcome]]
  cells <- with(d, tapply(y, list(rollout, after), mean))
  change <- cells[, 2] - cells[, 1]
  # VIỆC 1: Cộng mức thay đổi phù hợp vào trung bình ban đầu của nhóm triển khai.
  counterfactual <- unname(cells[2, 1] + 0)
  contrast <- unname(cells[2, 2] - counterfactual)
  # VIỆC 2: Lấy hệ số tương tác nhóm và kỳ sau thay cho hiệu ứng chính của kỳ sau.
  interaction <- unname(coef(lm(y ~ rollout * after, data = d))["after"])
  list(cells = cells, contrast = contrast, counterfactual = counterfactual, interaction = interaction)
}
base <- two_by_two(centers, "parcels_base", -1, 0)
print(base$cells)
print(c(implied_untreated = base$counterfactual, difference_in_differences = base$contrast, interaction = base$interaction))
stopifnot(near(base$cells, c(23,30,25,35)), near(c(base$counterfactual, base$contrast, base$interaction), c(32,3,3)))

# ---- 2. Đối chiếu chênh lệch theo tuần với kỳ mốc đã chọn ----
event_gaps <- function(data, outcome, reference) {
  check_panel(data, outcome)
  periods <- sort(unique(data$week))
  stopifnot(reference %in% periods)
  cells <- tapply(data[[outcome]], list(data$rollout, data$week), mean)
  raw <- cells[2, ] - cells[1, ]
  # VIỆC 3: Trừ chênh lệch tại tuần mốc đã chọn, không mặc định lấy tuần đầu.
  normalized <- raw - raw[1]
  data$rel <- relevel(factor(data$week), as.character(reference))
  data$y <- data[[outcome]]
  model <- lm(y ~ rollout * rel, data)
  # So chênh lệch dự đoán của hai nhóm mỗi tuần, không phụ thuộc tên hệ số.
  new_rows <- data.frame(rel = factor(periods, levels = levels(data$rel)))
  fitted_gap <- predict(model, transform(new_rows, rollout = 1)) - predict(model, transform(new_rows, rollout = 0))
  stopifnot(near(normalized, fitted_gap - fitted_gap[match(reference, periods)]))
  data.frame(week = periods, gap = unname(raw), contrast = unname(normalized))
}
events <- sapply(outcomes[1:3], function(outcome) event_gaps(centers, outcome, -1)$contrast)
rownames(events) <- sort(unique(centers$week))
print(events)
stopifnot(near(events[,1], c(0,0,0,3,4,5)), near(events[,2], c(-2,-2,0,1,2,3)), near(events[,3], c(0,0,0,5,6,7)))

# ---- 3. Kiểm tra phản ứng sớm và kết quả giả dược ----
early_reference <- event_gaps(centers, "parcels_early", -2)
manual <- two_by_two(centers, "manual_queue_shock", -1, 0)
week0 <- function(event) event$contrast[event$week == 0]
stopifnot(near(week0(early_reference), 3),
          near(two_by_two(centers, "parcels_early", -2, 0)$contrast, 3),
          near(c(manual$contrast, manual$interaction), c(2,2)))
print(c(early_with_clean_baseline = week0(early_reference), shock_placebo = manual$contrast))

# ---- 4. Báo phép so và điều không thể kết luận ----
cat("Đây là các ước lượng điểm từ dữ liệu dựng sẵn. Hãy báo đơn vị, kỳ mốc và nhóm, không suy diễn độ bất định trong thực tế.
")
