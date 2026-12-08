import type { RCheck } from "./r-foundations-coding";

export const priceColumns = `session <- as.Date(c("2026-03-09", "2026-03-10",
                     "2026-03-11", "2026-03-12"))
prices <- cbind("0007" = c(100, 105, 100.8, 102.816),
                "0012" = c(80, 80.8, NA, 82.416))
rownames(prices) <- as.character(session)`;

export function positionTables(
  positions: readonly (readonly [string, number])[] = [
    ["0007", 10],
    ["0012", 15],
    ["0045", 8],
  ],
  lookupIds: readonly [string, string] = ["0007", "0012"],
) {
  const strings = (values: readonly string[]) =>
    values.map((value) => JSON.stringify(value)).join(", ");
  return `positions <- data.frame(id = c(${strings(positions.map(([id]) => id))}),
                        shares = c(${positions.map(([, shares]) => shares).join(", ")}))
lookup <- data.frame(id = c(${strings(lookupIds)}),
                     sleeve = factor(c("Equity", "Income")))`;
}

export const pathSteps = `start <- 100
move_pct <- c(5, -4, 2)
growth <- 1 + move_pct / 100
wealth <- c(start, start * cumprod(growth))`;

export const datedReturns = `${priceColumns}
later <- prices[-1, , drop = FALSE]
earlier <- prices[-nrow(prices), , drop = FALSE]
daily_pct <- 100 * (later / earlier - 1)`;

export const results = {
  vector: {
    code: `${priceColumns}
cat(dim(prices), "\\n")
cat(prices["2026-03-10", "0012"], "\\n")
cat(dim(prices[, "0012", drop = FALSE]), "\\n")`,
    output: "4 2\n80.8\n4 1",
  },
  matrix: {
    code: `qty <- matrix(c(10, 15, 8, 12), nrow = 2, byrow = TRUE,
              dimnames = list(c("Mon", "Tue"), c("0007", "0012")))
cat(qty["Mon", ], "\\n")
cat(colSums(qty), "\\n")`,
    output: "10 15\n18 27",
  },
  joins: {
    code: `${positionTables()}
stopifnot(anyDuplicated(lookup$id) == 0)
report <- merge(positions, lookup, by = "id", all.x = TRUE)
cat(nrow(report), sum(is.na(report$sleeve)), "\\n")
cat(report$id[is.na(report$sleeve)], "\\n")`,
    output: "3 1\n0045",
  },
  factors: {
    code: `fees <- factor(c("0.005", "0.012", "0.005"))
cat(as.numeric(fees), "\\n")
fee_rate <- as.numeric(as.character(fees))
cat(fee_rate, "\\n")
cat(200 * fee_rate[2], "\\n")`,
    output: "1 2 1\n0.005 0.012 0.005\n2.4",
  },
  daily: {
    code: `${datedReturns}
cat(round(daily_pct[, "0007"], 4), "\\n")
cat(round(daily_pct[, "0012"], 4), "\\n")`,
    output: "5 -4 2\n1 NA NA",
  },
  log: {
    code: `px <- c(100, 105, 100.8, 102.816)
log_move <- diff(log(px))
cat(round(log_move, 6), "\\n")
cat(round(100 * expm1(sum(log_move)), 4), "\\n")`,
    output: "0.04879 -0.040822 0.019803\n2.816",
  },
  compound: {
    code: `${pathSteps}
cat(round(wealth, 4), "\\n")
cat(round(100 * (tail(wealth, 1) / start - 1), 4), "\\n")`,
    output: "100 105 100.8 102.816\n2.816",
  },
  trace: {
    code: `move_pct <- c(5, -4, 2)
growth <- 1 + move_pct / 100
answer <- 100 * (prod(growth) - 1)
cat(growth, "\\n")
cat(round(answer, 4), "\\n")`,
    output: "1.05 0.96 1.02\n2.816",
  },
  scenarios: {
    code: `scenario_pct <- rbind(A = c(2, -1), B = c(-3, 1), C = c(0, 2))
end <- 100 * apply(1 + scenario_pct / 100, 1, prod)
cat(round(end, 2), "\\n")
cat(round(mean(end < 100), 4), "\\n")`,
    output: "100.98 97.97 102\n0.3333",
  },
  draws: {
    code: `set.seed(24)
draws_pct <- sample(c(-3, 0, 2), size = 4, replace = TRUE)
cat(draws_pct, "\\n")
cat(round(100 * cumprod(1 + draws_pct / 100), 4), "\\n")`,
    output: "2 2 2 0\n102 104.04 106.1208 106.1208",
  },
  simulation: {
    code: `set.seed(24)
states_pct <- c(-3, 0, 2)
steps <- 3
paths <- 2000
shocks <- matrix(sample(states_pct, steps * paths, replace = TRUE),
                 nrow = steps, ncol = paths)
end <- 100 * apply(1 + shocks / 100, 2, prod)
cat(round(mean(end < 100), 4), round(median(end), 4), "\\n")`,
    output: "0.6005 98.94",
  },
} as const;

export function check(
  instructions: RCheck["instructions"],
  input: string,
  outputLine: string,
  expected: string,
  solution: string,
) {
  return {
    instructions,
    starter: `${input}\n\nanswer <- NA\n${outputLine}`,
    expected,
    solution: `${input}\n\nanswer <- ${solution}\n${outputLine}`,
  };
}

export function compoundCheck(returns: readonly number[], compare = false) {
  const total =
    100 * (returns.reduce((prod, r) => prod * (1 + r / 100), 1) - 1);
  return check(
    [
      compare
        ? "Compute compounded return minus arithmetic sum, in percentage points, using the three returns in the editor. Assign the signed difference to `answer` and print it rounded to four decimals."
        : "Use the three percent returns in the editor to compute the compounded total in percent. Assign it to `answer` and print it rounded to four decimals.",
      compare
        ? "Dùng ba lợi suất có sẵn để tính lợi suất lũy kế trừ tổng số học, theo điểm phần trăm. Gán hiệu có dấu vào `answer` và in kết quả làm tròn đến bốn chữ số thập phân."
        : "Dùng ba lợi suất phần trăm có sẵn để tính lợi suất lũy kế theo phần trăm. Gán cho `answer` và in kết quả làm tròn đến bốn chữ số thập phân.",
    ],
    `move_pct <- c(${returns.join(", ")})`,
    'cat(round(answer, 4), "\\n")',
    String(
      Number(
        (total - (compare ? returns.reduce((a, b) => a + b, 0) : 0)).toFixed(4),
      ),
    ),
    compare
      ? "100 * (prod(1 + move_pct / 100) - 1) - sum(move_pct)"
      : "100 * (prod(1 + move_pct / 100) - 1)",
  );
}
