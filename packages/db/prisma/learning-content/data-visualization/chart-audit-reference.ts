import { companionLink } from "../coding-companions";
import { node, p, type ReadingFigure } from "../lesson-figures/model";
import { capstoneId } from "./readability-data";

const figure = "dataviz-chart-audit-structure";
export const chartAuditFigure: ReadingFigure = {
  kind: "flow",
  title: p("How the chart audit is organized", "Cách tổ chức mã kiểm tra biểu đồ"),
  caption: p("The same functions run on the original and modified log; only the input rows change.", "Dùng cùng các hàm cho dữ liệu gốc và bản đã chỉnh; chỉ các dòng đầu vào thay đổi."),
  steps: [
    node(p("Read and validate", "Đọc và kiểm tra"), p("Keep coverage separate from blank waits.", "Phân biệt tháng thiếu báo cáo với từng lượt thiếu thời gian chờ.")),
    node(p("Calculate three summaries", "Tính ba bảng tổng hợp"), p("Eligible outcomes, recorded waits, and completed cases by month.", "Trạng thái lượt hợp lệ, thời gian chờ đã ghi và số lượt hoàn thành theo tháng.")),
    node(p("Plot and rerun", "Vẽ và chạy lại"), p("Preserve duplicates and gaps; test one added request without changing the source.", "Giữ điểm trùng và chỗ thiếu; thử thêm một lượt mà không sửa tệp gốc.")),
  ],
  target: { id: capstoneId },
  inline: true,
};

export const chartAuditPlan = { course: "data-visualization", stem: "chart-audit-project", base: "ipynb" };
export const chartAuditFigureEntry = { [figure]: chartAuditFigure };
export const chartAuditInterpretation = p(
  "The channels have different coverage, so none of these charts establishes which channel is better. Equal waits are separate observations. Online November is unreported, so there is no point or connecting line there. The extra open desk request lowers the desk on-time share from 9/15 to 9/16; it adds neither a wait measurement nor a completion.",
  "Hai kênh có độ bao phủ khác nhau, nên các biểu đồ không đủ để kết luận kênh nào tốt hơn. Các lượt có cùng thời gian chờ vẫn là những quan sát riêng. Kênh trực tuyến thiếu báo cáo tháng 11, nên không vẽ điểm hay nối đường qua tháng đó. Lượt tại quầy mới còn mở làm tỷ lệ đúng hạn giảm từ 9/15 xuống 9/16; lượt này chưa có thời gian chờ và chưa hoàn thành.",
);

export function renderChartAudit(id: string, body: string, lang: 0 | 1) {
  if (id !== capstoneId || !body.includes("quarter-chart-audit.csv") || !body.includes("chart-audit-project-")) return;
  if (body.includes("chart-audit-project-solution-")) return;
  return [
    "::reading-figure " + figure,
    body,
    "::reading-answer",
    chartAuditInterpretation[lang],
    companionLink(chartAuditPlan, lang, true),
    "::end-reading-answer",
  ].join("\n\n");
}

export const chartAuditReference = [
  `def summarize(rows):
    result = {}
    for channel in channels:
        selected = [r for r in rows if r["channel"] == channel]
        counts = Counter(r["status"] for r in selected)
        waits = [int(r["wait_minutes"]) for r in selected if r["wait_minutes"] != ""]
        result[channel] = (counts["on_time"], counts["late"], counts["open"], len(selected), len(waits), len(selected) - len(waits))
        assert sum(counts.values()) == len(selected)
    return result

summary = summarize(entries)
assert summary == {"desk": (9, 3, 3, 15, 12, 3), "online": (6, 4, 4, 14, 10, 4)}
print("channel, on_time, late, open, eligible, recorded_waits, missing_waits, on_time_share")
for channel, row in summary.items():
    print(channel, *row, f"{row[0] / row[3]:.4f}", sep=", ")
fig, ax = plt.subplots(layout="constrained")
bars = ax.bar(channels, [100 * row[0] / row[3] for row in summary.values()],
              color=["white", "0.65"], edgecolor="black")
ax.bar_label(bars, fmt="%.1f%%")
ax.set(title="On-time service among eligible requests", ylabel="On-time share (%)", ylim=(0, 100))
fig.text(.5, .01, "Source: fictional request log, 31 December cutoff", ha="center")
fig.savefig("on-time-share.png", dpi=160)`,
  `def wait_values(rows):
    return {c: [int(r["wait_minutes"]) for r in rows
                if r["channel"] == c and r["wait_minutes"] != ""] for c in channels}

waits = wait_values(entries)
assert [sum(x <= 8 for x in waits[c]) for c in channels] == [9, 4]
fig, axes = plt.subplots(2, 1, sharex=True, sharey=True, layout="constrained")
for ax, channel, symbol in zip(axes, channels, ("o", "^")):
    observed = waits[channel]
    heights = Counter()
    stacked = []
    for wait in sorted(observed):
        heights[wait] += 1
        stacked.append(heights[wait])
    ax.scatter(sorted(observed), stacked, marker=symbol, color="black")
    ax.axvline(8, color="black", linestyle=":")
    ax.set(title=channel, ylabel="Stacked requests", ylim=(0, 4))
    print(channel, "recorded at or below 8 min:", sum(x <= 8 for x in observed), "/", len(observed))
axes[-1].set_xlabel("First-response wait (minutes)")
fig.suptitle("Recorded wait times; repeated observations are stacked")
fig.savefig("recorded-waits.png", dpi=160)`,
  `def completed_counts(rows):
    return {c: [None if (month, c) in missing_reports else
                sum(r["channel"] == c and r["month"] == month and r["status"] in ("on_time", "late") for r in rows)
                for month in calendar] for c in channels}

completed = completed_counts(entries)
assert completed == {"desk": [3, 4, 5], "online": [4, None, 6]}
fig, ax = plt.subplots(layout="constrained")
for channel, style in zip(channels, ("o-", "^--")):
    counts = completed[channel]
    ax.plot(calendar, [float("nan") if n is None else n for n in counts], style, color="black", label=channel)
    for month, count in zip(calendar, counts):
        print(month, channel, "Unreported" if count is None else count)
ax.set(title="Requests completed by the cutoff, by intake month", ylabel="Completed requests", ylim=(0, 7))
ax.legend()
fig.savefig("completed-by-month.png", dpi=160)`,
  `revised = summarize(changed)
assert revised["desk"] == (9, 3, 4, 16, 12, 4)
assert revised["online"] == summary["online"]
assert wait_values(changed) == waits
assert completed_counts(changed) == completed
print("Desk share: 9/15 to 9/16. Recorded waits and completion counts are unchanged.")`,
] as const;
