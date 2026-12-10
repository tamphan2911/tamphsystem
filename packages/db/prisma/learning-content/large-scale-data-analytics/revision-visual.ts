import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, pythonFence } from "./contract";

export const revisionFigure = "large-scale-cohort-revision.png";

export const revisionChartCode = `import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import PercentFormatter

# Each tuple is (total dispatches, measured dispatches, confirmed on time).
data = {
    "COAST": [(3, 2, 1), (3, 3, 2)],
    "DELTA": [(3, 1, 1), (3, 2, 1)],
    "EAST": [(2, 0, 0), (2, 0, 0)],
}
fig, axes = plt.subplots(1, 2, figsize=(9, 3.6), sharey=True, layout="constrained")
for col, axis in enumerate(axes):
    for hub, marker, color in [("COAST", "o", "#007780"), ("DELTA", "s", "#ac5e00"), ("EAST", "^", "#604873")]:
        pairs = [(measured, total) if col == 0 else (on_time, measured)
                 for total, measured, on_time in data[hub]]
        values = [num / den if den else float("nan") for num, den in pairs]
        axis.plot([0, 1], values, label=hub, marker=marker, color=color, ms=8)
        if col == 1 and all(den == 0 for _, den in pairs):
            axis.text(0.5, 0.12, f"{hub}: no measurements", color=color, ha="center")
    axis.set(
        xticks=[0, 1], xticklabels=["Week close", "Revised"],
        title=["Measured / all", "On time / measured"][col],
        xlim=(-0.15, 1.15), ylim=(-0.08, 1.08),
    )
    axis.yaxis.set_major_formatter(PercentFormatter(1))
    axis.grid(axis="y", alpha=0.24)
axes[0].set_ylabel("Share")
handles, names = axes[0].get_legend_handles_labels()
fig.legend(handles, names, loc="outside lower center", ncols=3, frameon=False)
fig.savefig("cohort-revision.png", dpi=140)
plt.close(fig)`;

const counts = b(
  `| Hub | Dispatches | Measured at close → revised | On time among measured at close → revised |
| --- | ---: | ---: | --- |
| COAST | 3 | 2 → 3 | 1/2 → 2/3 |
| DELTA | 3 | 1 → 2 | 1/1 → 1/2 |
| EAST | 2 | 0 → 0 | Not available at either cut-off |`,
  `| Điểm | Tổng đơn | Có số đo từ bản đầu → bản cập nhật | Đúng hẹn trong nhóm có số đo từ bản đầu → bản cập nhật |
| --- | ---: | ---: | --- |
| COAST | 3 | 2 → 3 | 1/2 → 2/3 |
| DELTA | 3 | 1 → 2 | 1/1 → 1/2 |
| EAST | 2 | 0 → 0 | Cả hai mốc đều không xác định |`,
);

export const readingRevisionVisual = note(
  "visualize-a-revision-with-denominators",
  b(
    "Show a report revision without implying a service change",
    "Vẽ kết quả cập nhật mà không hàm ý dịch vụ đã đổi",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The same dispatch cohort is measured twice: at week close and one week later. A steep fall in measured on-time rate can come from newly observed outcomes rather than a deterioration after the dispatches. Design two panels so the reader sees the new coverage alongside the changed performance estimate.",
          "Cùng một nhóm đơn điều phối được đo ở hai thời điểm: lúc chốt tuần và một tuần sau. Tỷ lệ đúng hẹn trong nhóm có số đo có thể giảm mạnh chỉ vì biết thêm kết quả, không phải vì dịch vụ xấu đi sau lúc điều phối. Hãy vẽ hai khung để người đọc thấy mức độ có số đo thay đổi bên cạnh tỷ lệ đúng hẹn.",
        )[lang],
        method: b(
          "The code embeds the audited counts below. No local data file is required. Run locally with Python 3.12 and Matplotlib 3.11.2; it saves cohort-revision.png. Connect the same hub between two ordered reporting versions, not unrelated hubs. Use the same percentage scale in both panels, but label both denominators. A hub without measured outcomes has no point in the performance panel.",
          "Mã có sẵn các số đếm đã đối chiếu dưới đây, không cần tệp dữ liệu. Chạy trên máy với Python 3.12 và Matplotlib 3.11.2; kết quả lưu thành cohort-revision.png. Nối hai phiên bản theo thời gian của cùng một điểm, không nối các điểm không liên quan. Dùng cùng thang phần trăm cho hai khung nhưng ghi rõ hai mẫu số. Điểm không có số đo không có dấu trên biểu đồ đúng hẹn.",
        )[lang],
        worked: [
          counts[lang],
          b(
            "DELTA moves from 33% to about 67% coverage while its observed rate falls from 100% to 50%. Its one known on-time order did not become late; the denominator gained a late observation. EAST's zero coverage is real, but its performance is not zero. The table makes the very small samples visible.",
            "DELTA có tỷ lệ có số đo tăng từ khoảng 33% lên 67% nhưng tỷ lệ đúng hẹn quan sát giảm từ 100% xuống 50%. Đơn đã biết đúng hẹn vẫn đúng hẹn; mẫu số có thêm một đơn trễ. EAST thật sự có tỷ lệ có số đo bằng 0 nhưng tỷ lệ đúng hẹn không phải 0%. Bảng cho thấy từng mẫu đều rất nhỏ.",
          )[lang],
          pythonFence(revisionChartCode),
        ].join("\n\n"),
        variationHeading: b(
          "Choose a visual by question",
          "Chọn biểu đồ theo câu hỏi",
        ),
        variation: b(
          "To compare revised missing counts across hubs, a labeled dot or bar chart of total minus measured would answer more directly. To see the distribution of delays among measured orders, use shipment-level signed differences, not these aggregate counts. Neither plot recovers the unknown delivery times.",
          "Nếu chỉ so số đơn thiếu trên bản cập nhật giữa các điểm, dùng biểu đồ điểm hoặc cột cho tổng đơn trừ số có số đo sẽ rõ hơn. Muốn xem phân bố giao sớm hoặc trễ trong nhóm có số đo, dùng chênh lệch có dấu của từng đơn, không dùng các số tổng hợp này. Không biểu đồ nào tìm lại được thời gian giao chưa biết.",
        )[lang],
        practice: [
          b(
            "Change EAST's revised counts to (2, 1, 0). Predict what point appears on each panel, then run the code. Does the new point prove the second EAST shipment was late?",
            "Đổi số đếm bản cập nhật của EAST thành (2, 1, 0). Dự đoán mỗi khung xuất hiện điểm nào rồi chạy mã. Điểm mới có chứng minh đơn EAST thứ hai giao trễ không?",
          ),
          b(
            "Revised coverage becomes 1/2 and observed on time is 0/1, so a real zero appears only at the revised point. No line joins it to the missing week-close performance value. The other shipment remains unmeasured.",
            "Bản cập nhật có số đo 1/2 và đúng hẹn 0/1, nên chỉ xuất hiện một điểm 0% thực ở mốc cập nhật. Không có đường nối về tỷ lệ đúng hẹn còn thiếu lúc chốt tuần. Đơn kia vẫn chưa có số đo.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "What should the chart show for EAST when no outcome is measured?",
    "Khi EAST không có số đo, biểu đồ nên thể hiện thế nào?",
  ),
  [
    b(
      "Zero coverage, with its observed on-time rate left undefined.",
      "Tỷ lệ có số đo bằng 0, còn tỷ lệ đúng hẹn quan sát không xác định.",
    ),
    b("Zero percent on time in both panels.", "Đúng hẹn 0% trên cả hai khung."),
    b(
      "One hundred percent on time because no late order has been recorded.",
      "Đúng hẹn 100% vì chưa ghi nhận đơn trễ.",
    ),
  ],
  { correct: 0, minutes: 29 },
);
