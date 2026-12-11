import { mkdirSync, writeFileSync } from "node:fs";
import {
  outcomes,
  serviceMix,
} from "../packages/db/prisma/learning-content/data-visualization/comparisons-data";
import { visualMaterials } from "../packages/db/prisma/learning-content/data-visualization/model";

const root = new URL(`../apps/web/public${visualMaterials}/`, import.meta.url);
mkdirSync(root, { recursive: true });
writeFileSync(
  new URL("branch-channel-week.csv", root),
  [
    "branch,channel,on_time,late,open",
    ...serviceMix.map((r) =>
      [r.branch, r.channel, ...outcomes.map((k) => r[k])].join(","),
    ),
    "",
  ].join("\n"),
);

const prepare = `from pathlib import Path
from csv import DictReader
from collections import defaultdict
from math import isclose
import matplotlib.pyplot as plt

outcomes = ('on_time', 'late', 'open')
with Path('branch-channel-week.csv').open(encoding='utf-8', newline='') as source:
    rows = [{**r, **{key: int(r[key]) for key in outcomes}} for r in DictReader(source)]

assert len({(r['branch'], r['channel']) for r in rows}) == len(rows)
assert all(r[key] >= 0 for r in rows for key in outcomes)

def by_branch(rows):
    counts = defaultdict(lambda: dict.fromkeys(outcomes, 0))
    for row in rows:
        for key in outcomes:
            counts[row['branch']][key] += row[key]
    return dict(counts)`;

const complete = (solution: boolean) => `def parts(counts):
    total = sum(counts[key] for key in outcomes)
    ${solution ? "return total, ({key: 100 * counts[key] / total for key in outcomes} if total else None)" : "return total, None"}

branch = by_branch(rows)
summary = {name: parts(counts) for name, counts in branch.items()}
network = {key: sum(counts[key] for counts in branch.values()) for key in outcomes}
n_network, network_shares = parts(network)
print(summary)
print(n_network, network_shares)`;

const verification = `assert parts({'on_time': 0, 'late': 0, 'open': 0}) == (0, None)
assert parts({'on_time': 0, 'late': 2, 'open': 0})[1]['on_time'] == 0
assert {name: n for name, (n, _) in summary.items()} == {'A': 400, 'B': 100, 'C': 200}
assert all(shares is not None for _, shares in summary.values())
assert [shares['on_time'] for _, shares in summary.values()] == [88, 92, 90]
assert all(isclose(sum(shares.values()), 100) for _, shares in summary.values())
assert isclose(network_shares['on_time'], 100 * 624 / 700)`;

const chartCode = (
  text: readonly string[],
) => `branch_label, count_label, rate_label, mix_label, workload_title, rates_title, mix_title, channel_title, desk_label, online_label, on_label, late_label, open_label = ${JSON.stringify(text)}

def trim(ax):
    ax.spines[['top', 'right']].set_visible(False)

fig, (count_ax, rate_ax) = plt.subplots(1, 2, figsize=(9, 4), layout='constrained')
count_order = sorted(summary, key=lambda name: summary[name][0], reverse=True)
rate_order = sorted(summary, key=lambda name: summary[name][1]['on_time'], reverse=True)
count_ax.bar(count_order, [summary[b][0] for b in count_order], color='#21766e')
count_ax.set(xlabel=branch_label, ylabel=count_label, ylim=(0,450), title=workload_title)
rate_ax.plot(rate_order, [summary[b][1]['on_time'] for b in rate_order], 'o', color='#21766e')
rate_ax.set(xlabel=branch_label, ylabel=rate_label, ylim=(85,95), title=rates_title)
for ax in (count_ax, rate_ax):
    trim(ax)
plt.show()

fig_mix, mix_ax = plt.subplots(figsize=(7, 4), layout='constrained')
names = sorted(summary)
labels = [f'{b} (n={summary[b][0]})' for b in names]
base = [0.0 for _ in names]
for key, label, tint, hatch in zip(outcomes, (on_label, late_label, open_label), ('#21766e','#b27a27','#e9e5dc'), ('','//','..')):
    heights = [summary[b][1][key] for b in names]
    mix_ax.bar(labels, heights, bottom=base, label=label, color=tint, edgecolor='#343637', hatch=hatch)
    base = [a + h for a, h in zip(base, heights)]
mix_ax.set(xlabel=branch_label, ylabel=mix_label, ylim=(0,100), title=mix_title)
mix_ax.legend(loc='upper center', bbox_to_anchor=(0.5, -0.16), ncols=3)
trim(mix_ax)
plt.show()

fig_channel, channel_ax = plt.subplots(figsize=(7, 4), layout='constrained')
per_channel = {(r['branch'], r['channel']): parts(r) for r in rows}
for channel, label, shift, marker, tint in [('desk',desk_label,-0.08,'o','#21766e'), ('online',online_label,0.08,'D','#9e4f1b')]:
    current = [(i + shift, per_channel[b, channel][1]['on_time'])
               for i, b in enumerate(names) if per_channel[b, channel][1] is not None]
    channel_ax.plot([x for x, _ in current],[y for _, y in current], linestyle='none', marker=marker, color=tint, label=label)
channel_ax.set(xticks=range(len(names)),xticklabels=names,xlabel=branch_label,ylabel=rate_label,ylim=(75,100),title=channel_title)
channel_ax.legend(loc='lower right')
trim(channel_ax)
plt.show()

for r in rows:
    n, share = parts(r)
    print(r['branch'], r['channel'], r['on_time'], n, share['on_time'] if share else None)`;

const scenario = (solution: boolean) => `added_open = ${solution ? 2 : 0}
amended = [{**r, 'open': r['open'] + added_open} if (r['branch'], r['channel']) == ('B', 'online') else dict(r) for r in rows]
revised = by_branch(amended)
n_b, b_shares = parts(revised['B'])
network_revised = {key: sum(counts[key] for counts in revised.values()) for key in outcomes}
n_revised, revised_shares = parts(network_revised)
print(n_b, b_shares['on_time'], n_revised, revised_shares['on_time'])
assert by_branch(rows) == branch${solution ? "\nassert n_b == 102 and isclose(b_shares['on_time'], 100 * 92 / 102)\nassert n_revised == 702 and isclose(revised_shares['on_time'], 100 * 624 / 702)\nassert b_shares['on_time'] > summary['C'][1]['on_time']" : ""}`;

const text = [
  [
    "Branch",
    "Requests due (count)",
    "On-time rate (%)",
    "Share of branch requests (%)",
    "Workload",
    "On-time outcome",
    "Outcome mix",
    "On-time outcome by channel",
    "Desk",
    "Online",
    "On time",
    "Completed late",
    "Still open",
  ],
  [
    "Chi nhánh",
    "Yêu cầu đến hạn (số lượt)",
    "Tỷ lệ đúng hạn (%)",
    "Tỷ trọng trong chi nhánh (%)",
    "Khối lượng",
    "Kết quả đúng hạn",
    "Cơ cấu kết quả",
    "Tỷ lệ đúng hạn theo kênh",
    "Tại quầy",
    "Trực tuyến",
    "Đúng hạn",
    "Hoàn tất trễ",
    "Chưa hoàn tất",
  ],
];

for (const [lang, locale] of ["en", "vi"].entries())
  for (const solution of [false, true]) {
    const t = (en: string, vi: string) => (lang ? vi : en);
    const content: ["markdown" | "code", string][] = [
      [
        "markdown",
        t(
          "# Compare service workload and outcome mix",
          "# So sánh khối lượng và cơ cấu kết quả dịch vụ",
        ),
      ],
      [
        "markdown",
        t(
          "## 1. Read the data\nUse Jupyter Notebook and a Python kernel with matplotlib. Keep branch-channel-week.csv beside the notebook. The three outcome counts are exclusive and cover all requests whose deadlines fell in the same fictional week.",
          "## 1. Đọc dữ liệu\nMở bằng Jupyter Notebook và kernel Python có matplotlib. Đặt branch-channel-week.csv cùng thư mục với notebook. Ba cột kết quả không trùng nhau và bao phủ mọi yêu cầu đến hạn trong cùng tuần giả lập.",
        ),
      ],
      ["code", prepare],
      [
        "markdown",
        t(
          "## 2. Compute the denominator and shares\nComplete parts: the second return value must map each outcome to its percentage of the row total. Return None for the shares when total is zero. This function is used at branch, channel and network levels.",
          "## 2. Tính mẫu số và tỷ trọng\nHoàn thành parts: giá trị thứ hai phải là bảng tỷ lệ phần trăm của từng kết quả trên tổng. Nếu tổng bằng 0, trả None cho phần tỷ lệ. Hàm được dùng ở cấp chi nhánh, kênh và toàn mạng.",
        ),
      ],
      ["code", complete(solution)],
      ["code", verification],
      [
        "markdown",
        t(
          "## 3. Read the charts and the printed counts\nExplain the two rankings, then compare A and B's late results as both counts and shares. Use the channel chart and printed denominators to explain why B is ahead overall but behind A online. Do not attribute the difference to staff performance.",
          "## 3. Đọc biểu đồ và số đếm\nGiải thích hai thứ tự xếp hạng rồi so kết quả hoàn tất trễ của A và B bằng số lượt lẫn tỷ trọng. Dùng hình theo kênh và mẫu số in ra để giải thích vì sao B đứng trên khi tính chung nhưng thấp hơn A ở kênh trực tuyến. Không quy chênh lệch cho năng lực nhân viên.",
        ),
      ],
      ["code", chartCode(text[lang]!)],
      [
        "markdown",
        t(
          "## 4. Repeat on a changed copy\nSet added_open to 2. Before running, predict the affected denominators and whether B stays above C. Do not change source rows or the original CSV.",
          "## 4. Thử lại trên bản sao có thay đổi\nĐặt added_open bằng 2. Trước khi chạy, dự đoán mẫu số nào đổi và B còn đứng trên C không. Không sửa các dòng gốc hay CSV.",
        ),
      ],
      ["code", scenario(solution)],
    ];
    if (solution)
      content.push([
        "markdown",
        t(
          "Workload is A, C, B; overall on-time rates are B, C, A. A's late outcomes are 37/400 and B's are 5/100. Network share is 624/700; with the two new requests it is 624/702. B is 92/102, just above C's 90%. The channel-specific comparison is descriptive.",
          "Theo khối lượng: A, C, B; theo tỷ lệ đúng hạn: B, C, A. Hoàn tất trễ là 37/400 ở A và 5/100 ở B. Tỷ lệ toàn mạng là 624/700; sau khi thêm hai lượt là 624/702. B là 92/102, nhỉnh hơn 90% của C. Phép so theo từng kênh chỉ mang tính mô tả.",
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
        `comparisons-${solution ? "solution" : "starter"}-${locale}.ipynb`,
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
