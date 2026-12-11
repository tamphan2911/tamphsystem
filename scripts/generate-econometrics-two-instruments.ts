import { mkdirSync, writeFileSync } from "node:fs";
import { instrumentCsv, instrumentRows, trainingCutoff } from "../packages/db/prisma/learning-content/econometrics-2/instruments-data";
import { econometricsTwoMaterials } from "../packages/db/prisma/learning-content/econometrics-2/model";

const root = new URL(`../apps/web/public${econometricsTwoMaterials}/`, import.meta.url);
mkdirSync(root, { recursive: true });
writeFileSync(new URL(instrumentCsv, root), [
  Object.keys(instrumentRows[0]!).join(","),
  ...instrumentRows.map((row) => Object.values(row).join(",")),
  "",
].join("\n"));

for (const locale of ["en", "vi"] as const) {
  const t = (en: string, vi: string) => (locale === "vi" ? vi : en);
  for (const solution of [false, true]) {
    const code = `# ${t("Instrumental variables and fuzzy eligibility", "Biến công cụ và ngưỡng đủ điều kiện mềm")}
# ${t("Set the working directory to the folder containing this file and the CSV.", "Đặt thư mục làm việc là nơi chứa tệp này và CSV.")}

# ---- 1. ${t("First stage, reduced form and 2SLS point estimate", "Giai đoạn một, dạng rút gọn và ước lượng điểm 2SLS")} ----
firms <- read.csv("${instrumentCsv}")
stopifnot(!anyNA(firms), !anyDuplicated(firms$firm_id), all(firms$offer %in% 0:1), all(firms$trained %in% 0:1),
          all(table(firms$design)[c("strong", "weak", "fuzzy")] == c(144, 144, 192)))
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
wald_ratio <- function(reduced_form, first_stage) {
  if (!is.finite(first_stage) || abs(first_stage) < 1e-10) stop("${t("No usable first-stage difference.", "Không có chênh lệch giai đoạn một dùng được.")}")
  # ${solution ? t("The outcome contrast goes in the numerator.", "Đặt chênh lệch kết quả ở tử số.") : t("TODO 1: Use the outcome contrast as the numerator and scale by the uptake contrast.", "VIỆC 1: Dùng chênh lệch kết quả làm tử số, chia theo chênh lệch tỷ lệ tập huấn.")}
  ${solution ? "reduced_form / first_stage" : "reduced_form"}
}
lottery <- function(data) {
  stopifnot(length(unique(data$offer)) == 2L)
  means <- aggregate(cbind(trained, orders) ~ offer, data, mean)
  first <- lm(trained ~ offer, data)
  delta_d <- diff(means$trained)
  delta_y <- diff(means$orders)
  ratio <- wald_ratio(delta_y, delta_d)
  data$predicted <- fitted(first)
  # ${solution ? t("Use fitted participation for the IV point estimate.", "Dùng giá trị dự đoán của việc tham gia để tính hệ số điểm IV.") : t("TODO 2: Compute the IV point coefficient, not another OLS fit on observed participation.", "VIỆC 2: Tính hệ số điểm IV, không dùng lại OLS theo trạng thái tham gia quan sát được.")}
  second <- lm(orders ~ ${solution ? "predicted" : "trained"}, data)
  c(first_stage = delta_d, reduced_form = delta_y, Wald = ratio,
    two_stage = unname(coef(second)[2]), OLS = unname(coef(lm(orders ~ trained, data))[2]),
    first_F = unname(summary(first)$fstatistic[1]))
}
strong <- subset(firms, design == "strong")
weak <- subset(firms, design == "weak")
print(aggregate(cbind(trained, orders) ~ design + offer, rbind(strong, weak), mean))
s <- lottery(strong)
w <- lottery(weak)
print(rbind(strong = s, weak = w))
stopifnot(near(s[1:4], c(0.5,3,6,6)), near(w[1:4], c(0.125,0.75,6,6)),
          !near(s["OLS"], 6), !near(w["OLS"], 6),
          near(s["first_F"], 142/3), near(w["first_F"], 71/27))

# ---- 2. ${t("Stress-test exclusion and a zero first stage", "Kiểm tra khi điều kiện loại trừ sai hoặc giai đoạn một bằng 0")} ----
direct <- function(data) transform(data, orders = orders + offer)
direct_ratios <- c(lottery(direct(strong))["Wald"], lottery(direct(weak))["Wald"])
print(direct_ratios)
zero <- transform(strong, trained = 0L)
stopifnot(near(direct_ratios, c(8,14)), inherits(try(lottery(zero), silent = TRUE), "try-error"))

# ${t("Optional: see how the same candidate effects change the assignment contrast of Y - b*D.", "Mở rộng: xem cùng các giá trị tác động giả định làm đổi chênh lệch Y - b*D theo lời mời ra sao.")}
# ${t("These are transformed means, not p-values or confidence limits for this constructed data.", "Đây là chênh lệch trung bình sau biến đổi, không phải giá trị p hay giới hạn tin cậy của dữ liệu dựng sẵn.")}
ar_component <- function(data, candidate) {
  transformed <- transform(data, adjusted = orders - candidate * trained)
  unname(coef(lm(adjusted ~ offer, transformed))["offer"])
}
candidates <- c(0, 3, 6, 9, 12)
ar_grid <- cbind(candidate = candidates,
                 strong = vapply(candidates, function(b) ar_component(strong, b), 0),
                 weak = vapply(candidates, function(b) ar_component(weak, b), 0))
print(ar_grid)
stopifnot(near(ar_grid[,"strong"], 3 - 0.5 * candidates), near(ar_grid[,"weak"], 0.75 - 0.125 * candidates))

# ---- 3. ${t("Fit both limits inside the same cutoff window", "Khớp cả hai cặp giới hạn trong cùng cửa sổ")} ----
fuzzy <- subset(firms, design == "fuzzy")
fuzzy$x <- fuzzy$score - ${trainingCutoff}
stopifnot(all(fuzzy$offer == as.integer(fuzzy$x >= 0)))
fuzzy_rd <- function(data, h) {
  stopifnot(is.finite(h), h > 0)
  local <- data[abs(data$x) <= h, ]
  counts <- vapply(0:1, function(z) length(unique(local$x[local$offer == z])), 0L)
  if (any(counts < 2L)) stop("${t("At least two distinct scores are needed on each side.", "Mỗi phía cần ít nhất hai mức điểm phân biệt.")}")
  at_cutoff <- data.frame(offer = 0:1, x = c(0,0))
  uptake <- unname(predict(lm(trained ~ offer * x, local), at_cutoff))
  # ${solution ? t("Read the two outcome limits at centered score zero.", "Đọc hai giới hạn kết quả tại điểm đã trừ ngưỡng bằng 0.") : t("TODO 3: Use the fitted outcome limits, not full-sample eligibility group means.", "VIỆC 3: Dùng giới hạn kết quả từ hồi quy, không lấy trung bình nhóm đủ điều kiện trên toàn mẫu.")}
  outcome <- ${solution ? "unname(predict(lm(orders ~ offer * x, local), at_cutoff))" : "unname(tapply(data$orders, data$offer, mean))"}
  c(left_n = sum(local$offer == 0), right_n = sum(local$offer == 1),
    left_uptake = uptake[1], right_uptake = uptake[2],
    left_outcome = outcome[1], right_outcome = outcome[2],
    first_stage = diff(uptake), reduced_form = diff(outcome),
    cutoff_Wald = wald_ratio(diff(outcome), diff(uptake)))
}
r2 <- fuzzy_rd(fuzzy, 2)
r4 <- fuzzy_rd(fuzzy, 4)
raw <- diff(with(fuzzy, tapply(orders, offer, mean)))
print(rbind(window_2 = r2, window_4 = r4))
print(c(raw_eligibility_gap = raw))
stopifnot(near(r2[1:2], c(32,32)), near(r4[1:2], c(64,64)), near(raw, 6.25),
          near(r2[-(1:2)], c(0.25,0.75,21.5,24.5,0.5,3,6)), near(r2[-(1:2)], r4[-(1:2)]))

# ---- 4. ${t("Report components first; then state the assumption and target", "Báo từng thành phần, rồi nêu giả định và nhóm được mô tả")} ----
cat("${t("Report invitation/eligibility, participation and outcome contrasts separately. Do not treat these constructed samples as empirical inference.", "Báo riêng thay đổi do lời mời hoặc đủ điều kiện, tỷ lệ tham gia và kết quả. Không dùng dữ liệu dựng sẵn để suy luận về thực tế.")}\n")
`;
    writeFileSync(new URL(`instruments-${solution ? "solution" : "starter"}-${locale}.r`, root), code);
  }
}
