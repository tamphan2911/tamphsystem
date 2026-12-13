import { companionLink, financeCompanion, type Text } from "../coding-companions";
import { node, p, type ReadingFigure } from "../lesson-figures/model";
import { financePythonLabs } from "./finance-python-labs";

const steps: Record<string, { cut: string; flow: Text; checkpoint: Text }> = {
  "clean-ledger": {
    cut: "fees = []",
    flow: ["Transaction tuples → missing-amount branch → waiver and rounding → total known fees", "Các dòng giao dịch → nhánh xử lý số tiền thiếu → xét miễn phí và làm tròn → cộng các khoản phí tính được"],
    checkpoint: ["Write the loop. Handle missing amounts before comparing with the waiver threshold.", "Viết vòng lặp. Xử lý số tiền thiếu trước khi so sánh với ngưỡng miễn phí."],
  },
  "source-contract": {
    cut: "panel =",
    flow: ["CSV rows → typed ledger and firm-date keys; JSON funds → one child row per holding", "Dòng CSV → sổ có kiểu dữ liệu và khóa doanh nghiệp–ngày; quỹ trong JSON → mỗi vị thế thành một dòng con"],
    checkpoint: ["Use the CSV reader to check firm-date uniqueness. Read the JSON separately; an absent holdings key is not an empty list.", "Dùng trình đọc CSV để kiểm tra khóa doanh nghiệp–ngày không trùng. Đọc JSON riêng: thiếu khóa holdings không có nghĩa là danh sách rỗng."],
  },
  "array-lab": {
    cut: "returns =",
    flow: ["Prices by date × asset → adjacent-row returns → weight along the asset axis → compare a copy", "Giá theo ngày × tài sản → tính tỷ suất giữa hai dòng kế tiếp → áp trọng số theo trục tài sản → so sánh với bản sao"],
    checkpoint: ["Use adjacent rows to calculate returns. Apply the weights by asset, sum across columns, and change one element of a copy.", "Dùng các dòng kế tiếp để tính tỷ suất. Áp trọng số theo tài sản, cộng theo hàng rồi thay đổi một phần tử trong bản sao."],
  },
  "table-lab": {
    cut: 'assert trades["asset"]',
    flow: ["Trades + asset reference → validated left join → unmatched-code audit → branch summaries", "Giao dịch + danh mục tài sản → phép nối trái có kiểm tra khóa → tìm mã không khớp → tổng hợp theo chi nhánh"],
    checkpoint: ["Keep the join and the summary separate. Use size for all rows and count for observed fees. Test a duplicate reference key separately.", "Tách phần nối bảng và phần tổng hợp. Dùng size để đếm tất cả dòng và count để đếm các dòng ghi nhận phí. Kiểm thử mã trùng trong danh mục ở bước riêng."],
  },
  "visual-lab": {
    cut: "indexed =",
    flow: ["Wide price table → base-100 lines; adjacent returns → long table → two histograms with matching axes", "Bảng giá dạng rộng → hai đường chỉ số gốc 100; tỷ suất giữa hai kỳ → bảng dài → hai biểu đồ tần số dùng cùng trục"],
    checkpoint: ["Plot both base-100 series. Transform monthly percentage returns to long form and use the same bin edges before comparing independent axes.", "Vẽ hai chuỗi chỉ số gốc 100. Chuyển tỷ suất tháng sang dạng dài và dùng chung các mốc chia khoảng trước khi thử tách thang trục."],
  },
  "forecast-lab": {
    cut: "parts =",
    flow: ["Ordered train/test split → decompose training months → forecast and restore seasonality → compare six common targets", "Chia dữ liệu theo thời gian → phân rã các tháng huấn luyện → dự báo và cộng lại thành phần mùa vụ → so trên cùng sáu tháng"],
    checkpoint: ["Fit STL and ARIMA on training data, build the same-month-last-year baseline, and compare both on the held-out months.", "Ước lượng STL và ARIMA trên dữ liệu huấn luyện, lập dự báo chuẩn bằng giá trị cùng tháng năm trước, rồi so sánh trên các tháng đã giữ lại."],
  },
  "valuation-lab": {
    cut: "manual =",
    flow: ["Cash flows + period numbers → discount with t = 0 unchanged → sum NPV → evaluate candidate IRRs", "Dòng tiền + số thứ tự kỳ → chiết khấu, giữ nguyên kỳ 0 → cộng thành NPV → kiểm tra các nghiệm IRR"],
    checkpoint: ["Compute the first NPV with enumerate. For the second project, evaluate NPV at 10%, 15%, and 20%.", "Tính NPV dự án đầu bằng enumerate. Với dự án thứ hai, tính NPV tại 10%, 15% và 20%."],
  },
  "factors-lab": {
    cut: 'y = asset_total',
    flow: ["Monthly asset return and risk-free rate → excess return → models on the same months → coefficient comparison", "Tỷ suất tháng và lãi suất phi rủi ro → tỷ suất vượt trội → ước lượng hai mô hình trên cùng các tháng → so sánh hệ số"],
    checkpoint: ["Construct the excess-return target, fit the one- and three-factor models, then read the intercept interval.", "Tạo biến mục tiêu là tỷ suất vượt trội, ước lượng mô hình một và ba nhân tố, sau đó đọc khoảng tin cậy của hệ số chặn."],
  },
  "panel-estimators": {
    cut: 'panel["constant"]',
    flow: ["Firm-period index → common outcome and regressors → pool / within-firm / random effects → compare slopes", "Chỉ mục doanh nghiệp–kỳ → dùng chung biến phụ thuộc và biến giải thích → ước lượng gộp / cố định / ngẫu nhiên → so sánh độ dốc"],
    checkpoint: ["Fit all three models to the same panel and cluster standard errors by firm. Check that the fitted row counts agree.", "Ước lượng cả ba mô hình trên cùng bảng và gom cụm sai số chuẩn theo doanh nghiệp. Kiểm tra số dòng dùng để ước lượng có bằng nhau không."],
  },
  "variance-lab": {
    cut: "fit_arch =",
    flow: ["Simulated shocks → hold back final observation → fit ARCH and GARCH → forecast variance → take square root", "Chuỗi cú sốc mô phỏng → giữ lại quan sát cuối → ước lượng ARCH và GARCH → dự báo phương sai → lấy căn bậc hai"],
    checkpoint: ["Fit both models to eps[:-1]. Access each next-step variance, take its square root, and check convergence and standardized residuals.", "Ước lượng hai mô hình trên eps[:-1]. Lấy phương sai dự báo bước tiếp theo, tính căn bậc hai rồi kiểm tra hội tụ và phần dư chuẩn hóa."],
  },
  "gbm-lab": {
    cut: "analytic =",
    flow: ["Shared matrix of shocks → log-price increments → cumulative prices → terminal quantiles and standard error", "Dùng chung ma trận cú sốc → tính mức thay đổi log giá → cộng dồn và đổi về giá → tính phân vị cuối kỳ và sai số chuẩn"],
    checkpoint: ["Use the same shock matrix for all volatility settings. For each setting, compare the mean, percentile interval and standard error.", "Dùng cùng ma trận cú sốc cho mọi mức biến động. Với từng mức, so sánh giá trung bình, khoảng phân vị và sai số chuẩn của trung bình."],
  },
  "rolling-regression": {
    cut: "score =",
    flow: ["Features at t → targets at t + 1 → earlier rolling folds → freeze the winner → compare on the last 12 months", "Biến đầu vào tại t → mục tiêu tại t + 1 → kiểm định cuốn chiếu ở giai đoạn trước → chốt mô hình → so trên 12 tháng cuối"],
    checkpoint: ["Clone and fit each candidate in each earlier fold. Select by mean validation MAE; use the same last 12 targets for the chosen model and baseline.", "Sao chép và khớp mỗi mô hình ở từng lượt kiểm định trước. Chọn theo MAE trung bình; dùng cùng 12 mục tiêu cuối để so với dự báo chuẩn."],
  },
};

const legacyPandasTask: Text = [
  "Use the asset reference file with an explicit many-to-one check. Compare row counts, observed fee counts and panel shapes; intentionally duplicate a reference entry to see validation catch it.",
  "Dùng tệp tham chiếu với kiểm nhiều-một tường minh. So số dòng, số phí quan sát và dạng bảng; thử lặp một dòng tham chiếu để thấy kiểm tra bắt lỗi.",
];
const legacyPandasExpected: Text = [
  "A total of four rows remains. North's mean observed fee is 12 thousand VND and South's is 0, from two observed charges of zero. The unmatched code stays visible in the audit.",
  "Tổng vẫn bốn dòng. Phí quan sát trung bình miền Bắc 12 nghìn đồng, miền Nam 0 từ hai phí 0 đã quan sát. Mã không khớp vẫn hiện trong kiểm nối.",
];

export const financeLabPractices = Object.entries(financePythonLabs).flatMap(([section, items]) =>
  items.map((lab) => {
    const module = section === "machine" ? "python-ml" : section;
    const step = steps[lab.key]!;
    const cut = lab.code.indexOf("\n" + step.cut);
    const seed = lab.code.slice(0, cut);
    let legacyCode = lab.code;
    if (lab.key === "table-lab") legacyCode = lab.code.split("\nduplicate = ")[0]!;
    if (lab.key === "variance-lab") {
      legacyCode = lab.code.replace(/\n    standardized = [^\n]+\n    print\("standardized residuals[^\n]+/, "");
    }
    if (lab.key === "visual-lab") {
      legacyCode = lab.code.slice(0, lab.code.indexOf("\nindependent =")) + "\nplt.show()";
    }
    const id = "financial-software-python-" + module + "-" + module + "-" + lab.key;
    return { ...lab, ...step, id, plan: financeCompanion(section, lab.key), seed, analysis: lab.code.slice(cut + 1), legacyCode };
  }),
);

const financeLabFigure = (key: string) => "finance-lab-flow-" + key;
export const financeLabFigures = Object.fromEntries(
  financeLabPractices.map((lab): [string, ReadingFigure] => {
    const [english, vietnamese] = lab.flow.map((flow) => flow.split(" → "));
    return [financeLabFigure(lab.key), {
      kind: "flow",
      title: p("How the code is organized", "Cách tổ chức mã"),
      caption: lab.checkpoint,
      steps: english!.map((label, i) => node(p(label, vietnamese![i]!), p("", ""))),
      inline: true,
      target: { id: lab.id },
    }];
  }),
);

export const financeLabSetup = (setup: string, lang: 0 | 1) =>
  setup.replace(
    lang ? "Chạy một ô trong notebook" : "Run as one cell in a",
    lang ? "Mở notebook" : "Open the notebook in a",
  ).replace(
    lang ? "Toàn bộ dữ liệu tạo trong ô." : "All data are generated in the cell.",
    lang ? "Dữ liệu được tạo trong ô chuẩn bị." : "The setup cell generates the data.",
  );

export function renderFinanceLab(id: string, body: string, lang: 0 | 1) {
  const lab = financeLabPractices.find((item) => item.id === id);
  if (!lab) return;
  const legacy = lab.key === "table-lab";
  const matches = [
    [lab.task[lang], lab.code, lab.expected[lang]],
    [legacy ? legacyPandasTask[lang] : lab.task[lang], lab.legacyCode, legacy ? legacyPandasExpected[lang] : lab.expected[lang]],
  ].some(([task, program, expected]) => body.trim() === [
    lang ? "## Môi trường chạy trên máy" : "## Run in a local environment",
    lab.setup[lang],
    lang ? "## Yêu cầu" : "## Task",
    task,
    "```python\n" + program + "\n```",
    lang ? "## Kiểm tra kết quả" : "## Expected result",
    expected,
  ].join("\n\n"));
  if (!matches) return;
  return [
    "::reading-figure " + financeLabFigure(lab.key),
    lang ? "## Thực hành" : "## Application",
    lab.task[lang],
    financeLabSetup(lab.setup[lang], lang),
    lab.checkpoint[lang],
    companionLink(lab.plan, lang),
    "::reading-answer",
    lab.expected[lang],
    companionLink(lab.plan, lang, true),
    "::end-reading-answer",
  ].join("\n\n");
}
