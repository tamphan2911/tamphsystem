import { mkdirSync, writeFileSync } from "node:fs";
import { didCsv, didRows } from "../packages/db/prisma/learning-content/econometrics-2/did-data";
import { econometricsTwoMaterials } from "../packages/db/prisma/learning-content/econometrics-2/model";

const root = new URL(`../apps/web/public${econometricsTwoMaterials}/`, import.meta.url);
mkdirSync(root, { recursive: true });
writeFileSync(new URL(didCsv, root), [Object.keys(didRows[0]!).join(","), ...didRows.map((row) => Object.values(row).join(",")), ""].join("\n"));

for (const locale of ["en", "vi"] as const) {
  const t = (en: string, vi: string) => (locale === "vi" ? vi : en);
  for (const solution of [false, true]) {
    const code = `# ${t("Difference-in-differences: a dispatch software rollout", "Sai biệt kép: triển khai phần mềm điều phối")}
# ${t("Set the working directory to the folder containing this file and the CSV. Base R only.", "Đặt thư mục làm việc là nơi chứa tệp này và CSV. Chỉ cần R cơ bản.")}

# ---- 1. ${t("Compare four means and an interaction", "So bốn trung bình và hệ số tương tác")} ----
centers <- read.csv("${didCsv}")
outcomes <- c("parcels_base", "parcels_early", "parcels_shock", "manual_queue_shock")
near <- function(a,b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-8))
check_panel <- function(data, outcome) {
  required <- c("center", "week", "rollout", outcome)
  stopifnot(all(required %in% names(data)), nrow(data) > 0L, !anyNA(data[required]),
            !anyDuplicated(data[c("center", "week")]), all(data$rollout %in% 0:1), length(unique(data$rollout)) == 2L,
            all(with(data, table(center, week)) == 1L),
            all(tapply(data$rollout, data$center, function(x) length(unique(x))) == 1L))
}
check_panel(centers, "parcels_base")
stopifnot(nrow(centers) == 48L, length(unique(centers$center)) == 8L)
two_by_two <- function(data, outcome, reference, follow_up) {
  stopifnot(reference < follow_up, all(c(reference, follow_up) %in% data$week))
  d <- data[data$week %in% c(reference, follow_up), ]
  check_panel(d, outcome)
  d$after <- as.integer(d$week == follow_up)
  d$y <- d[[outcome]]
  cells <- with(d, tapply(y, list(rollout, after), mean))
  change <- cells[, 2] - cells[, 1]
  # ${solution ? t("Use the comparison group's change to build the untreated outcome.", "Dùng mức thay đổi nhóm so sánh để dựng kết quả nếu không can thiệp.") : t("TODO 1: Add the appropriate observed change to the rollout baseline.", "VIỆC 1: Cộng mức thay đổi phù hợp vào trung bình ban đầu của nhóm triển khai.")}
  counterfactual <- unname(cells[2, 1] + ${solution ? "change[1]" : "0"})
  contrast <- unname(cells[2, 2] - counterfactual)
  # ${solution ? t("Use the interaction, not the post-period main effect.", "Dùng tương tác, không lấy hiệu ứng chính của kỳ sau.") : t("TODO 2: Extract the group-by-post interaction instead of the post-period main effect.", "VIỆC 2: Lấy hệ số tương tác nhóm và kỳ sau thay cho hiệu ứng chính của kỳ sau.")}
  interaction <- unname(coef(lm(y ~ rollout * after, data = d))["${solution ? "rollout:after" : "after"}"])
  list(cells = cells, contrast = contrast, counterfactual = counterfactual, interaction = interaction)
}
base <- two_by_two(centers, "parcels_base", -1, 0)
print(base$cells)
print(c(implied_untreated = base$counterfactual, difference_in_differences = base$contrast, interaction = base$interaction))
stopifnot(near(base$cells, c(23,30,25,35)), near(c(base$counterfactual, base$contrast, base$interaction), c(32,3,3)))

# ---- 2. ${t("Benchmark event contrasts against a named reference", "Đối chiếu chênh lệch theo tuần với kỳ mốc đã chọn")} ----
event_gaps <- function(data, outcome, reference) {
  check_panel(data, outcome)
  periods <- sort(unique(data$week))
  stopifnot(reference %in% periods)
  cells <- tapply(data[[outcome]], list(data$rollout, data$week), mean)
  raw <- cells[2, ] - cells[1, ]
  # ${solution ? t("Normalize to the group gap at the chosen reference week.", "Trừ chênh lệch giữa hai nhóm tại tuần mốc đã chọn.") : t("TODO 3: Subtract the group gap at the chosen reference week, not the first week.", "VIỆC 3: Trừ chênh lệch tại tuần mốc đã chọn, không mặc định lấy tuần đầu.")}
  normalized <- raw - ${solution ? "raw[match(reference, periods)]" : "raw[1]"}
  data$rel <- relevel(factor(data$week), as.character(reference))
  data$y <- data[[outcome]]
  model <- lm(y ~ rollout * rel, data)
  # ${t("Compare fitted group gaps at each week; this is independent of coefficient names.", "So chênh lệch dự đoán của hai nhóm mỗi tuần, không phụ thuộc tên hệ số.")}
  new_rows <- data.frame(rel = factor(periods, levels = levels(data$rel)))
  fitted_gap <- predict(model, transform(new_rows, rollout = 1)) - predict(model, transform(new_rows, rollout = 0))
  stopifnot(near(normalized, fitted_gap - fitted_gap[match(reference, periods)]))
  data.frame(week = periods, gap = unname(raw), contrast = unname(normalized))
}
events <- sapply(outcomes[1:3], function(outcome) event_gaps(centers, outcome, -1)$contrast)
rownames(events) <- sort(unique(centers$week))
print(events)
stopifnot(near(events[,1], c(0,0,0,3,4,5)), near(events[,2], c(-2,-2,0,1,2,3)), near(events[,3], c(0,0,0,5,6,7)))

# ---- 3. ${t("Audit anticipation and a placebo outcome", "Kiểm tra phản ứng sớm và kết quả giả dược")} ----
early_reference <- event_gaps(centers, "parcels_early", -2)
manual <- two_by_two(centers, "manual_queue_shock", -1, 0)
week0 <- function(event) event$contrast[event$week == 0]
stopifnot(near(week0(early_reference), 3),
          near(two_by_two(centers, "parcels_early", -2, 0)$contrast, 3),
          near(c(manual$contrast, manual$interaction), c(2,2)))
print(c(early_with_clean_baseline = week0(early_reference), shock_placebo = manual$contrast))

# ---- 4. ${t("Report the comparison and what it cannot establish", "Báo phép so và điều không thể kết luận")} ----
cat("${t("These are constructed point estimates. Report the units, reference and group; do not interpret the result as empirical uncertainty.", "Đây là các ước lượng điểm từ dữ liệu dựng sẵn. Hãy báo đơn vị, kỳ mốc và nhóm, không suy diễn độ bất định trong thực tế.")}\n")
`;
    writeFileSync(new URL(`did-${solution ? "solution" : "starter"}-${locale}.r`, root), code);
  }
}
