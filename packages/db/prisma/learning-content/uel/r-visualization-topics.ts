import type { Text } from "./types";

type Topic = {
  definition: Text;
  method: Text;
  reference: readonly [
    slug: string,
    recipe: string,
    label: Text,
    guide: string,
  ];
};

export const vizTopics = {
  hist: {
    definition: [
      "A histogram groups numeric observations into adjacent intervals, called bins. The horizontal axis shows daily portfolio return in percent; the vertical axis here counts observed days. A tail is the low-frequency region at an extreme of the distribution. A left-tail threshold such as −1% is a policy choice, not an estimate of how often the portfolio will lose money in the future.",
      "Histogram gom các quan sát định lượng vào những khoảng liền kề. Trục ngang là lợi suất danh mục mỗi ngày theo phần trăm; trục đứng ở đây đếm số ngày quan sát. Đuôi phân phối là vùng cực trị có tần suất thấp. Ngưỡng đuôi trái như −1% là quy ước quản trị, không phải dự báo tần suất thua lỗ tương lai.",
    ],
    method: [
      "1. Filter with `is.finite()` and separately count missing rows. Do not round returns before assigning them to bins.\n2. Set explicit breakpoints that cover the data. With `right = FALSE`, a bin such as [−2, −1) includes −2 and excludes −1; with the default `include.lowest = TRUE`, the final bin includes the rightmost endpoint.\n3. Equal-width bins can use count heights. For comparisons with different sample sizes, use common breaks and compare proportions or densities; for unequal widths, areas rather than heights must represent proportions. Compute an exact threshold count from the raw returns.",
      "1. Lọc bằng `is.finite()` và đếm riêng dòng thiếu. Không làm tròn lợi suất trước khi xếp khoảng.\n2. Đặt điểm cắt phủ hết dữ liệu. Với `right = FALSE`, khoảng [−2, −1) nhận −2 nhưng không nhận −1; mặc định `include.lowest = TRUE` cũng nhận mút phải của khoảng cuối.\n3. Khoảng có cùng độ rộng có thể dùng chiều cao theo số đếm. Khi so mẫu lớn nhỏ khác nhau, dùng cùng điểm cắt và so tỷ trọng hoặc mật độ; nếu độ rộng khác nhau, diện tích chứ không phải chiều cao phải biểu thị tỷ trọng. Đếm số ngày chạm ngưỡng trực tiếp trên dữ liệu gốc.",
    ],
    reference: [
      "histogram",
      "2.4",
      ["Creating a Histogram", "Tạo histogram"],
      "https://rc2e.com/graphics#recipe-id182",
    ],
  },
  paths: {
    definition: [
      "A time plot puts dates in order; a line connects adjacent observed values. Rebasing converts different price levels to a common starting index. For a price P on date t and its own observed baseline price P₀ on the shared date, the index is 100 × P/P₀. An index of 105 means a 5% gain since that date; a difference of 3 between two indices is a 3 percentage-point (pp) return lead, not necessarily a 3% difference in their current values.",
      "Đồ thị thời gian sắp ngày theo thứ tự; đường nối các giá trị quan sát liền nhau. Quy về gốc chung đưa các mức giá khác nhau về chỉ số ban đầu bằng nhau. Với giá P tại ngày t và giá gốc P₀ của chính tài sản tại ngày gốc chung, chỉ số là 100 × P/P₀. Chỉ số 105 nghĩa là tăng 5% từ ngày gốc. Hai chỉ số chênh 3 nghĩa là lợi suất chênh 3 điểm phần trăm, không nhất thiết giá trị hiện tại chênh 3%.",
    ],
    method: [
      "1. Parse the date, reject duplicates, then sort chronologically. A row position is not a trading date.\n2. Use a baseline date with a finite positive price for both series; divide each column by its own price on that same date. Label the baseline on the chart.\n3. Retain missing rows as `NA` so R leaves a line break. A missing date needs a row on the expected trading calendar; removing the row would join across the gap. Use both line styles and point symbols to identify the series.",
      "1. Đọc kiểu ngày, kiểm tra ngày trùng rồi xếp thời gian. Vị trí dòng không phải ngày giao dịch.\n2. Chọn ngày gốc có giá hữu hạn và dương ở cả hai chuỗi; chia từng cột cho giá của chính nó tại cùng ngày đó. Ghi ngày gốc trên biểu đồ.\n3. Giữ dòng thiếu là `NA` để R ngắt đường. Nếu ngày vắng hẳn, thêm dòng theo lịch giao dịch dự kiến; bỏ dòng sẽ nối qua khoảng thiếu. Phân biệt chuỗi bằng cả kiểu đường và ký hiệu điểm.",
    ],
    reference: [
      "line",
      "2.2",
      ["Creating a Line Graph", "Tạo đồ thị đường"],
      "https://clauswilke.com/dataviz/time-series.html#multiple-time-series-and-doseresponse-curves",
    ],
  },
  scatter: {
    definition: [
      "A scatter plot places one paired observation at each (x, y) coordinate. Here x is benchmark return and y is portfolio return for the same trading date. Pearson correlation measures linear association on a scale from −1 to 1 and has no unit. A fitted slope measures the expected change in y along the fitted line per one-unit increase in x; here the units are portfolio percentage points per benchmark percentage point.",
      "Biểu đồ phân tán đặt mỗi cặp quan sát tại một tọa độ (x, y). Ở đây x là lợi suất chuẩn so sánh, y là lợi suất danh mục cùng ngày. Tương quan Pearson đo mức liên hệ tuyến tính từ −1 đến 1 và không có đơn vị. Hệ số góc cho biết y thay đổi bao nhiêu trên đường ước lượng khi x tăng một đơn vị; ở đây là điểm phần trăm của danh mục trên một điểm phần trăm của chuẩn.",
    ],
    method: [
      "1. Join by date when inputs come from separate files; verify unique keys. If one return is missing, omit the entire pair from both statistics. Never filter each column independently.\n2. Use `plot(x, y)` and inspect quadrants, clustering and unusual points before fitting `lm(y ~ x)`. `cor(x, y)` measures association; the slope depends on the relative spread and units of the two series.\n3. Label an influential date and report the full result alongside any sensitivity check. A fitted association does not establish causality, stable market exposure or predictive accuracy.",
      "1. Nếu đến từ hai tệp, nối theo ngày và kiểm tra khóa duy nhất. Nếu thiếu một lợi suất, loại cả cặp khỏi cả hai thống kê. Không lọc hai cột riêng rẽ.\n2. Dùng `plot(x, y)` và đọc góc phần tư, cụm và điểm lạ trước khi ước lượng `lm(y ~ x)`. `cor(x, y)` đo liên hệ; hệ số góc phụ thuộc độ phân tán tương đối và đơn vị hai chuỗi.\n3. Ghi nhãn ngày có ảnh hưởng và giữ kết quả đầy đủ bên cạnh kiểm tra độ nhạy. Liên hệ ước lượng không chứng minh nhân quả, độ nhạy thị trường ổn định hay khả năng dự báo.",
    ],
    reference: [
      "scatter",
      "2.1",
      ["Creating a Scatter Plot", "Tạo biểu đồ phân tán"],
      "https://rc2e.com/graphics#recipe-id171",
    ],
  },
  comparisons: {
    definition: [
      "A grouped bar chart compares measurements across categories on a common scale. Here each group contains two desks in the same month. Count is workload; rate is the share of eligible observations. A breach-day rate is 100 × breach days ÷ monitored days; a desk with fewer breaches can still have a larger rate when its denominator is smaller.",
      "Biểu đồ cột ghép so số đo giữa các nhóm phân loại trên cùng thang đo. Mỗi cụm gồm hai bộ phận trong cùng tháng. Số đếm phản ánh khối lượng; tỷ lệ phản ánh phần trong số quan sát đủ điều kiện. Tỷ lệ ngày vượt hạn mức là 100 × số ngày vượt ÷ số ngày theo dõi; nhóm ít ngày vượt hơn vẫn có thể có tỷ lệ lớn hơn nếu mẫu số nhỏ hơn.",
    ],
    method: [
      "1. Validate one row per desk and month, a positive denominator, and a count between zero and the denominator. Missing data are not zero.\n2. Compute rates before reshaping. `xtabs(rate ~ desk + window)` puts desks on rows and months on columns; `barplot(..., beside = TRUE)` draws columns within a group side by side. Use a zero baseline so bar length honestly represents magnitude.\n3. Keep order, units and scale stable. Label counts over denominators and identify series by position as well as color. When combining windows, sum counts and denominators before dividing.",
      "1. Kiểm tra mỗi bộ phận–tháng chỉ có một dòng, mẫu số dương và số đếm từ 0 đến mẫu số. Dữ liệu thiếu không phải 0.\n2. Tính tỷ lệ trước khi bố trí lại bảng. `xtabs(rate ~ desk + window)` đưa bộ phận vào dòng và tháng vào cột; `barplot(..., beside = TRUE)` vẽ các cột kề nhau trong cụm. Trục bắt đầu từ 0 để chiều dài cột phản ánh đúng độ lớn.\n3. Giữ thứ tự, đơn vị và thang đo ổn định. Ghi số đếm trên mẫu số và dùng vị trí cùng với màu để nhận diện chuỗi. Khi gộp các kỳ, cộng tử số và mẫu số rồi mới chia.",
    ],
    reference: [
      "bar",
      "2.3",
      ["Creating a Bar Graph", "Tạo biểu đồ cột"],
      "https://rc2e.com/graphics#recipe-id175",
    ],
  },
} satisfies Record<string, Topic>;

export type VizTopic = keyof typeof vizTopics;

export function vizReading(topic: VizTopic) {
  const [slug, recipe, label] = vizTopics[topic].reference;
  return {
    recipe,
    label,
    href: `/course-materials/further-reading/r-graphics-${slug}.pdf`,
    source: `https://r-graphics.org/RECIPE-QUICK-${slug.toUpperCase()}.html`,
  };
}

export const vizReadingTopics = Object.keys(vizTopics) as VizTopic[];

export function vizRecipe(topic: VizTopic, lang: 0 | 1) {
  const { recipe, label, href, source } = vizReading(topic);
  return `- Winston Chang, *R Graphics Cookbook*, 2nd ed., §${recipe} (${label[lang]}). [${lang ? "Tải trích đoạn PDF (tiếng Anh)" : "Download the PDF excerpt (English)"}](${href}). [Source](${source})`;
}

export function vizReferences(topic: VizTopic, lang: 0 | 1) {
  const guide = vizTopics[topic].reference[3];
  const recipe = {
    hist: "10.19",
    scatter: "10.1",
    comparisons: "10.10",
    paths: "13.2",
  }[topic];
  return `## ${lang ? "Đọc thêm" : "Further reading"}

${vizRecipe(topic, lang)}
- ${topic === "paths" ? "Claus O. Wilke, *Fundamentals of Data Visualization*" : "J. D. Long & Paul Teetor, *R Cookbook*, 2nd ed."}, §${recipe}. [Source](${guide}) ${lang ? "(tiếng Anh)." : "(English)."}

${lang ? "Đoạn mã trong bài dùng R cơ bản. Có thể thử các ví dụ ggplot2 trong sách trên máy sau khi cài gói; không cần ggplot2 để học hay làm bài kiểm tra này." : "The lesson scripts use base R. To try the books’ ggplot2 alternatives locally, install that package first; it is not required for the lesson or check."}`;
}
