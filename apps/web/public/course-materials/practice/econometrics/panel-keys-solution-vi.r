# Econometrics I: Lời giải bài thực hành.
# Đặt tệp này cùng thư mục với panel-keys-vi.r.
# Trong RStudio, đặt thư mục làm việc là thư mục chứa hai tệp rồi chạy toàn bộ.
source("panel-keys-vi.r", encoding = "UTF-8")

# Bổ sung dòng công ty-năm còn thiếu, rồi kiểm tra rằng thêm bản trùng sẽ báo lỗi.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

extra <- data.frame(firm_id = "C", year = 2025L, output = 58)
updated <- rbind(records, extra)
result <- compare_years(updated, 2024L, 2025L)
print(result)
stopifnot(result$change[result$firm_id == "C"] == 8)
message <- tryCatch(compare_years(rbind(updated, extra), 2024L, 2025L),
                    error = conditionMessage)
print(message)
stopifnot(identical(message, "Duplicate firm-year key"))
