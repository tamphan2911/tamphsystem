import type { Bilingual } from "../../../../apps/web/sites/learn/lib/economicsModels";

export const readingVariationLabels: Readonly<Record<string, Bilingual>> = {
  welcome: ["Orders with missing customer IDs", "Đơn hàng thiếu mã khách hàng"],
  "uel-finance-python-python": [
    "Fee rates and net proceeds",
    "Tỷ lệ phí và số tiền ròng",
  ],
  "uel-mining-evaluation": [
    "What drives the total error cost",
    "Các yếu tố quyết định tổng chi phí sai sót",
  ],
  "ledger-signed-balances": [
    "Larger payments and temporary overdrafts",
    "Khoản chi lớn hơn và thấu chi tạm thời",
  ],
  "ledger-integer-money": [
    "Fee waivers and cent formatting",
    "Miễn phí và định dạng số cent",
  ],
  "ledger-overdraft-boundary": [
    "When a withdrawal leaves exactly zero",
    "Khi khoản rút đưa số dư về đúng 0",
  ],
  "ledger-interest-function": [
    "Simple interest over a longer term",
    "Lãi đơn khi kéo dài kỳ hạn",
  ],
  "ledger-reference-format": [
    "When a branch code exceeds its minimum width",
    "Khi mã chi nhánh dài hơn độ dài tối thiểu",
  ],
  "ledger-quote-label": [
    "How spreads and discounts affect a quote",
    "Ảnh hưởng của biên độ và chiết giảm đến báo giá",
  ],
  "ledger-minimum-cash": [
    "How payment order affects minimum cash",
    "Ảnh hưởng của thứ tự giao dịch đến tiền thấp nhất",
  ],
  "ledger-csv-reconcile": [
    "When a zero gap can hide errors",
    "Khi chênh lệch bằng 0 vẫn có thể che lỗi",
  ],
  "ledger-gui-validation": [
    "When a withdrawal exceeds the limit",
    "Khi yêu cầu rút vượt hạn mức",
  ],
  "financial-software-python-python-environment-concept": [
    "Hidden state and mismatched environments",
    "Trạng thái ẩn và môi trường không khớp",
  ],
  "financial-software-python-python-money-types-concept": [
    "Unit conversions and rounding rules",
    "Quy đổi đơn vị và quy tắc làm tròn",
  ],
  "financial-software-python-python-operators-concept": [
    "Equality, zero, and missing amounts",
    "Đúng ngưỡng, bằng 0 và thiếu số tiền",
  ],
  "financial-software-python-python-loops-concept": [
    "Handling repeated transaction IDs",
    "Xử lý mã giao dịch bị lặp",
  ],
  "financial-software-python-numpy-axes-concept": [
    "Applying offsets to rows versus columns",
    "Áp dụng độ lệch theo hàng và theo cột",
  ],
  "financial-software-python-pandas-load-join-concept": [
    "When lookup keys are missing or repeated",
    "Khi khóa tra cứu bị thiếu hoặc lặp",
  ],
  "data-mining-evaluation-matrix-concept": [
    "How the threshold affects precision and recall",
    "Ảnh hưởng của ngưỡng đến độ chính xác và độ bao phủ dương",
  ],
  "data-mining-visualization-distribution-concept": [
    "Why bin widths matter",
    "Vì sao độ rộng khoảng quan trọng",
  ],
  "financial-software-r-r-portfolios-covariance-concept": [
    "Covariance under stress",
    "Hiệp phương sai trong kịch bản căng thẳng",
  ],
  "financial-software-r-r-ml-simple-fit-concept": [
    "Residual cancellation and extrapolation",
    "Sự triệt tiêu phần dư và ngoại suy",
  ],
  "financial-software-r-r-volatility-variance-update-concept": [
    "Shock size and variance forecasts",
    "Mức độ cú sốc và dự báo phương sai",
  ],
  "financial-software-r-r-risk-var-concept": [
    "Losses beyond the risk threshold",
    "Các khoản lỗ vượt ngưỡng rủi ro",
  ],
  "machine-learning-linear-gradient-concept": [
    "Overshooting with a large learning rate",
    "Vượt quá điểm tốt khi tốc độ học lớn",
  ],
  "research-methods-finance-banking-analysis-crosstab": [
    "When the groups are not comparable",
    "Khi các nhóm không tương đương",
  ],
  "research-methods-finance-banking-writing-results": [
    "When the comparison sample changes",
    "Khi thành phần mẫu so sánh thay đổi",
  ],
  "research-methods-finance-banking-analysis-summarize": [
    "How an extreme value affects the mean",
    "Ảnh hưởng của giá trị cực trị đến trung bình",
  ],
  "macroeconomics-1-measurement-prices": [
    "When nominal output rises but production does not",
    "Khi sản lượng danh nghĩa tăng nhưng sản xuất không tăng",
  ],
  "basic-data-analysis-clustering-distance-scales-concept": [
    "How rescaling affects distance",
    "Ảnh hưởng của việc đổi thang đến khoảng cách",
  ],
};

export const multiplierSetup: Bilingual = [
  "Planned spending and equilibrium",
  "Chi tiêu dự kiến và cân bằng",
];

export const multiplierComparison: Bilingual = [
  "Higher saving, a smaller multiplier",
  "Tiết kiệm nhiều hơn, số nhân nhỏ hơn",
];
