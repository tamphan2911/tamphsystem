# Bài tái lập Kinh tế lượng II: triển khai phần mềm điều phối theo đợt
# Đặt tệp mã cạnh CSV và dùng thư mục đó làm thư mục làm việc.
source_data <- read.csv("dispatch-replication-panel.csv")
snapshot <- source_data
stopifnot(nrow(source_data) == 80, !anyNA(source_data), !anyDuplicated(source_data[c("depot", "period")]),
          all(with(source_data, table(depot, period)) == 1L))
print(with(source_data, table(adoption, adjacent, exposed)))

plan <- expand.grid(horizon = 0:2, cohort = c(4L, 7L))
plan$period <- plan$cohort + plan$horizon
clean_donors <- c("C1", "C2")
changed_donors <- c(clean_donors, "N1")

# Ghép đúng cùng một điểm qua hai kỳ. Không thay dòng thiếu bằng 0.
pair_changes <- function(data, outcome, baseline, follow_up) {
  fields <- c("depot", "adoption", outcome)
  a <- data[data$period == baseline, fields]
  b <- data[data$period == follow_up, fields]
  stopifnot(!anyDuplicated(a$depot), !anyDuplicated(b$depot), setequal(a$depot,b$depot))
  names(a)[3L] <- "baseline"
  names(b)[3L] <- "follow_up"
  paired <- merge(a, b, by = c("depot", "adoption"))
  transform(paired, change = follow_up - baseline)
}

estimate_cell <- function(data, cohort, period, donor_ids, outcome = "timely") {
  paired <- pair_changes(data, outcome, cohort - 1L, period)
  target <- paired$adoption == cohort
  control <- paired$depot %in% donor_ids & paired$adoption == 0L
  stopifnot(any(target))
  # TODO 1: Dùng hai mức thay đổi; để att thiếu khi không còn đối chứng sạch.
  att <- NA_real_
  data.frame(cohort, period, horizon = period - cohort, n_treated = sum(target), n_control = sum(control), att)
}

run_plan <- function(data, donor_ids, outcome = "timely") {
  do.call(rbind, lapply(seq_len(nrow(plan)), function(i) {
    estimate_cell(data, plan$cohort[i], plan$period[i], donor_ids, outcome)
  }))
}

profiles <- function(cells) {
  # TODO 2: Trả một dòng mỗi mốc, gán trọng số từng ô có đối chứng theo số điểm đã nhận.
  data.frame(horizon = sort(unique(cells$horizon)), att = NA_real_)
}

results <- run_plan(source_data, clean_donors)
print(results)
print(profiles(results))

# TODO 3: Khớp hệ số từ bốn ô cho nhóm kỳ 4 và C1/C2 tại kỳ 3 và 4.
# TODO 4: Chạy lại với changed_donors và khi không có đối chứng sạch, đối chiếu kết quả thủ công rồi vẽ hai đường.
stopifnot(identical(source_data, snapshot))
