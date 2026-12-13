import {
  p,
  panel,
  value,
  node,
  type ReadingFigure,
} from "../../lesson-figures/model";

const target = (section: string, suffix: string) => ({
  id: "data-mining-" + section + "-" + suffix,
});
const pct = (s: string) => p(s + " (%)", s + " (%)");
const cat = (labels: string[]) =>
  labels.map((label, i) => [i + 1, value(label)] as const);
const bars = (nums: number[]) =>
  nums.map((y, i) => [i + 0.73, i + 1.27, 0, y, i] as const);
export const continuityFigures: Record<string, ReadingFigure> = {
  "mining-continuity-grain": {
    kind: "flow",
    inline: true,
    target: target("workflow", "textbook-chapter-practice-v1"),
    title: p(
      "From order lines to an order-level rate",
      "Từ dòng hàng đến tỷ lệ theo đơn",
    ),
    caption: p(
      "Follow B01 from two lines to one eligible order. The two line values are additive; the repeated final status is not.",
      "Theo dõi B01 từ hai dòng hàng đến một đơn đủ điều kiện. Hai giá trị dòng cộng được; trạng thái cuối bị lặp thì không.",
    ),
    steps: [
      node(
        p("Raw export", "Bản xuất gốc"),
        p(
          "B01 has two item lines: 30 and 70 thousand VND. Both repeat the same returned status.",
          "B01 có hai dòng: 30 và 70 nghìn đồng. Cả hai lặp cùng trạng thái đã trả.",
        ),
      ),
      node(
        p("One row per order", "Một dòng mỗi đơn"),
        p(
          "B01 has value 100 and one verified returned label.",
          "B01 có giá trị 100 và một nhãn trả hàng đã xác minh.",
        ),
      ),
      node(
        p("Aggregate the decision cohort", "Tổng hợp nhóm đơn xét"),
        p(
          "Count B01 once in both numerator and denominator of the eligible order return rate.",
          "Đếm B01 một lần trong cả tử số và mẫu số của tỷ lệ trả hàng theo đơn đủ điều kiện.",
        ),
      ),
    ],
  },
  "mining-continuity-aligned-channels": {
    kind: "plots",
    inline: true,
    target: target("visualization", "textbook-chapter-practice-v1"),
    title: p(
      "The highest volume and highest observed rate are in different channels",
      "Kênh có nhiều ca nhất không phải kênh có tỷ lệ cao nhất",
    ),
    caption: p(
      "Read the panels side by side. Web has the most returns to handle, while the partner's higher rate is based on only 20 deliveries. This is simulated data, not a channel-effect estimate.",
      "Đối chiếu hai hình. Web có nhiều ca trả cần xử lý nhất, còn mức cao hơn của đối tác chỉ tính trên 20 lượt giao. Dữ liệu mô phỏng, không phải ước lượng tác động của kênh.",
    ),
    panels: [
      panel(
        [p("Channel", "Kênh"), p("Returned orders", "Số đơn bị trả")],
        { rects: bars([12, 9, 4]) },
        {
          xDomain: [0.5, 3.5],
          yDomain: [0, 14],
          xTicks: [
            [1, value("Web")],
            [2, value("App")],
            [3, p("Partner", "Đối tác")],
          ],
        },
        p("Workload", "Tải xử lý"),
      ),
      panel(
        [
          p("Channel", "Kênh"),
          p("Returned per 100 deliveries", "Số ca trên 100 lượt giao"),
        ],
        { rects: bars([6, 15, 20]) },
        {
          xDomain: [0.5, 3.5],
          yDomain: [0, 25],
          xTicks: [
            [1, value("Web")],
            [2, value("App")],
            [3, p("Partner", "Đối tác")],
          ],
        },
        p("Observed return rate", "Tỷ lệ trả quan sát"),
      ),
    ],
  },
  "mining-continuity-alert": {
    kind: "matrix",
    inline: true,
    target: target("evaluation", "textbook-chapter-practice-v1"),
    title: p(
      "A busy-day alert: read the row and column denominators",
      "Cảnh báo ngày đông: đọc mẫu số theo hàng và cột",
    ),
    caption: p(
      "This uses 365 observed Capital Bikeshare days in 2012. The coincidence that both margins are 179 does not make precision and recall interchangeable.",
      "Dùng 365 ngày quan sát của Capital Bikeshare năm 2012. Hai tổng biên tình cờ đều bằng 179 không làm precision và recall thay thế cho nhau.",
    ),
    corner: p("Yesterday rule", "Quy tắc dựa vào hôm trước"),
    columns: [
      p("Actually busy", "Thực tế đông"),
      p("Not busy", "Không đông"),
      p("Total", "Tổng"),
    ],
    rows: [
      {
        label: p("Alert", "Có cảnh báo"),
        cells: [value("141"), value("38"), value("179")],
      },
      {
        label: p("No alert", "Không cảnh báo"),
        cells: [value("38"), value("148"), value("186")],
      },
      {
        label: p("Total", "Tổng"),
        cells: [value("179"), value("186"), value("365")],
        tone: "result",
      },
    ],
  },
  "mining-continuity-policy-coverage": {
    kind: "plots",
    inline: true,
    target: target("evaluation", "comparison-concept"),
    title: p(
      "One ranking for common records, a different ranking for the operating policy",
      "Một thứ hạng trên mẫu chung, thứ hạng khác cho quy tắc vận hành",
    ),
    caption: p(
      "Simulated example. Do not include previously omitted records only for one model. Compare the complete policies on the same population and identify the fallback's contribution.",
      "Ví dụ mô phỏng. Không chỉ đưa hồ sơ bị bỏ sót trở lại cho một mô hình. So hai quy tắc đầy đủ trên cùng tập và tách đóng góp của phương án dự phòng.",
    ),
    panels: [
      panel(
        [p("Policy", "Quy tắc"), p("MAE (minutes)", "MAE (phút)")],
        { rects: bars([4, 5]) },
        { xDomain: [0.5, 2.5], yDomain: [0, 10], xTicks: cat(["A", "B"]) },
        p("Five common records", "Năm hồ sơ chung"),
      ),
      panel(
        [p("Policy", "Quy tắc"), p("MAE (minutes)", "MAE (phút)")],
        { rects: bars([8, 6]) },
        { xDomain: [0.5, 2.5], yDomain: [0, 10], xTicks: cat(["A", "B"]) },
        p(
          "All eligible records; A uses a separate fallback",
          "Toàn bộ hồ sơ; A dùng dự phòng riêng",
        ),
      ),
    ],
  },
  "mining-continuity-page-keys": {
    kind: "matrix",
    inline: true,
    target: target("web", "textbook-chapter-practice-v1"),
    title: p(
      "Count coverage by key, not by the first page length",
      "Đếm độ bao phủ bằng khóa, không bằng số dòng trang đầu",
    ),
    caption: p(
      "Pagination is simulated; the values come from the archived World Bank Vietnam snapshot. A first-page subset has 2 of the 5 requested keys and does not establish the trend over the full interval.",
      "Phân trang mô phỏng; số liệu lấy từ bản lưu World Bank về Việt Nam. Trang đầu chỉ có 2 trên 5 khóa yêu cầu và không đủ để kết luận xu hướng toàn kỳ.",
    ),
    corner: p("Year", "Năm"),
    columns: [
      p("First page", "Trang đầu"),
      p("Full snapshot: urban share", "Bản đủ: tỷ trọng thành thị"),
    ],
    rows: [
      ...[
        ["2024", "38.49", "38,49"],
        ["2023", "38.13", "38,13"],
        ["2022", "37.55", "37,55"],
        ["2021", "36.65", "36,65"],
        ["2020", "35.57", "35,57"],
      ].map(([year, en, vi], i) => ({
        label: value(year!),
        cells: [
          i < 2 ? p("Present", "Có") : p("Not on page", "Không có trong trang"),
          p(en + "%", vi + "%"),
        ],
      })),
    ],
  },
  "mining-continuity-web-coverage": {
    kind: "plots",
    inline: true,
    target: target("web", "coverage-practice"),
    title: p(
      "Partial recovery narrows the feasible App rate",
      "Khôi phục một phần làm hẹp khoảng tỷ lệ App",
    ),
    caption: p(
      "The orange portion is an interval of possible rates, not a confidence interval. The dashed 50% line is Web's known rate. The recovered App records narrow the bounds but do not settle the ranking.",
      "Đoạn màu cam là khoảng tỷ lệ có thể xảy ra, không phải khoảng tin cậy. Đường nét đứt 50% là tỷ lệ Web đã biết. Khôi phục dữ liệu App làm hẹp khoảng nhưng chưa xác định được thứ hạng.",
    ),
    panels: [
      panel(
        [
          p("Completion rate (%)", "Tỷ lệ hoàn tất (%)"),
          p("App coverage stage", "Giai đoạn có dữ liệu App"),
        ],
        {
          lines: [
            {
              points: [
                [100 / 6, 1],
                [500 / 6, 1],
              ],
              tone: 1,
            },
            {
              points: [
                [200 / 6, 2],
                [400 / 6, 2],
              ],
              tone: 1,
            },
            {
              points: [
                [50, 0.6],
                [50, 2.4],
              ],
              tone: 0,
              dashed: true,
            },
          ],
          points: [
            { at: [100 / 6, 1], tone: 1 },
            { at: [500 / 6, 1], tone: 1 },
            { at: [200 / 6, 2], tone: 1 },
            { at: [400 / 6, 2], tone: 1 },
          ],
        },
        {
          xDomain: [0, 100],
          yDomain: [0.5, 2.5],
          yTicks: [
            [1, p("Before", "Trước")],
            [2, p("After", "Sau")],
          ],
        },
        undefined,
        "interval",
      ),
    ],
  },
  "mining-continuity-text": {
    kind: "plots",
    inline: true,
    target: target("text", "textbook-chapter-practice-v1"),
    title: p(
      "Aggregate accuracy hides a mixed-language failure",
      "Accuracy chung che mức giảm ở nhóm pha ngôn ngữ",
    ),
    caption: p(
      "Same simulated tickets in both policies. Compare within each group before reading Overall. The 60% floor is applied to each language group, not the pooled score.",
      "Hai quy tắc dùng cùng phiếu mô phỏng. So trong từng nhóm trước khi đọc cột Chung. Mức sàn 60% áp cho từng nhóm ngôn ngữ, không áp cho số gộp.",
    ),
    panels: [
      panel(
        [p("Evaluation cohort", "Nhóm kiểm định"), pct("Accuracy")],
        {
          rects: [
            [0.65, 0.98, 0, 86, 0],
            [1.02, 1.35, 0, 91, 1],
            [1.65, 1.98, 0, 75, 0],
            [2.02, 2.35, 0, 55, 1],
            [2.65, 2.98, 0, 10100 / 120, 0],
            [3.02, 3.35, 0, 85, 1],
          ],
          lines: [
            {
              points: [
                [0.52, 60],
                [3.48, 60],
              ],
              tone: 2,
              dashed: true,
            },
          ],
        },
        {
          xDomain: [0.5, 3.5],
          yDomain: [0, 100],
          xTicks: [
            [1, p("Vietnamese", "Tiếng Việt")],
            [2, p("Mixed", "Pha ngôn ngữ")],
            [3, p("Overall", "Chung")],
          ],
          legend: [
            p("Baseline", "Mốc"),
            p("Candidate", "Phương án mới"),
            p("60% floor", "Mức sàn 60%"),
          ],
        },
      ),
    ],
  },
  "mining-continuity-token-check": {
    kind: "matrix",
    inline: true,
    target: target("text", "tokens-concept"),
    title: p(
      "Compare which distinctions survive preprocessing",
      "So khác biệt nào còn sau tiền xử lý",
    ),
    caption: p(
      "The middle column is a transparent whitespace baseline. The last column shows overlapping adjacent pairs, not a claim that every pair is a Vietnamese word.",
      "Cột giữa là cách tách theo dấu cách để dễ kiểm tra. Cột cuối là các cặp liền nhau có thể chồng lấn, không khẳng định mỗi cặp là một từ tiếng Việt.",
    ),
    corner: p("Message", "Tin nhắn"),
    columns: [
      p("Whitespace tokens", "Đơn vị theo dấu cách"),
      p("Adjacent pairs", "Cặp liền nhau"),
    ],
    rows: [
      {
        label: value("chưa nhận tiền"),
        cells: [value("chưa / nhận / tiền"), value("chưa nhận; nhận tiền")],
      },
      {
        label: value("đã nhận tiền"),
        cells: [value("đã / nhận / tiền"), value("đã nhận; nhận tiền")],
      },
    ],
  },
};
