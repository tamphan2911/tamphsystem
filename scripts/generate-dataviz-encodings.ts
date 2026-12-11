import { mkdirSync, writeFileSync } from "node:fs";
import {
  branches,
  croppedBaseline,
} from "../packages/db/prisma/learning-content/data-visualization/encodings-data";
import { visualMaterials } from "../packages/db/prisma/learning-content/data-visualization/model";

const target = new URL(
  `../apps/web/public${visualMaterials}/`,
  import.meta.url,
);
mkdirSync(target, { recursive: true });
writeFileSync(
  new URL("branch-service-week.csv", target),
  [
    "branch,eligible,on_time",
    ...branches.map(
      ({ code, received, onTime }) => `${code},${received},${onTime}`,
    ),
    "",
  ].join("\n"),
);

const prepare = `from pathlib import Path
from csv import DictReader
import matplotlib.pyplot as plt

with Path('branch-service-week.csv').open(encoding='utf-8', newline='') as source:
    rows = [(r['branch'], int(r['eligible']), int(r['on_time'])) for r in DictReader(source)]

assert len({branch for branch, _, _ in rows}) == len(rows)
assert all(0 <= on_time <= eligible for _, eligible, on_time in rows)

def rates(rows):
    return {branch: (100 * on_time / eligible if eligible else None)
            for branch, eligible, on_time in rows}

base = rates(rows)
print(base)`;

const setup = (
  lang: number,
) => `branch_label, rate_label, target_label = ${JSON.stringify(lang === 1 ? ["Chi nhánh", "Hoàn tất đúng hạn (%)", "Mục tiêu 90%"] : ["Branch", "Completed on time (%)", "90% target"])}

def format_axes(ax, limits, title):
    ax.set(xlabel=branch_label, ylabel=rate_label, ylim=limits, title=title)
    ax.axhline(90, color='#423c36', linestyle='--', label=target_label)
    ax.legend(loc='lower right')
    ax.spines[['top', 'right']].set_visible(False)

def bar_panel(ax, values, lower, title):
    valid = [(name, value) for name, value in values.items() if value is not None]
    bars = ax.bar([name for name, _ in valid], [value for _, value in valid], color='#21766e')
    format_axes(ax, (lower, 100), title)
    return bars

fig, axes = plt.subplots(1, 2, figsize=(9, 4), layout='constrained')
bar_panel(axes[0], base, ${croppedBaseline}, ${JSON.stringify(lang === 1 ? "Ví dụ cắt trục" : "Cropped example")})
bar_panel(axes[1], base, 0, ${JSON.stringify(lang === 1 ? "Cột bắt đầu từ 0" : "Zero-based bars")})
plt.show()`;

const repair = (
  lang: number,
  solution: boolean,
) => `bar_min = ${solution ? 0 : croppedBaseline}
dot_min, dot_max = ${solution ? "85, 95" : "0, 100"}

fig_repaired, (bars_ax, dots_ax) = plt.subplots(1, 2, figsize=(9, 4), layout='constrained')
bars = bar_panel(bars_ax, base, bar_min, ${JSON.stringify(lang === 1 ? "Tỷ lệ theo chi nhánh" : "Rates by branch")})
dots_ax.plot(list(base), list(base.values()), linestyle='none', marker='o', markersize=7, color='#21766e')
format_axes(dots_ax, (dot_min, dot_max), ${JSON.stringify(lang === 1 ? "So sánh quanh 90%" : "Comparison around 90%")})
plt.show()`;

const check = `assert list(base) == ['A', 'B', 'C']
assert list(base.values()) == [88.0, 92.0, 90.0]
assert rates([('D', 0, 0)]) == {'D': None}
assert [bar.get_height() for bar in bars] == list(base.values())
assert bars_ax.get_ylim() == (0.0, 100.0)
assert dots_ax.get_ylim() == (85.0, 95.0)
assert base['B'] - base['A'] == 4.0`;

const scenario = (solution: boolean) => `new_b_on_time = ${solution ? 89 : 92}
variant = [(branch, n, new_b_on_time if branch == 'B' else done)
           for branch, n, done in rows]
new_rates = rates(variant)
print(new_rates)
print(sorted(new_rates, key=new_rates.get))
assert 0 <= new_b_on_time <= 100
assert rates(rows) == base${solution ? "\nassert new_rates['B'] == 89.0 and new_rates['A'] < new_rates['B'] < new_rates['C']" : ""}`;

for (const [lang, locale] of ["en", "vi"].entries()) {
  const select = (en: string, vi: string) => (lang === 1 ? vi : en);
  for (const solution of [false, true]) {
    const content: ["markdown" | "code", string][] = [
      [
        "markdown",
        select(
          "# Audit a branch service chart",
          "# Kiểm tra biểu đồ dịch vụ theo chi nhánh",
        ),
      ],
      [
        "markdown",
        select(
          "## 1. Read the source\nUse Jupyter Notebook and a Python kernel with matplotlib. Keep the course CSV next to this notebook. Every branch-week row contains eligible requests and how many were completed on time. An empty denominator means the rate is unknown.",
          "## 1. Đọc dữ liệu gốc\nDùng Jupyter Notebook và kernel Python có matplotlib. Đặt CSV của bài cùng thư mục với notebook. Mỗi dòng chi nhánh trong tuần có số yêu cầu đến hạn và số đã xong đúng hạn. Mẫu số bằng 0 thì chưa xác định được tỷ lệ.",
        ),
      ],
      ["code", prepare],
      [
        "markdown",
        select(
          "## 2. Compare the baseline\nRun both panels. The left panel is an intentionally misleading example, not a recommendation.",
          "## 2. So sánh mốc đầu trục\nChạy cả hai hình. Hình bên trái cố ý cắt trục để minh họa lỗi, không phải cách vẽ được khuyến nghị.",
        ),
      ],
      ["code", setup(lang)],
      [
        "markdown",
        select(
          "## 3. Repair the display\nSet a valid 0–100% bar axis and a labeled 85–95% dot position axis. Do not change base rates or the 90% reference. Then run the verification cell.",
          "## 3. Sửa cách trình bày\nĐặt thang cột đúng từ 0–100% và thang vị trí 85–95% có nhãn cho biểu đồ điểm. Không đổi tỷ lệ gốc hay đường 90%. Sau đó chạy ô kiểm tra.",
        ),
      ],
      ["code", repair(lang, solution)],
      ["code", check],
      [
        "markdown",
        select(
          "## 4. Check a changed input\nSet B's new numerator to 89 on the copied data. Predict the ordering before running the cell.",
          "## 4. Thử khi dữ liệu thay đổi\nTrên bản sao, đặt số đúng hạn của B là 89. Hãy dự đoán thứ tự các chi nhánh trước khi chạy ô.",
        ),
      ],
      ["code", scenario(solution)],
      ...(solution
        ? [
            [
              "markdown",
              select(
                "B exceeds A by 4 percentage points in the original, not 50%. In the scenario B is 89%, between A and C. A one-week comparison does not establish a sustained difference or its cause.",
                "Trong dữ liệu gốc, B cao hơn A 4 điểm phần trăm, không phải 50%. Sau thay đổi, B là 89%, nằm giữa A và C. So sánh một tuần không cho biết chênh lệch có kéo dài hay nguyên nhân của nó.",
              ),
            ] as const,
          ]
        : []
      ).map(([type, source]): ["markdown", string] => [type, source]),
    ];
    const cells = content.map(([cell_type, source], index) => ({
      cell_type,
      source,
      id: `step-${index + 1}`,
      metadata: {},
      ...(cell_type === "code" && { execution_count: null, outputs: [] }),
    }));
    writeFileSync(
      new URL(
        `encodings-${solution ? "solution" : "starter"}-${locale}.ipynb`,
        target,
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
}
