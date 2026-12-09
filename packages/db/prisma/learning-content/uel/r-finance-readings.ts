import manual from "./r-finance-excerpts.json";
import { rFinanceCourseId, rFinanceTextbook } from "./r-finance-remaster";
import type { Text } from "./types";

export const rFinanceManualBook = {
  kind: "excerpt",
  author: "W. N. Venables, D. M. Smith and the R Core Team",
  title: "An Introduction to R",
  details: [`Version ${manual.version}`, `Phiên bản ${manual.version}`],
} as const;

export const rFinanceOnlineBook = {
  ...rFinanceTextbook,
  kind: "online",
  details: ["25 February 2022 draft", "bản trực tuyến ngày 25/02/2022"],
} as const;

type ManualId = (typeof manual.excerpts)[number]["id"];
export const rFinanceManualReadings = manual.excerpts.map((excerpt) => ({
  id: excerpt.id,
  label: [excerpt.label[0]!, excerpt.label[1]!] as Text,
  href: `/course-materials/further-reading/r-manual-${excerpt.id}.pdf`,
  source: `${manual.source}#${excerpt.anchor}`,
}));

type Reading = { topics: readonly string[]; label: Text; source: string };
const bookSection = (
  chapter: string,
  anchor: string,
  label: Text,
  ...topics: string[]
): Reading => ({
  topics,
  label,
  source: new URL(`${chapter}.html#${anchor}`, rFinanceTextbook.url).href,
});
const extra = (source: string, label: Text, ...topics: string[]): Reading => ({
  topics,
  label,
  source,
});

const returns = "Return-Calculations";
const random = "Review-of-Random-Variables";
const stats = "Descriptive-Statistics-for-Financial-Data";
const series = "Time-Series-Concepts";
const single = "Single-Index-Model";
const portfolios = "Portfolio-Theory-with-Matrix-Algebra";

const assigned = {
  "r-basics": [
    bookSection(
      returns,
      "future-value-present-value-and-simple-interest",
      [
        "Future value, present value and simple interest",
        "Giá trị tương lai, giá trị hiện tại và lãi đơn",
      ],
      "objects",
      "course-work",
    ),
    bookSection(
      random,
      "r-functions-for-discrete-and-continuous-distributions",
      [
        "R functions for probability distributions",
        "Hàm R để tính xác suất và phân vị",
      ],
      "probability",
    ),
  ],
  "r-structures": [
    bookSection(
      returns,
      "simple-returns",
      [
        "Simple returns and compounding",
        "Lợi suất đơn và cách tính lãi lũy kế",
      ],
      "returns",
      "course-work",
    ),
    bookSection(
      returns,
      "calculating-returns",
      ["Calculate returns from prices in R", "Tính lợi suất từ giá bằng R"],
      "returns",
    ),
    bookSection(
      "The-Gaussian-White-Noise-Model",
      "GWN-Monte-Carlo-Simulation",
      ["Monte Carlo simulation", "Mô phỏng Monte Carlo"],
      "simulation",
    ),
  ],
  "r-charts": [
    bookSection(
      stats,
      "descriptive-statistics-for-the-distribution-of-returns",
      ["Describe the distribution of returns", "Mô tả phân phối của lợi suất"],
      "hist",
      "comparisons",
      "course-work",
    ),
    bookSection(
      stats,
      "time-plots",
      ["Plot returns over time", "Vẽ lợi suất theo thời gian"],
      "paths",
    ),
    bookSection(
      stats,
      "scatterplots",
      [
        "Scatterplots for paired observations",
        "Biểu đồ phân tán cho các cặp số liệu",
      ],
      "scatter",
    ),
  ],
  "r-series": [
    bookSection(
      series,
      "stationary-stochastic-processes",
      [
        "Stationarity and serial dependence",
        "Tính dừng và sự phụ thuộc giữa các kỳ",
      ],
      "stationarity",
      "serial",
    ),
    bookSection(
      series,
      "autoregressive-moving-average-models",
      [
        "Autoregressive moving-average models",
        "Mô hình tự hồi quy trung bình trượt",
      ],
      "arima",
    ),
    bookSection(
      series,
      "forecasting",
      ["Forecasting time series", "Dự báo chuỗi thời gian"],
      "time-index",
      "arima",
      "course-work",
    ),
  ],
  "r-risk": [
    bookSection(
      stats,
      "outliers",
      [
        "Outliers in financial data",
        "Giá trị bất thường trong dữ liệu tài chính",
      ],
      "filters",
    ),
    bookSection(
      random,
      "value-at-risk-an-introduction",
      ["Introduction to Value at Risk", "Làm quen với ngưỡng tổn thất VaR"],
      "var",
      "controls",
      "course-work",
    ),
    bookSection(
      stats,
      "time-dependence-in-volatility",
      [
        "How volatility changes over time",
        "Độ biến động thay đổi theo thời gian",
      ],
      "realized",
    ),
  ],
  "r-pricing": [
    bookSection(
      single,
      "william-sharpes-si-model",
      ["The single-index model", "Mô hình một chỉ số"],
      "excess",
      "factors",
      "course-work",
    ),
    bookSection(
      single,
      "simple-linear-regression-in-r",
      ["Simple linear regression in R", "Hồi quy tuyến tính đơn bằng R"],
      "alpha",
      "windows",
    ),
  ],
  "r-volatility": [
    bookSection(
      stats,
      "time-dependence-in-volatility",
      ["Volatility over time", "Độ biến động qua các kỳ"],
      "regimes",
      "course-work",
    ),
    bookSection(
      portfolios,
      "portfolio-return-and-risk-characteristics-using-matrix-notation",
      ["Portfolio risk using matrices", "Tính rủi ro danh mục bằng ma trận"],
      "portfolio-var",
    ),
    bookSection(
      "GARCH-Model",
      "forecasting-daily-return-volatility-from-the-garch11-model",
      [
        "Forecast daily volatility with GARCH(1,1)",
        "Dự báo độ biến động ngày bằng GARCH(1,1)",
      ],
      "variance-update",
    ),
  ],
  "r-portfolios": [
    bookSection(
      portfolios,
      "portfolio-return-and-risk-characteristics-using-matrix-notation",
      [
        "Portfolio return and risk using matrices",
        "Tính lợi suất và rủi ro danh mục bằng ma trận",
      ],
      "covariance",
      "course-work",
    ),
    bookSection(
      portfolios,
      "algorithm-for-computing-efficient-frontier",
      ["Compute the efficient frontier", "Tính đường biên hiệu quả"],
      "frontier",
      "regret",
    ),
    bookSection(
      portfolios,
      "computing-the-tangency-portfolio-using-matrix-algebra",
      ["Compute the tangency portfolio", "Tính danh mục tiếp tuyến"],
      "tangency",
    ),
  ],
  "r-derivatives": [],
  "r-indicators": [
    bookSection(
      stats,
      "rolling-descriptive-statistics",
      [
        "Rolling statistics on return data",
        "Tính thống kê trên từng cửa sổ thời gian",
      ],
      "average",
      "bands",
      "course-work",
    ),
    bookSection(
      stats,
      "practical-issues-associated-with-rolling-estimates",
      [
        "Practical issues with rolling estimates",
        "Những điểm cần kiểm tra khi dùng cửa sổ trượt",
      ],
      "signals",
      "bands",
    ),
  ],
  "r-ml": [
    bookSection(
      series,
      "forecasting",
      [
        "Forecast from information available at the time",
        "Dự báo từ dữ liệu có sẵn tại thời điểm dự báo",
      ],
      "targets",
      "validation",
      "course-work",
    ),
    bookSection(
      single,
      "simple-linear-regression-in-r",
      ["Fit a simple regression in R", "Ước lượng hồi quy đơn bằng R"],
      "simple-fit",
    ),
  ],
} satisfies Record<string, readonly Reading[]>;

const supplemental = {
  "r-derivatives": [
    extra(
      "https://openstax.org/books/principles-finance/pages/20-2-commodity-price-risk",
      [
        "Commodity price risk and futures",
        "Rủi ro giá hàng hóa và hợp đồng tương lai",
      ],
      "futures",
    ),
    extra(
      "https://www.optionseducation.org/optionsoverview/options-basics",
      ["Options basics", "Kiến thức cơ bản về quyền chọn"],
      "payoff",
      "valuation",
      "course-work",
    ),
  ],
} satisfies Partial<Record<keyof typeof assigned, readonly Reading[]>>;

const manualTopics: Record<
  keyof typeof assigned,
  Record<string, readonly ManualId[]>
> = {
  "r-basics": {
    objects: ["vectors"],
    import: ["reading-tables", "missing-values"],
    probability: ["probability"],
    "first-plots": ["plots"],
    "course-work": ["functions"],
  },
  "r-structures": {
    containers: ["arrays"],
    "different-types": ["missing-values", "reading-tables"],
    returns: ["vectors"],
    "course-work": ["vectors"],
  },
  "r-charts": {
    hist: ["plots"],
    paths: ["plots"],
    scatter: ["plots"],
    comparisons: ["plots"],
    "course-work": ["plots"],
  },
  "r-series": {
    "time-index": ["missing-values", "plots"],
    serial: ["vectors"],
    "course-work": ["vectors"],
  },
  "r-risk": {
    filters: ["missing-values"],
    var: ["probability"],
    realized: ["vectors"],
    controls: ["probability"],
    "course-work": ["probability"],
  },
  "r-pricing": {
    excess: ["vectors"],
    factors: ["linear-models"],
    alpha: ["linear-models"],
    windows: ["linear-models"],
    "course-work": ["linear-models"],
  },
  "r-volatility": {
    regimes: ["plots"],
    "portfolio-var": ["matrix-products"],
    "variance-update": ["functions"],
    "course-work": ["functions"],
  },
  "r-portfolios": {
    covariance: ["matrix-products"],
    frontier: ["matrix-products"],
    tangency: ["matrix-products"],
    "course-work": ["matrix-products"],
  },
  "r-derivatives": {
    payoff: ["functions"],
    monte: ["probability"],
    "course-work": ["functions"],
  },
  "r-indicators": {
    signals: ["vectors"],
    average: ["vectors"],
    bands: ["plots"],
    "course-work": ["vectors"],
  },
  "r-ml": {
    targets: ["missing-values"],
    "simple-fit": ["linear-models"],
    predictors: ["linear-models"],
    validation: ["linear-models"],
    "course-work": ["linear-models"],
  },
};

function sessionTopic(moduleId: string, sessionId: string) {
  const prefix = `${rFinanceCourseId}-`;
  if (!moduleId.startsWith(prefix)) return;
  const module = moduleId.slice(prefix.length) as keyof typeof assigned;
  if (!Object.hasOwn(assigned, module)) return;
  const sessionPrefix = sessionId.startsWith(`${moduleId}-`)
    ? `${moduleId}-`
    : prefix;
  if (!sessionId.startsWith(sessionPrefix)) return;
  const key = sessionId.slice(sessionPrefix.length);
  const topic =
    key === "brief" || key === `${module}-brief`
      ? "intro"
      : /(?:^|-)(?:decision-memo|r-code|r-trace)$/.test(key) ||
          key.startsWith(`uel-finance-r-${module}-`)
        ? "course-work"
        : key.replace(/-(?:concept|worked|practice)$/, "");
  return { module, topic };
}

export function rFinanceSupportForSession(moduleId: string, sessionId: string) {
  const place = sessionTopic(moduleId, sessionId);
  if (!place) return { main: [], other: [], excerpts: [] };
  const { module, topic } = place;
  const matches = (item: Reading) =>
    topic === "intro" || item.topics.includes(topic);
  const other: Partial<Record<keyof typeof assigned, readonly Reading[]>> =
    supplemental;
  const ids =
    topic === "intro"
      ? Object.values(manualTopics[module]).flat()
      : (manualTopics[module][topic] ?? []);
  return {
    main: assigned[module].filter(matches),
    other: (other[module] ?? []).filter(matches),
    excerpts: rFinanceManualReadings.filter(({ id }) => ids.includes(id)),
  };
}
