"""Build the bilingual Python for Finance supplements from original examples.

Run: python scripts/prepare-python-finance-guides.py
Requires ReportLab, NumPy, pandas, Matplotlib, and scikit-learn.
"""

import json
import os
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urljoin
from xml.sax.saxutils import escape, quoteattr

from matplotlib import get_data_path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    Image,
    PageBreak,
    Paragraph,
    Preformatted,
    SimpleDocTemplate,
    Spacer,
)

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = json.loads(
    (ROOT / "packages/db/prisma/learning-content/uel/python-finance-readings.json")
    .read_text(encoding="utf-8")
)
DEST = ROOT / "apps/web/public/course-materials/further-reading"


@dataclass(frozen=True)
class Example:
    case: tuple[str, str]
    method: tuple[str, str]
    practice: tuple[str, str]
    dependencies: str
    code: str
    output: str
    figure: str | None = None


EXAMPLES = {
    "collections": Example(
        case=(
            "The reporting team receives three account rows. One balance is blank and one is a confirmed zero. Amounts are in VND.",
            "Nhóm lập báo cáo nhận ba dòng tài khoản. Một tài khoản chưa có số dư, một tài khoản có số dư bằng 0 đã được xác nhận. Các khoản tiền tính bằng đồng.",
        ),
        method=(
            "DictReader leaves account codes as text. Convert only the populated balances to integers. The reported total covers two of the three accounts.",
            "DictReader giữ mã tài khoản ở dạng chuỗi. Chỉ đổi những ô có số dư sang kiểu số nguyên. Tổng trên báo cáo hiện mới bao gồm hai trong ba tài khoản.",
        ),
        practice=(
            "Fill the blank balance for 0045 with 17, then rerun. The count should become 3 and the total 121 VND. Confirm the IDs still have four digits.",
            "Điền 17 vào số dư của mã 0045, rồi chạy lại. Kết quả phải có 3 tài khoản và tổng là 121 đồng. Kiểm tra các mã vẫn có đủ bốn chữ số.",
        ),
        dependencies="",
        code="""from csv import DictReader
from io import StringIO

csv_text = "account_id,balance\\n0012,104\\n0045,\\n0007,0"
rows = list(DictReader(StringIO(csv_text)))
known = [int(row["balance"]) for row in rows if row["balance"]]
print("IDs:", *[row["account_id"] for row in rows])
print("Known / total:", len(known), sum(known))""",
        output="IDs: 0012 0045 0007\nKnown / total: 2 104",
    ),
    "panels": Example(
        case=(
            "A report lists returns for assets A and B in two periods. Keep the row order and compare each row with the average of its own asset. Returns are in percent.",
            "Báo cáo ghi lợi suất của hai tài sản A và B trong hai kỳ. Giữ nguyên thứ tự dòng và so lợi suất từng dòng với trung bình của chính tài sản đó. Lợi suất tính theo phần trăm.",
        ),
        method=(
            "groupby computes one mean per asset; transform aligns those means to the original rows. Asset B's second return is 1 percentage point below its own mean of 9%.",
            "groupby chia dòng theo mã tài sản. transform đưa trung bình của từng nhóm về đúng dòng ban đầu. Lợi suất kỳ sau của B thấp hơn mức trung bình 9% đúng 1 điểm phần trăm.",
        ),
        practice=(
            "Add an asset C with one observation. Its deviation must be zero. Confirm that adding C changes neither A nor B.",
            "Thêm tài sản C chỉ có một quan sát. Chênh lệch của C phải bằng 0. Kiểm tra kết quả của A và B không đổi.",
        ),
        dependencies="pandas",
        code="""import pandas as pd

data = pd.DataFrame({
    "asset": ["A", "B", "A", "B"], "return_pct": [2, 10, 6, 8]
})
mean = data.groupby("asset")["return_pct"].transform("mean")
deviation = data["return_pct"] - mean
print("Deviation (pp):", *(f"{value:.1f}" for value in deviation))""",
        output="Deviation (pp): -2.0 1.0 2.0 -1.0",
    ),
    "volatility": Example(
        case=(
            "The risk desk compares two equal-size forecast errors and checks four simulated prices against a threshold of 95 thousand VND.",
            "Nhóm quản lý rủi ro so sánh hai sai số có cùng độ lớn và kiểm tra bốn giá cuối kỳ mô phỏng với ngưỡng 95 nghìn đồng.",
        ),
        method=(
            "Squaring makes the variance contribution the same for errors of −2 and +2 percentage points. The strict price rule excludes a price exactly at 95.",
            "Bình phương làm cho sai số −2 và +2 điểm phần trăm đóng góp như nhau vào phương sai. Khi đếm giá dưới ngưỡng, không tính giá đúng 95.",
        ),
        practice=(
            "Replace the price of 95 with 94. Three of four simulations now fall below the threshold. Separately try a shock of zero and explain why the variance can still be positive.",
            "Đổi giá 95 thành 94. Khi đó có ba trong bốn kịch bản xuống dưới ngưỡng. Sau đó thử sai số bằng 0 và giải thích vì sao phương sai vẫn có thể dương.",
        ),
        dependencies="",
        code="""errors = [-2, 2]
variance = [0.2 + 0.1 * error**2 + 0.8 * 4 for error in errors]
prices = [92, 95, 96, 89]
count = sum(price < 95 for price in prices)
print("Next variance (pp squared):", *(f"{v:.1f}" for v in variance))
print("Below threshold:", count, "of", len(prices))""",
        output="Next variance (pp squared): 3.8 3.8\nBelow threshold: 2 of 4",
    ),
    "workflow": Example(
        case=(
            "A trading desk sells 40 shares at 25,000 VND each. It pays 0.25% of gross proceeds plus 1,200 VND. Reproduce the net amount in a fresh interpreter or notebook kernel.",
            "Bộ phận giao dịch bán 40 cổ phiếu với giá 25.000 đồng mỗi cổ phiếu. Phí gồm 0,25% tổng tiền bán và 1.200 đồng cố định. Hãy tái lập số tiền thực nhận bằng trình thông dịch hoặc nhân notebook mới.",
        ),
        method=(
            "Enter amounts and rates as Decimal values from text. The example rounds the total fee to the nearest VND, with half rounded up. In a notebook, compare sys.executable with the terminal interpreter, then restart the kernel and run all cells.",
            "Tạo giá trị Decimal từ chuỗi để nhập tiền và tỷ lệ. Ví dụ làm tròn tổng phí đến đồng gần nhất, với phần lẻ đúng 0,5 được làm tròn lên. Đối chiếu sys.executable trong notebook và terminal, rồi khởi động lại nhân và chạy toàn bộ các ô.",
        ),
        practice=(
            "Change the quantity to 60 and rerun from a clean state. The fee should be 4,950 VND and net proceeds 1,495,050 VND. Record the interpreter path when sharing the result.",
            "Đổi số lượng thành 60 rồi chạy lại từ trạng thái sạch. Phí phải là 4.950 đồng và tiền thực nhận là 1.495.050 đồng. Ghi lại đường dẫn trình thông dịch khi chia sẻ kết quả.",
        ),
        dependencies="",
        code="""from decimal import Decimal, ROUND_HALF_UP

price, quantity = Decimal("25000"), 40
fee_rate, fixed_fee = Decimal("0.0025"), Decimal("1200")
gross = price * quantity
fee = (gross * fee_rate + fixed_fee).quantize(
    Decimal("1"), rounding=ROUND_HALF_UP
)
print(f"Gross: {gross:.0f} VND")
print(f"Total fee: {fee:.0f} VND")
print(f"Net proceeds: {gross - fee:.0f} VND")""",
        output="""Gross: 1000000 VND
Total fee: 3700 VND
Net proceeds: 996300 VND""",
    ),
    "numpy": Example(
        case=(
            "A quote feed contains six scheduled closing prices in thousand VND per share. A missing price invalidates both adjacent returns. Keep the five return positions aligned with their scheduled intervals.",
            "Nguồn dữ liệu có sáu mức giá đóng cửa theo lịch, đơn vị nghìn đồng mỗi cổ phiếu. Một giá bị thiếu làm cho hai tỷ suất liền kề không tính được. Giữ năm vị trí tỷ suất tương ứng với năm khoảng theo lịch.",
        ),
        method=(
            "The two slices pair each price with the next scheduled price. The mask keeps finite positive prices on both sides. A return is 100 times (new price divided by old price minus 1). A repeated price produces an observed zero return.",
            "Hai lát cắt ghép mỗi giá với mức giá kế tiếp theo lịch. Mặt nạ chỉ giữ cặp có giá hữu hạn và dương ở cả hai đầu. Tỷ suất bằng 100 nhân với (giá mới chia giá cũ trừ 1). Hai mức giá bằng nhau cho tỷ suất 0 được quan sát.",
        ),
        practice=(
            "Replace the last closing price with 103.95. The last return becomes -1.00%. Three intervals still have valid returns and two remain unavailable.",
            "Đổi giá đóng cửa cuối thành 103,95. Tỷ suất cuối là -1,00%. Vẫn có ba khoảng tính được tỷ suất và hai khoảng thiếu kết quả.",
        ),
        dependencies="numpy",
        code="""import numpy as np

close = np.array([100, 104, np.nan, 102, 105, 105], dtype=float)
old, new = close[:-1], close[1:]
valid = np.isfinite(old) & np.isfinite(new) & (old > 0) & (new > 0)
ratios = np.full(old.shape, np.nan)
np.divide(new, old, out=ratios, where=valid)
returns = 100 * (ratios - 1)
print("Returns (%):", *(f"{x:.2f}" if ok else "NA"
                        for x, ok in zip(returns, valid)))
print("Valid / missing:", valid.sum(), (~valid).sum())""",
        output="""Returns (%): 4.00 NA NA 2.94 0.00
Valid / missing: 3 2""",
    ),
    "pandas": Example(
        case=(
            "Four positions must survive a lookup by asset code. Exposures are in million VND. The value for 012 is missing, and the lookup has no entry for that asset. Preserve leading zeros and count unmatched rows.",
            "Bốn vị thế cần được giữ lại sau khi tra nhóm theo mã tài sản. Dư nợ tính bằng triệu đồng. Mã 012 thiếu giá trị dư nợ và không có trong bảng tra. Giữ các số 0 ở đầu mã và đếm số dòng không khớp.",
        ),
        method=(
            "A left join retains all positions. The lookup must have at most one row per code. The audit column identifies missing classifications; the exposure sum uses all observed amounts, including an observed zero. Missing amounts do not count as observations.",
            "Phép nối trái giữ toàn bộ vị thế. Mỗi mã chỉ được có tối đa một dòng trong bảng tra. Cột kiểm tra chỉ ra vị thế chưa phân nhóm; tổng dư nợ dùng mọi giá trị đã ghi nhận, kể cả 0. Giá trị thiếu không được tính là quan sát.",
        ),
        practice=(
            "Set the exposure of 012 to 5. The observed total becomes 47 million VND, and the row remains unmatched. Add a duplicate lookup row for 001 and confirm the join raises a MergeError.",
            "Đổi dư nợ của mã 012 thành 5. Tổng quan sát tăng lên 47 triệu đồng, còn dòng đó vẫn chưa khớp. Thêm một dòng trùng mã 001 trong bảng tra và kiểm tra phép nối báo lỗi MergeError.",
        ),
        dependencies="pandas",
        code="""import pandas as pd

positions = pd.DataFrame({
    "asset": ["001", "009", "012", "001"],
    "exposure": [30, 0, None, 12],
})
lookup = pd.DataFrame({"asset": ["001", "009"],
                       "group": ["bond", "deposit"]})
audit = positions.merge(lookup, on="asset", how="left",
                        validate="many_to_one", indicator=True)
assert len(audit) == len(positions)
print("Unmatched rows:", audit["_merge"].eq("left_only").sum())
print(f"Observed exposures: {audit.exposure.count()} of {len(audit)}")
print(f"Observed total: {audit.exposure.sum(min_count=1):.0f} million VND")""",
        output="""Unmatched rows: 1
Observed exposures: 3 of 4
Observed total: 42 million VND""",
    ),
    "visualization": Example(
        case=(
            "A risk desk has nine scheduled daily portfolio returns in percent. Check how many observed days meet the loss threshold of -1%. Leave the missing day outside the histogram and denominator.",
            "Bộ phận rủi ro có chín tỷ suất danh mục theo lịch, tính bằng phần trăm. Kiểm tra số ngày quan sát có tỷ suất từ -1% trở xuống. Loại ngày thiếu khỏi histogram và mẫu số.",
        ),
        method=(
            "With these bin edges, -1.0 is in the [-1, 0) bin. It also meets the inclusive loss threshold. Count directly on the observations when a threshold touches a bin boundary. The saved chart has counts on the vertical axis.",
            "Với các mốc chia này, -1,0 nằm trong khoảng [-1; 0). Giá trị đó vẫn thỏa điều kiện lỗ từ -1% trở xuống. Hãy đếm trực tiếp trên dữ liệu khi ngưỡng trùng ranh giới khoảng. Trục đứng của biểu đồ là số ngày.",
        ),
        practice=(
            "Replace -1.0 with -0.99. The bin counts stay the same, while the threshold count falls from 3 to 2 of 8.",
            "Đổi -1,0 thành -0,99. Số ngày trong từng khoảng không đổi, còn số ngày chạm ngưỡng giảm từ 3 xuống 2 trên 8 ngày.",
        ),
        dependencies="matplotlib numpy",
        code="""import matplotlib.pyplot as plt
import numpy as np

returns = np.array([-2.4, -1.2, -1, -.4, .1, .4, 1.5, 1.9, np.nan])
observed = returns[np.isfinite(returns)]
edges = [-3, -2, -1, 0, 1, 2]
fig, ax = plt.subplots(figsize=(6, 2.1), layout="constrained")
counts, _, _ = ax.hist(observed, bins=edges, color="#396c86",
                       edgecolor="white")
ax.axvline(-1, color="#a24732", linestyle="--")
ax.set(xlabel="Daily return (%)", ylabel="Observed days",
       xticks=edges, yticks=[0, 1, 2, 3])
fig.savefig("returns.png", dpi=150)
print("Bin counts:", *counts.astype(int))
print(f"At or below -1%: {sum(observed <= -1)} of {len(observed)}")
print("Missing days:", len(returns) - len(observed))""",
        output="""Bin counts: 1 1 2 2 2
At or below -1%: 3 of 8
Missing days: 1""",
        figure="returns.png",
    ),
    "time-series": Example(
        case=(
            "A desk records cash movements and closing balances in million VND. Summarize daily records by month. No March rows were delivered, so March has no observed total or closing balance.",
            "Bộ phận ngân quỹ ghi dòng tiền và số dư cuối ngày theo triệu đồng. Tổng hợp sổ theo tháng. Tháng 3 không có dòng dữ liệu nên chưa quan sát được tổng dòng tiền hay số dư cuối kỳ.",
        ),
        method=(
            "A cash flow is an amount over an interval, so add the observed flows within the month. A balance is a level at a point in time, so take the last recorded value. A month-end index labels the group; it does not establish that a reading was taken on that date.",
            "Dòng tiền là khoản phát sinh trong một khoảng thời gian, nên cộng các khoản đã ghi nhận trong tháng. Số dư là mức tại một thời điểm, nên lấy giá trị ghi nhận cuối cùng. Nhãn cuối tháng chỉ định nhóm, không xác nhận số dư được ghi đúng vào ngày đó.",
        ),
        practice=(
            "Change the February 27 flow to 0 and its balance to 107. February should report -3 / 107. March should still show NA / NA.",
            "Đổi dòng tiền ngày 27/02 thành 0 và số dư hôm đó thành 107. Kết quả tháng 2 phải là -3 / 107. Tháng 3 vẫn hiển thị NA / NA.",
        ),
        dependencies="pandas",
        code="""import pandas as pd

dates = pd.to_datetime(["2026-01-05", "2026-01-30",
                        "2026-02-02", "2026-02-27", "2026-04-03"])
ledger = pd.DataFrame({"flow": [4, 6, -3, 2, 5],
                       "balance": [104, 110, 107, 109, 114]},
                      index=dates).sort_index()
report = ledger.resample(pd.offsets.MonthEnd())
flows = report["flow"].sum(min_count=1)
balances = report["balance"].last()
def display(value):
    return "NA" if pd.isna(value) else f"{value:.0f}"

print("Month: net flow / last balance (million VND)")
for month, flow in flows.items():
    print(f"{month:%Y-%m}: {display(flow)} / {display(balances[month])}")""",
        output="""Month: net flow / last balance (million VND)
2026-01: 10 / 110
2026-02: -1 / 109
2026-03: NA / NA
2026-04: 5 / 114""",
    ),
    "model-validation": Example(
        case=(
            "A cash desk forecasts next month's cash need in million VND. The current month's value is known when the forecast is made. Refit a linear model at each origin and compare it with using the latest actual value.",
            "Bộ phận ngân quỹ dự báo nhu cầu tiền tháng sau, đơn vị triệu đồng. Nhu cầu tháng hiện tại đã được xác nhận tại thời điểm dự báo. Ước lượng lại mô hình tuyến tính tại mỗi mốc rồi so với dự báo dùng giá trị quan sát mới nhất.",
        ),
        method=(
            "At time i, the last training target is cash[i]. The next actual is used only for scoring. Mean absolute error (MAE) averages the error magnitudes on the same three months. Here the baseline has a slightly lower MAE; three months are too few to generalize.",
            "Tại mốc i, nhãn huấn luyện cuối cùng là cash[i]. Giá trị thực tế tháng kế tiếp chỉ dùng để chấm dự báo. MAE là trung bình sai số tuyệt đối trên cùng ba tháng. Ở đây đối chứng có MAE thấp hơn một chút; ba tháng chưa đủ để khái quát.",
        ),
        practice=(
            "Change the final actual from 24 to 28. The forecasts stay fixed, but the MAEs become 4.04 for the model and 4.00 for the baseline.",
            "Đổi giá trị thực tế cuối từ 24 thành 28. Các dự báo không đổi, nhưng MAE của mô hình tăng lên 4,04 và của đối chứng lên 4,00.",
        ),
        dependencies="numpy scikit-learn",
        code="""import numpy as np
from sklearn.linear_model import LinearRegression

cash = np.array([10, 12, 14, 16, 18, 21, 20, 24], dtype=float)
model_errors, baseline_errors = [], []
for i in range(4, len(cash) - 1):
    model = LinearRegression().fit(cash[:i, None], cash[1:i+1])
    forecast = model.predict([[cash[i]]])[0]
    actual = cash[i+1]
    model_errors.append(abs(actual - forecast))
    baseline_errors.append(abs(actual - cash[i]))

print(f"Forecasts scored: {len(model_errors)}")
print(f"Linear model MAE: {np.mean(model_errors):.2f} million VND")
print(f"Last actual MAE: {np.mean(baseline_errors):.2f} million VND")""",
        output="""Forecasts scored: 3
Linear model MAE: 2.70 million VND
Last actual MAE: 2.67 million VND""",
    ),
}

INK = colors.HexColor("#182a33")
ACCENT = colors.HexColor("#176660")
MUTED = colors.HexColor("#4e626c")
PANEL = colors.HexColor("#edf3f5")
RULE = colors.HexColor("#b1c7cd")


def text_style(name, font="Guide", size=10, leading=14, **options):
    return ParagraphStyle(
        name, fontName=font, fontSize=size, leading=leading,
        textColor=options.pop("textColor", INK), **options,
    )


def guide_page(guide, example, lang, folder):
    vi = lang == "vi"
    index = int(vi)
    body = text_style("body")
    kicker = text_style("kicker", "GuideBold", 8.5, 11, textColor=ACCENT)
    title = text_style("title", "GuideBold", 22, 27, spaceBefore=4, spaceAfter=8)
    heading = text_style("heading", "GuideBold", 10, 13, spaceBefore=8, spaceAfter=3)
    small = text_style("small", size=8.5, leading=12, textColor=MUTED)
    code_style = text_style(
        "code", "GuideMono", 7.9, 10.6, backColor=PANEL,
        borderPadding=(4, 8, 4, 8), leftIndent=8, rightIndent=8,
        spaceBefore=4, spaceAfter=4,
    )
    runtime = (
        "Chạy trên máy với Python 3."
        if vi else "Run locally with Python 3."
    )
    if example.dependencies:
        runtime += (
            " Cài thư viện: " if vi else " Install: "
        ) + "python -m pip install " + example.dependencies
    book = MANIFEST["book"]
    source_lines = []
    for source in guide["references"]:
        url = urljoin(book["url"], source["path"])
        source_lines.append(
            f'{escape(source["title"])} ({("tr." if vi else "pp.")} '
            f'{escape(source["pages"])}). '
            f'<link href={quoteattr(url)} color="#176660"><u>Source</u></link>'
        )
    story = [
        Paragraph("Python trong tài chính / Bài thực hành" if vi else "Python for Finance / Practice guide", kicker),
        Paragraph(escape(guide["title"][lang]), title),
        Paragraph(escape(example.case[index]), body),
        Spacer(1, 5),
        Paragraph(escape(runtime), small),
        Paragraph("Ví dụ có lời giải" if vi else "Worked example", heading),
        Preformatted(example.code, code_style),
        Paragraph("Kết quả đã kiểm tra" if vi else "Verified output", heading),
        Preformatted(example.output, code_style),
    ]
    if example.figure:
        story.append(Spacer(1, 5))
        story.append(Image(str(folder / example.figure), width=310, height=108.5))
        story.append(Paragraph(
            "Đường đứt đánh dấu ngưỡng -1%. Trục biểu đồ dùng tiếng Anh."
            if vi else "The dashed line marks the -1% threshold.", small,
        ))
    story.extend([
        Paragraph("Giải thích kết quả" if vi else "Interpret the result", heading),
        Paragraph(escape(example.method[index]), body),
        Paragraph("Tự thực hành" if vi else "Try it yourself", heading),
        Paragraph(escape(example.practice[index]), body),
        Paragraph("Đọc thêm (tiếng Anh)" if vi else "Further reading (English)", heading),
        Paragraph(
            f'{book["author"]}, <i>{book["title"]}</i>, {("ấn bản 1" if vi else "1st ed.")}.',
            small,
        ),
        *(Paragraph(line, small) for line in source_lines),
    ])
    return story


def footer(canvas, document):
    y = 36
    canvas.setStrokeColor(RULE)
    canvas.line(document.leftMargin, y + 10, A4[0] - document.rightMargin, y + 10)
    canvas.setFillColor(MUTED)
    canvas.setFont("Guide", 8)
    label = (
        "Tình huống tài chính giả lập"
        if document.page == 2 else "Synthetic finance example"
    )
    canvas.drawString(document.leftMargin, y - 2, label)
    canvas.drawRightString(A4[0] - document.rightMargin, y - 2, str(document.page))


def main():
    font_dir = Path(get_data_path()) / "fonts/ttf"
    for name, file in (
        ("Guide", "DejaVuSans.ttf"),
        ("GuideBold", "DejaVuSans-Bold.ttf"),
        ("GuideItalic", "DejaVuSans-Oblique.ttf"),
        ("GuideMono", "DejaVuSansMono.ttf"),
    ):
        pdfmetrics.registerFont(TTFont(name, str(font_dir / file)))
    pdfmetrics.registerFontFamily(
        "Guide", normal="Guide", bold="GuideBold", italic="GuideItalic",
        boldItalic="GuideBold",
    )
    if set(EXAMPLES) != {guide["slug"] for guide in MANIFEST["guides"]}:
        raise ValueError("Every assigned reading must have one practice example.")

    with TemporaryDirectory(prefix="python-finance-guides-") as temp:
        folder = Path(temp)
        for guide in MANIFEST["guides"]:
            slug = guide["slug"]
            if sys.argv[1:] and slug not in sys.argv[1:]:
                continue
            example = EXAMPLES[slug]
            run = subprocess.run(
                [sys.executable, "-c", example.code],
                cwd=folder, check=True, capture_output=True, text=True,
                env={**os.environ, "MPLBACKEND": "Agg"},
            )
            if run.stdout.strip() != example.output:
                raise ValueError(f"{slug}: unexpected output:\n{run.stdout}")
            filename = f"python-finance-{slug}.pdf"
            document = SimpleDocTemplate(
                str(folder / filename), pagesize=A4, leftMargin=45,
                rightMargin=45, topMargin=34, bottomMargin=61, pageCompression=1,
                invariant=True, title=guide["title"]["en"], author="Learning Hub",
                subject="Python for Finance / Bilingual practice guide",
            )
            document.build(
                guide_page(guide, example, "en", folder) + [PageBreak()]
                + guide_page(guide, example, "vi", folder),
                onFirstPage=footer, onLaterPages=footer,
            )
            if document.page != 2:
                raise ValueError(f"{slug}: expected one page per language.")
            (DEST / filename).write_bytes((folder / filename).read_bytes())
            print(f"{filename}: 2 pages, example output verified")


if __name__ == "__main__":
    main()
