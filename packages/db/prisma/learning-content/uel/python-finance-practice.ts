import type { Text } from "./types";

type Example = readonly [input: unknown, output: unknown];

function task(
  topic: string,
  title: Text,
  contract: Text,
  cases: readonly Example[],
  solution: string,
) {
  return { topic, title, contract, cases, solution };
}

export const pythonPractice = {
  python: [
    task(
      "money-types",
      [
        "Round a trading fee to the nearest dong",
        "Làm tròn phí giao dịch đến đồng",
      ],
      [
        "Input: [gross proceeds in VND, fee rate (%) as text, fixed fee in VND]. Return [fee, net proceeds] in whole VND. Add the fixed fee before rounding. When the total fee ends in exactly 0.5 VND, round up. Use Decimal so that the rounding rule applies exactly.",
        "Dữ liệu gồm [tổng tiền bán (đồng), tỷ lệ phí (%) dạng chuỗi, phí cố định (đồng)]. Trả về [tổng phí, tiền thực nhận], đều tính bằng đồng. Cộng phí cố định trước khi làm tròn. Nếu tổng phí có phần lẻ đúng 0,5 đồng, hãy làm tròn lên. Dùng Decimal để áp dụng đúng quy tắc này.",
      ],
      [
        [
          [1000000, "0.25", 1200],
          [3700, 996300],
        ],
        [
          [1050, "1", 0],
          [11, 1039],
        ],
        [
          [5000, "0", 250],
          [250, 4750],
        ],
      ],
      `from decimal import Decimal, ROUND_HALF_UP
gross, rate, fixed = data
fee = Decimal(gross) * Decimal(rate) / 100 + fixed
fee = int(fee.quantize(Decimal("1"), rounding=ROUND_HALF_UP))
return [fee, gross - fee]`,
    ),
    task(
      "loops",
      [
        "Summarize settled transactions",
        "Tổng hợp các giao dịch đã thanh toán",
      ],
      [
        "Input: a list of pairs [status, signed amount in VND]. Only rows marked settled count, including confirmed zeros and withdrawals recorded as negative amounts. Return [number of settled rows, signed total in VND]. An empty list returns [0, 0].",
        "Mỗi dòng gồm [trạng thái, số tiền có dấu (đồng)]. Chỉ tính dòng có trạng thái settled (đã thanh toán). Vẫn đếm giao dịch bằng 0, và giữ dấu âm cho khoản rút tiền. Trả về [số giao dịch đã thanh toán, tổng tiền có dấu (đồng)]. Danh sách rỗng cho [0, 0].",
      ],
      [
        [
          [
            ["settled", 120],
            ["pending", 50],
            ["settled", -35],
          ],
          [2, 85],
        ],
        [
          [
            ["settled", 0],
            ["cancelled", 10],
            ["settled", -2],
          ],
          [2, -2],
        ],
        [[], [0, 0]],
      ],
      `count = total = 0
for status, amount in data:
    if status == "settled":
        count += 1
        total += amount
return [count, total]`,
    ),
  ],
  collections: [
    task(
      "structured",
      [
        "Read account IDs and blank balances from CSV",
        "Đọc mã tài khoản và ô trống trong CSV",
      ],
      [
        "Input: the full CSV as a string with columns account_id and balance, in VND. Return [account IDs in file order, number of known balances, total known balance]. Preserve leading zeros and treat an empty balance as missing. Use csv.DictReader so quoted fields are parsed correctly. When there are no known balances, return null as the total.",
        "Dữ liệu là nội dung tệp CSV dưới dạng chuỗi, gồm cột account_id (mã tài khoản) và balance (số dư, đồng). Trả về [danh sách mã theo thứ tự trong tệp, số tài khoản có số dư, tổng số dư đã ghi nhận]. Giữ số 0 ở đầu mã. Ô trống là ô thiếu dữ liệu. Dùng csv.DictReader để đọc đúng trường có dấu ngoặc kép. Nếu mọi số dư đều thiếu, trả về null cho tổng.",
      ],
      [
        [
          "account_id,balance\n0012,104\n0045,\n0007,0",
          [["0012", "0045", "0007"], 2, 104],
        ],
        ['account_id,balance\n"0002",-7\n0001,6', [["0002", "0001"], 2, -1]],
        ["account_id,balance\n0020,\n0099,", [["0020", "0099"], 0, null]],
      ],
      `from csv import DictReader
from io import StringIO
rows = list(DictReader(StringIO(data)))
values = [int(row["balance"]) for row in rows if row["balance"] != ""]
return [[row["account_id"] for row in rows], len(values), sum(values) if values else None]`,
    ),
    task(
      "nested",
      [
        "Total observed positions by account",
        "Cộng giá trị các khoản đầu tư theo tài khoản",
      ],
      [
        "Input: a list of accounts with id and positions. Each positions list contains amounts in million VND; null means unreported. Return a dictionary keyed by account ID. Its value is the sum of known amounts, or null if none are known. Account IDs are unique.",
        "Dữ liệu là danh sách tài khoản, mỗi tài khoản có mã id và danh sách positions. Mỗi phần tử của positions là giá trị một khoản đầu tư (triệu đồng); null nghĩa là chưa có số liệu. Trả về từ điển có khóa là mã tài khoản. Giá trị của mỗi khóa là tổng các khoản đã ghi nhận, hoặc null nếu chưa ghi nhận khoản nào. Các mã tài khoản không trùng nhau.",
      ],
      [
        [
          [
            { id: "01", positions: [10, null, 0] },
            { id: "02", positions: [null] },
          ],
          { "01": 10, "02": null },
        ],
        [
          [
            { id: "09", positions: [-4, 4] },
            { id: "01", positions: [3, 2] },
          ],
          { "09": 0, "01": 5 },
        ],
        [[{ id: "00", positions: [] }], { "00": null }],
      ],
      `result = {}
for account in data:
    observed = [x for x in account["positions"] if x is not None]
    result[account["id"]] = sum(observed) if observed else None
return result`,
    ),
  ],
  numpy: [
    task(
      "axes",
      ["Sum each asset column", "Tính tổng theo từng cột tài sản"],
      [
        "Input: a rectangular table of daily trading volumes, with one row per day and one column per asset. Values are shares traded. Use a 2-D NumPy array. Return the column totals in the original asset order.",
        "Mỗi dòng là một ngày, mỗi cột là một tài sản. Các ô ghi số cổ phiếu đã giao dịch. Hãy tạo mảng NumPy hai chiều và trả về tổng theo từng cột, giữ nguyên thứ tự tài sản.",
      ],
      [
        [
          [
            [120, 20, 0],
            [30, 40, 9],
          ],
          [150, 60, 9],
        ],
        [
          [
            [7, 2],
            [9, 0],
            [4, 3],
          ],
          [20, 5],
        ],
        [[[0, 0]], [0, 0]],
      ],
      `import numpy as np
return np.asarray(data, dtype=int).sum(axis=0).tolist()`,
    ),
    task(
      "vector-returns",
      [
        "Calculate adjacent returns without jumping across gaps",
        "Tính lợi suất từng phiên, giữ nguyên chỗ thiếu giá",
      ],
      [
        "Input: closing prices in thousand VND per share, in date order. Use NumPy slices and a boolean mask. Return one result per adjacent pair: 100 × (later price / earlier price − 1), rounded to two decimals as a number. Return null when either price is absent or nonpositive. Do not drop any pair.",
        "Dữ liệu là giá đóng cửa (nghìn đồng/cổ phiếu), đã xếp theo ngày. Dùng hai lát cắt và điều kiện lọc trong NumPy. Với mỗi cặp giá liền nhau, tính 100 × (giá sau / giá trước − 1) và làm tròn đến hai chữ số thập phân. Giữ vị trí của cặp và trả về null nếu thiếu giá hoặc có giá không dương.",
      ],
      [
        [
          [100, 104, null, 102, 105, 105],
          [4, null, null, 2.94, 0],
        ],
        [
          [50, 0, 60, 57],
          [null, null, -5],
        ],
        [
          [80, 84, 82],
          [5, -2.38],
        ],
      ],
      `import numpy as np
prices = np.asarray(data, dtype=float)
old, new = prices[:-1], prices[1:]
valid = np.isfinite(old) & np.isfinite(new) & (old > 0) & (new > 0)
ratio = np.ones_like(old)
np.divide(new, old, out=ratio, where=valid)
return [round(float(100 * (v - 1)), 2) if ok else None for v, ok in zip(ratio, valid)]`,
    ),
  ],
  pandas: [
    task(
      "load-join",
      [
        "Audit a left join without dropping positions",
        "Ghép bảng mà không làm mất dòng vị thế",
      ],
      [
        "Input: [position codes, lookup rows of [code, group]]. Each position is a row and codes can repeat. Use a pandas left merge, with at most one lookup row per code. Return [groups in position order, number of unmatched positions]. Unmatched groups are null. If any lookup code repeats, return the string DUPLICATE.",
        "Dữ liệu gồm [danh sách mã vị thế, các dòng tra cứu [mã, nhóm]]. Một mã có thể xuất hiện ở nhiều vị thế. Dùng pandas để ghép trái và kiểm tra mỗi mã chỉ có một dòng tra cứu. Trả về [danh sách nhóm theo thứ tự vị thế, số vị thế không tìm thấy nhóm]. Nhóm chưa tìm thấy là null. Nếu bảng tra có mã trùng, trả về chuỗi DUPLICATE.",
      ],
      [
        [
          [
            ["001", "009", "012", "001"],
            [
              ["001", "bond"],
              ["009", "deposit"],
            ],
          ],
          [["bond", "deposit", null, "bond"], 1],
        ],
        [
          [
            ["007"],
            [
              ["007", "bond"],
              ["007", "equity"],
            ],
          ],
          "DUPLICATE",
        ],
        [
          [["021", "010"], [["010", "equity"]]],
          [[null, "equity"], 1],
        ],
      ],
      `import pandas as pd
codes, lookup = data
positions = pd.DataFrame({"code": codes})
groups = pd.DataFrame(lookup, columns=["code", "group"])
try:
    joined = positions.merge(groups, on="code", how="left", validate="many_to_one", indicator=True)
except pd.errors.MergeError:
    return "DUPLICATE"
labels = [None if pd.isna(label) else label for label in joined["group"]]
return [labels, int(joined["_merge"].eq("left_only").sum())]`,
    ),
    task(
      "nulls",
      [
        "Report what is known before totaling exposure",
        "Báo phạm vi dữ liệu trước khi cộng dư nợ",
      ],
      [
        "Input: a list of exposures in million VND. Use pandas to return [number observed, number missing, observed total]. Zero is an observation. The sum must be null when no amounts are known.",
        "Dữ liệu là danh sách dư nợ, tính bằng triệu đồng. Dùng pandas để trả về [số khoản có dữ liệu, số khoản còn thiếu, tổng dư nợ đã ghi nhận]. Số 0 vẫn được tính. Nếu tất cả đều thiếu, trả về null cho tổng.",
      ],
      [
        [
          [30, 0, null, 12],
          [3, 1, 42],
        ],
        [
          [null, null],
          [0, 2, null],
        ],
        [
          [0, -5, 5],
          [3, 0, 0],
        ],
      ],
      `import pandas as pd
amounts = pd.Series(data, dtype="float64")
total = amounts.sum(min_count=1)
return [int(amounts.count()), int(amounts.isna().sum()), None if pd.isna(total) else float(total)]`,
    ),
  ],
  plots: [
    task(
      "tails",
      [
        "Count losses separately from histogram bins",
        "Đếm số phiên lỗ riêng với số phiên trong mỗi khoảng",
      ],
      [
        "Input: [returns in percent, bin edges in percent]. Ignore null returns. Use numpy.histogram to count the observations in each bin. Also count returns at or below −1%. Return [bin counts, threshold count, number observed]. The last bin includes its upper endpoint.",
        "Dữ liệu gồm [danh sách lợi suất (%), các mốc chia khoảng (%)]. Bỏ qua lợi suất null. Dùng numpy.histogram để đếm số phiên trong từng khoảng. Đếm riêng số phiên có lợi suất từ −1% trở xuống. Trả về [số phiên từng khoảng, số phiên đạt ngưỡng, tổng số phiên có dữ liệu]. Khoảng cuối tính cả mốc ở đầu bên phải.",
      ],
      [
        [
          [
            [-2, -1, -0.5, 0, null, 2],
            [-2, -1, 0, 2],
          ],
          [[1, 2, 2], 2, 5],
        ],
        [
          [
            [-1, -1.1, 1],
            [-2, -1, 1],
          ],
          [[1, 2], 2, 3],
        ],
        [
          [[null], [-2, 0, 2]],
          [[0, 0], 0, 0],
        ],
      ],
      `import numpy as np
returns, edges = data
observed = np.asarray([x for x in returns if x is not None])
counts, _ = np.histogram(observed, bins=edges)
return [counts.tolist(), int((observed <= -1).sum()), int(observed.size)]`,
    ),
    task(
      "scatter-plot",
      [
        "Pair return observations for a scatter plot",
        "Ghép lợi suất cùng ngày để vẽ biểu đồ phân tán",
      ],
      [
        "Input: [fund returns by date, benchmark returns by date]. Each map uses ISO dates and percent values. Return [[date, fund %, benchmark %], ...] in date order, keeping only dates with both values. A recorded zero is valid.",
        "Dữ liệu gồm [lợi suất quỹ theo ngày, lợi suất chỉ số so sánh theo ngày]. Hai bảng dùng ngày dạng YYYY-MM-DD và đơn vị %. Trả về các dòng [ngày, lợi suất quỹ (%), lợi suất chỉ số (%)], xếp theo ngày. Chỉ giữ những ngày có đủ hai giá trị. Lợi suất bằng 0 vẫn hợp lệ.",
      ],
      [
        [
          [
            { "2026-03-10": null, "2026-03-09": 0, "2026-03-11": 2 },
            { "2026-03-11": 1, "2026-03-09": -1, "2026-03-10": 5 },
          ],
          [
            ["2026-03-09", 0, -1],
            ["2026-03-11", 2, 1],
          ],
        ],
        [[{ "2026-03-09": 5 }, { "2026-03-10": 6 }], []],
        [
          [
            { "2026-03-09": 3, "2026-03-11": 2 },
            { "2026-03-09": null, "2026-03-11": 0 },
          ],
          [["2026-03-11", 2, 0]],
        ],
      ],
      `fund, benchmark = data
return [[day, fund[day], benchmark[day]] for day in sorted(fund.keys() & benchmark.keys())
        if fund[day] is not None and benchmark[day] is not None]`,
    ),
  ],
  series: [
    task(
      "calendar",
      [
        "Report monthly cash flow and its coverage",
        "Tổng hợp dòng tiền tháng và số ngày có dữ liệu",
      ],
      [
        "Input: rows [date YYYY-MM-DD, cash flow in million VND or null]. Return [month YYYY-MM, total, observed day count] per month in chronological order. Count zero. Return null for a month with records but no known cash flows. Do not invent rows for absent months.",
        "Mỗi dòng gồm [ngày YYYY-MM-DD, dòng tiền (triệu đồng) hoặc null]. Với mỗi tháng, trả về [tháng YYYY-MM, tổng dòng tiền, số ngày có dữ liệu], xếp theo thời gian. Số 0 vẫn được tính. Tháng có dòng dữ liệu nhưng chưa biết số tiền nào thì tổng là null. Không tự thêm tháng không có trong bảng.",
      ],
      [
        [
          [
            ["2026-02-01", 9],
            ["2026-01-05", null],
            ["2026-01-03", 0],
            ["2026-01-02", 2],
          ],
          [
            ["2026-01", 2, 2],
            ["2026-02", 9, 1],
          ],
        ],
        [
          [
            ["2026-01-01", null],
            ["2026-03-01", -8],
          ],
          [
            ["2026-01", null, 0],
            ["2026-03", -8, 1],
          ],
        ],
        [[], []],
      ],
      `groups = {}
for day, flow in data:
    values = groups.setdefault(day[:7], [])
    if flow is not None:
        values.append(flow)
return [[month, sum(values) if values else None, len(values)]
        for month, values in sorted(groups.items())]`,
    ),
    task(
      "npv",
      [
        "Discount cash flows from their correct period",
        "Chiết khấu dòng tiền về đúng thời điểm",
      ],
      [
        "Input: [discount rate per period (%), list of cash flows in million VND from period 0 onward]. Return NPV rounded to two decimals. Leave period 0 unchanged. Later values occur at the end of their period.",
        "Dữ liệu gồm [tỷ lệ chiết khấu mỗi kỳ (%), danh sách dòng tiền (triệu đồng) từ kỳ 0]. Tính NPV và làm tròn đến hai chữ số thập phân. Giữ nguyên dòng tiền kỳ 0. Dòng tiền các kỳ sau phát sinh vào cuối kỳ.",
      ],
      [
        [[10, [-100, 110]], 0],
        [[10, [-100, 0, 121]], 0],
        [[0, [-75, 25, 30]], -20],
        [[20, [-100, 50, 60]], -16.67],
      ],
      `rate, flows = data
factor = 1 + rate / 100
return round(sum(cash / factor**period for period, cash in enumerate(flows)), 2)`,
    ),
  ],
  panels: [
    task(
      "capm",
      [
        "Align fund, market and cash returns by month",
        "Ghép lợi suất quỹ, thị trường và lãi suất theo tháng",
      ],
      [
        "Input: rows [month, fund return %, market return %, risk-free rate %]. Use complete rows only. Return [month, fund excess return, market excess return] sorted by month, rounded to two decimals in percentage points. Subtract the same month's risk-free rate from each asset return.",
        "Mỗi dòng gồm [tháng, lợi suất quỹ (%), lợi suất thị trường (%), lãi suất phi rủi ro (%)]. Chỉ dùng tháng có đủ ba số. Trả về [tháng, lợi suất vượt lãi suất phi rủi ro của quỹ, phần vượt của thị trường]. Trừ lãi suất cùng tháng khỏi từng lợi suất. Sắp theo tháng, làm tròn đến hai chữ số thập phân, đơn vị điểm phần trăm.",
      ],
      [
        [
          [
            ["2026-02", 2, 3, 0.5],
            ["2026-01", 0.25, 0.5, 0.25],
          ],
          [
            ["2026-01", 0, 0.25],
            ["2026-02", 1.5, 2.5],
          ],
        ],
        [
          [
            ["2026-01", null, 3, 1],
            ["2026-02", -1, 0, 1],
          ],
          [["2026-02", -2, -1]],
        ],
        [[["2026-01", 2, 3, null]], []],
      ],
      `return [[month, round(fund - cash, 2), round(market - cash, 2)]
        for month, fund, market, cash in sorted(data)
        if None not in (fund, market, cash)]`,
    ),
    task(
      "pooled-fixed",
      [
        "Remove each asset's own average return",
        "Trừ lợi suất trung bình của từng tài sản",
      ],
      [
        "Input: rows [asset code, return %]. Return the return minus that asset's mean for each row, in the original row order, rounded to two decimals. An asset with one observation has deviation zero. Use pandas groupby and transform to keep rows aligned.",
        "Mỗi dòng gồm [mã tài sản, lợi suất (%)]. Với từng dòng, lấy lợi suất trừ trung bình của chính tài sản đó. Trả về một số cho mỗi dòng, theo thứ tự ban đầu và làm tròn đến hai chữ số thập phân. Tài sản chỉ có một quan sát cho chênh lệch bằng 0. Dùng groupby và transform của pandas để giữ đúng thứ tự dòng.",
      ],
      [
        [
          [
            ["A", 2],
            ["B", 10],
            ["A", 6],
            ["B", 8],
          ],
          [-2, 1, 2, -1],
        ],
        [
          [
            ["001", 5],
            ["002", 0],
            ["001", 5],
          ],
          [0, 0, 0],
        ],
        [
          [
            ["A", -1],
            ["A", 2],
            ["A", 3],
            ["B", 6],
          ],
          [-2.33, 0.67, 1.67, 0],
        ],
      ],
      `import pandas as pd
panel = pd.DataFrame(data, columns=["asset", "ret"])
mean = panel.groupby("asset")["ret"].transform("mean")
return (panel["ret"] - mean).round(2).tolist()`,
    ),
  ],
  volatility: [
    task(
      "garch",
      [
        "Update variance from the most recent shock",
        "Cập nhật phương sai từ sai số mới nhất",
      ],
      [
        "Input: [constant, shock coefficient, variance coefficient, shock in percentage points, previous variance in squared percentage points]. Return the next variance rounded to four decimals: constant + shock coefficient × shock² + variance coefficient × previous variance.",
        "Dữ liệu gồm [hằng số, hệ số sai số, hệ số phương sai, sai số (điểm phần trăm), phương sai kỳ trước (điểm phần trăm bình phương)]. Tính phương sai kỳ sau: hằng số + hệ số sai số × bình phương sai số + hệ số phương sai × phương sai kỳ trước. Làm tròn đến bốn chữ số thập phân.",
      ],
      [
        [[0.2, 0.1, 0.8, -2, 4], 3.8],
        [[0.2, 0.1, 0.8, 2, 4], 3.8],
        [[0.2, 0.1, 0.8, 0, 5], 4.2],
        [[0.3, 0.2, 0, -3, 8], 2.1],
      ],
      `constant, alpha, beta, shock, previous = data
return round(constant + alpha * shock**2 + beta * previous, 4)`,
    ),
    task(
      "monte-carlo",
      [
        "Count simulated prices below a loss limit",
        "Đếm kịch bản mô phỏng có giá dưới ngưỡng",
      ],
      [
        "Input: [price threshold in thousand VND, list of simulated terminal prices]. A breach means price strictly below the threshold. Return [breaches, number of prices, breach fraction rounded to four decimals]. If there are no prices, the fraction is null.",
        "Dữ liệu gồm [ngưỡng giá (nghìn đồng), danh sách giá cuối kỳ mô phỏng]. Chỉ tính kịch bản có giá thấp hơn ngưỡng, không tính trường hợp bằng ngưỡng. Trả về [số kịch bản dưới ngưỡng, tổng số kịch bản, tỷ lệ dưới ngưỡng làm tròn bốn chữ số thập phân]. Nếu không có kịch bản nào, tỷ lệ là null.",
      ],
      [
        [
          [95, [92, 95, 96, 89]],
          [2, 4, 0.5],
        ],
        [
          [100, [100, 101, 102]],
          [0, 3, 0],
        ],
        [
          [100, []],
          [0, 0, null],
        ],
        [
          [100, [93, 101, 92]],
          [2, 3, 0.6667],
        ],
      ],
      `threshold, prices = data
below = sum(price < threshold for price in prices)
return [below, len(prices), round(below / len(prices), 4) if prices else None]`,
    ),
  ],
  "python-ml": [
    task(
      "targets",
      [
        "Pair features with the next scheduled target",
        "Ghép dữ liệu kỳ này với kết quả kỳ sau",
      ],
      [
        "Input: ordered rows [week label, observed amount in million VND or null]. Return [week label, current amount, next week's amount] for adjacent pairs where both values are known. Do not join across a missing week. The last row has no next target.",
        "Mỗi dòng gồm [mã tuần, số tiền (triệu đồng) hoặc null] và đã xếp theo lịch tuần. Trả về [mã tuần, số tiền tuần này, số tiền tuần sau] nếu cả hai tuần liền nhau có dữ liệu. Không ghép qua tuần bị thiếu. Dòng cuối chưa có kết quả của tuần sau.",
      ],
      [
        [
          [
            ["W1", 10],
            ["W2", null],
            ["W3", 8],
            ["W4", 11],
          ],
          [["W3", 8, 11]],
        ],
        [
          [
            ["W1", 0],
            ["W2", 3],
            ["W3", 9],
          ],
          [
            ["W1", 0, 3],
            ["W2", 3, 9],
          ],
        ],
        [[["W1", 9]], []],
      ],
      `return [[week, current, future] for (week, current), (_, future) in zip(data, data[1:])
        if current is not None and future is not None]`,
    ),
    task(
      "walk-forward",
      [
        "Score forecasts against a baseline on the same dates",
        "So sánh sai số dự báo trên cùng nhóm ngày",
      ],
      [
        "Input: rows [actual, model prediction, baseline prediction] in million VND. Evaluate only rows where all three values are present. Return [row count, model mean absolute error, baseline mean absolute error]; round errors to two decimals and return null for both if no row qualifies.",
        "Mỗi dòng gồm [số thực tế, dự báo của mô hình, dự báo đơn giản để đối chiếu], đều tính bằng triệu đồng. Chỉ dùng dòng có đủ ba số. Trả về [số dòng được so sánh, sai số tuyệt đối trung bình của mô hình, sai số tuyệt đối trung bình của cách đối chiếu]. Làm tròn sai số đến hai chữ số thập phân. Nếu không có dòng hợp lệ, cả hai sai số là null.",
      ],
      [
        [
          [
            [10, 9, 6],
            [12, null, 10],
            [15, 17, 12],
          ],
          [2, 1.5, 3.5],
        ],
        [
          [
            [10, 12, 9],
            [6, 4, 7],
          ],
          [2, 2, 1],
        ],
        [
          [
            [5, null, 1],
            [null, 3, 2],
          ],
          [0, null, null],
        ],
      ],
      `matched = [(a, m, b) for a, m, b in data if None not in (a, m, b)]
count = len(matched)
if not count:
    return [0, None, None]
return [count, round(sum(abs(a - m) for a, m, b in matched) / count, 2),
        round(sum(abs(a - b) for a, m, b in matched) / count, 2)]`,
    ),
  ],
} as const;

type Practice = (typeof pythonPractice)[keyof typeof pythonPractice][number];
const harness = `\n\ndef normalize(value):
    if isinstance(value, float) and value.is_integer():
        return int(value)
    if isinstance(value, (list, tuple)):
        return [normalize(item) for item in value]
    if isinstance(value, dict):
        return {key: normalize(item) for key, item in value.items()}
    return value

data = json.loads(input())
print(json.dumps(normalize(solve(data)), ensure_ascii=False, sort_keys=True, separators=(",", ":")))`;
const setup = "import json\n\ndef solve(data):\n";
const normalized = (value: unknown): string =>
  JSON.stringify(value, (_, entry) =>
    entry && typeof entry === "object" && !Array.isArray(entry)
      ? Object.fromEntries(
          Object.entries(entry).sort(([a], [b]) =>
            a < b ? -1 : a > b ? 1 : 0,
          ),
        )
      : entry,
  );

export function pythonPracticeCode(plan: Practice) {
  return {
    initialCode: setup + "    # TODO\n    pass" + harness,
    solution:
      setup +
      plan.solution
        .split("\n")
        .map((line) => "    " + line)
        .join("\n") +
      harness,
    completionTests: plan.cases.map(([input, output]) => ({
      input: normalized(input),
      expectedOutput: normalized(output),
    })),
  };
}

export function pythonPracticeBody(plan: Practice, lang: 0 | 1) {
  const sample = pythonPracticeCode(plan).completionTests[0]!;
  return [
    `## ${lang ? "Bài nộp Python" : "Python submission"}`,
    plan.contract[lang],
    `### ${lang ? "Dữ liệu mẫu (JSON)" : "Sample input (JSON)"}`,
    "```json\n" + sample.input + "\n```",
    `### ${lang ? "Kết quả mẫu" : "Sample output"}`,
    "```json\n" + sample.expectedOutput + "\n```",
    lang
      ? "Viết phần thân của hàm `solve(data)`. Giữ nguyên phần đọc dữ liệu và in kết quả ở cuối. Chọn **Chạy mã** để dùng dữ liệu mẫu hoặc sửa ô **Dữ liệu đầu vào**. Chọn **Kiểm thử bài làm** để chạy cùng hàm với các bộ dữ liệu khác. Trong mã Python, dùng `None` cho giá trị `null` trong JSON."
      : "Complete `solve(data)`. Leave the input and print lines in place. Use **Run code** with the sample or edit **Program input**. **Check solution** runs the same function on different inputs. Use `None` in Python for a JSON `null`.",
  ].join("\n\n");
}

export function pythonPracticeSession(moduleKey: string, sessionKey: string) {
  if (!Object.hasOwn(pythonPractice, moduleKey)) return;
  return pythonPractice[moduleKey as keyof typeof pythonPractice].find(
    (practice) => sessionKey === `${practice.topic}-practice`,
  );
}

export function pythonPracticePackages(plan: Practice): ("numpy" | "pandas")[] {
  if (plan.solution.startsWith("import numpy")) return ["numpy"];
  if (plan.solution.startsWith("import pandas")) return ["pandas"];
  return [];
}
