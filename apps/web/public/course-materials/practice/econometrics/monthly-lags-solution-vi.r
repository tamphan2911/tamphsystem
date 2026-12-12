# Econometrics I: Lời giải bài thực hành.
# Đặt tệp này cùng thư mục với monthly-lags-vi.r.
# Trong RStudio, đặt thư mục làm việc là thư mục chứa hai tệp rồi chạy toàn bộ.
source("monthly-lags-vi.r", encoding = "UTF-8")

# Bỏ tháng 6 rồi kiểm tra khoảng trống theo lịch, không lấy dòng liền trước làm tháng liền trước.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

months <- make_months()
baseline <- compare_series(months)
gapped <- compare_series(months[months$month != as.Date("2024-06-01"), ])
aligned <- gapped$aligned[gapped$aligned$month %in% as.Date(c("2024-07-01", "2024-08-01")), ]
print(aligned)
print(c(baseline_rows = length(baseline$used), revised_rows = length(gapped$used),
        baseline_pairs = baseline$residual_adjacent_pairs,
        revised_pairs = gapped$residual_adjacent_pairs))
stopifnot(length(gapped$used) == 21L, gapped$residual_adjacent_pairs == 19L,
          is.na(aligned$previous_month[1]), aligned$orders_change[2] == 4)
