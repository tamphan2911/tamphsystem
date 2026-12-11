import { mkdirSync, writeFileSync } from "node:fs";
import {
  auditLog,
  auditMonths,
  channels,
  practiceWaits,
} from "../packages/db/prisma/learning-content/data-visualization/readability-data";
import { visualMaterials } from "../packages/db/prisma/learning-content/data-visualization/model";

const output = new URL(
  `../apps/web/public${visualMaterials}/`,
  import.meta.url,
);
mkdirSync(output, { recursive: true });
const write = (name: string, contents: string) =>
  writeFileSync(new URL(name, output), contents);
write(
  "caption-calibration.csv",
  [
    "request_id,channel,wait_minutes",
    ...channels.flatMap((channel) =>
      practiceWaits[channel].map(
        (wait, i) => `${channel}-${i + 1},${channel},${wait}`,
      ),
    ),
    "",
  ].join("\n"),
);
write(
  "quarter-chart-audit.csv",
  [
    "request_id,month,channel,status,wait_minutes",
    ...channels.flatMap((channel) =>
      auditLog[channel].flatMap((rows, m) =>
        rows.map(
          ([wait, status], i) =>
            `${channel}-${m + 1}-${i + 1},${auditMonths[m]},${channel},${status},${wait ?? ""}`,
        ),
      ),
    ),
    "",
  ].join("\n"),
);

type Cell = [type: "markdown" | "code", source: string];
function notebook(name: string, cells: Cell[]) {
  write(
    name,
    JSON.stringify(
      {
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
            language: "python",
            display_name: "Python 3",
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

const loadCalibration = `from collections import Counter
from csv import DictReader
from pathlib import Path
import matplotlib.pyplot as plt

with Path('caption-calibration.csv').open(encoding='utf-8', newline='') as source:
    rows = list(DictReader(source))
channels = ('desk', 'online')
assert len(rows) == len({row['request_id'] for row in rows})
assert all(row['channel'] in channels for row in rows)
data = {key: [int(r['wait_minutes']) for r in rows if r['channel'] == key] for key in channels}

def plain_plot():
    fig, axes = plt.subplots(1, 2, figsize=(8, 3), sharex=True, sharey=True, layout='constrained')
    for ax, key, label in zip(axes, channels, labels[:2]):
        ax.scatter(data[key], [1] * len(data[key]))
        ax.set(title=label, xlabel=labels[2], xlim=(2, 23), ylim=(0, 4.5))
    axes[0].set_ylabel(labels[3])
    return fig, axes

plain, plain_axes = plain_plot()
plt.show()`;

const verify = `expected = {'desk': {5:3, 10:2, 15:1, 20:1}, 'online': {5:1, 10:3, 15:2, 20:2}}
for key in channels:
    xs, ys = stack(data[key])
    assert xs == data[key] and dict(Counter(xs)) == expected[key]
    for wait, count in expected[key].items():
        assert sorted(y for x, y in zip(xs, ys) if x == wait) == list(range(1, count+1))
assert stack([]) == ([], [])
assert stack([0, 0, 5, 0]) == ([0, 0, 5, 0], [1, 2, 1, 3])`;

const render = `def stacked_plot(grayscale=False):
    colors = ('#262626', '#666666') if grayscale else ('#087367', '#9a3d1e')
    fig, axes = plt.subplots(1, 2, figsize=(8, 3.5), sharex=True, sharey=True, layout='constrained')
    for ax, key, label, color, marker in zip(axes, channels, labels[:2], colors, ('o', 'D')):
        xs, ys = stack(data[key])
        ax.scatter(xs, ys, color=color, marker=marker, s=55)
        ax.set(title=label, xlabel=labels[2], xlim=(2, 23), ylim=(0, 4.5), yticks=(1,2,3,4))
        freq = Counter(xs)
        print(label, sorted(freq.items()))
    axes[0].set_ylabel(labels[4])
    return fig, axes

color_chart, color_axes = stacked_plot()
gray_chart, gray_axes = stacked_plot(grayscale=True)
plt.show()`;

const loadProject = `from collections import Counter
from csv import DictReader
from pathlib import Path
import matplotlib.pyplot as plt

calendar = tuple(${JSON.stringify(auditMonths)})
channels = tuple(${JSON.stringify(channels)})
missing_reports = {('2025-11', 'online')}
with Path('quarter-chart-audit.csv').open(encoding='utf-8', newline='') as source:
    entries = list(DictReader(source))

def validate(rows):
    assert len(rows) == len({row['request_id'] for row in rows})
    for row in rows:
        assert row['month'] in calendar and row['channel'] in channels
        assert (row['month'], row['channel']) not in missing_reports
        assert row['status'] in ('on_time', 'late', 'open')
        assert row['wait_minutes'] == '' or int(row['wait_minutes']) >= 0

validate(entries)`;

for (const [lang, locale] of [
  [0, "en"],
  [1, "vi"],
] as const) {
  const local = (en: string, vi: string) => (lang ? vi : en);
  for (const solution of [false, true]) {
    const labels = lang
      ? [
          "Tại quầy",
          "Trực tuyến",
          "Thời gian chờ (phút)",
          "Vị trí cố định",
          "Vị trí trong chồng điểm",
        ]
      : ["Desk", "Online", "Wait (minutes)", "Fixed level", "Stack position"];
    const cells: Cell[] = [
      [
        "markdown",
        local(
          "# Make repeated waits visible\nPlace the calibration CSV beside this notebook. Use Python with Matplotlib. The raw chart uses one fixed vertical position.",
          "# Hiển thị đủ các lượt cùng thời gian chờ\nĐặt CSV luyện tập cạnh notebook. Dùng Python có Matplotlib. Hình chưa sửa đặt mọi điểm trên một độ cao.",
        ),
      ],
      ["code", `labels = ${JSON.stringify(labels)}\n${loadCalibration}`],
      [
        "markdown",
        local(
          "## 1. Repair the stack\nFor each exact recorded wait, count its occurrences so far. Return the original waits with integer positions starting at one within each stack.",
          "## 1. Sửa cách xếp điểm\nVới từng giá trị thời gian chờ, đếm số lần gặp đến lượt hiện tại. Giữ nguyên số phút và trả vị trí nguyên từ một trong từng chồng.",
        ),
      ],
      [
        "code",
        `def stack(waits):
    seen = Counter()
    xs, ys = [], []
    for wait in waits:
        xs.append(wait)
        seen[wait] += 1
        ys.append(${solution ? "seen[wait]" : "1"})
    return xs, ys`,
      ],
      [
        "markdown",
        local(
          "## 2. Check counts and edge cases",
          "## 2. Kiểm số lượt và trường hợp biên",
        ),
      ],
      ["code", verify],
      [
        "markdown",
        local(
          "## 3. Compare color and grayscale\nUse the frequency output to check both plots. Do not treat stack height as a second wait measure. Give the origin and limits of the numbers when writing your caption.",
          "## 3. So bản màu và bản xám\nDùng tần số in ra để kiểm cả hai hình. Không đọc chiều cao chồng điểm thành một số đo thời gian chờ khác. Khi viết chú thích, ghi nguồn và giới hạn của số liệu.",
        ),
      ],
      ["code", render],
      [
        "markdown",
        local(
          "## 4. Test a new observation on a copy\nEnable the switch, append one desk wait at 5 minutes and check that only that stack grows.",
          "## 4. Thử thêm một quan sát trên bản sao\nBật tùy chọn, thêm một lượt tại quầy chờ 5 phút và kiểm tra chỉ chồng điểm đó tăng.",
        ),
      ],
      [
        "code",
        `add_wait = ${solution ? "True" : "False"}
trial = {key: waits.copy() for key, waits in data.items()}
if add_wait:
    trial['desk'].append(5)
    xs, ys = stack(trial['desk'])
    assert [(x, y) for x, y in zip(xs, ys) if x == 5] == [(5,1), (5,2), (5,3), (5,4)]
    assert trial['online'] == data['online']
    assert len(data['desk']) == 7`,
      ],
    ];
    if (solution)
      cells.push([
        "markdown",
        local(
          "All 15 requests are visible. A stacked point's y position counts copies at the same minute. Neither the points nor the captions identify a cause of waiting differences.",
          "Cả 15 lượt đều hiện rõ. Vị trí y cho biết thứ tự của điểm trong các lượt cùng số phút. Các điểm và chú thích không xác định nguyên nhân chênh lệch thời gian chờ.",
        ),
      ]);
    notebook(
      `readability-${solution ? "solution" : "starter"}-${locale}.ipynb`,
      cells,
    );
  }
  notebook(`chart-audit-project-${locale}.ipynb`, [
    [
      "markdown",
      local(
        "# Service chart audit\nPlace the audit CSV beside this notebook. Use Python with Matplotlib. Read the submission requirements on Learn. The log is fictional. Missing reporting coverage and missing wait measurements are separate.",
        "# Kiểm tra biểu đồ dịch vụ\nĐặt CSV bài tổng hợp cạnh notebook. Dùng Python có Matplotlib. Đọc yêu cầu nộp bài trên Learn. Nhật ký là dữ liệu giả lập. Thiếu cả kỳ báo cáo khác với thiếu thời gian chờ của một lượt.",
      ),
    ],
    ["code", loadProject],
    [
      "markdown",
      local(
        "## 1. Reconcile outcome counts\nImplement a summary function that receives the rows, so you can reuse it on the changed data. Check the three status counts against all eligible rows. Produce a rate comparison and an exact-value table.",
        "## 1. Đối chiếu số lượt theo trạng thái\nViết hàm tóm tắt nhận danh sách dòng để dùng lại khi dữ liệu thay đổi. Kiểm tổng ba trạng thái bằng số lượt đủ điều kiện. Vẽ hình so tỷ lệ và lập bảng số liệu chính xác.",
      ),
    ],
    [
      "code",
      local(
        "# Write and call the outcome summary here.",
        "# Viết và gọi hàm tóm tắt kết quả tại đây.",
      ),
    ],
    [
      "markdown",
      local(
        "## 2. Show tied waits and the inclusive threshold\nUse only recorded first-response times for the distribution. Include exactly 8 minutes and state the number of unrecorded waits. Make the chart readable in grayscale.",
        "## 2. Hiển thị điểm trùng và tính cả ngưỡng\nChỉ dùng thời gian phản hồi đầu tiên đã ghi khi vẽ phân bố. Tính cả lượt đúng 8 phút và báo số lượt chưa ghi thời gian. Đảm bảo bản xám vẫn đọc được.",
      ),
    ],
    [
      "code",
      local(
        "# Build distribution charts and check counts here.",
        "# Vẽ biểu đồ phân bố và kiểm số lượt tại đây.",
      ),
    ],
    [
      "markdown",
      local(
        "## 3. Preserve reporting coverage\nUse the declared calendar and missing-report set. Compare reported counts on common axes. Add a short text alternative and an exact-value table with the missing month labeled.",
        "## 3. Giữ phạm vi báo cáo\nDùng lịch và tập kỳ thiếu đã khai báo. So số lượt trên cùng trục. Viết mô tả ngắn bằng chữ và bảng số liệu có ghi rõ tháng thiếu.",
      ),
    ],
    [
      "code",
      local(
        "# Build the completed-count series and chart here.",
        "# Lập chuỗi số lượt hoàn thành và vẽ tại đây.",
      ),
    ],
    [
      "markdown",
      local(
        "## 4. Test one change\nRerun your functions using the copied log below. Write checks for changed and unchanged outputs. Do not submit the code without the charts, tables and interpretation.",
        "## 4. Kiểm tra một thay đổi\nChạy lại các hàm trên bản sao dưới đây. Viết kiểm tra cho cả phần đổi và phần không đổi. Không nộp riêng mã mà thiếu biểu đồ, bảng và diễn giải.",
      ),
    ],
    [
      "code",
      `changed = entries + [{
    'request_id': 'scenario-desk',
    'month': '2025-12',
    'channel': 'desk',
    'status': 'open',
    'wait_minutes': '',
}]
validate(changed)
assert len(changed) == len(entries) + 1`,
    ],
  ]);
}
