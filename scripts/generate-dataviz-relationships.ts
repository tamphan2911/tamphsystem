import { mkdirSync, writeFileSync } from "node:fs";
import {
  additionalBranch,
  branchGroups,
} from "../packages/db/prisma/learning-content/data-visualization/relationships-data";
import { visualMaterials } from "../packages/db/prisma/learning-content/data-visualization/model";

const output = new URL(
  `../apps/web/public${visualMaterials}/`,
  import.meta.url,
);
mkdirSync(output, { recursive: true });
const rows = Object.entries(branchGroups).flatMap(([group, data]) =>
  data.map(
    ([staff, wait], i) =>
      `${group[0]!.toUpperCase()}${i + 1},${group},${staff},${wait}`,
  ),
);
writeFileSync(
  new URL("branch-staffing.csv", output),
  ["branch_id,category,staff_on_duty,mean_wait_minutes", ...rows, ""].join(
    "\n",
  ),
);

const setup = `from csv import DictReader
from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import linregress, t

with Path('branch-staffing.csv').open(encoding='utf-8', newline='') as source:
    records = list(DictReader(source))
categories = ('neighborhood', 'regional')
assert len({row['branch_id'] for row in records}) == len(records)
assert all(row['category'] in categories for row in records)
groups = {
    key: np.array([(int(row['staff_on_duty']), float(row['mean_wait_minutes']))
                   for row in records if row['category'] == key], dtype=float)
    for key in categories
}
assert all(np.isfinite(a).all() and (a[:, 0] > 0).all() and (a[:, 1] >= 0).all()
           for a in groups.values())
print({key: len(a) for key, a in groups.items()})`;

function calculations(solution: boolean, lang: 0 | 1) {
  return `def fit(data):
    if len(data) < 2 or np.ptp(data[:, 0]) == 0:
        return None
    return linregress(data[:, 0], data[:, 1])

def grouped_fits(grouped):
    ${lang ? "# Sửa dữ liệu đưa vào fit cho từng loại chi nhánh." : "# Repair the input supplied to fit for each category."}
    return {key: fit(${solution ? "data" : "np.concatenate(list(grouped.values()))"}) for key, data in grouped.items()}

def mean_interval(values, confidence=.95):
    n = len(values)
    if n < 2:
        return None
    average = np.mean(values)
    sd = np.std(values, ddof=1)
    ${lang ? "# Sửa nửa độ rộng: phân vị t hai phía nhân sai số chuẩn." : "# Repair the margin: a two-sided t critical value times the standard error."}
    margin = ${solution ? "t.ppf((1 + confidence) / 2, df=n - 1) * sd / np.sqrt(n)" : "t.ppf(confidence, df=n) * sd"}
    return average, average - margin, average + margin

pooled = np.concatenate(list(groups.values()))
all_fit = fit(pooled)
by_group = grouped_fits(groups)
raw = groups['neighborhood'][:, 1]
estimate = mean_interval(raw)
print(round(all_fit.slope, 3), {key: round(line.slope, 3) for key, line in by_group.items()})
print(np.round(estimate, 3))`;
}

const verify = `assert [len(groups[k]) for k in categories] == [6, 6]
np.testing.assert_allclose(all_fit.slope, .9879518072)
np.testing.assert_allclose([by_group[k].slope for k in categories], [-.742857143] * 2)
np.testing.assert_allclose(estimate, [7, 5.515873885, 8.484126115])
assert mean_interval([3]) is None
assert fit(np.array([[2, 3], [2, 6]])) is None
np.testing.assert_allclose(mean_interval([4, 4, 4]), [4, 4, 4])
assert mean_interval(raw, .90)[1] > estimate[1]
assert mean_interval(raw, .90)[2] < estimate[2]`;

const plotLabels = [
  [
    "Staff on duty",
    "Branch mean wait (minutes)",
    "All branches together",
    "By branch category",
    "Neighborhood",
    "Regional",
    "Observed neighborhood branch means",
    "Sample mean and 95% t interval",
    "Minutes",
  ],
  [
    "Số nhân viên trực",
    "Thời gian chờ trung bình (phút)",
    "Gộp tất cả chi nhánh",
    "Tách theo loại chi nhánh",
    "Khu phố",
    "Vùng",
    "Các trung bình quan sát của nhóm khu phố",
    "Trung bình mẫu và khoảng tin cậy t 95%",
    "Phút",
  ],
] as const;

function plots(lang: 0 | 1) {
  return `labels = ${JSON.stringify(plotLabels[lang])}
colors = ('#087367', '#9a3d1e')
markers = ('o', 'D')

def line_segment(ax, data, line, color, style='-'):
    limits = np.array([data[:, 0].min(), data[:, 0].max()])
    ax.plot(limits, line.intercept + line.slope * limits, linestyle=style, color=color)

scatter_fig, scatter_ax = plt.subplots(1, 2, figsize=(9, 4), sharex=True, sharey=True, layout='constrained')
scatter_ax[0].scatter(*pooled.T, color=colors[0], marker=markers[0])
line_segment(scatter_ax[0], pooled, all_fit, '#4d4d4d', '--')
for key, color, mark, label in zip(categories, colors, markers, labels[4:6]):
    data = groups[key]
    scatter_ax[1].scatter(*data.T, color=color, marker=mark, label=label)
    line_segment(scatter_ax[1], data, by_group[key], color)
for ax, heading in zip(scatter_ax, labels[2:4]):
    ax.set(title=heading, xlabel=labels[0], xlim=(3, 14), ylim=(3, 20))
scatter_ax[0].set_ylabel(labels[1])
scatter_ax[1].legend(loc='upper left')

interval_fig, interval_ax = plt.subplots(2, 1, figsize=(7, 4.5), sharex=True, layout='constrained')
levels = {}
for wait in raw:
    height = levels.get(wait, 0)
    interval_ax[0].scatter(wait, height, color=colors[0])
    levels[wait] = height + 1
mid, lo, hi = estimate
interval_ax[1].errorbar(mid, 0, xerr=[[mid-lo], [hi-mid]], fmt='o', capsize=7, color=colors[1])
for ax in interval_ax:
    ax.set(xlim=(4, 10), yticks=[], ylim=(-.8, 1.6))
interval_ax[0].set_title(labels[6])
interval_ax[1].set(title=labels[7], xlabel=labels[8])
plt.show()`;
}

function scenario(solution: boolean) {
  return `add_branch = ${solution ? "True" : "False"}
trial = {key: data.copy() for key, data in groups.items()}
if add_branch:
    trial['neighborhood'] = np.vstack([trial['neighborhood'], ${JSON.stringify(additionalBranch)}])
result = grouped_fits(trial)
revised = mean_interval(trial['neighborhood'][:, 1])
print(round(result['neighborhood'].slope, 4), np.round(revised, 3))
assert len(groups['neighborhood']) == 6
assert result['regional'].slope == by_group['regional'].slope
if add_branch:
    assert len(trial['neighborhood']) == 7
    np.testing.assert_allclose(result['neighborhood'].slope, -.00625)
    np.testing.assert_allclose(revised, [7.857142857, 5.443751930, 10.270533784])
    assert revised[2] - revised[1] > estimate[2] - estimate[1]`;
}

for (const [lang, locale] of [
  [0, "en"],
  [1, "vi"],
] as const) {
  const local = (en: string, vi: string) => (lang ? vi : en);
  for (const solution of [false, true]) {
    const cells: [kind: "markdown" | "code", source: string][] = [
      [
        "markdown",
        local(
          "# Staffing, waits and uncertainty\nThis fictional dataset has one row per branch in one week. Put the CSV beside this notebook. Use Python with NumPy, Matplotlib and SciPy. The category comparisons are descriptive; the data are not an experiment.",
          "# Nhân sự, thời gian chờ và độ bất định\nDữ liệu giả lập có một dòng cho mỗi chi nhánh trong một tuần. Đặt CSV cạnh notebook. Dùng Python có NumPy, Matplotlib và SciPy. Các so sánh theo loại chi nhánh chỉ có tính mô tả; số nhân viên trực không được phân công ngẫu nhiên.",
        ),
      ],
      ["code", setup],
      [
        "markdown",
        local(
          "## 1. Separate the observations before fitting\nCompute one pooled fit and two separate fits. Record the slope and its units. In the interval function, distinguish the standard deviation from the standard error and leave equal tails at the requested confidence level.",
          "## 1. Tách dữ liệu trước khi khớp đường\nTính một đường gộp và hai đường riêng. Ghi hệ số góc và đơn vị. Trong hàm tính khoảng, phân biệt độ lệch chuẩn với sai số chuẩn và chừa xác suất bằng nhau ở hai đuôi theo mức tin cậy.",
        ),
      ],
      ["code", calculations(solution, lang)],
      [
        "markdown",
        local(
          "## 2. Verify both calculations\nRun this cell before drawing. Do not change the expected values. Check the zero-variation and smaller-confidence cases as well.",
          "## 2. Kiểm tra hai phép tính\nChạy ô này trước khi vẽ. Không sửa kết quả kỳ vọng. Kiểm cả trường hợp không có độ phân tán và trường hợp dùng mức tin cậy thấp hơn.",
        ),
      ],
      ["code", verify],
      [
        "markdown",
        local(
          "## 3. Draw, label and interpret\nUse common scales. Separate the spread of the observed points from the interval for the mean. The interval illustrates a model for independent, comparable branches with approximately normal branch means; it does not measure customer-level waits.",
          "## 3. Vẽ, ghi nhãn và diễn giải\nDùng chung thang trục. Phân biệt độ phân tán của các điểm với khoảng cho trung bình. Khoảng minh họa mô hình trong đó các chi nhánh cùng loại độc lập và trung bình từng chi nhánh có phân bố gần chuẩn. Khoảng không mô tả thời gian chờ ở cấp khách hàng.",
        ),
      ],
      ["code", plots(lang)],
      [
        "markdown",
        local(
          "## 4. Test a changed sample\nSet the switch to True and run the cell. Compare the new slope, estimate and endpoints. Explain which group is unchanged and why a different branch mix does not establish a staffing effect.",
          "## 4. Thử thay đổi mẫu\nĐặt tùy chọn thành True rồi chạy ô. So hệ số góc, ước lượng và hai cận mới. Giải thích nhóm nào không đổi và vì sao thay đổi thành phần mẫu không xác định tác động của nhân sự.",
        ),
      ],
      ["code", scenario(solution)],
    ];
    if (solution)
      cells.push([
        "markdown",
        local(
          "The pooled slope is +0.99 minute per staff member; each separate slope is −0.74. The neighborhood mean is 7.00 minutes, with a 95% t interval of 5.52 to 8.48. The added branch pulls the neighborhood slope nearly flat and raises the mean to 7.86 (5.44 to 10.27). Its extra spread outweighs the increase in sample size here. None of the slopes describes a staffing intervention.",
          "Hệ số góc gộp là +0,99 phút cho mỗi nhân viên, còn từng hệ số riêng là −0,74. Trung bình nhóm khu phố là 7,00 phút, khoảng tin cậy t 95% từ 5,52 đến 8,48. Chi nhánh thêm vào làm đường nhóm khu phố gần nằm ngang và kéo trung bình lên 7,86 (5,44 đến 10,27). Trong ví dụ này, độ phân tán tăng đủ lớn để khoảng rộng ra dù cỡ mẫu tăng. Các hệ số không mô tả tác động của việc tăng nhân sự.",
        ),
      ]);
    const notebook = {
      cells: cells.map(([cell_type, source], i) => ({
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
    };
    writeFileSync(
      new URL(
        `relationships-${solution ? "solution" : "starter"}-${locale}.ipynb`,
        output,
      ),
      JSON.stringify(notebook, null, 1) + "\n",
    );
  }
}
