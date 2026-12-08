import { codingInstructions } from "./r-foundations-coding";
import { rExample } from "./r-foundations-format";
import {
  check,
  compoundCheck,
  positionTables,
  results,
} from "./r-returns-examples";
import { example, rReturnsReadings } from "./r-returns-readings";
import { rReturnsWorkshops } from "./r-returns-workshops";
import type { Text } from "./types";

export const rReturnsModuleId = "financial-software-r-r-structures";

export const rReturnsIntroduction = {
  type: "LESSON_INTRODUCTION" as const,
  title: "Introduction: Data structures and returns",
  titleVi: "Giới thiệu: Cấu trúc dữ liệu và lợi suất",
  estimatedMinutes: 7,
  content: `## Topics covered

- **Vectors, matrices, and arrays:** arrange values by session, instrument, and scenario.
- **Data frames and factors:** preserve identifier types and verify joins before summarizing positions.
- **Dated returns:** calculate simple and log returns, compound across sessions, and label missing observations.
- **Random paths:** simulate a fixed horizon and compare terminal outcomes without presenting a model result as an observation.

## Riverbank's portfolio report

After reconciling deposits, Riverbank needs a report on two portfolio instruments. The price file has a missing session for one code, and the classification lookup does not cover every position. Build a report that compares holding-period performance without hiding gaps or losing holdings.

## Learning outcomes

- Construct a labeled matrix and verify the shape and ordering before calculating.
- Attach a sleeve classification while preserving unmatched positions and detecting duplicate lookup keys.
- Reconcile compounded returns against opening and closing prices and report the correct interval.
- Compare simulated paths at the same horizon and explain the model's limitations.

## Work in R

Run the worked examples, then edit the starter in each quick check to solve a different input case. The section uses synthetic data; prices shown are in thousand VND per unit unless specified otherwise.`,
  contentVi: `## Nội dung phần học

- **Vector, ma trận và mảng:** sắp xếp số liệu theo phiên, mã và kịch bản.
- **Khung dữ liệu và factor:** giữ kiểu của mã và kiểm tra phép nối trước khi tổng hợp vị thế.
- **Lợi suất theo ngày:** tính lợi suất đơn và log, gộp qua nhiều phiên và ghi nhận quan sát thiếu.
- **Đường ngẫu nhiên:** mô phỏng cùng kỳ hạn và so giá trị cuối mà không nhầm kết quả mô hình với quan sát.

## Báo cáo danh mục Riverbank

Sau khi đối soát tiền gửi, Riverbank cần báo cáo hai tài sản trong danh mục. Một mã thiếu giá ở một phiên; bảng phân nhóm cũng chưa bao phủ mọi vị thế. Hãy lập báo cáo so sánh lợi suất cả kỳ mà không che khoảng thiếu hay làm mất vị thế.

## Kết quả học tập

- Tạo ma trận có nhãn và kiểm tra kích thước, thứ tự trước khi tính.
- Gắn nhóm báo cáo mà vẫn giữ vị thế chưa khớp và phát hiện khóa lặp.
- Đối chiếu lợi suất lũy kế với giá đầu, cuối và ghi đúng kỳ tính.
- So các đường mô phỏng cùng kỳ hạn và giải thích giới hạn của mô hình.

## Thực hành trong R

Chạy ví dụ mẫu rồi sửa mã có sẵn trong bài kiểm tra nhanh để giải bộ số liệu khác. Dữ liệu là giả lập; giá tính bằng nghìn đồng mỗi đơn vị trừ khi ghi chú khác.`,
};

export const rReturnsReview: Text = [
  "This timed review applies the Riverbank methods to new data. Review the distinction between a missing price and a zero return, the key of each input table, and the difference between a terminal value and a return.\n\n## Prepare before you start\n\n1. Trace one row and column of a labeled matrix. Verify that a left join neither loses nor duplicates a position.\n2. Compute consecutive growth factors and check the compounded result against aligned endpoints.\n3. Summarize terminal losses on paths of the same horizon and state the assumptions.\n\nUse R for numerical work and enter the requested result in the timed form.",
  "Bài ôn có giới hạn thời gian, áp dụng phương pháp của Riverbank vào dữ liệu mới. Ôn sự khác nhau giữa thiếu giá và lợi suất 0, khóa của từng bảng, và sự khác nhau giữa giá trị cuối và lợi suất.\n\n## Trước khi làm bài\n\n1. Đối chiếu một dòng và một cột trong ma trận có nhãn. Kiểm tra phép nối trái không làm mất hoặc lặp vị thế.\n2. Tính các hệ số tăng trưởng liền nhau và đối chiếu lợi suất lũy kế với hai đầu mút đúng kỳ.\n3. Tóm tắt tỷ lệ lỗ cuối kỳ của các đường cùng kỳ hạn và nêu giả định.\n\nDùng R để tính rồi nhập kết quả theo yêu cầu vào bài làm.",
];

const numericPrint = 'cat(round(answer, 4), "\\n")';
const print = 'cat(answer, "\\n")';
const counts = 'cat(unname(answer), "\\n")';
const checks = {
  "containers-concept": check(
    [
      "Bind the two vectors as columns. Assign the first observed price in column 0012 (row 2) to `answer` and print that price in thousand VND.",
      "Ghép hai vector theo cột. Gán giá quan sát đầu tiên của cột 0012 (dòng 2) cho `answer` rồi in theo nghìn đồng.",
    ],
    "a <- c(96, 100, 104)\nb <- c(NA, 74, 75)",
    print,
    "74",
    'cbind("0007" = a, "0012" = b)[2, "0012"]',
  ),
  "containers-worked": check(
    [
      "Build a 2 × 2 matrix with the recorded pairs on rows and print the total of the second column.",
      "Dựng ma trận 2 × 2, đưa mỗi cặp ghi nhận vào một dòng rồi in tổng cột thứ hai.",
    ],
    "by_session <- c(11, 14, 9, 13)",
    print,
    "27",
    "sum(matrix(by_session, nrow = 2, byrow = TRUE)[, 2])",
  ),
  "containers-practice": check(
    [
      "Print the number of missing prices in columns 0007 and 0012, in that order.",
      "In số giá thiếu ở cột 0007 rồi đến cột 0012.",
    ],
    'prices <- cbind("0007" = c(NA, 98, NA, 100),\n                "0012" = c(78, 79, 80, NA))',
    counts,
    "2 1",
    "colSums(is.na(prices))",
  ),
  "uel-finance-r-r-structures-reading": compoundCheck([4, -5, 3]),
  "uel-finance-r-r-structures-lab": check(
    [
      "Print the signed cumulative return gap in percentage points: the +3% final case minus the −1% final case. Keep the initial returns fixed.",
      "In chênh lệch lợi suất lũy kế có dấu theo điểm phần trăm: trường hợp cuối +3% trừ trường hợp cuối −1%. Giữ hai lợi suất đầu.",
    ],
    "first_pct <- c(6, -5)\nlast_pct <- c(3, -1)",
    numericPrint,
    "4.028",
    "100 * prod(1 + first_pct / 100) * diff(rev(last_pct / 100))",
  ),
  "different-types-concept": check(
    [
      "Use a left join by `id` and assign the unmatched instrument ID to `answer`. Print its original four characters.",
      "Nối trái theo `id` và gán mã không khớp cho `answer`. In đủ bốn ký tự gốc.",
    ],
    positionTables(undefined, ["0007", "0045"]),
    print,
    "0012",
    'with(merge(positions, lookup, by = "id", all.x = TRUE), id[is.na(sleeve)])',
  ),
  "different-types-worked": check(
    [
      "Parse the fee labels as decimal rates. Compute the fee on 400 thousand VND for row 2; print the result in thousand VND.",
      "Đọc nhãn phí thành tỷ lệ thập phân. Tính phí của dòng 2 trên 400 nghìn đồng và in theo nghìn đồng.",
    ],
    'fees <- factor(c("0.012", "0.007", "0.012"))\nnotional <- 400',
    numericPrint,
    "2.8",
    "notional * as.numeric(as.character(fees))[2]",
  ),
  "different-types-practice": check(
    [
      "Print the left-joined row count and the number of unmatched classifications, in that order.",
      "In số dòng sau khi nối trái rồi đến số phân nhóm chưa khớp.",
    ],
    positionTables([
      ["0007", 10],
      ["0012", 15],
      ["0045", 8],
      ["0099", 9],
    ]),
    counts,
    "4 2",
    'with(merge(positions, lookup, by = "id", all.x = TRUE), c(length(id), sum(is.na(sleeve))))',
  ),
  "returns-concept": check(
    [
      "Calculate the consecutive simple returns ending on the second and third dates. Print the two numbers in percent, with the first interval first.",
      "Tính lợi suất đơn của hai kỳ kết thúc tại ngày thứ hai và thứ ba. In hai số theo phần trăm, kỳ đầu trước.",
    ],
    "prices <- c(80, 88, 83.6)",
    numericPrint,
    "10 -5",
    "100 * (prices[-1] / prices[-length(prices)] - 1)",
  ),
  "returns-worked": check(
    [
      "Use log changes and convert their sum to the equivalent simple percentage return. Print one number rounded to four decimals.",
      "Tính thay đổi log rồi đổi tổng sang lợi suất đơn theo phần trăm. In một số làm tròn đến bốn chữ số thập phân.",
    ],
    "prices <- c(120, 126, 119.7)",
    numericPrint,
    "-0.25",
    "100 * expm1(sum(diff(log(prices))))",
  ),
  "returns-practice": check(
    [
      "Print the simple return between the two observed endpoints in percent, followed by the number of scheduled intervals they span.",
      "In lợi suất đơn theo phần trăm giữa hai giá quan sát, rồi in số khoảng phiên giữa hai đầu mút.",
    ],
    "prices <- c(84, NA, NA, 87.36)",
    numericPrint,
    "4 3",
    "c(100 * (tail(prices, 1) / prices[1] - 1), length(prices) - 1)",
  ),
  "uel-finance-r-r-structures-practice": compoundCheck([-12, 12, 1], true),
  "r-structures-r-trace": compoundCheck([8, -3, -2]),
  "r-structures-r-code": check(
    [
      "Assign the four wealth levels followed by the total percent return to `answer`. Keep that exact order and print rounded to four decimals.",
      "Gán vào `answer` bốn mức giá trị, sau đó là lợi suất tổng theo phần trăm. Giữ đúng thứ tự và in làm tròn đến bốn chữ số thập phân.",
    ],
    "start <- 200\nmove_pct <- c(10, -5, 2)",
    numericPrint,
    "200 220 209 213.18 6.59",
    "{ wealth <- c(start, start * cumprod(1 + move_pct / 100)); c(wealth, 100 * (tail(wealth, 1) / start - 1)) }",
  ),
  "simulation-concept": check(
    [
      "Treat the supplied moves as one realized draw sequence. Starting at 150, print the terminal balance in the same units.",
      "Xem dãy biến động cho sẵn là kết quả rút của một đường. Bắt đầu từ 150, in giá trị cuối cùng đơn vị.",
    ],
    "start <- 150\ndraw_pct <- c(-4, 0, 5)",
    numericPrint,
    "151.2",
    "start * prod(1 + draw_pct / 100)",
  ),
  "simulation-worked": check(
    [
      "A path is one row. Print the three terminal levels in row order, followed by the fraction strictly below 100.",
      "Mỗi đường nằm trên một dòng. In ba giá trị cuối theo thứ tự dòng, sau đó là tỷ lệ thấp hơn 100.",
    ],
    "start <- 100\nshocks <- rbind(c(5, -4), c(-4, 2), c(0, 0))",
    numericPrint,
    "100.8 97.92 100 0.3333",
    "{ end <- start * apply(1 + shocks / 100, 1, prod); c(end, mean(end < start)) }",
  ),
  "simulation-practice": check(
    [
      "A path is now one column. Print terminal wealth for each column followed by the fraction strictly below 100.",
      "Mỗi đường giờ nằm trên một cột. In giá trị cuối từng cột rồi in tỷ lệ thấp hơn 100.",
    ],
    "start <- 100\nshocks <- cbind(c(-2, 3, 0), c(-3, 0, 2), c(0, -3, 0), c(2, 2, 2))",
    numericPrint,
    "100.94 98.94 97 106.1208 0.5",
    "{ end <- start * apply(1 + shocks / 100, 2, prod); c(end, mean(end < start)) }",
  ),
  "r-structures-decision-memo": check(
    [
      "Print the compounded endpoint returns for 0007 then 0012 in percent, followed by their two daily-return counts in the same order.",
      "In lợi suất cả kỳ theo hai đầu mút của 0007 rồi 0012, dạng phần trăm, sau đó in số lợi suất ngày của hai mã theo cùng thứ tự.",
    ],
    'prices <- cbind("0007" = c(100, 102, 103, 104),\n                "0012" = c(80, NA, 81, 82.4))',
    numericPrint,
    "4 3 3 1",
    "{ gross <- prices[-1, , drop = FALSE] / prices[-nrow(prices), , drop = FALSE]; c(100 * (prices[nrow(prices), ] / prices[1, ] - 1), colSums(!is.na(gross))) }",
  ),
};

export const rReturnsChecks = checks;

const readingTitles: Record<keyof typeof rReturnsReadings, Text> = {
  "containers-concept": [
    "Store prices in vectors, matrices, and arrays",
    "Lưu giá trong vector, ma trận và mảng",
  ],
  "different-types-concept": [
    "Join positions and classifications safely",
    "Nối bảng vị thế và phân nhóm",
  ],
  "returns-concept": [
    "Pair dated prices to calculate returns",
    "Ghép giá theo ngày để tính lợi suất",
  ],
  "uel-finance-r-r-structures-reading": [
    "Calculate a holding-period return",
    "Tính lợi suất cả kỳ nắm giữ",
  ],
  "r-structures-r-trace": [
    "Trace the compounded return calculation in R",
    "Theo vết phép tính lợi suất lũy kế trong R",
  ],
  "simulation-concept": [
    "Draw random returns and build a path",
    "Rút lợi suất ngẫu nhiên và dựng đường mô phỏng",
  ],
};

export function rReturnsLesson(key: string) {
  const check = checks[key as keyof typeof checks];
  if (!check) throw new Error(`Missing R returns check for ${key}`);
  const reading = rReturnsReadings[key as keyof typeof rReturnsReadings];
  if (reading) {
    const [title, titleVi] = readingTitles[key as keyof typeof readingTitles];
    return {
      title,
      titleVi,
      ...codingInstructions([reading.content, reading.contentVi], check),
      estimatedMinutes: reading.estimatedMinutes,
    };
  }
  const workshop = rReturnsWorkshops[key as keyof typeof rReturnsWorkshops];
  if (!workshop) throw new Error(`Missing R returns workshop for ${key}`);
  const [title, titleVi] = workshop.title;
  return {
    title,
    titleVi,
    ...codingInstructions(workshop.body, check),
    estimatedMinutes: workshop.minutes,
  };
}

function exploration(
  anchor: string,
  key: string,
  title: Text,
  code: string,
  body: Text,
) {
  return {
    anchor,
    session: {
      key,
      title: title[0],
      titleVi: title[1],
      type: "LESSON_EXPLORATION" as const,
      estimatedMinutes: 7,
      content: body[0],
      contentVi: body[1],
      codingLanguage: "r" as const,
      initialCode: code,
    },
  };
}

const arrayCode = `qty <- array(c(10, 8, 15, 12, 10, 6, 15, 9), dim = c(2, 2, 2),
             dimnames = list(c("Mon", "Tue"), c("0007", "0012"),
                             c("base", "stress")))
cat(qty["Tue", , "base"], "\\n")
cat(qty["Tue", , "stress"] - qty["Tue", , "base"], "\\n")`;

export const rReturnsExplorations = [
  exploration(
    "containers-practice",
    "explore-scenario-array",
    ["Explore: Add a scenario dimension", "Khám phá: Thêm chiều kịch bản"],
    arrayCode,
    [
      `## Keep the axes consistent across scenarios

The array stores two sessions, two instruments, and two scenarios. Each scenario holds a complete two-by-two table. Compare Tuesday's position counts in stress versus base by matching both instrument labels; a difference of −2 on 0007 means two fewer units, not a 2% decline.

${rExample(arrayCode, "8 12\n-2 -3")}

Change the stress position of instrument 0012 from 9 to 12. Predict which difference becomes zero, then run the script. Try selecting Tuesday in both scenarios with \`drop = FALSE\` and inspect the dimensions. [Source](https://stat.ethz.ch/R-manual/R-devel/library/base/html/matrix.html)`,
      `## Giữ thống nhất các chiều giữa kịch bản

Mảng có hai phiên, hai tài sản và hai kịch bản. Mỗi kịch bản là một bảng 2 × 2. So số lượng vị thế thứ Ba giữa căng thẳng và cơ sở theo đúng nhãn mã. Chênh −2 ở mã 0007 nghĩa là ít hơn hai đơn vị, không phải giảm 2%.

${rExample(arrayCode, "8 12\n-2 -3")}

Đổi vị thế trong kịch bản căng thẳng của mã 0012 từ 9 thành 12. Dự đoán hiệu nào thành 0 rồi chạy lại. Thử chọn thứ Ba trong cả hai kịch bản với \`drop = FALSE\` và xem kích thước. [Source](https://stat.ethz.ch/R-manual/R-devel/library/base/html/matrix.html)`,
    ],
  ),
  exploration(
    "different-types-practice",
    "explore-join-coverage",
    [
      "Explore: Change the coverage of a lookup",
      "Khám phá: Thay đổi độ bao phủ của bảng tra cứu",
    ],
    results.joins.code,
    [
      `## Compare completeness and row counts

Run the example and explain why Riverbank sees a missing sleeve even though all positions have share counts. Add a valid mapping for 0045 to the lookup and predict both counts. The row count should stay at 3 while the missing count falls to zero.

${example("joins")}

Next add an extra lookup row for 0007 and run it again. The uniqueness guard should stop the calculation before an inflated report can be produced. [Source](https://stat.ethz.ch/R-manual/R-devel/library/base/html/merge.html)`,
      `## So độ bao phủ và số dòng

Chạy ví dụ và giải thích vì sao Riverbank thấy thiếu nhóm dù mọi vị thế đều có số lượng. Thêm một dòng hợp lệ cho 0045 rồi dự đoán hai số đếm. Số dòng vẫn là 3 còn số nhóm thiếu giảm về 0.

${example("joins")}

Tiếp theo thêm một dòng tra cứu lặp mã 0007 rồi chạy lại. Kiểm tra khóa duy nhất phải dừng phép tính trước khi báo cáo bị nhân dòng. [Source](https://stat.ethz.ch/R-manual/R-devel/library/base/html/merge.html)`,
    ],
  ),
  exploration(
    "simulation-practice",
    "explore-simulation-size",
    [
      "Explore: Separate simulation noise from model assumptions",
      "Khám phá: Tách nhiễu mô phỏng khỏi giả định mô hình",
    ],
    results.simulation.code,
    [
      `## Which change alters the model?

Run the three-step simulation, then change only the seed. Differences in the loss share reflect different samples from the same assumed states. Now compare 50 paths with 2,000 paths across several seeds. Larger runs generally fluctuate less, but the estimated share need not move in one direction.

${example("simulation")}

Restore 2,000 paths and replace −3% by −5%. That changes the return model, not just the sample. Explain why neither the original nor changed loss share is a backtested risk estimate. [Source](https://stat.ethz.ch/R-manual/R-devel/library/base/html/Random.html)`,
      `## Thay đổi nào làm đổi mô hình?

Chạy mô phỏng ba bước rồi chỉ đổi hạt giống. Chênh tỷ lệ lỗ phản ánh các mẫu khác nhau từ cùng tập trạng thái giả định. Tiếp theo, so 50 đường với 2.000 đường qua vài hạt giống. Lần chạy lớn thường ít dao động hơn, nhưng tỷ lệ ước lượng không nhất thiết dịch cùng chiều.

${example("simulation")}

Đặt lại 2.000 đường rồi thay −3% bằng −5%. Điều này làm đổi mô hình lợi suất, không chỉ đổi mẫu rút. Giải thích vì sao cả tỷ lệ lỗ gốc lẫn tỷ lệ mới đều chưa được kiểm chứng bằng dữ liệu quá khứ. [Source](https://stat.ethz.ch/R-manual/R-devel/library/base/html/Random.html)`,
    ],
  ),
];
