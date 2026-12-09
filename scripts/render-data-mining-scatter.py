"""Plot the original dispatch exercise in both course languages."""

import csv
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt


root = Path(__file__).resolve().parents[1] / "apps/web/public/course-materials"
with (root / "practice/data-mining/dispatch-scatter.csv").open(newline="") as source:
    rows = list(csv.DictReader(source))

for lang, pooled, grouped, x_label, y_label, priority, standard in (
    ("en", "All batches", "By service", "Distance (km)", "Time to dispatch (minutes)", "Priority", "Standard"),
    ("vi", "Gộp các đợt", "Tách theo nhóm dịch vụ", "Quãng đường (km)", "Thời gian đến lúc xuất kho (phút)", "Ưu tiên", "Tiêu chuẩn"),
):
    fig, axes = plt.subplots(1, 2, figsize=(9, 4.1), layout="constrained")
    fig.patch.set_facecolor("#f7fafc")
    for axis, title in zip(axes, (pooled, grouped)):
        axis.set(title=title, xlabel=x_label, xlim=(0, 14), ylim=(20, 75),
                 xticks=range(0, 15, 2), yticks=range(20, 71, 10))
        axis.set_facecolor("white")
        axis.grid(color="#dce5ed")
        axis.set_axisbelow(True)
        axis.spines[["top", "right"]].set_visible(False)
    axes[0].set_ylabel(y_label)

    def scatter(axis, data, color, marker, label=None):
        axis.scatter(
            [float(row["distance_km"]) for row in data],
            [float(row["dispatch_minutes"]) for row in data],
            s=55, color=color, marker=marker, label=label, zorder=3,
        )

    scatter(axes[0], rows, "#314a6a", "o")
    scatter(axes[1], [r for r in rows if r["service"] == "priority"], "#175b96", "o", priority)
    scatter(axes[1], [r for r in rows if r["service"] == "standard"], "#a84622", "s", standard)
    axes[1].legend(loc="upper left", frameon=False)
    fig.savefig(root / "code-output" / f"data-mining-dispatch-scatter-{lang}.png", dpi=160)
    plt.close(fig)
