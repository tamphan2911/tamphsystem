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
  sessions: entry.sessions,
  label: [entry.label[0]!, entry.label[1]!] as const,
  href: `/course-materials/further-reading/python-docs-${entry.id}.pdf`,
  source: entry.source,
}));

export function pythonFinanceExcerptsForSession(
  moduleKey: string,
  sessionKey: string,
) {
  return pythonFinanceExcerpts.filter(
    ({ module, sessions }) =>
      module === moduleKey && sessions.includes(sessionKey),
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
      "environment-concept",
      "Shell or Notebook?",
      "Dùng IPython hay Jupyter Notebook?",
      "01.00-ipython-beyond-normal-python.html#Shell-or-Notebook?",
    ],
    [
      "money-types-concept",
      "Understanding Data Types in Python",
      "Kiểu dữ liệu trong Python",
      "02.01-understanding-data-types.html",
    ],
  ],
  numpy: [
    [
      "ndarray-concept",
      "The Basics of NumPy Arrays",
      "Mảng NumPy cơ bản",
      "02.02-the-basics-of-numpy-arrays.html",
    ],
    [
      "axes-concept",
      "Aggregations: Min, Max, and Everything In Between",
      "Tổng hợp dữ liệu theo trục",
      "02.04-computation-on-arrays-aggregates.html",
    ],
    [
      "vector-returns-concept",
      "Comparisons, Masks, and Boolean Logic",
      "Kiểm tra điều kiện và lọc mảng",
      "02.06-boolean-arrays-and-masks.html",
    ],
  ],
  pandas: [
    [
      "load-join-concept",
      "Combining Datasets: Merge and Join",
      "Ghép các bảng dữ liệu",
      "03.07-merge-and-join.html",
    ],
    [
      "nulls-concept",
      "Handling Missing Data",
      "Xử lý dữ liệu thiếu",
      "03.04-missing-values.html",
    ],
    [
      "pivot-group-concept",
      "GroupBy: Aggregation and transformation",
      "GroupBy: Tính tổng hợp và biến đổi theo nhóm",
      "03.08-aggregation-and-grouping.html",
    ],
  ],
  plots: [
    [
      "figure-axes-concept",
      "Simple Line Plots",
      "Biểu đồ đường",
      "04.01-simple-line-plots.html",
    ],
    [
      "tails-concept",
      "Histograms, Binnings, and Density",
      "Biểu đồ tần số và cách chia khoảng",
      "04.05-histograms-and-binnings.html",
    ],
    [
      "scatter-plot-concept",
      "Simple Scatter Plots",
      "Biểu đồ phân tán",
      "04.02-simple-scatter-plots.html",
    ],
    [
      "facets-concept",
      "Multiple Subplots",
      "Sắp xếp nhiều biểu đồ trong cùng một hình",
      "04.08-multiple-subplots.html",
    ],
  ],
  series: [
    [
      "calendar-concept",
      "Resampling, Shifting, and Windowing",
      "Đổi tần suất, dịch kỳ và tính trên cửa sổ thời gian",
      "03.11-working-with-time-series.html#Resampling,-Shifting,-and-Windowing",
    ],
  ],
  volatility: [
    [
      "monte-carlo-concept",
      "Comparisons, Masks, and Boolean Logic",
      "Đếm các giá trị thỏa điều kiện",
      "02.06-boolean-arrays-and-masks.html",
    ],
  ],
  "python-ml": [
    [
      "linear-model-concept",
      "In Depth: Linear Regression",
      "Hồi quy tuyến tính",
      "05.06-linear-regression.html",
    ],
    [
      "walk-forward-concept",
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
    .filter(([key]) => key === sessionKey)
    .map(([, en, vi, path]) => ({
      label: [en, vi] as const,
      source: new URL(path, manifest.book.url).href,
    }));
}
