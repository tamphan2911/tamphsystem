"""Generate and verify the localized opening-lab notebooks for author review."""

from argparse import ArgumentParser
from json import dumps
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1] / "packages/db/prisma/learning-content/ecommerce/drafts/notebooks"
TITLE = {
    "en": "Commerce Analytics: one outcome per assigned shopper",
    "vi": "Phân tích thương mại điện tử: mỗi người đã phân nhóm chỉ có một kết quả",
}
TEXT = {
    "en": [
        "Use Jupyter Notebook and run the cells in order. No external files or packages are needed. All records are fictional. Each user is assigned to one arm before any events occur. The measurement window includes 1 to 7 June 2026, UTC, inclusive.",
        "### 1. Read the data\n`assignment` has one row per user; `events` has one row per event, so the same user can appear more than once. Read both printed samples. The final event falls outside the window and one control event is repeated.",
        "### 2. Set a purchase flag\nFilter to purchase events within the window and build a set of distinct user IDs. A user in the set has an outcome of 1; everyone else has an outcome of 0. In the starter, replace the empty placeholder set. Preserve users with no event in the denominator.",
        "### 3. Compare the assigned groups\nCompute treatment minus control, not the reverse. Use unpooled binomial standard errors for an approximate interval. Only interpret this approximation when every arm has at least 10 conversions and 10 nonconversions. Audit the sample size before interpreting any improvement.",
        "### 4. Check your work\nOnly after coding: expect 20 and 27 conversions out of 100 in each group, a 7-point difference, and an interval crossing zero. Then change only the final event date to 7 June and explain why the treatment numerator increases by one. Reset the date before handing in the notebook.",
    ],
    "vi": [
        "Dùng Jupyter Notebook và chạy các ô theo thứ tự. Không cần tệp hay thư viện ngoài. Toàn bộ hồ sơ là giả định. Mỗi người chỉ được phân vào một nhóm, trước khi có sự kiện. Kỳ đo tính cả ngày 1 và 7 tháng 6 năm 2026 theo giờ UTC.",
        "### 1. Đọc dữ liệu\n`assignment` có một dòng cho mỗi người; `events` có một dòng cho mỗi sự kiện nên một người có thể xuất hiện nhiều lần. Đọc hai mẫu sẽ in ra. Sự kiện cuối nằm ngoài kỳ và có một sự kiện lặp ở nhóm đối chứng.",
        "### 2. Tạo cờ đã mua\nChỉ lấy sự kiện mua trong kỳ và gom mã người vào một tập hợp không trùng. Người có mặt trong tập nhận 1, các trường hợp còn lại nhận 0. Trong bản bài tập, thay tập rỗng bằng tập bạn vừa tạo. Vẫn phải tính cả người không có sự kiện vào mẫu số.",
        "### 3. So sánh theo nhóm đã phân\nLấy tỷ lệ nhóm thử trừ nhóm đối chứng, không làm ngược. Tính sai số chuẩn không gộp để lập khoảng tin cậy xấp xỉ. Chỉ diễn giải phép xấp xỉ nếu mỗi nhóm có ít nhất 10 người mua và 10 người không mua. Kiểm tra mẫu trước khi kết luận có tăng.",
        "### 4. Kiểm tra kết quả\nSau khi lập trình xong, đối chiếu: 20 và 27 người mua trên 100 người mỗi nhóm, chênh 7 điểm phần trăm; khoảng tin cậy vẫn chứa 0. Sau đó chỉ đổi ngày của sự kiện cuối sang 07/06 và giải thích vì sao tử số nhóm thử tăng một. Đặt lại ngày cũ trước khi nộp.",
    ],
}

DATA = '''from datetime import date
from math import sqrt

assignment = {f"C{i:03}": "control" for i in range(100)}
assignment.update({f"T{i:03}": "treatment" for i in range(100)})
events = [(f"C{i:03}", "purchase", "2026-06-03") for i in range(20)]
events += [(f"T{i:03}", "purchase", "2026-06-04") for i in range(27)]
events += [("C003", "purchase", "2026-06-03"),
           ("C020", "product_view", "2026-06-04"),
           ("T027", "purchase", "2026-06-08")]
start, end = date(2026, 6, 1), date(2026, 6, 7)
assert len(assignment) == 200
assert all(user in assignment for user, _, _ in events)
print(list(assignment.items())[:2], events[-3:])'''

FLAG = '''purchased = {
    user for user, event, when in events
    if event == "purchase" and start <= date.fromisoformat(when) <= end
}'''
SUMMARY = '''groups = ("control", "treatment")
counts = {}
for arm in groups:
    assigned = [user for user, group in assignment.items() if group == arm]
    counts[arm] = (sum(user in purchased for user in assigned), len(assigned))

rates = {arm: y / n for arm, (y, n) in counts.items()}
lift = rates["treatment"] - rates["control"]
print(counts, {arm: f"{rate:.0%}" for arm, rate in rates.items()})
print(f"Treatment - control: {100 * lift:.1f} pp")

large_enough = all(min(y, n - y) >= 10 for y, n in counts.values())
if large_enough:
    se = sqrt(sum(rates[arm] * (1 - rates[arm]) / counts[arm][1] for arm in groups))
    interval = (lift - 1.96 * se, lift + 1.96 * se)
    print(f"95% CI: {interval[0] * 100:.2f} to {interval[1] * 100:.2f} pp")
else:
    interval = None'''

CHECK = '''checks = {
    "denominator": all(n == 100 for _, n in counts.values()),
    "deduplicate_control": counts["control"][0] == 20,
    "restrict_treatment_window": counts["treatment"][0] == 27,
    "interval_crosses_zero": interval is not None and interval[0] < 0 < interval[1],
}
print(checks)'''


def cell(kind, index, source):
    common = {"cell_type": kind, "id": f"commerce-start-{index}", "metadata": {}, "source": source.splitlines(keepends=True)}
    return {**common, "execution_count": None, "outputs": []} if kind == "code" else common


def notebook(lang, solved):
    t = TEXT[lang]
    placeholder = "Replace with your set comprehension." if lang == "en" else "Thay bằng biểu thức tạo tập hợp của bạn."
    summary_comment = "Always anchor the calculation to assignment." if lang == "en" else "Luôn lấy bảng phân nhóm làm gốc khi tính."
    parts = [("markdown", f"# {TITLE[lang]}\n\n{t[0]}"), ("markdown", t[1]), ("code", DATA), ("markdown", t[2]),
             ("code", FLAG if solved else f"# TODO: {placeholder}\npurchased = set()"),
             ("markdown", t[3]), ("code", f"# {summary_comment}\n{SUMMARY}"), ("markdown", t[4]), ("code", CHECK)]
    cells = [cell(kind, i, source) for i, (kind, source) in enumerate(parts)]
    data = {"cells": cells, "metadata": {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"}, "language_info": {"name": "python"}}, "nbformat": 4, "nbformat_minor": 5}
    namespace = {}
    for row in cells:
        if row["cell_type"] == "code":
            exec("".join(row["source"]), namespace)
    assert namespace["checks"]["denominator"]
    if solved:
        assert all(namespace["checks"].values())
        assert abs(namespace["lift"] - .07) < 1e-9
        namespace["events"][-1] = ("T027", "purchase", "2026-06-07")
        exec(FLAG, namespace)
        exec(SUMMARY, namespace)
        assert namespace["counts"]["treatment"] == (28, 100)
    return data


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify committed notebooks without overwriting them.")
    args = parser.parse_args()
    if not args.check:
        ROOT.mkdir(exist_ok=True)
    for language in TEXT:
        for solution in (False, True):
            variant = "solution" if solution else "starter"
            output = ROOT / f"checkout-experiment-{variant}-{language}.ipynb"
            text = dumps(notebook(language, solution), ensure_ascii=False, indent=1) + "\n"
            if args.check:
                assert output.read_text(encoding="utf-8") == text, output
            else:
                output.write_text(text, encoding="utf-8")
