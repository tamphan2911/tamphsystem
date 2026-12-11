import { mkdirSync, writeFileSync } from "node:fs";
import { shopSchedule } from "../packages/db/prisma/learning-content/econometrics-2/randomization-data";
import { econometricsTwoMaterials } from "../packages/db/prisma/learning-content/econometrics-2/model";

const root = new URL(
  `../apps/web/public${econometricsTwoMaterials}/`,
  import.meta.url,
);
mkdirSync(root, { recursive: true });
writeFileSync(
  new URL("shop-promotion-design.csv", root),
  [
    "shop_id,block,y0,y1,volunteer_offer,lottery_offer",
    ...shopSchedule.map((row) => row.join(",")),
    "",
  ].join("\n"),
);

for (const locale of ["en", "vi"] as const) {
  const t = (en: string, vi: string) => (locale === "vi" ? vi : en);
  for (const solution of [false, true]) {
    const code = `# ${t("Promotion offers: potential outcomes and exact inference", "Cấp mã khuyến mãi: kết quả tiềm năng và kiểm định chính xác")}
# ${t("Run from the folder containing this script and its CSV. Base R only.", "Chạy từ thư mục có tệp R và CSV. Chỉ cần R cơ bản.")}

# ---- 1. ${t("Load the full simulated schedule", "Đọc bảng kết quả tiềm năng mô phỏng")} ----
shop <- read.csv("shop-promotion-design.csv", stringsAsFactors = FALSE)
stopifnot(!anyDuplicated(shop$shop_id), !anyNA(shop), nrow(shop) == 8L)
stopifnot(all(shop$volunteer_offer %in% 0:1), all(shop$lottery_offer %in% 0:1))
stopifnot(sum(shop$volunteer_offer) == 4, sum(shop$lottery_offer) == 4)
stopifnot(all(shop$y0 >= 0), all(shop$y1 >= 0))

# ---- 2. ${t("Choose the observed outcome and decompose a gap", "Chọn kết quả thực tế và tách chênh lệch")} ----
observed <- function(schedule, z) {
  stopifnot(length(z) == nrow(schedule), !anyNA(z), all(z %in% 0:1))
  # ${t("Select one potential outcome per row using assignment.", "Dùng phân bổ để chọn một kết quả tiềm năng cho mỗi dòng.")}
  ${solution ? "ifelse(z == 1L, schedule$y1, schedule$y0)" : "schedule$y0"}
}

mean_gap <- function(y, z) {
  stopifnot(length(y) == length(z), all(is.finite(y)), !anyNA(z),
            all(z %in% 0:1), any(z == 1L), any(z == 0L))
  mean(y[z == 1L]) - mean(y[z == 0L])
}

effects <- shop$y1 - shop$y0
ate <- mean(effects)
att <- mean(effects[shop$volunteer_offer == 1L])
selection <- mean_gap(shop$y0, shop$volunteer_offer)
voluntary_gap <- mean_gap(observed(shop, shop$volunteer_offer), shop$volunteer_offer)
y_observed <- observed(shop, shop$lottery_offer)
lottery_gap <- mean_gap(y_observed, shop$lottery_offer)

# ---- 3. ${t("Enumerate eligible assignments and compute the exact tail", "Liệt kê phân bổ hợp lệ và tính xác suất đuôi")} ----
all_assignments <- function(n, k) {
  stopifnot(n == as.integer(n), k == as.integer(k), k > 0, k < n)
  combn(n, k)
}

exact_test <- function(y, z, allocations) {
  observed_gap <- mean_gap(y, z)
  stopifnot(is.matrix(allocations), ncol(allocations) > 0L,
            nrow(allocations) == sum(z),
            all(allocations %in% seq_along(y)),
            all(apply(allocations, 2L, function(ids) !anyDuplicated(ids))),
            !anyDuplicated(apply(allocations, 2L, function(ids) paste(sort(ids), collapse = ","))),
            any(apply(allocations, 2L, function(ids) setequal(ids, which(z == 1L)))))
  null_distribution <- apply(allocations, 2L, function(ids) {
    alternative <- as.integer(seq_along(y) %in% ids)
    mean_gap(y, alternative)
  })
  # ${t("Use absolute values for both tails and include equality; allow for rounding.", "Dùng trị tuyệt đối cho hai phía và tính cả trường hợp bằng; chừa sai số làm tròn.")}
  extreme <- ${solution ? "sum(abs(null_distribution) >= abs(observed_gap) - 1e-10)" : "sum(null_distribution > observed_gap)"}
  c(statistic = observed_gap, extreme = extreme, assignments = length(null_distribution),
    p_value = extreme / length(null_distribution))
}

complete <- all_assignments(nrow(shop), sum(shop$lottery_offer))
test_complete <- exact_test(y_observed, shop$lottery_offer, complete)

# ---- 4. ${t("Compare a pre-specified two-per-block lottery", "So với quy trình bốc hai cửa hàng trong mỗi khối")} ----
eligible <- apply(complete, 2L, function(ids) sum(shop$block[ids] == "low") == 2L)
blocked <- complete[, eligible, drop = FALSE]
test_blocked <- exact_test(y_observed, shop$lottery_offer, blocked)

# ---- 5. ${t("Check results and explain the reference distribution", "Đối chiếu và giải thích phân phối tham chiếu")} ----
stopifnot(ate == 2, att == 1, selection == 8, voluntary_gap == att + selection, lottery_gap == 3)
stopifnot(identical(as.numeric(test_complete[1:3]), c(3, 26, 70)),
          identical(as.numeric(test_blocked[1:3]), c(3, 2, 36)),
          isTRUE(all.equal(unname(test_complete[4]), 26/70)),
          isTRUE(all.equal(unname(test_blocked[4]), 2/36)))
true_draw_gaps <- apply(complete, 2L, function(ids) {
  z <- as.integer(seq_len(nrow(shop)) %in% ids)
  mean_gap(observed(shop, z), z)
})
stopifnot(isTRUE(all.equal(mean(true_draw_gaps), ate)))
print(c(ate = ate, att = att, selection = selection, voluntary_gap = voluntary_gap))
print(rbind(complete = test_complete, blocked = test_blocked))
`;
    const note = t(
      "Choose the reference distribution from the recorded protocol, not the smaller p-value.",
      "Chọn phân phối tham chiếu theo quy trình đã ghi, không chọn theo giá trị p nhỏ hơn.",
    );
    writeFileSync(
      new URL(
        `randomization-${solution ? "solution" : "starter"}-${locale}.r`,
        root,
      ),
      code + (solution ? `# ${note}\n` : ""),
    );
  }
}
