# Econometrics I: Lời giải bài thực hành.
# Đặt tệp này cùng thư mục với binary-probability-vi.r.
# Trong RStudio, đặt thư mục làm việc là thư mục chứa hai tệp rồi chạy toàn bộ.
source("binary-probability-vi.r", encoding = "UTF-8")

# Đọc hai trường hợp trong phạm vi dữ liệu trước khi thử trường hợp 15 ngày nằm ngoài phạm vi.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

fit <- fit_binary(make_requests())
days3 <- compare_probabilities(fit, 3)
days7 <- compare_probabilities(fit, 7)
days15 <- compare_probabilities(fit, 15)
print(rbind(days3 = days3$gap_pp, days7 = days7$gap_pp))
print(days15$probabilities)
stopifnot(days3$inside_both_wait_ranges, days7$inside_both_wait_ranges,
          !days15$inside_both_wait_ranges, days15$probabilities["no_reminder", "lpm"] < 0)
