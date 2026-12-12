# Econometrics I: Lời giải bài thực hành.
# Đặt tệp này cùng thư mục với regression-diagnostics-vi.r.
# Trong RStudio, đặt thư mục làm việc là thư mục chứa hai tệp rồi chạy toàn bộ.
source("regression-diagnostics-vi.r", encoding = "UTF-8")

# Giữ độ phân tán không đổi khi so độ cong; trường hợp đầu kiểm tra vấn đề khác.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

spread <- check_fit(make_deliveries(spread = 0.4))
curved <- check_fit(make_deliveries(curvature = 0.25))
reduced <- check_fit(make_deliveries(curvature = 0.10))
print(list(conventional = spread$conventional["km"], hc1 = spread$hc1["km"],
           f_at_025 = curved$reset_f, f_at_010 = reduced$reset_f))
stopifnot(abs(reduced$reset_f - 40.04) < 0.0001,
          reduced$reset_f < curved$reset_f)
