import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, pythonFence } from "./contract";

export const coverageFigure = "large-scale-shipment-coverage.png";
export const coverageCode = `import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns
from matplotlib.ticker import PercentFormatter

rows = pd.read_csv("shipments.csv", dtype={"shipment_id": "string", "elapsed_hours": "Int64"})
known = rows["elapsed_hours"].notna()
counts = rows.assign(
    measured=known,
    on_time=known & rows["elapsed_hours"].le(rows["promised_hours"]),
).groupby("hub", sort=True).agg(
    shipments=("shipment_id", "size"),
    measured=("measured", "sum"),
    on_time=("on_time", "sum"),
)

sns.set_theme(style="whitegrid", palette=["#176b82", "#d17b20"])
fig, axes = plt.subplots(1, 2, figsize=(8, 3.2), layout="constrained")
metrics = [
    ("measured", "shipments", "Coverage / Có số đo"),
    ("on_time", "measured", "On time / Đúng hẹn"),
]
for ax, (numerator, denominator, title), color in zip(axes, metrics, ["#176b82", "#d17b20"]):
    shares = counts[numerator].div(counts[denominator].where(counts[denominator].ne(0)))
    ax.bar(counts.index, [0] * len(counts), color="none")
    ax.bar(shares.dropna().index, shares.dropna(), color=color, width=0.5)
    for hub, share in shares.items():
        n, d = counts.loc[hub, [numerator, denominator]]
        label = f"{n}/{d}" if pd.notna(share) else "N/A"
        ax.annotate(label, (hub, share if pd.notna(share) else 0),
                    xytext=(0, 5), textcoords="offset points", ha="center")
    ax.set(title=title, ylim=(0, 1.12))
    ax.set_yticks([0, 0.25, 0.5, 0.75, 1])
    ax.yaxis.set_major_formatter(PercentFormatter(1))
fig.savefig("hub-coverage.png", dpi=160)
plt.close(fig)`;

export const readingCoverage = note(
  "chart-coverage-and-delivery",
  b(
    "Chart measured coverage beside delivery performance",
    "Vẽ tỷ lệ có số đo bên cạnh tỷ lệ giao đúng hẹn",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "One chart answers how many orders have a usable duration. The other answers how many of those measured orders arrived on time. Label the numerator and denominator on both panels. A high on-time rate with poor coverage is not evidence that the whole hub met its promise.",
          "Biểu đồ thứ nhất cho biết bao nhiêu đơn có số đo thời gian. Biểu đồ thứ hai cho biết trong số đơn có số đo, bao nhiêu đơn đến đúng hẹn. Ghi rõ tử số và mẫu số trên cả hai biểu đồ. Tỷ lệ đúng hẹn cao nhưng thiếu nhiều số đo không chứng tỏ cả điểm trung chuyển giao đúng cam kết.",
        )[lang],
        method: b(
          `[Download shipments.csv](${courseFiles}/shipments.csv) and run this code in its folder with Python 3.12. In an isolated environment use \`python -m pip install pandas==2.2.3 seaborn==0.13.2 matplotlib==3.11.2\`. Summarize first, then draw both panels on the same percentage scale. Seaborn sets the style; Matplotlib draws and saves the bars.`,
          `[Tải shipments.csv](${courseFiles}/shipments.csv) rồi chạy mã trong cùng thư mục với Python 3.12. Trong môi trường riêng, cài bằng \`python -m pip install pandas==2.2.3 seaborn==0.13.2 matplotlib==3.11.2\`. Tính số đếm trước, rồi vẽ hai biểu đồ trên cùng thang phần trăm. Seaborn đặt kiểu hiển thị; Matplotlib vẽ cột và lưu ảnh.`,
        )[lang],
        worked: [
          b(
            "The saved chart shows the same values for NORTH and SOUTH: coverage is 3 of 4, or 75%; on time among measured is 2 of 3, or about 67%. The equal bars do not say the missing orders had the same outcomes. Do not average percentages across hubs to report a total unless the denominators are equal.",
            "Ảnh lưu ra cho thấy NORTH và SOUTH có cùng kết quả: 3 trong 4 đơn có số đo (75%); 2 trong 3 đơn có số đo giao đúng hẹn (khoảng 67%). Hai cột bằng nhau không cho biết kết quả giao hàng của các đơn thiếu số đo. Khi tính tỷ lệ chung, hãy cộng tử số và mẫu số trước rồi chia, thay vì lấy trung bình đơn giản các tỷ lệ điểm trung chuyển.",
          )[lang],
          pythonFence(coverageCode),
        ].join("\n\n"),
        variationHeading: b(
          "No measurements is not zero performance",
          "Không có số đo không đồng nghĩa giao đúng hẹn 0%",
        ),
        variation: b(
          "If both orders at WEST lack a duration, coverage is zero of two. The on-time rate has a zero denominator, so that panel shows N/A with no bar. By contrast, if both orders were measured and both were late, label the zero-height bar 0/2.",
          "Nếu WEST có hai đơn nhưng cả hai thiếu thời gian, tỷ lệ có số đo là 0/2. Tỷ lệ đúng hẹn không tính được vì mẫu số bằng 0, nên biểu đồ thứ hai hiện N/A và không có cột. Nếu cả hai đơn đều đo được và đều trễ, cột có độ cao bằng 0 sẽ ghi 0/2.",
        )[lang],
        practice: [
          b(
            "Append two WEST shipments to a copy of the CSV: both promised 12 hours, one measured at 13 hours and the other blank. Predict the labels before rerunning. Then blank out the 13 and compare the labels again.",
            "Thêm hai vận đơn WEST vào bản sao CSV: cả hai cam kết 12 giờ, một đơn đo được 13 giờ và một đơn bỏ trống. Dự đoán nhãn trên hai biểu đồ rồi chạy lại. Sau đó xóa số 13 và so nhãn lần nữa.",
          ),
          b(
            "WEST starts at coverage 1/2 and on-time 0/1. After removing the one observation, they become coverage 0/2 and on-time N/A.",
            "Lúc đầu WEST có tỷ lệ có số đo 1/2, tỷ lệ đúng hẹn 0/1. Xóa số đo duy nhất thì hai nhãn lần lượt là 0/2 và N/A.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "A hub chart shows coverage 1/4 and on time 1/1. What can it report?",
    "Biểu đồ có số đo 1/4 và đúng hẹn 1/1. Có thể kết luận gì?",
  ),
  [
    b("All four orders were on time.", "Cả bốn đơn đều đúng hẹn."),
    b(
      "The one measured order was on time; three outcomes are unknown.",
      "Đơn duy nhất có số đo giao đúng hẹn; chưa biết kết quả của ba đơn còn lại.",
    ),
    b("Three orders were definitely late.", "Chắc chắn có ba đơn trễ."),
  ],
  { correct: 1, minutes: 25 },
);
