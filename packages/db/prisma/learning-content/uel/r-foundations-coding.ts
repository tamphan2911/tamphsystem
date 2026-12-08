import { bilingual } from "../economics-sessions";
import type { Text } from "./types";
import { rExample } from "./r-foundations-format";

export type RCheck = {
  instructions: Text;
  starter: string;
  expected: string;
};

export function cashCheck(
  opening: number,
  rate: number,
  fee: number,
  target: "closing" | "change" | "interest" = "closing",
): RCheck {
  const names = {
    closing: ["closing balance", "số dư cuối kỳ"],
    change: [
      "net change from opening",
      "chênh lệch giữa số dư cuối kỳ và đầu kỳ",
    ],
    interest: ["interest earned before the fee", "tiền lãi trước khi trừ phí"],
  } as const;
  const interest = (opening * rate) / 100;
  const closing = opening + interest - fee;
  const value = { closing, change: closing - opening, interest }[target];
  return {
    instructions: [
      `For the account variation in the starter, use the opening balance of ${opening}, a one-period rate of ${rate}%, and the fee of ${fee}. In R, calculate the ${names[target][0]} in thousand VND and assign it to \`answer\`. Keep the last line so the console prints one number.`,
      `Mã bài tập đã có số dư đầu kỳ ${opening} nghìn đồng, lãi suất ${rate}% cho một kỳ và phí ${fee} nghìn đồng. Tính ${names[target][1]} và gán kết quả vào \`answer\`. Giữ dòng in cuối để R in đúng một số, tính bằng nghìn đồng.`,
    ],
    starter: `opening <- ${opening}\nrate_percent <- ${rate}\nfee <- ${fee}\n\nanswer <- NA_real_\ncat(round(answer, 4), "\\n", sep = "")`,
    expected: String(Number(value.toFixed(4))),
  };
}

type Comparison = "closing" | "change" | "recovered";
export function feeCheck(feeA: number, feeB: number, type: Comparison): RCheck {
  const compare = type === "change";
  const recovered = type === "recovered";
  const a = 106 - feeA;
  const b = 106 - feeB;
  return {
    instructions: [
      recovered
        ? "Calculate the closing balances for both fee policies. Print the two closing balances, then how much larger the second is than the first."
        : `Compute the closing balance under each fee in the starter while keeping the opening balance and rate fixed. Print ${compare ? "the signed difference (second closing balance minus first)" : "the first and second closing balances, in that order"}.`,
      recovered
        ? "Tính số dư cuối kỳ theo hai mức phí. Giữ dòng in có sẵn để báo lần lượt hai số dư, rồi đến số dư thứ hai trừ số dư thứ nhất."
        : `Giữ nguyên số dư đầu kỳ và lãi suất. Tính số dư cuối kỳ cho từng mức phí trong mã. In ${compare ? "chênh lệch bằng cách lấy số dư thứ hai trừ số dư thứ nhất" : "hai số dư theo thứ tự các mức phí"}.`,
    ],
    starter: [
      "opening <- 100",
      "rate_percent <- 6",
      `fees <- c(${feeA}, ${feeB})`,
      "",
      "closing <- c(NA_real_, NA_real_)",
      compare
        ? 'cat(round(closing[2] - closing[1], 4), "\\n", sep = "")'
        : recovered
          ? 'cat(closing[1], closing[2], closing[2] - closing[1], "\\n")'
          : 'cat(closing[1], closing[2], "\\n")',
    ].join("\n"),
    expected: compare
      ? String(b - a)
      : recovered
        ? `${a} ${b} ${b - a}`
        : `${a} ${b}`,
  };
}

const balanceCsv = (rows: readonly string[]) =>
  `raw <- "${["account_id,balance", ...rows].join("\\n")}"`;

export function importCheck(
  rows: readonly string[],
  field: "id" | "summary" | "types",
  expected: string,
): RCheck {
  return {
    instructions: (
      {
        id: [
          "Replace the NULL placeholder with a CSV import that forces account_id to character and balance to numeric. Print the first ID, including its leading zeros. Use the print line already in the editor.",
          "Thay `NULL` bằng lệnh đọc CSV. Khai báo `account_id` là kiểu ký tự và `balance` là kiểu số. Giữ dòng in có sẵn để xem mã ở dòng đầu tiên, gồm cả các số 0 đứng đầu.",
        ],
        summary: [
          "Import the corrected balance extract as character IDs and numeric balances. Set missing_count to the number of missing balances and observed_total to the sum of the known balances. Print the count first and the total second.",
          "Đọc bảng đã cập nhật, giữ mã tài khoản ở kiểu ký tự và số dư ở kiểu số. Gán số lượng giá trị thiếu cho `missing_count` và tổng các số dư đã biết cho `observed_total`. Dòng cuối in số lượng trước, tổng tiền sau.",
        ],
        types: [
          "Import the CSV so the account IDs keep their leading zeros and the balance column supports arithmetic. Keep the last line, which reports both resulting column types.",
          "Đọc CSV sao cho mã tài khoản giữ các số 0 đứng đầu và cột số dư dùng được trong phép tính. Giữ dòng cuối để R in kiểu dữ liệu của hai cột.",
        ],
      } satisfies Record<typeof field, Text>
    )[field],
    starter: [
      balanceCsv(rows),
      "",
      "ledger <- NULL",
      ...(field === "summary"
        ? ["missing_count <- NA_integer_", "observed_total <- NA_real_"]
        : []),
      {
        id: 'cat(ledger$account_id[1], "\\n", sep = "")',
        summary: 'cat(missing_count, observed_total, "\\n")',
        types: 'cat(class(ledger$account_id), class(ledger$balance), "\\n")',
      }[field],
    ].join("\n"),
    expected,
  };
}

export function modelCheck(
  input: number,
  kind: "probability" | "threshold" | "verify",
  expected: string,
): RCheck {
  const probability = kind === "probability";
  const verify = kind === "verify";
  return {
    instructions: [
      probability
        ? `Use the normal deposit-growth model in the editor to compute the probability that weekly growth is at or below ${input}%. Store the probability as a decimal in answer.`
        : `Use the model to find the weekly deposit-growth cutoff for the left-tail probability ${input}. Store the cutoff in answer.${verify ? " Also use the unrounded cutoff to calculate its cumulative probability in prob." : ""}`,
      probability
        ? `Theo mô hình chuẩn đã cho, xác suất tốc độ tăng tiền gửi trong tuần không vượt ${input}% là bao nhiêu? Dùng R tính xác suất và gán kết quả dạng thập phân cho \`answer\`.`
        : `Tìm ngưỡng mà xác suất tăng trưởng tiền gửi trong tuần không vượt ngưỡng đó là ${input.toLocaleString("vi-VN")}. Gán ngưỡng cho \`answer\`.${verify ? " Sau đó dùng ngưỡng chưa làm tròn để tính lại xác suất tích lũy và gán cho `prob`." : ""}`,
    ],
    starter: [
      "average <- 2",
      "spread <- 4",
      `target <- ${input}`,
      "",
      "answer <- NA_real_",
      ...(verify ? ["prob <- NA_real_"] : []),
      "cat(round(answer, 4)" + (verify ? ", round(prob, 4)" : "") + ', "\\n")',
    ].join("\n"),
    expected,
  };
}

export function dailyCheck(
  raw: string,
  kind: "mean" | "coverage" | "sort",
  expected: string,
): RCheck {
  return {
    instructions: (
      {
        mean: [
          "Sort both vectors using the same ordering. Use R to compute the average across observed days only and assign it to answer. Run the chart after sorting to confirm the missing date has no point.",
          "Sắp xếp ngày và số tiền theo cùng thứ tự. Tính tiền gửi bình quân của những ngày có số liệu và gán cho `answer`. Vẽ biểu đồ để kiểm tra ngày thiếu số liệu có được để trống không.",
        ],
        coverage: [
          "Sort the dates with their amounts, retaining the NA. Count the observed dates in observed and calculate their total deposits in total. Run the chart and report the two figures through the supplied print line.",
          "Sắp xếp ngày và số tiền theo cùng thứ tự; nếu gặp `NA`, giữ nguyên. Gán số ngày có số liệu cho `observed` và tổng tiền gửi cho `total`. Vẽ biểu đồ rồi giữ dòng in có sẵn để báo hai kết quả.",
        ],
        sort: [
          "Use order(dates) to sort the dates and put the amounts in the same order. Then call plot() on the ordered pair and print the earliest recorded amount through the supplied line.",
          "Dùng `order(dates)` để lấy thứ tự sắp ngày từ sớm đến muộn, rồi xếp số tiền theo đúng thứ tự đó. Dùng `plot()` để vẽ biểu đồ. Giữ dòng in cuối để xem số tiền của ngày đầu tiên.",
        ],
      } satisfies Record<typeof kind, Text>
    )[kind],
    starter: [
      'dates <- as.Date(c("2026-03-11", "2026-03-09", "2026-03-10"))',
      `deposits <- c(${raw})`,
      "",
      "# Order both vectors before plotting.",
      'plot(dates, deposits, type = "b", ylab = "Deposits (thousand VND)")',
      ...(kind === "mean" ? ["answer <- NA_real_"] : []),
      ...(kind === "coverage"
        ? ["observed <- NA_integer_", "total <- NA_real_"]
        : []),
      {
        mean: 'cat(round(answer, 4), "\\n")',
        coverage: 'cat(observed, total, "\\n")',
        sort: 'cat(deposits[1], "\\n")',
      }[kind],
    ].join("\n"),
    expected,
  };
}

export function codingInstructions(content: Text, check: RCheck) {
  const [contentEn, contentVi] = bilingual(
    (lang) =>
      `${content[lang]}\n\n## ${lang ? "Kiểm tra nhanh bằng R" : "Quick check in R"}\n\n${check.instructions[lang]}`,
  );
  return {
    content: contentEn,
    contentVi,
    initialCode: check.starter,
    codingLanguage: "r" as const,
    completionTests: [{ input: "", expectedOutput: check.expected }],
  };
}

export const importExample = rExample(
  balanceCsv(["0012,104", "0045,NA", "0007,250"]) +
    '\nledger <- read.csv(text = raw,\n  colClasses = c(account_id = "character", balance = "numeric"))\ncat(ledger$account_id[1], sum(is.na(ledger$balance)),\n    sum(ledger$balance, na.rm = TRUE), "\\n")',
  "0012 1 354",
);

export const modelExample = rExample(
  'cutoff <- qnorm(0.05, mean = 2, sd = 4)\nchance <- pnorm(cutoff, mean = 2, sd = 4)\ncat(round(cutoff, 4), round(chance, 4), "\\n")',
  "-4.5794 0.05",
);

export const dailyExample = rExample(
  'dates <- as.Date(c("2026-03-11", "2026-03-09", "2026-03-10"))\ndeposits <- c(112, 90, NA)\nidx <- order(dates)\ndates <- dates[idx]\ndeposits <- deposits[idx]\nplot(dates, deposits, type = "b", ylab = "Deposits (thousand VND)")\ncat(sum(!is.na(deposits)), mean(deposits, na.rm = TRUE), "\\n")',
  "2 101",
);
