# Econometrics I: Lời giải bài thực hành.
# Đặt tệp này cùng thư mục với joint-f-vi.r.
# Trong RStudio, đặt thư mục làm việc là thư mục chứa hai tệp rồi chạy toàn bộ.
source("joint-f-vi.r", encoding = "UTF-8")

# Ước lượng lại cả hai phương trình sau khi đánh dấu thiếu giá trị nhắc lịch.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

original <- compare_nested(shops)
updated <- shops
updated$reminders[12] <- NA
revised <- compare_nested(updated)
print(list(original_F = original$F, original_df = original$df,
           original_p = original$p, reminder_interval = original$intervals["reminders", ],
           revised_F = revised$F, revised_df = revised$df, revised_p = revised$p))
stopifnot(identical(revised$excluded, "L"),
          identical(unname(revised$df), c(2L, 7L)),
          abs(revised$F - 25.36804) < 0.0001)
