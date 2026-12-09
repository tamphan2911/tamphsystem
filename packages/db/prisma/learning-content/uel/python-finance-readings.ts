import manifest from "./python-finance-readings.json";
import docs from "./python-finance-excerpts.json";

export const pythonFinanceCourseId = "financial-software-python";

export const pythonFinanceReadingBook = {
  kind: "guide",
  author: manifest.book.author,
  title: manifest.book.title,
  url: manifest.book.url,
  details: ["1st ed.", "ấn bản 1"],
} as const;

export const pythonFinanceExcerptBook = {
  kind: "excerpt",
  author: "Python, NumPy, pandas, Matplotlib & scikit-learn",
  title: "Official documentation",
  details: [
    "Sources and licenses in each PDF",
    "mỗi PDF đều ghi nguồn và giấy phép",
  ],
} as const;

export const pythonFinanceExcerptHeading = [
  "Documentation excerpts by lesson",
  "Trích đoạn tài liệu hướng dẫn theo bài học",
] as const;

export const pythonFinanceExcerpts = docs.excerpts.map((entry) => ({
  id: entry.id,
  module: entry.module,
  topics: entry.topics,
  label: [entry.label[0]!, entry.label[1]!] as const,
  href: `/course-materials/further-reading/python-docs-${entry.id}.pdf`,
  source: entry.source,
}));

function matchesTopic(moduleKey: string, sessionKey: string, topic: string) {
  return (
    sessionKey === "brief" ||
    sessionKey === `${moduleKey}-brief` ||
    ["concept", "worked", "practice"].some(
      (suffix) => sessionKey === `${topic}-${suffix}`,
    )
  );
}

export function pythonFinanceExcerptsForSession(
  moduleKey: string,
  sessionKey: string,
) {
  return pythonFinanceExcerpts.filter(
    ({ module, topics }) =>
      module === moduleKey &&
      topics.some((topic) => matchesTopic(moduleKey, sessionKey, topic)),
  );
}

export const pythonFinanceReadings = manifest.guides.map((guide) => ({
  moduleId: `${pythonFinanceCourseId}-${guide.module}`,
  sessions: guide.sessions,
  label: [guide.title.en, guide.title.vi] as const,
  href: `/course-materials/further-reading/python-finance-${guide.slug}.pdf`,
  source: new URL(guide.references[0]!.path, manifest.book.url).href,
}));

export function pythonFinanceReadingsForSession(
  moduleId: string,
  sessionId: string,
) {
  const prefix = sessionId.startsWith(`${moduleId}-`)
    ? `${moduleId}-`
    : `${pythonFinanceCourseId}-`;
  if (!sessionId.startsWith(prefix)) return [];
  const key = sessionId.slice(prefix.length);
  return pythonFinanceReadings.filter(
    (reading) =>
      reading.moduleId === moduleId && reading.sessions.includes(key),
  );
}

const books = {
  python: [
    [
      "environment",
      "Shell or Notebook?",
      "Dùng IPython hay Jupyter Notebook?",
      "01.00-ipython-beyond-normal-python.html#Shell-or-Notebook?",
    ],
    [
      "money-types",
      "Understanding Data Types in Python",
      "Kiểu dữ liệu trong Python",
      "02.01-understanding-data-types.html",
    ],
    [
      "loops",
      "Computation on NumPy Arrays: Universal Functions",
      "Tính trên mảng bằng hàm phổ quát",
      "02.03-computation-on-arrays-ufuncs.html",
    ],
  ],
  collections: [
    [
      "structured",
      "Understanding Data Types in Python",
      "Kiểu dữ liệu trong Python",
      "02.01-understanding-data-types.html",
    ],
    [
      "nested",
      "Introducing Pandas Objects",
      "Series và DataFrame trong pandas",
      "03.01-introducing-pandas-objects.html",
    ],
    [
      "temporal-grain",
      "Working with Time Series",
      "Làm việc với chuỗi thời gian",
      "03.11-working-with-time-series.html",
    ],
  ],
  numpy: [
    [
      "ndarray",
      "The Basics of NumPy Arrays",
      "Mảng NumPy cơ bản",
      "02.02-the-basics-of-numpy-arrays.html",
    ],
    [
      "axes",
      "Aggregations: Min, Max, and Everything In Between",
      "Tổng hợp dữ liệu theo trục",
      "02.04-computation-on-arrays-aggregates.html",
    ],
    [
      "vector-returns",
      "Comparisons, Masks, and Boolean Logic",
      "Kiểm tra điều kiện và lọc mảng",
      "02.06-boolean-arrays-and-masks.html",
    ],
  ],
  pandas: [
    [
      "load-join",
      "Combining Datasets: Merge and Join",
      "Ghép các bảng dữ liệu",
      "03.07-merge-and-join.html",
    ],
    [
      "nulls",
      "Handling Missing Data",
      "Xử lý dữ liệu thiếu",
      "03.04-missing-values.html",
    ],
    [
      "pivot-group",
      "Aggregation and Grouping",
      "Chia nhóm và tính tổng hợp",
      "03.08-aggregation-and-grouping.html",
    ],
  ],
  plots: [
    [
      "figure-axes",
      "Simple Line Plots",
      "Biểu đồ đường",
      "04.01-simple-line-plots.html",
    ],
    [
      "tails",
      "Histograms, Binnings, and Density",
      "Biểu đồ tần số và cách chia khoảng",
      "04.05-histograms-and-binnings.html",
    ],
    [
      "scatter-plot",
      "Simple Scatter Plots",
      "Biểu đồ phân tán",
      "04.02-simple-scatter-plots.html",
    ],
    [
      "facets",
      "Multiple Subplots",
      "Sắp xếp nhiều biểu đồ trong cùng một hình",
      "04.08-multiple-subplots.html",
    ],
  ],
  series: [
    [
      "calendar",
      "Resampling, Shifting, and Windowing",
      "Đổi tần suất, dịch kỳ và tính trên cửa sổ thời gian",
      "03.11-working-with-time-series.html#Resampling,-Shifting,-and-Windowing",
    ],
  ],
  panels: [
    [
      "capm",
      "Operating on Data in Pandas",
      "Tính toán với các bảng pandas",
      "03.03-operations-in-pandas.html",
    ],
    [
      "pooled-fixed",
      "Aggregation and Grouping",
      "Chia nhóm và tính tổng hợp",
      "03.08-aggregation-and-grouping.html",
    ],
  ],
  volatility: [
    [
      "garch",
      "Computation on Arrays: Broadcasting",
      "Phép tính giữa các mảng khác kích thước",
      "02.05-computation-on-arrays-broadcasting.html",
    ],
    [
      "monte-carlo",
      "Comparisons, Masks, and Boolean Logic",
      "Đếm các giá trị thỏa điều kiện",
      "02.06-boolean-arrays-and-masks.html",
    ],
  ],
  "python-ml": [
    [
      "targets",
      "Feature Engineering",
      "Chuẩn bị biến đầu vào cho mô hình",
      "05.04-feature-engineering.html",
    ],
    [
      "linear-model",
      "In Depth: Linear Regression",
      "Hồi quy tuyến tính",
      "05.06-linear-regression.html",
    ],
    [
      "walk-forward",
      "Hyperparameters and Model Validation",
      "Chọn tham số và kiểm tra mô hình",
      "05.03-hyperparameters-and-model-validation.html",
    ],
  ],
} as const;

export function pythonTextbookForSession(
  moduleKey: string,
  sessionKey: string,
) {
  if (!Object.hasOwn(books, moduleKey)) return [];
  const entries = books[moduleKey as keyof typeof books];
  return entries
    .filter(([topic]) => matchesTopic(moduleKey, sessionKey, topic))
    .map(([, en, vi, path]) => ({
      label: [en, vi] as const,
      source: new URL(path, manifest.book.url).href,
    }));
}
