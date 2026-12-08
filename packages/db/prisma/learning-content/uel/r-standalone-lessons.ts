import { rExample } from "./r-foundations-format";
import { rFoundationsExplorations } from "./r-foundations-explorations";
import { rOfflinePractice } from "./r-practice-files";
import type { Text } from "./types";

type Supplement = {
  recap?: { title: Text; body: Text };
  offline?: Text;
  replace?: { from: Text; to: Text };
};

const recap = (title: Text, body: Text) => ({ title, body });

const onePeriod = [
  "Start with principal (opening balance), a rate quoted per period, and a fixed fee charged at the end. Store each input using `<-`, which assigns the computed right-hand side to the name on the left. For a principal of 100 thousand VND and a quoted rate of 6%, calculate the decimal rate `6 / 100 = 0.06`, interest `100 × 0.06 = 6`, and gross balance `100 + 6 = 106`. With a fee of 2 thousand VND, the net closing balance is 104, and the change since opening is +4. For a different statement, apply each step to its own three inputs.",
  "Bắt đầu với vốn gốc (số dư đầu kỳ), lãi suất tính cho một kỳ và phí cố định thu cuối kỳ. Dùng `<-` để gán giá trị tính được ở vế phải vào tên ở vế trái. Với vốn 100 nghìn đồng và lãi suất 6%, đổi lãi suất thành `6 / 100 = 0,06`, tính tiền lãi `100 × 0,06 = 6` và số dư trước phí `100 + 6 = 106`. Với phí 2 nghìn đồng, số dư cuối kỳ là 104 và số tiền tăng thêm là 4. Khi đối soát sao kê khác, dùng ba đầu vào của chính sao kê đó.",
] as const;

const pairDaily = [
  "Each closing price belongs to one instrument and one scheduled session. If two successive scheduled closes are both known, the simple return in percent is 100 × (later close / earlier close − 1). Keep the time grid intact, and align the same instrument's rows before dividing. `NA` means the price is not known. For a sequence 80.8, missing, 82.416, both individual one-session returns are unknown; 100 × (82.416 / 80.8 − 1) = 2% covers the **two-session** span. For example, 80 → 80.8 gives the preceding one-session return of 1%.",
  "Mỗi giá đóng cửa gắn với một mã và một phiên dự kiến. Nếu biết giá của cả hai phiên liền nhau, lợi suất đơn theo phần trăm bằng 100 × (giá sau / giá trước − 1). Giữ nguyên lịch phiên và ghép các dòng của cùng một mã trước khi chia. `NA` nghĩa là chưa biết giá. Với chuỗi 80,8; thiếu; 82,416, không thể tính hai lợi suất một phiên riêng lẻ; 100 × (82,416 / 80,8 − 1) = 2% là lợi suất của **hai phiên**. Chẳng hạn, 80 → 80,8 cho lợi suất một phiên trước đó là 1%.",
] as const;

const growthFactors = [
  "A simple return is the proportional change relative to the opening value of that interval. Convert a quoted value such as 5% to 0.05. Its growth factor is 1.05, a loss of 4% gives 0.96, and zero gives 1. Starting at 100, +5%, −4%, and +2% give 105, 100.8, and 102.816. Multiply successive factors, not the returns themselves. `cumprod()` keeps the running products; `prod()` keeps only the terminal factor. Subtract 1 from the terminal factor and multiply by 100 to report the total return of 2.816%.",
  "Lợi suất đơn là mức thay đổi tương đối so với vốn đầu kỳ. Đổi 5% thành 0,05 để được hệ số 1,05; giảm 4% cho hệ số 0,96; không đổi cho hệ số 1. Với vốn 100, chuỗi +5%, −4% và +2% cho 105; 100,8; và 102,816. Nhân các hệ số, không nhân trực tiếp các lợi suất. `cumprod()` giữ tích tại từng bước, còn `prod()` chỉ lấy tích cuối. Lấy hệ số cuối trừ 1 rồi nhân 100 để báo lợi suất lũy kế 2,816%.",
] as const;

const joinSteps = [
  'A join matches rows by the values of a key. Here the key is the text column `id`, which preserves the zeros in codes like 0007. The position table contains 0007 (10 shares), 0012 (15), and 0045 (8); the lookup maps 0007 to Equity and 0012 to Income. Before joining, `anyDuplicated(lookup$id)` should return 0. Then `merge(positions, lookup, by = "id", all.x = TRUE)` keeps all three holdings. The missing sleeve for 0045 is `NA`; an inner join would drop that row, and a duplicate lookup key could multiply it.',
  'Phép nối ghép các dòng có cùng giá trị khóa. Khóa ở đây là cột ký tự `id`, giữ số 0 đầu của mã như 0007. Bảng vị thế có 0007 (10 đơn vị), 0012 (15) và 0045 (8); bảng tra cứu gắn 0007 vào nhóm cổ phiếu và 0012 vào nhóm thu nhập. Trước khi nối, `anyDuplicated(lookup$id)` phải trả 0. Sau đó `merge(positions, lookup, by = "id", all.x = TRUE)` giữ cả ba vị thế. Nhóm của 0045 là `NA`; nối trong sẽ bỏ dòng này, còn khóa tra cứu trùng có thể làm nhân dòng.',
] as const;

const modeledPaths = [
  "A path is a sequence of simulated returns for one starting balance, not a forecast of observed prices. With starting value 100 and moves +2%, −1%, the path ends at 100 × 1.02 × 0.99 = 100.98. To compare several equally weighted paths, apply the same compounding rule to each path at the same horizon and count terminal values strictly below 100. Divide by the number of paths; ending at exactly 100 is not a loss. With `apply(x, 2, prod)` each column is a path; use margin 1 if each path occupies a row.",
  "Một đường là chuỗi lợi suất mô phỏng của cùng một khoản vốn đầu, không phải chuỗi giá đã quan sát hay dự báo chắc chắn. Bắt đầu từ 100, với +2% rồi −1%, giá trị cuối là 100 × 1,02 × 0,99 = 100,98. Để so nhiều đường đồng trọng số, nhân lũy kế riêng từng đường ở cùng kỳ hạn và đếm các giá trị cuối thấp hơn 100. Chia cho tổng số đường; đúng 100 không phải lỗ. Với `apply(x, 2, prod)`, mỗi cột là một đường; nếu lưu mỗi đường trên một dòng thì dùng chiều 1.",
] as const;

const appendix = rExample(
  `cutoff <- qnorm(0.05, mean = 2, sd = 4)
cat(round(cutoff, 4), pnorm(cutoff, mean = 2, sd = 4), sep = " ")
cat("\\n")

daily <- data.frame(
  date = as.Date(c("2026-03-11", "2026-03-09", "2026-03-10")),
  deposits = c(112, 90, NA_real_)
)
daily <- daily[order(daily$date), ]
plot(daily$date, daily$deposits, type = "b",
     xlab = "Date", ylab = "Deposits (thousand VND)")
cat(sum(!is.na(daily$deposits)), mean(daily$deposits, na.rm = TRUE), sep = " ")
cat("\\n")`,
  "-4.5794 0.05\n2 101",
);

const memoAppendices: Text = [
  `Register two separate pieces of evidence for the report. For the growth appendix, assume weekly growth is normal with mean 2% and standard deviation 4 percentage points. A 5% left-tail cutoff puts 5% of modeled values at or below it. Find that number with \`qnorm()\`, then use \`pnorm()\` at the unrounded cutoff with the same mean and spread to verify the probability. This describes the model, not an observed frequency.

For the chart appendix, the March 11, 9, and 10 amounts are 112, 90, and missing, in thousand VND. Convert the dates, sort the **whole rows**, and plot deposits against date. The script is complete on its own and uses the same rows as the attached daily file.

${appendix}

Report a cutoff of about −4.58%, the missing date (March 10), and the mean of 101 thousand VND across the two observed days. The gap is not a zero; do not draw a line through it.`,
  `Báo cáo cần hai phần căn cứ riêng. Với phụ lục tăng trưởng, giả sử tăng trưởng tiền gửi tuần có phân phối chuẩn với trung bình 2% và độ lệch chuẩn 4 điểm phần trăm. Ngưỡng đuôi trái 5% để lại 5% giá trị mô hình ở mức bằng hoặc thấp hơn ngưỡng đó. Tìm ngưỡng bằng \`qnorm()\`, rồi dùng \`pnorm()\` với ngưỡng chưa làm tròn và cùng tham số để kiểm tra xác suất. Đây là kết quả theo mô hình, không phải tần suất đã quan sát.

Với phụ lục biểu đồ, các số tiền ngày 11, 09 và 10/03 lần lượt là 112, 90 và chưa biết, tính bằng nghìn đồng. Đổi cột ngày, sắp xếp theo **cả dòng** rồi vẽ số tiền theo ngày. Đoạn mã chạy độc lập và dùng cùng các dòng với tệp theo ngày đính kèm.

${appendix}

Báo ngưỡng khoảng −4,58%, ngày thiếu số liệu (10/03) và mức bình quân 101 nghìn đồng của hai ngày có số liệu. Khoảng trống không phải số 0; không nối đường qua nó.`,
];

const oldFileLesson = rFoundationsExplorations.find(
  ({ session }) => session.key === "explore-file-formats",
)!.session;
const oldOffline = [oldFileLesson.content, oldFileLesson.contentVi].map(
  (body, lang) => {
    const start = body.indexOf(
      lang
        ? "### Thử với tệp Excel trên máy"
        : "### Try a real workbook in local R",
    );
    const end = body.indexOf(
      lang ? "**Đọc thêm:**" : "**Keep exploring:**",
      start,
    );
    if (start < 0 || end < 0)
      throw new Error("Missing original desktop R example");
    return body.slice(start, end).trimEnd();
  },
) as [string, string];

const foundations: Record<string, Supplement> = {
  "uel-finance-r-r-basics-reading": {
    replace: {
      from: [
        "You have already stored the inputs for Riverbank account 0012. Now the desk needs to reconcile the end-of-period statement.",
        "Ở buổi trước, tài khoản 0012 có 106 nghìn đồng sau khi cộng lãi. Sao kê Riverbank còn ghi một khoản phí cuối kỳ.",
      ],
      to: [
        "Riverbank account 0012 starts with 100 thousand VND, earns 6% over one period, and pays a 2-thousand-VND end-of-period fee. Reconcile the statement using all three amounts.",
        "Tài khoản 0012 của Riverbank có 100 nghìn đồng đầu kỳ, hưởng lãi suất 6% trong một kỳ và chịu phí 2 nghìn đồng cuối kỳ. Dùng cả ba đầu vào để đối chiếu sao kê.",
      ],
    },
  },
  "objects-practice": {
    recap: recap(
      ["Calculate gain after fees", "Tính chênh lệch sau phí"],
      onePeriod,
    ),
  },
  "r-basics-r-code": {
    recap: recap(
      [
        "Reconcile one account from the inputs",
        "Đối soát một tài khoản từ ba đầu vào",
      ],
      onePeriod,
    ),
  },
  "r-basics-r-trace": {
    replace: {
      from: [
        "To audit it, trace the same intermediate quantities you used earlier.",
        "Bạn đã làm từng bước ở buổi trước, nên có thể đọc dòng này theo cùng thứ tự: đổi lãi suất, tính số dư trước phí rồi trừ phí.",
      ],
      to: [
        "To audit it, trace the decimal rate, growth factor, and balance before the fee. All three inputs are supplied in the example.",
        "Đọc lần lượt theo các bước: đổi lãi suất sang thập phân, tính số dư trước phí rồi trừ phí. Ví dụ cung cấp đầy đủ ba đầu vào.",
      ],
    },
  },
  "import-concept": { offline: rOfflinePractice.importConcept },
  "import-worked": { offline: rOfflinePractice.importWorked },
  "import-practice": { offline: rOfflinePractice.importPractice },
  "explore-file-formats": {
    offline: rOfflinePractice.fileFormats,
    replace: { from: oldOffline, to: rOfflinePractice.fileFormats },
  },
  "probability-practice": {
    recap: recap(
      [
        "Calculate a probability for a given growth cutoff",
        "Tính xác suất tại một ngưỡng tăng trưởng đã cho",
      ],
      [
        "This task assumes weekly growth is normal with mean 2% and standard deviation 4 percentage points. On this percent scale, a cutoff of 0% is the input 0. Use `pnorm(q = 0, mean = 2, sd = 4)` to get about 0.3085, so roughly 31% of modeled weeks are at or below 0%. If you instead know the probability and want the cutoff, use `qnorm(p, mean = 2, sd = 4)`. For the editor task, use its supplied cutoff and keep all three inputs on the same scale.",
        "Bài này giả sử tăng trưởng tuần có phân phối chuẩn với trung bình 2% và độ lệch chuẩn 4 điểm phần trăm. Trên thang phần trăm, ngưỡng 0% được nhập là 0. Dùng `pnorm(q = 0, mean = 2, sd = 4)` được khoảng 0,3085, nghĩa là khoảng 31% số tuần theo mô hình có tăng trưởng không vượt 0%. Nếu biết xác suất và muốn tìm ngưỡng, dùng `qnorm(p, mean = 2, sd = 4)`. Khi làm bài trong trình soạn mã, dùng ngưỡng đã cho và giữ cùng thang đo cho cả ba đầu vào.",
      ],
    ),
  },
  "first-plots-concept": { offline: rOfflinePractice.deposits },
  "first-plots-worked": { offline: rOfflinePractice.deposits },
  "first-plots-practice": { offline: rOfflinePractice.deposits },
  "r-basics-decision-memo": {
    recap: recap(
      [
        "Build the growth and chart appendices",
        "Lập phụ lục tăng trưởng và biểu đồ",
      ],
      memoAppendices,
    ),
    offline: rOfflinePractice.memo,
  },
  "section-review-v1": {
    recap: recap(
      [
        "Methods and units for the timed review",
        "Phương pháp và đơn vị dùng trong bài ôn",
      ],
      [
        `### Reconcile a balance

${onePeriod[0]}

### Import and audit a table

A comma-separated value (CSV) file starts with column names and has one account per following line. For header \`account_id,balance\` and rows 0012,104; 0045,NA; and 0007,0, use \`read.csv()\` with the ID as character, balance as numeric, and \`na.strings = "NA"\`. With \`sum(is.na(balance))\` you would count one missing balance; with \`sum(balance, na.rm = TRUE)\` you would report 104 thousand VND for the two observed accounts. Here \`balance\` is the vector from the balance column. Preserve 0 as data and 0012 as text. In a dated table, turn date strings into dates with \`as.Date()\`, sort whole rows by date, and leave a gap at an unobserved value when plotting.

### Use the normal model when specified

For growth modeled with mean 2% and standard deviation 4 percentage points, use \`pnorm(q = 0, mean = 2, sd = 4)\` to find the probability of growth at or below 0% (about 0.3085). Use \`qnorm(p = 0.05, mean = 2, sd = 4)\` to find the cutoff that leaves 5% below it (about −4.58%). Use the values in each question and keep the mean, spread, and cutoff on a consistent scale.`,
        `### Đối soát số dư

${onePeriod[1]}

### Đọc và kiểm tra bảng

Tệp phân cách bằng dấu phẩy (CSV) có tên cột ở dòng đầu và một tài khoản trên mỗi dòng sau. Với tiêu đề \`account_id,balance\` và các dòng 0012,104; 0045,NA; 0007,0, dùng \`read.csv()\`, khai báo mã là ký tự, số dư là số và đặt \`na.strings = "NA"\`. Dùng \`sum(is.na(balance))\` đếm được một số dư thiếu; dùng \`sum(balance, na.rm = TRUE)\` được 104 nghìn đồng cho hai tài khoản đã có số liệu. Ở đây \`balance\` là vectơ lấy từ cột số dư. Giữ 0 là dữ liệu và 0012 là văn bản. Nếu bảng có ngày, chuyển ngày bằng \`as.Date()\`, sắp cả dòng theo ngày và để khoảng trống tại điểm chưa quan sát khi vẽ.

### Dùng mô hình chuẩn khi đề bài nêu

Giả sử tăng trưởng có trung bình 2% và độ lệch chuẩn 4 điểm phần trăm. Dùng \`pnorm(q = 0, mean = 2, sd = 4)\` để tính xác suất tăng trưởng không vượt 0% (khoảng 0,3085). Dùng \`qnorm(p = 0.05, mean = 2, sd = 4)\` để tìm ngưỡng chứa 5% phía dưới (khoảng −4,58%). Thay bằng số của từng câu hỏi và giữ trung bình, độ lệch chuẩn và ngưỡng trên cùng thang đo.`,
      ],
    ),
  },
};

const returns: Record<string, Supplement> = {
  "containers-concept": { offline: rOfflinePractice.prices },
  "containers-practice": { offline: rOfflinePractice.prices },
  "uel-finance-r-r-structures-reading": {
    offline: rOfflinePractice.returnReport,
  },
  "uel-finance-r-r-structures-lab": {
    recap: recap(
      [
        "Put all returns on the same starting base",
        "Tính các lợi suất trên cùng vốn đầu kỳ",
      ],
      growthFactors,
    ),
  },
  "different-types-concept": { offline: rOfflinePractice.joins },
  "different-types-practice": {
    recap: recap(
      ["Rebuild the join from the two tables", "Dựng lại phép nối từ hai bảng"],
      joinSteps,
    ),
    offline: rOfflinePractice.joins,
  },
  "explore-join-coverage": { offline: rOfflinePractice.joins },
  "returns-concept": { offline: rOfflinePractice.returns },
  "returns-worked": {
    recap: recap(
      ["Identify the comparable closes", "Xác định các mức giá có thể so sánh"],
      [
        "Use synthetic prices for instrument 0007 on March 9, 10, 11, and 12: 100, 105, 100.8, and 102.816 thousand VND per unit. These closes are consecutive and positive, so the ratio of adjacent prices is defined and its natural logarithm exists. The log changes add across the full window because intermediate prices cancel when the gross factors are multiplied.",
        "Dùng giá giả lập của mã 0007 ngày 09, 10, 11 và 12/03: 100; 105; 100,8 và 102,816 nghìn đồng mỗi đơn vị. Đây là giá đóng cửa của các phiên liền nhau và đều dương, nên tính được tỷ số giữa hai mức kề nhau và log tự nhiên của tỷ số. Cộng các thay đổi log qua cả kỳ vì các mức giá giữa kỳ triệt tiêu trong tích hệ số.",
      ],
    ),
    offline: rOfflinePractice.logReturns,
  },
  "returns-practice": {
    recap: recap(
      [
        "Define the interval before calculating",
        "Xác định khoảng tính trước khi tính lợi suất",
      ],
      pairDaily,
    ),
    offline: rOfflinePractice.returns,
  },
  "r-structures-r-code": {
    recap: recap(
      [
        "Build a wealth path from percent returns",
        "Dựng đường giá trị từ lợi suất phần trăm",
      ],
      growthFactors,
    ),
  },
  "simulation-practice": {
    recap: recap(
      [
        "Read the path axis and loss rule",
        "Xác định chiều lưu đường và quy tắc tính lỗ",
      ],
      modeledPaths,
    ),
  },
  "explore-simulation-size": {
    recap: recap(
      [
        "Keep the model fixed when changing the sample",
        "Giữ mô hình khi thay mẫu mô phỏng",
      ],
      modeledPaths,
    ),
  },
  "r-structures-decision-memo": {
    recap: recap(
      [
        "Use two checks before writing the report",
        "Thực hiện hai phép đối chiếu trước khi viết báo cáo",
      ],
      [
        `${pairDaily[0]}\n\nFor the classification part of the report, use a left join. ${joinSteps[0]}`,
        `${pairDaily[1]}\n\nKhi phân nhóm vị thế trong báo cáo, dùng phép nối trái. ${joinSteps[1]}`,
      ],
    ),
    offline: [
      rOfflinePractice.returnReport[0] +
        "\n\n" +
        rOfflinePractice.memoJoins[0].replace(
          "## Practice with files in desktop R",
          "### Check the classification lookup",
        ),
      rOfflinePractice.returnReport[1] +
        "\n\n" +
        rOfflinePractice.memoJoins[1].replace(
          "## Thực hành bằng tệp trên máy",
          "### Kiểm tra bảng tra cứu phân nhóm",
        ),
    ],
  },
  "section-review-v1": {
    recap: recap(
      [
        "Methods and units for the timed review",
        "Phương pháp và đơn vị dùng trong bài ôn",
      ],
      [
        `### Read a matrix and verify a join

Put sessions on rows and instruments on columns. For Monday positions of 10 and 15 and Tuesday positions of 8 and 12, enter the values as \`c(10, 15, 8, 12)\` with \`matrix(..., nrow = 2, byrow = TRUE)\`. The second column then contains 15 and 12. Label both axes so you know exactly what is summed or counted.

${joinSteps[0]}

### Separate daily and holding-period returns

${pairDaily[0]}

${growthFactors[0]}

### Interpret simulated losses

${modeledPaths[0]}`,
        `### Đọc ma trận và kiểm tra phép nối

Dùng dòng cho phiên, cột cho mã tài sản. Với vị thế thứ Hai 10 và 15, thứ Ba 8 và 12, đưa các số vào \`c(10, 15, 8, 12)\` và dùng \`matrix(..., nrow = 2, byrow = TRUE)\`. Cột thứ hai khi đó có 15 và 12. Đặt nhãn cho cả hai chiều để biết chính xác mình đang cộng hoặc đếm gì.

${joinSteps[1]}

### Tách lợi suất một phiên và cả kỳ nắm giữ

${pairDaily[1]}

${growthFactors[1]}

### Diễn giải khoản lỗ mô phỏng

${modeledPaths[1]}`,
      ],
    ),
  },
};

const course = "financial-software-r";
export const rStandaloneLessons = {
  ...Object.fromEntries(
    Object.entries(foundations).map(([key, data]) => [
      `${course}-r-basics-${key}`,
      data,
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(returns).map(([key, data]) => [
      `${course}-r-structures-${key}`,
      data,
    ]),
  ),
} satisfies Record<string, Supplement>;

export function addRStandaloneMaterial(
  body: string,
  entry: Supplement,
  lang: 0 | 1,
) {
  const original = entry.replace?.from[lang];
  const replacement = entry.replace?.to[lang];
  const current =
    original && replacement ? body.replace(original, replacement) : body;
  const recap =
    entry.recap && `## ${entry.recap.title[lang]}\n\n${entry.recap.body[lang]}`;
  const offline = entry.offline?.[lang];
  return [
    recap && !current.includes(recap) ? recap : undefined,
    current,
    offline && !current.includes(offline) ? offline : undefined,
  ]
    .filter(Boolean)
    .join("\n\n");
}
