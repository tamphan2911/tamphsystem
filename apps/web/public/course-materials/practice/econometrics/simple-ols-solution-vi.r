# Econometrics I: Lời giải bài thực hành.
# Đặt tệp này cùng thư mục với simple-ols-vi.r.
# Trong RStudio, đặt thư mục làm việc là thư mục chứa hai tệp rồi chạy toàn bộ.
source("simple-ols-vi.r", encoding = "UTF-8")

# So kết quả phụ thuộc đơn vị với thước đo không đổi theo đơn vị, rồi đặt X thành hằng số.
near <- function(x, y) isTRUE(all.equal(x, y, check.attributes = FALSE))

kg <- fit_simple(runs)
updated <- runs
updated$output_g <- 1000 * updated$output_kg
grams <- fit_simple(updated, "output_g")
print(c(slope_kg = kg$slope, slope_g = grams$slope,
        residual_b_g = grams$rows$residual[grams$rows$run_id == "B"],
        r_squared = grams$r_squared))
stopifnot(near(grams$slope, 3000), near(grams$r_squared, kg$r_squared),
          near(grams$rows$residual[grams$rows$run_id == "B"], -2000))
constant <- runs
constant$machine_hours <- 3
message <- tryCatch(fit_simple(constant), error = conditionMessage)
print(message)
stopifnot(identical(message, "Machine hours do not vary."))
