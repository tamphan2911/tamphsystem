import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const delayDistributionFigure = "large-scale-verified-delays-ecdf.png";

export const delayDistributionCode = `import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import PercentFormatter

# Verified pairs are (promised_minutes, elapsed_minutes).
dispatch_count = {"EAST": 2, "NORTH": 5, "SOUTH": 5}
verified = {"EAST": [], "NORTH": [(120, 100), (120, 160)],
            "SOUTH": [(60, 60), (60, 85), (60, 0)]}
colors = {"NORTH": "#087681", "SOUTH": "#ad5401"}

fig, ax = plt.subplots(figsize=(8, 4.6), layout="constrained")
for hub, pairs in verified.items():
    gaps = [elapsed - promise for promise, elapsed in pairs]
    n = len(gaps)
    total = dispatch_count[hub]
    if not n:
        print(f"{hub}:verified={n}/{total},on_time=NA,over_15_min=NA")
        continue
    on_time = sum(gap <= 0 for gap in gaps)
    over_15 = sum(gap > 15 for gap in gaps)
    print(f"{hub}:verified={n}/{total},on_time={on_time}/{n},over_15_min={over_15}/{n}")
    ax.ecdf(gaps, label=f"{hub}: {n}/{total} verified", color=colors[hub], lw=2.6)

ax.axvline(0, color="#172a33", linestyle="--", label="Promised time")
ax.axvline(15, color="#737b81", linestyle=":", label="15 min late")
ax.text(0.02, 0.93, "EAST: 0/2 verified; no curve", transform=ax.transAxes,
        va="top", color="#343f45", bbox={"facecolor": "white", "edgecolor": "none", "pad": 3})
ax.set(xlabel="Elapsed minus promised time (minutes)",
       ylabel="Share of verified dispatches at or below x",
       title="Distribution of verified delivery gaps", ylim=(-0.03, 1.03))
ax.yaxis.set_major_formatter(PercentFormatter(1))
ax.grid(axis="y", alpha=0.22)
fig.legend(loc="outside lower center", ncols=2, frameon=False)
fig.savefig("verified-delays.png", dpi=150)
plt.close(fig)`;

export const delayDistributionOutput = `EAST:verified=0/2,on_time=NA,over_15_min=NA
NORTH:verified=2/5,on_time=1/2,over_15_min=1/2
SOUTH:verified=3/5,on_time=2/3,over_15_min=1/3`;

export const readingDelayDistribution = note(
  "plot-distribution-of-verified-delivery-gaps",
  b(
    "Read the size of a delivery delay, not just the flag",
    "Xem mức độ giao trễ, không chỉ xem có trễ hay không",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A binary on-time flag treats a one-minute delay and a forty-minute delay alike. Plot the distribution of signed delivery gaps to answer how large the delays were. The verified dispatches have two agreeing measurements under the previous lesson's policy; they are not a random sample of the fleet.",
          "Chỉ tiêu đúng hay trễ không phân biệt trễ một phút với trễ bốn mươi phút. Vẽ phân bố chênh lệch có dấu để biết các đơn trễ bao lâu. Các đơn được xác nhận có hai số đo khớp theo quy tắc ở bài trước; đây không phải mẫu ngẫu nhiên của toàn bộ đơn.",
        )[lang],
        method: b(
          "Compute elapsed minus promised minutes for each verified order. Negative means early; zero is at the promise; positive means late. The empirical cumulative distribution (ECDF) at x gives the share of verified dispatches with a gap at or below x. Each observed gap makes a step. The code embeds the verified pairs, requires no downloads, and runs locally with Python 3.12 and Matplotlib 3.11.2. See [Matplotlib's ECDF reference](https://matplotlib.org/3.11.2/api/_as_gen/matplotlib.axes.Axes.ecdf.html) for the plot API.",
          "Với mỗi đơn đã xác nhận, lấy số phút thực tế trừ số phút cam kết. Kết quả âm là giao sớm, bằng không là vừa đúng hẹn, dương là giao trễ. Tại mốc x, đường phân bố tích lũy thực nghiệm (ECDF) cho biết tỷ lệ đơn đã xác nhận có chênh lệch không vượt x. Đường nhảy bậc tại các giá trị quan sát. Mã có sẵn các cặp số phút, không cần tải tệp; chạy trên máy với Python 3.12 và Matplotlib 3.11.2. Xem [tài liệu ECDF của Matplotlib](https://matplotlib.org/3.11.2/api/_as_gen/matplotlib.axes.Axes.ecdf.html) để tra cách vẽ.",
        )[lang],
        worked: [
          pythonFence(delayDistributionCode),
          outputFence(delayDistributionOutput),
          b(
            "For SOUTH, the verified gaps are -60, 0 and +25. At zero the curve has reached 2/3, so two verified orders met their promises. At +15 the curve is still at 2/3, leaving 1/3 strictly more than 15 minutes late. NORTH's one verified late order is +40, compared with +25 for SOUTH's one verified late order. That is a difference in these records, not a ranking of the hubs.",
            "SOUTH có ba chênh lệch đã xác nhận: -60, 0 và +25 phút. Tại mốc 0, đường đạt 2/3, nghĩa là hai đơn đã xác nhận đúng hẹn. Tại +15, đường vẫn ở 2/3 nên 1/3 trễ hơn 15 phút. Đơn trễ đã xác nhận ở NORTH trễ 40 phút, còn đơn tương ứng ở SOUTH trễ 25 phút. Đây là chênh lệch giữa các đơn đã xem, chưa đủ để xếp hạng hai điểm.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "With unequal verified fractions, always show n / total beside each curve. An empty ECDF for EAST is not a flat zero line. If the question is the total number of unresolved shipments, plot counts by state instead of cumulative distributions.",
          "Khi mức độ xác nhận không giống nhau, ghi số đơn đã xác nhận trên tổng số đơn bên cạnh từng đường. EAST không có đường, chứ không có đường nằm ngang ở 0%. Nếu muốn hỏi còn bao nhiêu đơn chưa giải quyết, hãy vẽ số đếm theo nhóm thay cho đường tích lũy.",
        )[lang],
        practice: [
          b(
            "A fourth existing SOUTH order is now verified at 78 minutes against a 60-minute promise. Append (60, 78) to SOUTH and leave its dispatch count unchanged. Predict and then check the updated fractions.",
            "Một đơn SOUTH khác trong sổ vừa được xác nhận giao trong 78 phút, cam kết 60 phút. Thêm (60, 78) vào SOUTH và giữ nguyên tổng số đơn. Dự đoán các tỷ lệ rồi chạy để kiểm tra.",
          ),
          b(
            "SOUTH now shows verified 4/5, on time 2/4 and over 15 minutes late 2/4. The new gap is +18. The old verified records did not change; including a newly verified late order changed the fractions.",
            "SOUTH có 4/5 đơn được xác nhận, 2/4 đúng hẹn và 2/4 trễ hơn 15 phút. Chênh lệch mới là +18 phút. Các đơn đã xác nhận trước đó không đổi; các tỷ lệ đổi vì có thêm một đơn trễ được xác nhận.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "What does the height of the ECDF at +15 minutes mean?",
    "Độ cao của đường ECDF tại +15 phút cho biết điều gì?",
  ),
  [
    b(
      "The share of verified dispatches no more than 15 minutes late, including early and on-time orders.",
      "Tỷ lệ đơn đã xác nhận không trễ quá 15 phút, kể cả đơn giao sớm và đúng hẹn.",
    ),
    b(
      "The share of all dispatches more than 15 minutes late.",
      "Tỷ lệ trên toàn bộ số đơn giao trễ hơn 15 phút.",
    ),
    b(
      "The share of verified dispatches exactly 15 minutes late.",
      "Tỷ lệ đơn đã xác nhận giao trễ đúng 15 phút.",
    ),
  ],
  { correct: 0, minutes: 32 },
);
