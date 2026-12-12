# Econometrics I: Lời giải bài thực hành.
# Đặt tệp này cùng thư mục với functional-forms-vi.r.
# Trong RStudio, đặt thư mục làm việc là thư mục chứa hai tệp rồi chạy toàn bộ.
source("functional-forms-vi.r", encoding = "UTF-8")

# Kiểm tra dự đoán không đổi khi đổi nhóm mốc, rồi so mức thay đổi thực từ 120 lên 150 mét vuông.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

standard <- fit_forms(shops)
compact <- fit_forms(shops, reference = "compact")
stopifnot(near(fitted(standard), fitted(compact)))
result <- make_contrasts(compact, area = 120, growth = 0.25)
print(coef(compact))
print(result)
stopifnot(near(result$growth_percent, 100 * (1.25^c(0.4, 0.7) - 1)),
          near(result$compact_gap_percent, 100 * expm1(0.15 + 0.3 * log(1.2))))
