# Econometrics I: Lời giải bài thực hành.
# Đặt tệp này cùng thư mục với panel-effects-vi.r.
# Trong RStudio, đặt thư mục làm việc là thư mục chứa hai tệp rồi chạy toàn bộ.
source("panel-effects-vi.r", encoding = "UTF-8")

# So trường hợp thiếu một công ty-năm với tình huống riêng mà biến chỉ thay đổi theo năm.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

data <- make_panel()
base <- compare_panel(data)
unbalanced <- compare_panel(data[!(data$firm == "C" & data$year == 2023), ])
print(rbind(baseline = base$slopes, unbalanced = unbalanced$slopes))
print(unbalanced$rows_per_firm)
stopifnot(identical(as.integer(unbalanced$rows_per_firm), c(4L, 4L, 3L, 4L)),
          abs(unbalanced$slopes[4] - 2) < 0.0001)
year_only <- data
year_only$training_hours <- year_only$year
message <- tryCatch(compare_panel(year_only), error = conditionMessage)
print(message)
stopifnot(identical(message, "Separate training, firm and year effects cannot be estimated."))
