import { mkdirSync, writeFileSync } from "node:fs";
import {
  monthlyCounts,
  months,
  recoveredApril,
} from "../packages/db/prisma/learning-content/data-visualization/time-series-data";
import { visualMaterials } from "../packages/db/prisma/learning-content/data-visualization/model";

const output = new URL(
  `../apps/web/public${visualMaterials}/`,
  import.meta.url,
);
mkdirSync(output, { recursive: true });
const rows = Object.entries(monthlyCounts).flatMap(([channel, series]) =>
  series.flatMap((count, i) =>
    count === null ? [] : [`${months[i]},${channel},${count}`],
  ),
);
writeFileSync(
  new URL("monthly-service-counts.csv", output),
  ["month,channel,completed_requests", ...rows, ""].join("\n"),
);

const setup = `from csv import DictReader
from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt

calendar = tuple(${JSON.stringify(months)})
channels = ('desk', 'online')
with Path('monthly-service-counts.csv').open(encoding='utf-8', newline='') as source:
    rows = list(DictReader(source))
records = {key: {} for key in channels}
for row in rows:
    channel, month = row['channel'], row['month']
    count = int(row['completed_requests'])
    assert channel in channels and month in calendar
    assert month not in records[channel] and count >= 0
    records[channel][month] = count`;

function calculate(solution: boolean, lang: 0 | 1) {
  return `def align(data, dates):
    ${lang ? "# Sửa giá trị mặc định cho tháng chưa có số liệu." : "# Repair the default for an unreported month."}
    return np.array([data.get(month, ${solution ? "np.nan" : "0"}) for month in dates], dtype=float)

def trailing_mean(values, width):
    if not isinstance(width, int) or width < 1:
        raise ValueError('width must be a positive integer')
    values = np.asarray(values, dtype=float)
    result = np.full(len(values), np.nan)
    for i in range(width - 1, len(values)):
        window = values[i-width+1:i+1]
        ${lang ? "# Sửa điều kiện: chỉ tính khi có đủ số liệu trong cửa sổ." : "# Repair the rule: all observations in this window are required."}
        if ${solution ? "np.isfinite(window).all()" : "np.isfinite(window).any()"}:
            result[i] = ${solution ? "window.mean()" : "np.nanmean(window)"}
    return result

def indexed(values, base_position):
    values = np.asarray(values, dtype=float)
    base = values[base_position]
    if not np.isfinite(base) or base <= 0:
        return np.full(len(values), np.nan)
    return values / base * 100

series = {key: align(records[key], calendar) for key in channels}
rolling = {key: trailing_mean(series[key], 3) for key in channels}
index = {key: indexed(series[key], 0) for key in channels}
for key in channels:
    print(key, series[key], rolling[key], index[key])`;
}

const verify = `assert len(series['desk']) == len(series['online']) == 9
assert series['desk'][2] == 0 and np.isnan(series['online'][3])
np.testing.assert_allclose(rolling['desk'][2], 28)
np.testing.assert_allclose(rolling['online'], [np.nan, np.nan, 168, np.nan, np.nan, np.nan, 194, 602/3, 210])
np.testing.assert_allclose([index[key][-1] for key in channels], [150, 137.5])
assert np.isnan(indexed(series['desk'], 2)).all()
assert np.isnan(indexed(series['online'], 3)).all()
assert np.isnan(trailing_mean([2, 5], 3)).all()
np.testing.assert_allclose(trailing_mean([3, np.nan, 0, 4], 2), [np.nan, np.nan, np.nan, 2])
assert np.isnan(align({}, calendar)).all()`;

const texts = [
  [
    "Desk",
    "Online",
    "Completed requests",
    "Reporting month, 2025",
    "Observed",
    "Trailing three-month mean",
    "Index (January = 100)",
    "January base",
  ],
  [
    "Tại quầy",
    "Trực tuyến",
    "Số yêu cầu đã xử lý xong",
    "Tháng báo cáo, năm 2025",
    "Số quan sát",
    "Trung bình trượt ba tháng",
    "Chỉ số (tháng 1 = 100)",
    "Mốc tháng 1",
  ],
] as const;

function plots(lang: 0 | 1) {
  return `labels = ${JSON.stringify(texts[lang])}
periods = np.arange(1, len(calendar) + 1)
ticks = [m[-2:] for m in calendar]
colors = ('#087367', '#9a3d1e')
markers = ('o', 'D')

def two_panels(data, ylabel, limits, reference=False):
    fig, axes = plt.subplots(1, 2, figsize=(9, 4), sharex=True, sharey=True, layout='constrained')
    for ax, channel, heading, color, marker in zip(axes, channels, labels[:2], colors, markers):
        if reference:
            ax.axhline(100, color='0.4', linestyle=':', label=labels[7])
            ax.legend(loc='lower right')
        ax.plot(periods, data[channel], marker=marker, color=color)
        ax.set(title=heading, xlabel=labels[3], xticks=periods, xticklabels=ticks, xlim=(.7, 9.3), ylim=limits)
    axes[0].set_ylabel(ylabel)
    return fig, axes

count_fig, count_axes = two_panels(series, labels[2], (-8, 240))
index_fig, index_axes = two_panels(index, labels[6], (-6, 160), reference=True)
rolling_fig, rolling_ax = plt.subplots(figsize=(8, 4), layout='constrained')
rolling_ax.plot(periods, series['online'], 'o-', color=colors[0], label=labels[4])
rolling_ax.plot(periods, rolling['online'], 'D--', color=colors[1], label=labels[5])
rolling_ax.set(xlabel=labels[3], ylabel=labels[2], xticks=periods, xticklabels=ticks, xlim=(.7, 9.3))
rolling_ax.legend()
plt.show()`;
}

function scenario(solution: boolean) {
  return `restore_april = ${solution ? "True" : "False"}
copy = dict(records['online'])
if restore_april:
    copy['2025-04'] = ${recoveredApril}
updated = align(copy, calendar)
updated_rolling = trailing_mean(updated, 3)
updated_index = indexed(updated, 0)
assert '2025-04' not in records['online']
assert updated_index[-1] == index['online'][-1]
if restore_april:
    restored = np.isnan(rolling['online']) & np.isfinite(updated_rolling)
    assert [m for m, keep in zip(calendar, restored) if keep] == ['2025-04', '2025-05', '2025-06']
    np.testing.assert_allclose(updated_rolling[3:6], [176, 550/3, 566/3])
    print(updated_rolling[3:6])`;
}

for (const [lang, locale] of [
  [0, "en"],
  [1, "vi"],
] as const) {
  const local = (en: string, vi: string) => (lang ? vi : en);
  for (const solution of [false, true]) {
    const parts: [kind: "markdown" | "code", source: string][] = [
      [
        "markdown",
        local(
          "# Monthly service reports\nPut the CSV beside this notebook. Use Python with NumPy and Matplotlib. The source holds monthly counts, not observations on individual requests.",
          "# Báo cáo dịch vụ theo tháng\nĐặt CSV cạnh notebook. Dùng Python có NumPy và Matplotlib. Tệp chứa số lượt theo tháng, không phải dữ liệu của từng yêu cầu.",
        ),
      ],
      ["code", setup],
      [
        "markdown",
        local(
          "## 1. Align reporting months and calculate averages\nComplete the two marked calculations. Use NaN for unreported months, not for measured zero. Use three consecutive calendar months and record the result at the last one.",
          "## 1. Xếp theo lịch báo cáo và tính trung bình\nSửa hai phép tính đã đánh dấu. Dùng NaN cho tháng không báo cáo, không dùng cho số 0 đã ghi. Tính theo ba tháng liên tiếp và gán kết quả vào tháng cuối.",
        ),
      ],
      ["code", calculate(solution, lang)],
      [
        "markdown",
        local(
          "## 2. Check the calculations\nDo not change the expected values. Verify the desk zero, online April gap, both index endpoints and what happens with an invalid base.",
          "## 2. Kiểm tra phép tính\nKhông sửa kết quả kỳ vọng. Kiểm số 0 tại quầy, tháng 4 thiếu tại kênh trực tuyến, hai chỉ số cuối kỳ và trường hợp kỳ gốc không hợp lệ.",
        ),
      ],
      ["code", verify],
      [
        "markdown",
        local(
          "## 3. Draw and compare\nUse common scales across the panels for a given measure. Matplotlib breaks lines at NaN. Look at September on the counts and index figures: which leader changes when you change the question?",
          "## 3. Vẽ và so sánh\nDùng chung thang trục giữa các ô của cùng chỉ tiêu. Matplotlib ngắt đường ở NaN. Nhìn tháng 9 trên hình số lượt và hình chỉ số: kênh dẫn đầu có đổi khi câu hỏi thay đổi không?",
        ),
      ],
      ["code", plots(lang)],
      [
        "markdown",
        local(
          "## 4. Restore a confirmed report on a copy\nSet the switch to True. Identify the three newly computable averages and confirm whether the September index changes.",
          "## 4. Bổ sung báo cáo đã xác nhận trên bản sao\nĐặt tùy chọn thành True. Tìm ba tháng nay tính được trung bình và kiểm tra chỉ số tháng 9 có đổi không.",
        ),
      ],
      ["code", scenario(solution)],
    ];
    if (solution)
      parts.push([
        "markdown",
        local(
          "The desk adds 20 completed requests and rises 50%; online adds 60 and rises 37.5%. April restores online averages for April, May, and June: 176, 183⅓, and 188⅔. The base and September counts remain unchanged. Neither chart measures service quality.",
          "Tại quầy tăng 20 lượt xử lý xong, tương ứng 50%; trực tuyến tăng 60 lượt, tương ứng 37,5%. Thêm số tháng 4 thì tính được trung bình trực tuyến trong tháng 4, 5, 6: 176, 183⅓ và 188⅔. Số lượt kỳ gốc và tháng 9 không đổi. Cả hai hình đều không đo chất lượng dịch vụ.",
        ),
      ]);
    writeFileSync(
      new URL(
        `time-series-${solution ? "solution" : "starter"}-${locale}.ipynb`,
        output,
      ),
      JSON.stringify(
        {
          cells: parts.map(([cell_type, source], i) => ({
            id: `step-${i + 1}`,
            cell_type,
            source,
            metadata: {},
            ...(cell_type === "code" && { execution_count: null, outputs: [] }),
          })),
          metadata: {
            kernelspec: {
              name: "python3",
              display_name: "Python 3",
              language: "python",
            },
            language_info: { name: "python" },
          },
          nbformat: 4,
          nbformat_minor: 5,
        },
        null,
        1,
      ) + "\n",
    );
  }
}
