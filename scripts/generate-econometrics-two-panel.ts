import { mkdirSync, writeFileSync } from "node:fs";
import { panelCsv, panelRows } from "../packages/db/prisma/learning-content/econometrics-2/panel-data";
import { econometricsTwoMaterials } from "../packages/db/prisma/learning-content/econometrics-2/model";

const root = new URL(`../apps/web/public${econometricsTwoMaterials}/`, import.meta.url);
mkdirSync(root, { recursive: true });
writeFileSync(new URL(panelCsv, root), [
  Object.keys(panelRows[0]!).join(","),
  ...panelRows.map((row) => Object.values(row).join(",")),
  "",
].join("\n"));

for (const locale of ["en", "vi"] as const) {
  const t = (en: string, vi: string) => (locale === "vi" ? vi : en);
  for (const solution of [false, true]) {
    const code = `# ${t("Panel data: staffing and weekly orders", "Dữ liệu bảng: giờ nhân công và số đơn theo tuần")}
# ${t("Use base R. Set the working directory to the folder with this script and the CSV.", "Chỉ cần R cơ bản. Đặt thư mục làm việc là nơi chứa tệp này và CSV.")}

# ---- 1. ${t("Audit unit-week keys and compare three models", "Kiểm tra khóa kho–tuần và so ba mô hình")} ----
data <- read.csv("${panelCsv}")
panel_shape <- function(data) {
  if (anyNA(data[c("warehouse", "period")]) || anyDuplicated(data[c("warehouse", "period")])) {
    stop("${t("Missing or duplicate unit-period keys.", "Khóa đơn vị–kỳ bị thiếu hoặc trùng.")}")
  }
  cells <- with(data, table(warehouse, period))
  list(cells = cells, balanced = all(cells == 1L), units = nrow(cells), periods = ncol(cells))
}
shape <- panel_shape(data)
print(shape$cells)
stopifnot(nrow(data) == 36L, shape$balanced, shape$units == 6L, shape$periods == 6L, !anyNA(data))
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
coef_hours <- function(model) unname(coef(model)["extra_hours"])
pooled <- lm(orders_base ~ extra_hours, data)
unit <- lm(orders_base ~ extra_hours + factor(warehouse), data)
# ${solution ? t("Period is categorical; do not impose a linear trend.", "Tuần là biến phân loại, không giả định xu hướng tuyến tính.") : t("TODO 1: Allow a separate intercept for every period, not a linear time trend.", "VIỆC 1: Cho mỗi tuần một hệ số chặn riêng, không dùng xu hướng tuyến tính.")}
two_way <- lm(orders_base ~ extra_hours + factor(warehouse) + ${solution ? "factor(period)" : "period"}, data)
slopes <- c(pooled = coef_hours(pooled), warehouse = coef_hours(unit), two_way = coef_hours(two_way))
print(slopes)
stopifnot(near(slopes, c(119/27, 29/7, 2)))

# ---- 2. ${t("Transform both variables, then drop one row", "Biến đổi cả hai biến, rồi thử bỏ một dòng")} ----
within_one <- function(values, units) values - ave(values, units)
within_two_balanced <- function(values, data) {
  stopifnot(length(values) == nrow(data), panel_shape(data)$balanced)
  # ${solution ? t("Adding back the overall mean avoids subtracting the level twice.", "Cộng lại trung bình chung để không trừ phần mức hai lần.") : t("TODO 2: Remove unit and week means, then add back the grand mean.", "VIỆC 2: Trừ trung bình kho và trung bình tuần, rồi cộng lại trung bình chung.")}
  ${solution ? "values - ave(values, data$warehouse) - ave(values, data$period) + mean(values)" : "within_one(values, data$warehouse)"}
}
residualized <- function(values, data) {
  stopifnot(length(values) == nrow(data), !anyNA(values))
  residuals(lm(values ~ factor(warehouse) + factor(period), data))
}
slope <- function(y, x) {
  if (sum(x^2) < 1e-12) stop("${t("No identifying staffing variation remains.", "Không còn biến động giờ nhân công để nhận diện.")}")
  unname(coef(lm(y ~ 0 + x))[1])
}
check_one <- with(data, slope(within_one(orders_base, warehouse), within_one(extra_hours, warehouse)))
yd <- within_two_balanced(data$orders_base, data)
xd <- within_two_balanced(data$extra_hours, data)
check_two <- slope(yd, xd)
stopifnot(near(check_one, slopes["warehouse"]), near(check_two, slopes["two_way"]),
          near(yd, residualized(data$orders_base, data)), near(xd, residualized(data$extra_hours, data)))
missing <- data[-1, ]
missing_slope <- slope(residualized(missing$orders_base, missing), residualized(missing$extra_hours, missing))
stopifnot(!panel_shape(missing)$balanced,
          inherits(try(within_two_balanced(missing$extra_hours, missing), silent = TRUE), "try-error"),
          near(missing_slope, 2), near(missing_slope, coef_hours(lm(orders_base ~ extra_hours + factor(warehouse) + factor(period), missing))))
print(c(within_one = check_one, within_two = check_two, unbalanced_projection = missing_slope))

# ---- 3. ${t("A demand change that is neither a warehouse nor a week effect", "Nhu cầu biến động riêng, không phải hiệu ứng kho hay tuần")} ----
busy <- lm(orders_busy ~ extra_hours + factor(warehouse) + factor(period), data)
# ${solution ? t("Use the pre-scheduling demand measure for the busy scenario.", "Dùng nhu cầu đo trước xếp ca trong kịch bản nhu cầu biến động.") : t("TODO 3: Add the pre-scheduling demand index, retaining both fixed effects.", "VIỆC 3: Thêm chỉ số nhu cầu đo trước xếp ca, giữ cả hai hiệu ứng cố định.")}
adjusted <- lm(orders_busy ~ extra_hours + factor(warehouse) + factor(period)${solution ? " + demand_index" : ""}, data)
busy_slopes <- c(unadjusted = coef_hours(busy), adjusted = coef_hours(adjusted))
print(busy_slopes)
stopifnot(near(busy_slopes, c(5,2)))

# ---- 4. ${t("Check what the two fixed effects absorb", "Kiểm tra hai hiệu ứng cố định hấp thụ biến nào")} ----
for (absorbed in list(ave(data$extra_hours, data$warehouse), data$period)) {
  trial <- transform(data, extra_hours = absorbed)
  stopifnot(inherits(try(slope(residualized(trial$orders_base, trial), residualized(trial$extra_hours, trial)), silent = TRUE), "try-error"))
}
print(c(rows = nrow(data), warehouses = shape$units, weeks = shape$periods))
cat("${t("These slopes illustrate identification. Do not treat six warehouses as a large number of independent clusters.", "Các hệ số minh họa việc nhận diện. Sáu kho không phải số lượng lớn cụm độc lập.")}\n")
`;
    writeFileSync(new URL(`panel-${solution ? "solution" : "starter"}-${locale}.r`, root), code);
  }
}
