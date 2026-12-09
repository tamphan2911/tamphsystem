import { appliedRByKey } from "./r-applied";
import { appliedSlug, runsFor } from "./r-applied/model";
import { example } from "./r-returns-readings";
import { rReturnsWorkshops } from "./r-returns-workshops";
import type { Text } from "./types";

type Lang = 0 | 1;
const course = "financial-software-r";
const table = (lines: readonly string[]) =>
  lines.map((line) => `| ${line.split("|").join(" | ")} |`).join("\n");

type Aid = {
  anchor: Text;
  title: Text;
  rows: readonly [readonly string[], readonly string[]];
};
const aids: Record<string, Aid> = {
  "objects-worked": {
    anchor: ["opening <- 100", "opening <- 100"],
    title: [
      "Trace the balance on the statement",
      "Đối chiếu từng khoản trên sao kê",
    ],
    rows: [
      [
        "Stage|Calculation|Thousand VND",
        "---|---|---:",
        "Opening balance|Given|100",
        "Interest|100 × 6%|+6",
        "Closing fee|Deduct the fee|−2",
        "Closing balance|100 + 6 − 2|104",
      ],
      [
        "Khoản mục|Cách tính|Nghìn đồng",
        "---|---|---:",
        "Số dư đầu kỳ|Theo sao kê|100",
        "Tiền lãi|100 × 6%|+6",
        "Phí cuối kỳ|Trừ phí|−2",
        "Số dư cuối kỳ|100 + 6 − 2|104",
      ],
    ],
  },
  "import-worked": {
    anchor: ["account_id,balance", "account_id,balance"],
    title: ["How to read the columns", "Cách đọc hai cột trong tệp"],
    rows: [
      [
        "Column|Example|Import as",
        "---|---|---",
        "Account ID|\`0012\`|Text; keep both leading zeros",
        "Balance|104|Numeric; thousand VND",
        "Missing balance|\`NA\`|Missing; do not count as zero",
      ],
      [
        "Cột|Ví dụ|Kiểu dữ liệu",
        "---|---|---",
        "Mã tài khoản|\`0012\`|Ký tự; giữ hai số 0 đầu",
        "Số dư|104|Số; đơn vị nghìn đồng",
        "Số dư chưa biết|\`NA\`|Giá trị thiếu, không phải 0",
      ],
    ],
  },
  "probability-worked": {
    anchor: ["qnorm()", "qnorm()"],
    title: [
      "Choose the function by what you know",
      "Chọn hàm theo dữ liệu đã biết",
    ],
    rows: [
      [
        "Known|Function|Find",
        "---|---|---",
        "Left-tail probability|\`qnorm()\`|Growth threshold",
        "Growth threshold|\`pnorm()\`|Probability of growth at or below it",
      ],
      [
        "Đã biết|Hàm R|Cần tìm",
        "---|---|---",
        "Xác suất ở đuôi trái|\`qnorm()\`|Ngưỡng tăng trưởng",
        "Ngưỡng tăng trưởng|\`pnorm()\`|Xác suất tăng trưởng không vượt ngưỡng",
      ],
    ],
  },
  "different-types-worked": {
    anchor: ["as.numeric(fees)", "as.numeric(fees)"],
    title: [
      "Read the fee label before multiplying",
      "Đọc mức phí trước khi nhân",
    ],
    rows: [
      [
        "Display in the file|Internal factor code|Numeric rate",
        "---|---:|---:",
        "\`0.005\`|1|0.5%",
        "\`0.012\`|2|1.2%",
      ],
      [
        "Nhãn trong tệp|Mã nội bộ của factor|Mức phí",
        "---|---:|---:",
        "\`0.005\`|1|0,5%",
        "\`0.012\`|2|1,2%",
      ],
    ],
  },
  "different-types-concept": {
    anchor: ["Three positions hold", "anyDuplicated()"],
    title: [
      "Read the left join from inputs to report",
      "Theo dõi thao tác nối trái",
    ],
    rows: [
      [
        "Step|Check",
        "---|---",
        "Positions|One row per instrument; count before the join",
        "Lookup|At most one group per instrument",
        "Report|Preserve held instruments, flag missing groups",
      ],
      [
        "Bước|Điều cần kiểm tra",
        "---|---",
        "Bảng vị thế|Mỗi mã một dòng; đếm trước khi nối",
        "Bảng tra cứu|Mỗi mã có tối đa một nhóm",
        "Báo cáo|Giữ mọi mã đang nắm giữ và đánh dấu nhóm bị thiếu",
      ],
    ],
  },
  "uel-finance-r-r-structures-lab": {
    anchor: ["100.8 × 0.04", "100,8 × 0,04"],
    title: [
      "Both paths start the last session at 100.8",
      "Cả hai đường bắt đầu phiên cuối ở 100,8",
    ],
    rows: [
      [
        "Scenario|Last-session factor|Ending wealth",
        "---|---:|---:",
        "Final rise of 2%|1.02|102.816",
        "Final fall of 2%|0.98|98.784",
      ],
      [
        "Kịch bản|Hệ số phiên cuối|Giá trị cuối kỳ",
        "---|---:|---:",
        "Tăng 2%|1,02|102,816",
        "Giảm 2%|0,98|98,784",
      ],
    ],
  },
  "r-structures-r-trace": {
    anchor: ["cumprod", "cumprod"],
    title: [
      "Map each return to its multiplier",
      "Đổi từng lợi suất thành hệ số nhân",
    ],
    rows: [
      [
        "Session|Return|Multiplier",
        "---|---:|---:",
        "1|+5%|1.05",
        "2|−4%|0.96",
        "3|+2%|1.02",
      ],
      [
        "Phiên|Lợi suất|Hệ số nhân",
        "---|---:|---:",
        "1|+5%|1,05",
        "2|−4%|0,96",
        "3|+2%|1,02",
      ],
    ],
  },
  "simulation-worked": {
    anchor: ["scenario_pct", "scenario_pct"],
    title: [
      "Compare scenario inputs before simulating",
      "Đọc đầu vào từng kịch bản trước khi mô phỏng",
    ],
    rows: [
      [
        "Scenario|Session 1|Session 2",
        "---|---:|---:",
        "A|+2%|−1%",
        "B|−3%|+1%",
        "C|0%|+2%",
      ],
      [
        "Kịch bản|Phiên 1|Phiên 2",
        "---|---:|---:",
        "A|+2%|−1%",
        "B|−3%|+1%",
        "C|0%|+2%",
      ],
    ],
  },
  "hist-worked": {
    anchor: ["hist(", "hist("],
    title: [
      "Separate bin height from distribution shape",
      "Tách số đếm của cột khỏi hình dạng phân phối",
    ],
    rows: [
      [
        "Decision|Keep fixed|Inspect",
        "---|---|---",
        "Change bin widths|Same observed returns|Which gaps or clusters depend on binning?",
        "Compare samples|Same boundaries and scale|How many values did each sample contribute?",
      ],
      [
        "Việc cần làm|Giữ nguyên|Cần quan sát",
        "---|---|---",
        "Đổi độ rộng khoảng|Cùng chuỗi lợi suất|Cụm hay khoảng trống nào phụ thuộc vào cách chia?",
        "So sánh hai mẫu|Cùng mốc chia và thang đo|Mỗi mẫu góp bao nhiêu quan sát?",
      ],
    ],
  },
  "scatter-worked": {
    anchor: ["plot(", "plot("],
    title: [
      "Build each point from a same-day pair",
      "Ghép số liệu cùng ngày để vẽ mỗi điểm",
    ],
    rows: [
      [
        "Date row|Available returns|Plot?",
        "---|---|---",
        "Both present|Benchmark = x; portfolio = y|Yes",
        "One missing|Keep the missing observation separate|No; never substitute zero",
      ],
      [
        "Dòng theo ngày|Lợi suất có sẵn|Vẽ điểm?",
        "---|---|---",
        "Đủ hai số|Chuẩn so sánh ở trục x; danh mục ở trục y|Có",
        "Thiếu một số|Ghi riêng quan sát thiếu|Không; không thay bằng 0",
      ],
    ],
  },
  "time-index-worked": {
    anchor: ["revisions", "phiên bản"],
    title: [
      "One reporting row per scheduled session",
      "Mỗi phiên dự kiến chỉ có một dòng báo cáo",
    ],
    rows: [
      [
        "Calendar key|Rows in raw feed|Reporting action",
        "---|---|---",
        "Scheduled date|Two revisions|Keep the highest valid revision",
        "Scheduled date|One observation|Keep its close",
        "Scheduled date|No quote|Keep the date and record \`NA\`",
      ],
      [
        "Khóa lịch|Dữ liệu vừa nhận|Cách ghi báo cáo",
        "---|---|---",
        "Ngày giao dịch|Hai bản sửa|Giữ bản hợp lệ mới nhất",
        "Ngày giao dịch|Một quan sát|Giữ giá đóng cửa",
        "Ngày giao dịch|Không có báo giá|Giữ ngày, để giá là \`NA\`",
      ],
    ],
  },
  "arima-worked": {
    anchor: ["arima", "arima"],
    title: [
      "Keep the forecast timeline in order",
      "Giữ đúng thứ tự khi dự báo",
    ],
    rows: [
      [
        "When?|Available to the model|Use",
        "---|---|---",
        "At forecast origin t|Data through t|Fit and predict t + 1",
        "After t + 1|Actual value at t + 1|Measure error, then advance the origin",
      ],
      [
        "Khi nào?|Dữ liệu mô hình được dùng|Việc cần làm",
        "---|---|---",
        "Tại thời điểm t|Quan sát đến hết t|Ước lượng và dự báo t + 1",
        "Sau khi có số liệu t + 1|Giá trị thực tại t + 1|Đo sai số rồi chuyển mốc dự báo",
      ],
    ],
  },
  "time-index-concept": {
    anchor: ["eight raw closing-quote rows", "tám dòng giá đóng cửa"],
    title: [
      "Which rows belong on the trading calendar?",
      "Những dòng nào cần giữ trong lịch giao dịch?",
    ],
    rows: [
      [
        "Date in the example|What arrived|After alignment",
        "---|---|---",
        "Apr 15|No quote|Keep session; use NA",
        "Apr 16|Two revisions|Keep revision 2; close 104.0",
        "Apr 18–19|Weekend|Not trading sessions",
      ],
      [
        "Ngày trong ví dụ|Dữ liệu nhận được|Sau khi ghép lịch",
        "---|---|---",
        "15/04|Không có giá|Giữ phiên; ghi NA",
        "16/04|Hai bản giá|Giữ bản 2; giá 104,0",
        "18–19/04|Cuối tuần|Không phải phiên giao dịch",
      ],
    ],
  },
  "serial-worked": {
    anchor: ["0.741", "0,741"],
    title: [
      "Compare original and unexplained dependence",
      "So mức phụ thuộc trước và sau khi khớp mô hình",
    ],
    rows: [
      [
        "Series|What the values describe|Lag-1 autocorrelation",
        "---|---|---:",
        "Training changes|Observed month-to-month movements|0.741",
        "Fitted residuals|Observed change minus fitted change|0.141",
      ],
      [
        "Chuỗi|Ý nghĩa|Tự tương quan trễ 1",
        "---|---|---:",
        "Thay đổi trong mẫu huấn luyện|Biến động quan sát giữa hai tháng|0,741",
        "Phần dư sau khi khớp|Thay đổi quan sát trừ thay đổi ước lượng|0,141",
      ],
    ],
  },
};

const marketPlacement: Record<string, string> = {
  "containers-concept": "index",
  "containers-practice": "missing",
  "returns-concept": "returns",
  "returns-worked": "log",
  "returns-practice": "gap",
  "r-structures-decision-memo": "compare",
  "paths-worked": "chart",
};

function beforeCode(content: string, code: string, addition: string) {
  const index = content.indexOf(`\`\`\`r\n${code}`);
  return index < 0
    ? content
    : content.slice(0, index) + addition + "\n\n" + content.slice(index);
}

function matrix(content: string, lang: Lang) {
  const old =
    rReturnsWorkshops["containers-worked"].body[lang].split("\n\n")[1]!;
  if (!content.includes(old) || !content.includes(example("matrix")))
    return content;
  const summary = lang
    ? [
        "Dữ liệu dưới đây là **số lượng cổ phiếu giả định** của hai mã trên HOSE, không phải giá thị trường.",
        table([
          "Phiên|VNM (cổ phiếu)|FPT (cổ phiếu)",
          "---|---:|---:",
          "Thứ Hai|10|15",
          "Thứ Ba|8|12",
        ]),
        "1. Đọc theo từng phiên: cặp thứ Hai là \`(10, 15)\`, cặp thứ Ba là \`(8, 12)\`. Vector đầu vào là \`c(10, 15, 8, 12)\`.",
        "2. Dùng \`byrow = TRUE\` để mỗi cặp nằm trên đúng một dòng. Gắn tên phiên cho dòng, mã cổ phiếu cho cột.",
        "3. Đối chiếu cột VNM: 10 + 8 = 18 cổ phiếu-phiên. Đây là tổng để kiểm tra ma trận, không phải số cổ phiếu đang nắm giữ trong một phiên.",
      ]
    : [
        "These are **hypothetical share counts** for two HOSE-listed stocks, not market prices.",
        table([
          "Session|VNM (shares)|FPT (shares)",
          "---|---:|---:",
          "Monday|10|15",
          "Tuesday|8|12",
        ]),
        "1. Read one session at a time: Monday is \`(10, 15)\`, Tuesday is \`(8, 12)\`. The input vector is \`c(10, 15, 8, 12)\`.",
        "2. Set \`byrow = TRUE\` so each pair fills one row. Label rows with sessions and columns with tickers.",
        "3. Trace the VNM column: 10 + 8 = 18 share-sessions. This checks the fill order; it is not the holding on either day.",
      ];
  return content
    .replace(
      old,
      [...summary.slice(0, 2), summary.slice(2).join("\n")].join("\n\n"),
    )
    .replace(
      example("matrix"),
      example("matrix").replace('"0007", "0012"', '"VNM", "FPT"'),
    );
}

function replaceLegacyWorkshop(
  content: string,
  key: string,
  kind: string,
  lang: Lang,
) {
  if (
    key !== "containers-practice" &&
    key !== "returns-worked" &&
    key !== "returns-practice"
  )
    return undefined;
  const old = rReturnsWorkshops[key].body[lang].split(/\n\n## /)[0]!;
  const body = old.slice(old.indexOf("\n\n") + 2);
  if (!content.includes(body)) return undefined;
  const notes = lang
    ? "Ví dụ bên dưới sử dụng giá HOSE. Bài kiểm tra nhanh cuối buổi có bộ số liệu riêng để bạn tự áp dụng lại cách làm."
    : "The worked example below uses HOSE closes. The quick check at the end uses a separate practice dataset.";
  return content.replace(body, `${notes}\n\n::r-market-example ${kind}`);
}

export function addRLessonAids(
  moduleId: string,
  id: string,
  content: string,
  lang: Lang,
) {
  const key = id.slice(moduleId.length + 1);
  const vi = lang === 1;
  if (!id.startsWith(`${moduleId}-`)) return content;
  let next = key === "containers-worked" ? matrix(content, lang) : content;
  const aid = aids[key];
  if (aid && next.includes(aid.anchor[lang])) {
    const index = next.indexOf("\n\n");
    if (index >= 0)
      next =
        `${next.slice(0, index)}\n\n${next.slice(index + 2).split("\n\n")[0]}\n\n### ${aid.title[lang]}\n\n${table(aid.rows[lang])}\n\n${next
          .slice(index + 2)
          .split("\n\n")
          .slice(1)
          .join("\n\n")}`.trim();
  }
  const section = appliedRByKey.get(moduleId.slice(course.length + 1));
  const slug = section && appliedSlug(section, key);
  const work = section && slug && section.lessons[slug];
  if (section && slug && work) {
    const read = (s: string) =>
      new Map(
        s.split("\n").map((line) => line.split(" <- ", 2) as [string, string]),
      );
    const worked = read(work.setup),
      revised = read(work.change);
    if (
      worked.size > 1 &&
      [...worked].every(([k, v]) => k && v && revised.get(k))
    ) {
      const headers = vi
        ? "Tham số trong R|Ví dụ có lời giải|Lượt tự thử"
        : "R setting|Worked example|Try it yourself";
      const rows = [...worked].map(
        ([k, v]) => `\`${k}\`|\`${v}\`|\`${revised.get(k)}\``,
      );
      const addition = [
        vi
          ? "### Đối chiếu đầu vào trước khi chạy"
          : "### Compare the settings before running",
        table([headers, "---|---|---", ...rows]),
        vi
          ? "Đọc cột ví dụ trước. Khi tự thử, dùng cột cuối và giữ nguyên tệp dữ liệu cùng phần tính toán."
          : "Read the worked column first. For the independent run, use the last column without changing the data file or the calculation.",
      ].join("\n\n");
      next = beforeCode(next, runsFor(section, slug).worked, addition);
    }
  }
  const kind = marketPlacement[key];
  if (kind) {
    const workshop = replaceLegacyWorkshop(next, key, kind, lang);
    if (workshop !== undefined) return workshop;
    const practice =
      /^## (?:Try it yourself|Tự luyện tập|Tự thực hành|Áp dụng cho dữ liệu cập nhật|Đối soát dữ liệu mới|Reconcile the updated feed|Apply to a revised feed)$/m.exec(
        next,
      );
    const index = practice?.index ?? next.indexOf("\n::reading-answer");
    const directive = `::r-market-example ${kind}`;
    next =
      index > 0
        ? `${next.slice(0, index).trimEnd()}\n\n${directive}\n\n${next.slice(index).trimStart()}`
        : `${next.trimEnd()}\n\n${directive}`;
  }
  return next;
}
