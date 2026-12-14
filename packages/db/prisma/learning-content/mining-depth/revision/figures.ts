import {
  node,
  p,
  panel,
  value,
  type ReadingFigure,
} from "../../lesson-figures/model";

const target = (key: string) => ({ id: "data-mining-" + key + "-worked" });
export const revisionFigures: Record<string, ReadingFigure> = {
  "mining-revision-feature-search": {
    kind: "matrix",
    inline: true,
    target: { id: "data-mining-features-wrappers-concept" },
    title: p(
      "What each selection method uses to make a decision",
      "Mỗi cách chọn biến dựa vào bằng chứng nào?",
    ),
    caption: p(
      "Read across a row to see when a choice is made and where it must be validated. A filter may use labels, but it does not refit the final model for every subset.",
      "Đọc ngang mỗi hàng để thấy biến được chọn ở bước nào và cần kiểm tra ở đâu. Bộ lọc có thể dùng nhãn nhưng không huấn luyện lại mô hình cuối cho từng tập biến.",
    ),
    corner: p("Method", "Cách chọn"),
    columns: [
      p("Basis", "Căn cứ"),
      p("What can go wrong", "Rủi ro cần kiểm tra"),
    ],
    rows: [
      {
        label: p("Filter", "Sàng lọc"),
        cells: [
          p(
            "Statistics of the inputs or their association with the outcome",
            "Thống kê đầu vào hoặc liên hệ giữa từng đầu vào và kết quả",
          ),
          p("Misses useful interactions", "Có thể bỏ sót tương tác hữu ích"),
        ],
      },
      {
        label: p("Wrapper", "Bao ngoài"),
        cells: [
          p(
            "Validation results of models trained with different subsets",
            "Kết quả xác thực của mô hình huấn luyện với các tập biến khác nhau",
          ),
          p(
            "Repeatedly selecting against one validation set can overfit",
            "Chọn nhiều lần trên cùng tập xác thực dễ khớp quá mức",
          ),
        ],
      },
      {
        label: p("Embedded", "Tích hợp"),
        cells: [
          p(
            "Selection is part of fitting, such as zero coefficients under L1",
            "Chọn trong lúc huấn luyện, ví dụ đưa hệ số về 0 bằng L1",
          ),
          p(
            "Depends on the model, scale and penalty",
            "Phụ thuộc dạng mô hình, thang đo và mức phạt",
          ),
        ],
      },
    ],
  },
  "mining-revision-weight-boundary": {
    kind: "flow",
    inline: true,
    target: { id: "data-mining-text-weights-concept" },
    title: p(
      "The training vocabulary feeds the later ticket representation",
      "Từ vựng huấn luyện được dùng để biểu diễn phiếu đến sau",
    ),
    caption: p(
      "Arrows show which output feeds the next step. They do not point back: seeing a later message does not change the saved vocabulary or document frequencies.",
      "Mũi tên chỉ đầu ra được dùng cho bước sau. Không có mũi tên quay lại: nhận tin nhắn mới không làm đổi từ vựng hay tần suất tài liệu đã lưu.",
    ),
    steps: [
      node(
        p("Define documents", "Xác định tài liệu"),
        p(
          "Count which tokens occur in each training document.",
          "Đếm đơn vị nào xuất hiện trong từng tài liệu huấn luyện.",
        ),
      ),
      node(
        p("Save a reference", "Lưu mốc tham chiếu"),
        p(
          "Keep the vocabulary and IDF values computed from training documents.",
          "Giữ từ vựng và giá trị IDF tính trên tập huấn luyện.",
        ),
      ),
      node(
        p("Encode a new ticket", "Biểu diễn phiếu mới"),
        p(
          "Count tokens in the new message and multiply only by matching saved IDF values.",
          "Đếm đơn vị trong tin mới và chỉ nhân với giá trị IDF tương ứng đã lưu.",
        ),
      ),
    ],
  },
  "mining-revision-unequal-bins": {
    kind: "plots",
    inline: true,
    target: target("visualization-distribution"),
    title: p(
      "Unequal bins: area encodes the share",
      "Khoảng không đều: diện tích biểu thị tỷ trọng",
    ),
    caption: p(
      "Read the share from area: 5 × 0.04 = 20%, 10 × 0.04 = 40%, and 20 × 0.02 = 40%. The second and third intervals contain the same share even though the third bar is half as high. Simulated transfers.",
      "Đọc tỷ trọng qua diện tích: 5 × 0,04 = 20%, 10 × 0,04 = 40%, và 20 × 0,02 = 40%. Khoảng thứ hai và thứ ba có cùng tỷ trọng dù cột thứ ba chỉ cao bằng một nửa. Dữ liệu giao dịch mô phỏng.",
    ),
    panels: [
      panel(
        [
          p("Transfer (million VND)", "Giá trị giao dịch (triệu đồng)"),
          p("Share per million VND", "Tỷ trọng trên mỗi triệu đồng"),
        ],
        {
          rects: [
            [0, 5, 0, 0.04, 0],
            [5, 15, 0, 0.04, 1],
            [15, 35, 0, 0.02, 2],
          ],
        },
        {
          xDomain: [0, 35],
          yDomain: [0, 0.05],
          xTicks: [0, 5, 15, 35].map((n) => [n, value(String(n))] as const),
        },
        undefined,
        "bin-density",
      ),
    ],
  },
  "mining-revision-rate-gap": {
    kind: "plots",
    inline: true,
    target: target("visualization-time-plots"),
    title: p(
      "A lower rate can coincide with more failures",
      "Tỷ lệ có thể giảm dù số lỗi tăng",
    ),
    caption: p(
      "Compare June 1 and 2 vertically across the two aligned views. June 3 has no mark; June 4 has a measured zero. Neither line crosses the missing day. Simulated service log.",
      "Đối chiếu ngày 1 và 2 tháng 6 trên hai biểu đồ cùng trục thời gian. Ngày 3 không có điểm; ngày 4 có số 0 quan sát được. Không đường nào nối qua ngày thiếu. Nhật ký dịch vụ mô phỏng.",
    ),
    panels: [
      panel(
        [p("Day in June", "Ngày trong tháng 6"), p("Failures", "Số lỗi")],
        {
          lines: [
            {
              points: [
                [1, 6],
                [2, 8],
              ],
              tone: 0,
            },
          ],
          points: [
            [1, 6],
            [2, 8],
            [4, 0],
          ].map(([x, y]) => ({ at: [x!, y!] as const, tone: 0 })),
        },
        {
          xDomain: [1, 4],
          yDomain: [0, 10],
          xTicks: [1, 2, 3, 4].map((n) => [n, value(String(n))] as const),
        },
        p("Workload", "Số lỗi cần xử lý"),
      ),
      panel(
        [
          p("Day in June", "Ngày trong tháng 6"),
          p("Failures per 100 attempts", "Số lỗi trên 100 lượt"),
        ],
        {
          lines: [
            {
              points: [
                [1, 6],
                [2, 2],
              ],
              tone: 1,
            },
          ],
          points: [
            [1, 6],
            [2, 2],
            [4, 0],
          ].map(([x, y]) => ({ at: [x!, y!] as const, tone: 1 })),
        },
        {
          xDomain: [1, 4],
          yDomain: [0, 8],
          xTicks: [1, 2, 3, 4].map((n) => [n, value(String(n))] as const),
        },
        p("Failure rate", "Tỷ lệ lỗi"),
      ),
    ],
  },
  "mining-revision-baseline": {
    kind: "plots",
    inline: true,
    target: target("visualization-encoding"),
    title: p(
      "Same completion rates, two starting points",
      "Cùng tỷ lệ hoàn thành, hai mốc trục",
    ),
    caption: p(
      "The first chart uses zero as its origin. The second starts at 98%, so bar lengths become 0.5 and 1 percentage point. The measured difference is 0.5 point in both. Simulated jobs.",
      "Biểu đồ đầu bắt đầu từ 0. Biểu đồ sau bắt đầu từ 98%, nên độ dài cột còn 0,5 và 1 điểm phần trăm. Chênh lệch đo được vẫn là 0,5 điểm. Dữ liệu công việc mô phỏng.",
    ),
    panels: [0, 98].map((start) =>
      panel(
        [p("Team", "Nhóm"), p("Completion (%)", "Hoàn thành (%)")],
        {
          rects: [
            [0.7, 1.3, start, 98.5, 0],
            [1.7, 2.3, start, 99, 1],
          ],
        },
        {
          xDomain: [0.5, 2.5],
          yDomain: [start, 100],
          xTicks: [
            [1, value("A")],
            [2, value("B")],
          ],
        },
        start
          ? p("Truncated at 98%", "Cắt trục tại 98%")
          : p("Starts at zero", "Bắt đầu từ 0"),
      ),
    ),
  },
  "mining-revision-linkage": {
    kind: "plots",
    inline: true,
    target: target("similarity-hierarchy"),
    title: p(
      "The same cut gives different clusters under different linkage",
      "Cùng độ cao cắt nhưng cách liên kết cho nhóm khác nhau",
    ),
    caption: p(
      "Both trees merge close sites in pairs at 2 km. The dashed cut at 4 km sits above the top single-linkage merge at 3 km, but below the complete-linkage merge at 7 km. Simulated locations.",
      "Cả hai cây gộp các cặp gần ở 2 km. Đường cắt nét đứt tại 4 km cao hơn lần gộp cuối của liên kết đơn ở 3 km, nhưng thấp hơn lần gộp cuối của liên kết hoàn toàn ở 7 km. Vị trí mô phỏng.",
    ),
    panels: [3, 7].map((height) =>
      panel(
        [
          p("Site position on road (km)", "Vị trí trên đường (km)"),
          p("Merge height (km)", "Độ cao gộp (km)"),
        ],
        {
          lines: [
            {
              points: [
                [0, 0],
                [0, 2],
                [2, 2],
                [2, 0],
              ],
              tone: 0,
            },
            {
              points: [
                [5, 0],
                [5, 2],
                [7, 2],
                [7, 0],
              ],
              tone: 0,
            },
            {
              points: [
                [1, 2],
                [1, height],
                [6, height],
                [6, 2],
              ],
              tone: 0,
            },
            {
              points: [
                [0, 4],
                [7, 4],
              ],
              tone: 1,
              dashed: true,
            },
          ],
        },
        {
          xDomain: [-0.5, 7.5],
          yDomain: [0, 8],
          xTicks: [0, 2, 5, 7].map((n) => [n, value(String(n))] as const),
        },
        height === 3
          ? p("Single linkage", "Liên kết đơn")
          : p("Complete linkage", "Liên kết hoàn toàn"),
      ),
    ),
  },
  "mining-revision-learning-curve": {
    kind: "plots",
    inline: true,
    target: target("generalization-curve"),
    title: p(
      "The two errors approach as training size grows",
      "Hai đường sai số tiến gần khi tăng cỡ mẫu huấn luyện",
    ),
    caption: p(
      "Read the vertical gap at each size: 10, 6 and 3 minutes. Validation loss falls despite a rising training loss. The straight segments connect the three tested sizes; they are not new results. Simulated orders.",
      "Đọc chênh lệch theo chiều dọc ở mỗi cỡ mẫu: 10, 6 và 3 phút. Sai số xác thực giảm dù sai số huấn luyện tăng. Đoạn thẳng nối ba cỡ mẫu đã thử, không phải kết quả mới. Đơn hàng mô phỏng.",
    ),
    panels: [
      panel(
        [p("Training orders", "Đơn huấn luyện"), p("MAE (min)", "MAE (phút)")],
        {
          lines: [
            {
              points: [
                [50, 2],
                [100, 3],
                [200, 4],
              ],
              tone: 0,
            },
            {
              points: [
                [50, 12],
                [100, 9],
                [200, 7],
              ],
              tone: 1,
            },
          ],
          points: [
            { at: [50, 2], tone: 0 },
            { at: [100, 3], tone: 0 },
            { at: [200, 4], tone: 0 },
            { at: [50, 12], tone: 1 },
            { at: [100, 9], tone: 1 },
            { at: [200, 7], tone: 1 },
          ],
        },
        {
          xDomain: [40, 210],
          yDomain: [0, 14],
          xTicks: [50, 100, 200].map((n) => [n, value(String(n))] as const),
          legend: [p("Training", "Huấn luyện"), p("Validation", "Xác thực")],
        },
      ),
    ],
  },
  "mining-revision-residual": {
    kind: "plots",
    inline: true,
    target: target("evaluation-regression"),
    title: p(
      "Zero mean residual does not imply small errors",
      "Phần dư trung bình bằng 0 không có nghĩa từng lỗi đều nhỏ",
    ),
    caption: p(
      "Below zero at 25 predicted minutes is an overestimate. Above zero at 35 is an underestimate. The two cancel in their signed mean but still contribute to MAE and RMSE. Three simulated deliveries show how to read the figure, not a production trend.",
      "Dưới 0 tại dự báo 25 phút là dự báo cao hơn thực tế. Trên 0 tại 35 phút là dự báo thấp hơn thực tế. Hai lỗi triệt tiêu trong trung bình có dấu nhưng vẫn được tính vào MAE và RMSE. Ba lượt giao mô phỏng minh họa cách đọc hình, không chứng minh xu hướng thật.",
    ),
    panels: [
      panel(
        [
          p("Predicted time (min)", "Thời gian dự báo (phút)"),
          p("Observed − predicted (min)", "Quan sát − dự báo (phút)"),
        ],
        {
          points: [
            { at: [25, -5], tone: 0 },
            { at: [30, 0], tone: 0 },
            { at: [35, 5], tone: 0 },
          ],
          lines: [
            {
              points: [
                [22, 0],
                [38, 0],
              ],
              tone: 1,
              dashed: true,
            },
          ],
        },
        {
          xDomain: [22, 38],
          yDomain: [-6, 6],
          xTicks: [25, 30, 35].map((n) => [n, value(String(n))] as const),
        },
      ),
    ],
  },
};

export const workedFigureKey = new Map(
  Object.entries(revisionFigures).flatMap(([key, figure]) =>
    "id" in figure.target && figure.target.id.endsWith("-worked")
      ? [[figure.target.id, key] as const]
      : [],
  ),
);
