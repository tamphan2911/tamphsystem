const cell =
  "(?:[+−-]?(?:\\d+(?:[.,]\\d+)?|[.,]\\d+)(?:[eE][+-]?\\d+)?%?|\\d{4}-\\d{2}-\\d{2}|NA|NaN|Inf|TRUE|FALSE)";
const row = new RegExp(`^${cell}(?:[ \\t]+${cell})+$`);
const separatedRow = new RegExp(`^${cell}(?:[ \\t]*(?:/|;)[ \\t]*${cell})+$`);

export function isSeparatedResultChoice(option: string) {
  return separatedRow.test(option.trim());
}

export function formatResultChoice(option: string, prompt = "") {
  const value = option.trim();
  if (!row.test(value)) return option;
  const values = value.split(/[ \t]+/);
  if (!values.some((item) => /\d/.test(item))) return option;
  const label = /“([^”]+)”/.exec(prompt)?.[1] ?? "";
  const groups = label
    .split(";")
    .map((group) => group.trim().split(/\s+\/\s+/).length);
  if (groups.length < 2 || groups.reduce((a, b) => a + b, 0) !== values.length)
    return values.join(" / ");
  let start = 0;
  return groups
    .map((size) => {
      const group = values.slice(start, start + size).join(" / ");
      start += size;
      return group;
    })
    .join("; ");
}

const resultLabelsVi: Record<string, string> = {
  "Sessions / flags / corrected":
    "Số phiên / số phiên bị đánh dấu / số phiên đã sửa",
  "Observations / quantile rank": "Số quan sát / thứ hạng phân vị",
  "Historical / normal / maximum loss (%)":
    "VaR thực nghiệm / VaR theo phân phối chuẩn / lỗ lớn nhất (%)",
  "Daily realized volatility / close-to-close SD (pp)":
    "Độ biến động thực hiện / độ lệch chuẩn lợi suất đóng cửa (điểm phần trăm)",
  "Fixed / rolling exceptions":
    "Số lần vượt ngưỡng cố định / số lần vượt ngưỡng cuốn chiếu",
  "Test days / nominal exceptions":
    "Số ngày kiểm tra / số lần vượt ngưỡng theo lý thuyết",
  "First fund / market excess (%)":
    "Lợi suất vượt mức của quỹ / của thị trường ở kỳ đầu (%)",
  "One-factor beta; market / size / value slopes":
    "Beta một nhân tố; hệ số thị trường / quy mô / giá trị",
  "Lower / upper interval (pp)": "Cận dưới / cận trên (điểm phần trăm)",
  "Alpha / SE (pp)": "Alpha / sai số chuẩn (điểm phần trăm)",
  "Matched months": "Số tháng có dữ liệu khớp",
  "First / last window ends": "Mốc cuối cửa sổ đầu / mốc cuối cửa sổ cuối",
  "Training low / high counts":
    "Số quan sát rủi ro thấp / cao trong mẫu huấn luyện",
  "Long-run / prior / next variance": "Phương sai dài hạn / kỳ trước / kỳ tới",
  "Direct / covariance portfolio SD (pp)":
    "Độ lệch chuẩn danh mục tính trực tiếp / từ hiệp phương sai (điểm phần trăm)",
  "Portfolio VaR / weighted marginal VaR (%)":
    "VaR danh mục / tổng VaR từng tài sản theo trọng số (%)",
  "A-B correlation": "Tương quan giữa A và B",
  "GMM intercept / slope; OLS slope":
    "Hệ số chặn GMM / hệ số góc GMM; hệ số góc OLS",
  "Weights A / B / C": "Trọng số A / B / C",
  "Grid weights A / B / C": "Trọng số A / B / C trên lưới",
  "Grid mean / SD / Sharpe":
    "Lợi suất trung bình / độ lệch chuẩn / Sharpe trên lưới",
  "Matrix / direct / diagonal-only variance":
    "Phương sai từ ma trận / tính trực tiếp / chỉ dùng đường chéo",
  "Feasible weights / target-eligible weights":
    "Số bộ trọng số khả thi / số bộ đạt mục tiêu lợi suất",
  "Scenario best payoffs (pp)":
    "Kết quả tốt nhất theo thứ tự các kịch bản (điểm phần trăm)",
  "Strike / expiry underlying price":
    "Giá thực hiện / giá tài sản cơ sở khi đáo hạn",
  "Futures mark-to-market / physical / net cash":
    "Lãi lỗ hợp đồng tương lai / lãi lỗ vị thế cơ sở / dòng tiền ròng",
  "Position payoff / initial premium paid / nominal profit":
    "Dòng tiền khi đáo hạn / phí quyền chọn trả ban đầu / lãi danh nghĩa",
  "Call / put per unit": "Giá quyền mua / quyền bán trên mỗi đơn vị",
  "Delta / gamma / vega per volatility point":
    "Delta / gamma / vega theo mỗi điểm phần trăm biến động",
  "MC price / closed form / SE":
    "Giá Monte Carlo / giá theo công thức / sai số chuẩn",
  "Strategy / always-long net cumulative (%)":
    "Lợi suất ròng lũy kế của chiến lược / của chuẩn luôn mua (%)",
  "First signal / first target": "Ngày tín hiệu đầu / ngày đích đầu",
  "Scored sessions / positions taken":
    "Số phiên được đánh giá / số phiên có vị thế",
  "Close / SMA / EMA":
    "Giá đóng cửa / trung bình trượt đơn / trung bình trượt hàm mũ",
  "Mean gain / mean loss magnitude":
    "Mức tăng trung bình / độ lớn mức giảm trung bình",
  "Selected signal date": "Ngày tín hiệu được chọn",
  "Signal date": "Ngày tín hiệu",
  "Target count / upper / lower breaches":
    "Số phiên đích / số lần vượt cận trên / số lần vượt cận dưới",
  "Origin / target date": "Ngày lập dự báo / ngày đích",
  "Training RMSE; test model / naive RMSE":
    "RMSE huấn luyện; RMSE kiểm tra của mô hình / của chuẩn ngây thơ",
  "Intercept / slope": "Hệ số chặn / hệ số góc",
  "All / matched targets": "Số ngày đích toàn bộ / khớp mẫu",
  "validation count / complete":
    "Số quan sát xác thực / số quan sát đủ dữ liệu",
};

export function localizeResultPrompt(prompt: string) {
  return prompt.replace(
    /^Sau khi dùng thiết lập vận dụng, R in gì cho “([^”]+)”\?$/,
    (original, label: string) =>
      resultLabelsVi[label]
        ? `Sau khi áp dụng thiết lập bài vận dụng, kết quả theo thứ tự “${resultLabelsVi[label]}” là gì? (Dòng R: ${label})`
        : original,
  );
}
