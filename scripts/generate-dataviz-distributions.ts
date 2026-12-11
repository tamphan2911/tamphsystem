import { mkdirSync, writeFileSync } from "node:fs";
import {
  waitEdges,
  waitSamples,
  waitThreshold,
} from "../packages/db/prisma/learning-content/data-visualization/distributions-data";
import { visualMaterials } from "../packages/db/prisma/learning-content/data-visualization/model";

const root = new URL(`../apps/web/public${visualMaterials}/`, import.meta.url);
mkdirSync(root, { recursive: true });
const rows = Object.entries(waitSamples).flatMap(([channel, samples]) =>
  samples.map(
    (minutes, i) =>
      `${channel[0]!.toUpperCase()}${String(i + 1).padStart(2, "0")},${channel},${minutes ?? ""}`,
  ),
);
writeFileSync(
  new URL("service-waits.csv", root),
  ["request_id,channel,minutes", ...rows, ""].join("\n"),
);

const setup = `from csv import DictReader
from pathlib import Path
from collections import Counter
import numpy as np
import matplotlib.pyplot as plt

with Path('service-waits.csv').open(encoding='utf-8', newline='') as source:
    rows = list(DictReader(source))
channels = ('desk', 'online')
assert len({row['request_id'] for row in rows}) == len(rows)
assert all(row['channel'] in channels for row in rows)
observed = {channel: [] for channel in channels}
missing = Counter()
for row in rows:
    channel, value = row['channel'], row['minutes'].strip()
    if value == '':
        missing[channel] += 1
    else:
        duration = float(value)
        assert np.isfinite(duration) and duration >= 0
        observed[channel].append(duration)

for channel in channels:
    print(channel, len(observed[channel]), missing[channel])
edges = np.array(${JSON.stringify(waitEdges)})
alternative = np.array([0, 15, 30, 45, 60])
threshold = ${waitThreshold}`;

const solutionHistogram = `return 100 * counts / (len(values) * widths)`;
const solutionThreshold = `return np.count_nonzero(np.asarray(values) <= x) / len(values)`;
const functions = (solution: boolean) => `def density(values, edges):
    if len(values) == 0:
        return None
    widths = np.diff(edges)
    assert np.all(widths > 0)
    counts, _ = np.histogram(values, bins=edges)
    if counts.sum() != len(values):
        raise ValueError('Edges must cover all recorded waits.')
    ${solution ? solutionHistogram : "return counts.astype(float)"}

def fraction_at_or_below(values, x):
    if len(values) == 0:
        return None
    ${solution ? solutionThreshold : "return np.count_nonzero(np.asarray(values) < x) / len(values)"}

density_by_channel = {key: density(values, edges) for key, values in observed.items()}
shares = {key: fraction_at_or_below(values, threshold) for key, values in observed.items()}
print(shares)`;

const verify = `assert [len(observed[c]) for c in channels] == [10, 18]
assert [missing[c] for c in channels] == [2, 1]
for c in channels:
    np.testing.assert_allclose(np.sum(density_by_channel[c] * np.diff(edges)), 100)
    np.testing.assert_allclose(np.sum(density(observed[c], alternative) * np.diff(alternative)), 100)
np.testing.assert_allclose(density_by_channel['desk'] * np.diff(edges), [40,40,10,10])
np.testing.assert_allclose(density_by_channel['online'] * np.diff(edges), 100*np.array([2,6,8,2])/18)
assert shares['desk'] == 9/10 and shares['online'] == 8/18
assert fraction_at_or_below([0, 0, 1], 0) == 2/3
assert density([], edges) is None and fraction_at_or_below([], threshold) is None`;

const chart = (
  labels: readonly string[],
) => `desk_label, online_label, minutes_label, density_label, ecdf_label, unequal_label, equal_label, compare_label, recorded_label, threshold_label = ${JSON.stringify(labels)}
names = (desk_label, online_label)
colors = ('#21766e', '#a64f20')

fig_hist, axes = plt.subplots(2, 2, figsize=(9, 6), sharex=True, sharey=True, layout='constrained')
# Use one y range across all panels so bar heights can be compared.
maximum = max(max(density(observed[c], breaks)) for c in channels for breaks in (edges, alternative))
for col, (breaks, grouping) in enumerate(((edges, unequal_label),(alternative,equal_label))):
    for row, (c, name, color) in enumerate(zip(channels, names, colors)):
        ax = axes[row, col]
        ax.bar(breaks[:-1], density(observed[c], breaks), width=np.diff(breaks), align='edge', color=color, edgecolor='#252c30')
        ax.set(xlim=(0,60), ylim=(0,maximum * 1.18), xlabel=minutes_label, ylabel=density_label, title=f'{name}: {grouping}')
plt.show()

fig_ecdf, ecdf_ax = plt.subplots(figsize=(7,4), layout='constrained')
for c, name, color, style in zip(channels, names, colors, ('-', '--')):
    x = sorted(set(observed[c]))
    y = [100 * fraction_at_or_below(observed[c], v) for v in x]
    ecdf_ax.step([0, *x, 60], [0, *y, y[-1]], where='post', label=f'{name} (n={len(observed[c])})', color=color, linestyle=style)
    ecdf_ax.plot(threshold, 100*shares[c], 'o', color=color)
ecdf_ax.axvline(threshold, color='#55595b', linestyle=':', label=threshold_label)
ecdf_ax.set(xlabel=minutes_label, ylabel=ecdf_label, xlim=(0,60), ylim=(0,103))
ecdf_ax.legend(loc='lower right')
plt.show()

fig_box, box_ax = plt.subplots(figsize=(7,4), layout='constrained')
box_ax.boxplot([observed[c] for c in channels], orientation='horizontal', whis=1.5, showfliers=False)
for i, (c,color) in enumerate(zip(channels, colors), start=1):
    box_ax.scatter(observed[c], [i]*len(observed[c]), color=color, marker='o', alpha=.8)
box_ax.set(yticks=[1,2], yticklabels=[f'{name} (n={len(observed[c])})' for name,c in zip(names,channels)], title=compare_label, xlabel=recorded_label, xlim=(0,60))
plt.show()`;

const change = (
  solution: boolean,
) => `extra = [60] if ${solution ? "True" : "False"} else []
new_online = observed['online'] + extra
after = fraction_at_or_below(new_online, threshold)
new_counts, _ = np.histogram(new_online, bins=edges)
print(len(new_online), np.count_nonzero(np.asarray(new_online) <= threshold), after, new_counts[-1])
assert len(observed['online']) == 18${solution ? "\nassert len(new_online) == 19 and after == 8/19 and new_counts[-1] == 3\nnp.testing.assert_allclose(np.sum(density(new_online, edges) * np.diff(edges)), 100)" : ""}`;

const texts = [
  [
    "Desk",
    "Online",
    "Wait (minutes)",
    "Density (pp/min)",
    "At or below (%)",
    "unequal bins",
    "equal bins",
    "Box plots and recorded waits",
    "Recorded wait (minutes)",
    "20-minute threshold",
  ],
  [
    "Tại quầy",
    "Trực tuyến",
    "Chờ (phút)",
    "Mật độ (điểm %/phút)",
    "Không quá ngưỡng (%)",
    "lớp rộng khác nhau",
    "lớp rộng bằng nhau",
    "Hộp và lượt chờ đã ghi",
    "Thời gian chờ đã ghi (phút)",
    "Mốc 20 phút",
  ],
];
for (const [lang, locale] of ["en", "vi"].entries())
  for (const solution of [false, true]) {
    const t = (en: string, vi: string) => (lang ? vi : en);
    const content: ["markdown" | "code", string][] = [
      [
        "markdown",
        t(
          "# Compare service wait distributions",
          "# So sánh phân bố thời gian chờ",
        ),
      ],
      [
        "markdown",
        t(
          "## 1. Read the pilot log\nUse Jupyter Notebook with NumPy and Matplotlib 3.10 or later. Keep service-waits.csv in the notebook folder. Each number is minutes to first response; blanks are missing, not zero.",
          "## 1. Đọc nhật ký thử nghiệm\nDùng Jupyter Notebook có NumPy và Matplotlib từ 3.10. Đặt service-waits.csv cùng thư mục. Mỗi số cho biết số phút tới phản hồi đầu tiên; ô trống là thiếu, không phải 0.",
        ),
      ],
      ["code", setup],
      [
        "markdown",
        t(
          "## 2. Implement two summaries\nReturn the bin share in percentage points divided by its bin width. Make the threshold inclusive. For an empty recorded group, return None. Run the assertions before plotting.",
          "## 2. Hoàn thành hai phép tính\nLấy tỷ trọng lớp theo phần trăm chia cho độ rộng lớp. Tính cả lượt bằng ngưỡng. Nếu nhóm không có thời gian đã ghi, trả None. Chạy ô kiểm tra trước khi vẽ.",
        ),
      ],
      ["code", functions(solution)],
      ["code", verify],
      [
        "markdown",
        t(
          "## 3. Compare shape, threshold and tail\nCompare the two sets of bins on common axes. Read at 20 minutes on the ECDF, then identify the longest recorded wait in the box-and-dots view. Box-plot flier marks are hidden only because all recorded dots are shown separately.",
          "## 3. So hình dạng, ngưỡng và đuôi\nSo hai cách chia lớp trên cùng trục. Đọc tại 20 phút trên ECDF rồi tìm lượt chờ lâu nhất trên hình hộp và điểm. Điểm ngoài râu của chính hộp được ẩn vì tất cả quan sát đã được vẽ thành điểm riêng.",
        ),
      ],
      ["code", chart(texts[lang]!)],
      [
        "markdown",
        t(
          "## 4. Check the upper endpoint\nSet the scenario switch to True to append 60 minutes to a copy of the online group. Verify the inclusive last bin, numerator and denominator. Do not change the CSV.",
          "## 4. Kiểm mốc cuối\nĐặt tùy chọn thử thành True để thêm lượt 60 phút vào bản sao của kênh trực tuyến. Kiểm lớp cuối có tính mốc trên và so tử số, mẫu số. Không sửa CSV.",
        ),
      ],
      ["code", change(solution)],
    ];
    if (solution)
      content.push([
        "markdown",
        t(
          "The new online fraction is 8/19 and the last bin holds three. The desk's 56-minute wait remains visible even though its observed fraction within 20 minutes is higher. Neither result includes unrecorded waits.",
          "Tỷ lệ trực tuyến mới là 8/19 và lớp cuối có ba lượt. Lượt chờ 56 phút tại quầy vẫn được giữ, dù tỷ lệ quan sát trong 20 phút của quầy cao hơn. Cả hai tỷ lệ đều không tính lượt thiếu thời gian.",
        ),
      ]);
    const cells = content.map(([cell_type, source], i) => ({
      cell_type,
      source,
      id: `step-${i + 1}`,
      metadata: {},
      ...(cell_type === "code" && { execution_count: null, outputs: [] }),
    }));
    writeFileSync(
      new URL(
        `distributions-${solution ? "solution" : "starter"}-${locale}.ipynb`,
        root,
      ),
      JSON.stringify(
        {
          cells,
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
