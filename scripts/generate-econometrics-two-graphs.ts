import { mkdirSync, writeFileSync } from "node:fs";
import { designFactors } from "../packages/db/prisma/learning-content/econometrics-2/graphs-data";
import { econometricsTwoMaterials } from "../packages/db/prisma/learning-content/econometrics-2/model";

const root = new URL(
  `../apps/web/public${econometricsTwoMaterials}/`,
  import.meta.url,
);
mkdirSync(root, { recursive: true });
const factors = Object.values(designFactors);
const rows = factors.reduce<number[][]>(
  (soFar, values) =>
    soFar.flatMap((row) => values.map((value) => [...row, value])),
  [[]],
);
writeFileSync(
  new URL("shop-graph-design.csv", root),
  [
    Object.keys(designFactors).join(","),
    ...rows.map((row) => row.join(",")),
    "",
  ].join("\n"),
);

for (const locale of ["en", "vi"] as const) {
  const t = (en: string, vi: string) => (locale === "vi" ? vi : en);
  for (const solution of [false, true]) {
    const code = `# ${t("Causal graphs: three separate promotion designs", "Đồ thị nhân quả: ba thiết kế cấp mã riêng")}
# ${t("Use the folder containing this script and its CSV; no extra R libraries.", "Dùng thư mục có tệp mã và CSV; không cần gói R bổ sung.")}

# ---- 1. ${t("Prepare the designs", "Chuẩn bị các thiết kế")} ----
grid <- read.csv("shop-graph-design.csv")
stopifnot(nrow(grid) == 64L, !anyNA(grid), !anyDuplicated(grid))
stopifnot(all(grid$demand %in% 0:1), all(grid$ticket %in% 1:4))
stopifnot(all(grid$quality %in% c(-1, 1)), all(grid$signal_noise %in% c(-1, 1)),
          all(grid$outcome_noise %in% c(-1, 1)))
X <- grid$demand
ticket <- grid$ticket
U <- grid$quality
eta <- grid$signal_noise
epsilon <- grid$outcome_noise

D_conf <- as.integer(ticket <= 1 + 2 * X)
confounding <- data.frame(D = D_conf, X = X, Y = 20 + 2 * D_conf + 4 * X + epsilon)
D <- as.integer(ticket <= 2)
M <- 3 + 2 * D + eta
mediator <- data.frame(D = D, M = M, Y = 20 + D + 2 * M + epsilon)
make_collider <- function(noise_weight) {
  stopifnot(length(noise_weight) == 1L, is.finite(noise_weight), noise_weight > 0)
  data.frame(D = D, U = U, C = D + U + noise_weight * eta, Y = 20 + 2 * D + 6 * U + epsilon)
}
collider <- make_collider(1)
stopifnot(all(table(confounding$X, confounding$D) > 0))
stopifnot(all(table(collider$D, collider$U) == 16L))

effect <- function(model) unname(coef(model)["D"])
near <- function(a, b) isTRUE(all.equal(as.numeric(a), as.numeric(b), tolerance = 1e-9))

# ---- 2. ${t("Choose the adjustment for each graph", "Chọn biến điều chỉnh cho từng đồ thị")} ----
conf_raw <- effect(lm(Y ~ D, data = confounding))
# ${t("Complete this comparison within baseline demand.", "Hoàn thành phép so trong từng mức nhu cầu ban đầu.")}
conf_adjusted <- effect(lm(${solution ? "Y ~ D + X" : "Y ~ D"}, data = confounding))
med_total <- effect(lm(Y ~ D, data = mediator))
# ${t("Add the intermediate to examine the effect holding visits fixed.", "Thêm trung gian để xem tác động khi lượt ghé được giữ cố định.")}
med_direct <- effect(lm(${solution ? "Y ~ D + M" : "Y ~ D"}, data = mediator))
collider_raw <- effect(lm(Y ~ D, data = collider))
# ${t("Condition on the signal as a diagnostic, not as a valid total-effect model.", "Giữ tín hiệu cố định để chẩn đoán, không dùng làm mô hình tác động tổng.")}
collider_adjusted <- effect(lm(${solution ? "Y ~ D + C" : "Y ~ D"}, data = collider))
induced <- effect(lm(U ~ D + C, data = collider))

# ---- 3. ${t("Test the coefficients against the constructed effects", "Đối chiếu hệ số với tác động đã đặt trong mô phỏng")} ----
stopifnot(near(c(conf_raw, conf_adjusted), c(4, 2)))
stopifnot(near(c(med_total, med_direct), c(5, 1)))
stopifnot(near(c(collider_raw, collider_adjusted, induced), c(2, -1, -.5)))
stopifnot(near(collider_adjusted, collider_raw + 6 * induced))
print(rbind(confounding = c(conf_raw, conf_adjusted), mediator = c(med_total, med_direct),
            collider = c(collider_raw, collider_adjusted)))

# ---- 4. ${t("Change signal noise, not the outcome process", "Đổi nhiễu của tín hiệu, không đổi cách tạo kết quả")} ----
trial <- make_collider(2)
stopifnot(identical(trial$Y, collider$Y), identical(trial$D, collider$D), !identical(trial$C, collider$C))
trial_raw <- effect(lm(Y ~ D, data = trial))
trial_adjusted <- effect(lm(Y ~ D + C, data = trial))
trial_induced <- effect(lm(U ~ D + C, data = trial))
stopifnot(near(c(trial_raw, trial_adjusted, trial_induced), c(2, .8, -.2)))
print(c(raw = trial_raw, adjusted = trial_adjusted, induced = trial_induced))
`;
    const note = t(
      "A smaller distortion after changing C does not make C a valid control.",
      "Sai lệch giảm khi đổi C không làm C trở thành biến kiểm soát hợp lệ.",
    );
    writeFileSync(
      new URL(
        `causal-graphs-${solution ? "solution" : "starter"}-${locale}.r`,
        root,
      ),
      code + (solution ? `# ${note}\n` : ""),
    );
  }
}
