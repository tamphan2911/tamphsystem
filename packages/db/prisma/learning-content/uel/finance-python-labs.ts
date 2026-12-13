import { p } from "./module-kit";
import type { LocalLab, Text } from "./types";

function notebook(
  key: string,
  title: Text,
  packages: string,
  task: Text,
  expected: Text,
  code: string,
): LocalLab & { key: string } {
  return {
    key,
    title,
    task,
    expected,
    code,
    language: "python",
    setup: packages
      ? p(
          `Run as one cell in a local Python notebook with ${packages} installed in that notebook's environment. All data are generated in the cell.`,
          `Chạy một ô trong notebook Python trên máy, đã cài ${packages} vào đúng môi trường của notebook. Toàn bộ dữ liệu tạo trong ô.`,
        )
      : p(
          "Run in a clean local Python interpreter or notebook. Only the standard library is required.",
          "Chạy bằng trình thông dịch hoặc notebook Python sạch trên máy. Chỉ cần thư viện chuẩn.",
        ),
  };
}

export const financePythonLabs = {
  python: [
    notebook(
      "clean-ledger",
      p(
        "Reproduce a fee ledger from a clean interpreter",
        "Tái lập sổ phí từ trình thông dịch sạch",
      ),
      "",
      p(
        "Verify the waiver boundary at 500,000 VND, the effect of account status, and difference between zero and missing.",
        "Kiểm biên miễn phí 500.000 đồng, tác động của trạng thái tài khoản và khác biệt giữa 0 với thiếu.",
      ),
      p(
        "Row A has zero fee, B is charged 5,000 VND, C has a valid zero transaction and zero fee, and D is held for review. The sum of calculable fees is 5,000 VND.",
        "Dòng A phí 0, B bị tính 5.000 đồng, C có giao dịch 0 hợp lệ và phí 0, D giữ để rà. Tổng phí tính được 5.000 đồng.",
      ),
      `from decimal import Decimal, ROUND_HALF_UP
import sys

rows = [("A", 500_000, True), ("B", 500_000, False),
        ("C", 0, True), ("D", None, True)]
waiver_minimum = 500_000
rate = Decimal("0.01")
fees = []
for record_id, amount, active in rows:
    if amount is None:
        print(record_id, "review: missing amount")
        continue
    if amount < 0:
        raise ValueError("negative amount in a sale ledger")
    waived = active and amount >= waiver_minimum
    fee = Decimal(0) if waived else Decimal(amount) * rate
    fee = fee.quantize(Decimal("1"), rounding=ROUND_HALF_UP)
    fees.append(fee)
    print(record_id, fee)
print("total VND:", sum(fees))
print("Python:", sys.version.split()[0])`,
    ),
  ],
  collections: [
    notebook(
      "source-contract",
      p(
        "Normalize a CSV ledger and nested JSON holdings",
        "Chuẩn hóa sổ CSV và vị thế JSON lồng",
      ),
      "",
      p(
        "Verify dates, leading-zero identifiers and quoted memos. Separate one row per fund from one row per holding and check two different keys.",
        "Kiểm ngày, mã có số 0 đầu và ghi chú có ngoặc. Tách một dòng mỗi quỹ khỏi một dòng mỗi vị thế và kiểm hai khóa khác.",
      ),
      p(
        "The company panel has three unique firm-date keys. Fund F01 has two observed holdings; F02 is observed empty; F03 has unknown holdings. The comma stays inside the first memo.",
        "Bảng doanh nghiệp có ba khóa mã-ngày duy nhất. F01 có hai vị thế quan sát; F02 đã thấy rỗng; F03 chưa biết. Dấu phẩy vẫn nằm trong ghi chú đầu.",
      ),
      `import csv
from datetime import date
from io import StringIO
import json

raw = """firm,day,cash_vnd,memo
0007,2025-01-31,135000000,"Operating cash, audited"
0007,2025-02-28,147000000,Operating cash
0012,2025-01-31,88000000,Operating cash"""
panel = [(r["firm"], date.fromisoformat(r["day"]), int(r["cash_vnd"]), r["memo"])
         for r in csv.DictReader(StringIO(raw))]
keys = {(firm, day) for firm, day, _, _ in panel}
assert len(keys) == len(panel)
print("unique firm-date observations:", len(keys))
print(panel[0])

funds = json.loads("""[
  {"fund":"F01","holdings":[{"asset":"A","units":4},{"asset":"B","units":9}]},
  {"fund":"F02","holdings":[]},
  {"fund":"F03"}
]""")
children = []
for fund in funds:
    holdings = fund.get("holdings")
    if holdings is None:
        print(fund["fund"], "unknown")
        continue
    print(fund["fund"], len(holdings))
    for item in holdings:
        children.append((fund["fund"], item["asset"], item["units"]))
assert len({(fund, asset) for fund, asset, _ in children}) == len(children)
print(children)`,
    ),
  ],
  numpy: [
    notebook(
      "array-lab",
      p(
        "Calculate aligned portfolio returns with NumPy",
        "Tính tỷ suất danh mục đã căn bằng NumPy",
      ),
      "NumPy",
      p(
        "Trace a four-date, two-asset price matrix. Check how broadcasting applies asset weights and prove a copied stress path leaves the reference unchanged.",
        "Lần qua ma trận giá bốn ngày, hai tài sản. Kiểm broadcasting áp trọng số mã thế nào và chứng minh đường sốc sao chép không đổi gốc.",
      ),
      p(
        "There are three daily portfolio returns. The first is 1.75%: 75% of a 5% return and 25% of a −8% return. The copied scenario changes only the isolated result.",
        "Có ba tỷ suất ngày danh mục. Tỷ suất đầu 1,75%: 75% của 5% và 25% của −8%. Kịch bản sao chép chỉ làm đổi kết quả riêng.",
      ),
      `import numpy as np

assets = ("ALPHA", "BETA")
prices = np.array([[100, 50], [105, 46], [102, 48], [104, 49]], dtype=float)
weights_by_asset = {"BETA": 0.25, "ALPHA": 0.75}
weights = np.array([weights_by_asset[name] for name in assets])
assert prices.shape == (4, 2)
assert np.all(prices > 0) and np.isclose(weights.sum(), 1)
returns = prices[1:] / prices[:-1] - 1
portfolio = (returns * weights).sum(axis=1)
assert np.isclose(portfolio[0], 0.0175)
stress = returns.copy()
stress[0, 1] = -0.20
assert np.isclose(returns[0, 1], -0.08)
print("reference, percent:", (portfolio * 100).round(4))
print("stress, percent:", ((stress @ weights) * 100).round(4))`,
    ),
  ],
  pandas: [
    notebook(
      "table-lab",
      p(
        "Audit joins, missing fees and grouped summaries",
        "Kiểm khớp nối, phí thiếu và tổng hợp nhóm",
      ),
      "pandas",
      p(
        "Join the supplied trades and asset reference tables by asset code. Keep every trade, require a unique reference row per code, and report the unmatched code. Compare the number of fee observations and the mean fee by branch. Then duplicate one reference row and verify that pandas rejects the join.",
        "Nối hai bảng giao dịch và danh mục tài sản có sẵn theo mã tài sản. Giữ đủ các giao dịch, kiểm tra mỗi mã chỉ xuất hiện một lần trong bảng danh mục và ghi lại mã không khớp. So sánh số mức phí ghi nhận được và mức phí trung bình theo chi nhánh. Sau đó nhân đôi một dòng trong bảng danh mục để kiểm tra pandas có từ chối phép nối hay không.",
      ),
      p(
        "All four trades remain; code 012 is unmatched. North has one observed fee and its mean is 12 thousand VND. South has two observed fees, both zero. Duplicating a reference row raises pandas.errors.MergeError.",
        "Bảng sau khi nối vẫn đủ bốn giao dịch; mã 012 không khớp. Chi nhánh North chỉ ghi nhận một mức phí nên trung bình là 12 nghìn đồng. Hai mức phí ghi nhận ở South đều bằng 0. Khi nhân đôi một dòng trong danh mục, pandas báo lỗi MergeError.",
      ),
      `from io import StringIO
import pandas as pd

raw = StringIO("""date,asset,branch,fee_kvnd
2025-01-31,001,North,12
2025-02-28,001,North,
2025-01-31,009,South,0
2025-02-28,012,South,0""")
trades = pd.read_csv(raw, dtype={"asset": "string"}, parse_dates=["date"])
reference = pd.DataFrame({"asset": ["001", "009"], "kind": ["bond", "deposit"]})
assert trades["asset"].notna().all() and reference["asset"].notna().all()
joined = trades.merge(reference, on="asset", how="left",
                      validate="many_to_one", indicator=True)
assert len(joined) == len(trades)
print(joined.loc[joined["_merge"].eq("left_only"), ["asset", "date"]])
summary = joined.groupby("branch")["fee_kvnd"].agg(
    rows="size", observed="count", mean="mean")
assert summary.loc["North", "observed"] == 1
assert summary.loc["South", "mean"] == 0
print(summary)
print(joined.pivot(index="date", columns="branch", values="fee_kvnd"))
duplicate = pd.concat([reference, reference.iloc[[0]]], ignore_index=True)
try:
    trades.merge(duplicate, on="asset", how="left", validate="many_to_one")
except pd.errors.MergeError:
    print("Duplicate asset code rejected")
else:
    raise AssertionError("The duplicate reference key was not rejected")`,
    ),
  ],
  plots: [
    notebook(
      "visual-lab",
      p("Build comparable return charts", "Dựng biểu đồ tỷ suất so sánh được"),
      "pandas, matplotlib and seaborn",
      p(
        "Compare two synthetic series using a shared base date and one pair of return-distribution axes. Check how the impression changes if each facet scales independently.",
        "So hai chuỗi mô phỏng theo cùng ngày gốc và hai ô phân phối cùng trục. Kiểm ấn tượng thay đổi sao nếu mỗi ô đổi thang riêng.",
      ),
      p(
        "Both history lines begin at 100. The two histograms use identical return bins and shared axes. The printed table shows the final indices independently of color.",
        "Hai đường lịch sử bắt đầu 100. Hai histogram có khoảng tỷ suất giống nhau và chung trục. Bảng in cho chỉ số cuối không phụ thuộc màu.",
      ),
      `import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

dates = pd.date_range("2025-01-01", periods=6, freq="MS")
prices = pd.DataFrame({"Fund A": [100, 102, 98, 101, 104, 106],
                       "Fund B": [50, 51, 52, 49, 50, 51]}, index=dates)
prices.index.name = "month"
indexed = 100 * prices.div(prices.iloc[0], axis="columns")
assert (indexed.iloc[0] == 100).all()
fig, ax = plt.subplots(figsize=(7, 3), layout="constrained")
indexed.plot(ax=ax, style=["-", "--"])
ax.set(title="Indexed prices (synthetic data)", xlabel="Month", ylabel="Index, Jan = 100")
ratios = (100 * prices.pct_change(fill_method=None)).reset_index()
long = ratios.melt(id_vars="month", var_name="fund", value_name="return_pct").dropna()
grid = sns.displot(long, x="return_pct", col="fund",
                   bins=[-7, -4, -2, 0, 2, 4, 7],
                   facet_kws={"sharex": True, "sharey": True}, height=3)
grid.set_axis_labels("Monthly return (%)", "Observations")
print("Ending indices:", indexed.iloc[-1].round(2).to_dict())
independent = sns.displot(long, x="return_pct", col="fund",
                          bins=[-7, -4, -2, 0, 2, 4, 7],
                          facet_kws={"sharex": False, "sharey": False}, height=3)
independent.set_axis_labels("Monthly return (%)", "Observations")
independent.set(xlim=(-7, 7))
print("Independent count axes:", [ax.get_ylim() for ax in independent.axes.flat])
plt.show()`,
    ),
  ],
  series: [
    notebook(
      "forecast-lab",
      p(
        "Compare chronological ARIMA and seasonal baseline forecasts",
        "So dự báo ARIMA theo thời gian với chuẩn mùa vụ",
      ),
      "NumPy, pandas and statsmodels",
      p(
        "Fit the decomposition and model only on training months. Compare the six later months against a seasonal last-year benchmark; read the Augmented Dickey–Fuller p-value and Ljung–Box residual diagnostic as evidence, not binary model approval.",
        "Chỉ ước lượng phân rã và mô hình trên tháng học. So sáu tháng sau với chuẩn cùng tháng năm trước; đọc p-value Dickey–Fuller tăng cường và chẩn đoán Ljung–Box như bằng chứng, không phán mô hình đúng/sai nhị phân.",
      ),
      p(
        "You obtain two six-value forecast tracks and two errors in the same count units. Adding the three decomposition components reconstructs the training observations. Neither forecast is guaranteed to win.",
        "Nhận hai dãy dự báo sáu giá trị và hai lỗi cùng đơn vị đếm. Cộng ba thành phần phân rã tái tạo dữ liệu học. Không bảo đảm dự báo nào thắng.",
      ),
      `import numpy as np
import pandas as pd
from statsmodels.tsa.seasonal import STL
from statsmodels.tsa.arima.model import ARIMA
from statsmodels.tsa.stattools import adfuller

rng = np.random.default_rng(31)
t = np.arange(72)
months = pd.date_range("2019-01-01", periods=len(t), freq="MS")
counts = pd.Series(85 + 0.65 * t + 5 * np.sin(2*np.pi*t/12) + rng.normal(0, 2, len(t)),
                   index=months)
train, actual = counts.iloc[:-6], counts.iloc[-6:]
parts = STL(train, period=12, robust=True).fit()
assert np.allclose(parts.trend + parts.seasonal + parts.resid, train)
clean = train - parts.seasonal
print("ADF p-value on differenced training series:", adfuller(clean.diff().dropna())[1])
fit = ARIMA(clean, order=(1, 1, 0)).fit()
season_ahead = parts.seasonal.iloc[-12:-6].to_numpy()
forecast = fit.forecast(steps=6).to_numpy() + season_ahead
last_year = train.iloc[-12:-6].to_numpy()
print("forecast MAE:", np.mean(np.abs(actual.to_numpy() - forecast)))
print("seasonal naive MAE:", np.mean(np.abs(actual.to_numpy() - last_year)))
print("training Ljung-Box (statistic, p-value):", fit.test_serial_correlation(method="ljungbox", lags=[6]).ravel())`,
    ),
    notebook(
      "valuation-lab",
      p(
        "Build an NPV timeline and check ambiguous IRRs",
        "Lập trục NPV và kiểm IRR nhiều nghiệm",
      ),
      "numpy-financial",
      p(
        "Discount the ordinary project explicitly, then examine the nonconventional project at both candidate roots and a chosen 15% discount rate.",
        "Chiết dự án thường bằng công thức rõ ràng, sau đó xem dự án có dòng bất thường tại hai nghiệm ứng viên và lãi chọn 15%.",
      ),
      p(
        "The library and manual calculations agree for the ordinary project. The second project's NPV is close to zero at both roots, even if irr returns only one.",
        "Thư viện và phép tính tay khớp cho dự án thường. NPV dự án hai gần 0 ở cả hai nghiệm dù irr chỉ trả một.",
      ),
      `import numpy_financial as npf

cash = [-100, 60, 60]
rate = 0.10
manual = sum(value / (1 + rate)**t for t, value in enumerate(cash))
assert abs(npf.npv(rate, cash) - manual) < 1e-9
print("two-period NPV:", round(manual, 4))

multiple_roots = [-100, 230, -132]
for candidate in (0.10, 0.15, 0.20):
    print("rate", candidate, "NPV", round(npf.npv(candidate, multiple_roots), 6))
assert all(abs(npf.npv(r, multiple_roots)) < 1e-9 for r in (0.10, 0.20))
print("library returns one root:", npf.irr(multiple_roots))`,
    ),
  ],
  panels: [
    notebook(
      "factors-lab",
      p(
        "Compare a CAPM benchmark and three Fama–French factors",
        "So chuẩn CAPM với ba nhân tố Fama–French",
      ),
      "NumPy, pandas and statsmodels",
      p(
        "Fit one- and three-factor models on identical synthetic monthly dates. Find partial slopes and intercept uncertainty in model output.",
        "Khớp mô hình một và ba nhân tố đúng cùng các tháng mô phỏng. Tìm độ dốc riêng phần và bất định hệ số chặn trong kết quả.",
      ),
      p(
        "Both regressions use 60 rows and the same asset excess-return series. The three-factor regression usually recovers coefficients near the simulated inputs; they are not trading signals.",
        "Hai hồi quy dùng 60 dòng và cùng chuỗi tỷ suất vượt trội. Mô hình ba nhân tố thường thu hệ số gần đầu vào mô phỏng; chúng không phải tín hiệu giao dịch.",
      ),
      `import numpy as np
import pandas as pd
import statsmodels.api as sm

rng = np.random.default_rng(9)
dates = pd.date_range("2020-01-01", periods=60, freq="MS")
factors = pd.DataFrame(rng.normal(0, 2, (len(dates), 3)),
                       index=dates, columns=["market_excess", "SMB", "HML"])
factors["rf_pct"] = 0.15
asset_total = (factors["rf_pct"] + 0.2 + 1.1 * factors["market_excess"]
               + 0.4 * factors["SMB"] - 0.3 * factors["HML"]
               + rng.normal(0, 0.5, len(dates)))
y = asset_total - factors["rf_pct"]
capm = sm.OLS(y, sm.add_constant(factors[["market_excess"]])).fit()
ff3 = sm.OLS(y, sm.add_constant(factors[["market_excess", "SMB", "HML"]])).fit()
assert capm.nobs == ff3.nobs == len(dates)
comparison = pd.concat([capm.params.rename("CAPM"),ff3.params.rename("FF3")],axis=1)
print(comparison.round(3))
print("FF3 coefficient intervals:")
print(ff3.conf_int().round(3))`,
    ),
    notebook(
      "panel-estimators",
      p(
        "Compare pooled, fixed and random effects",
        "So tác động gộp, cố định và ngẫu nhiên",
      ),
      "NumPy, pandas and linearmodels",
      p(
        "Compare the fitted slope when the regressor contains a permanent firm component correlated with the omitted firm effect. Explain what fixed effects remove and how clustered standard errors reflect repeated observations.",
        "So độ dốc khi biến giải thích chứa phần doanh nghiệp cố định tương quan với tác động doanh nghiệp bỏ sót. Giải thích tác động cố định loại gì và sai số chuẩn theo cụm phản ánh lặp thế nào.",
      ),
      p(
        "All three models use the same indexed panel. The within-firm slope should be near 1.2 for this synthetic design; disagreement is a diagnostic, not proof one estimator is universal.",
        "Ba mô hình dùng cùng dữ liệu bảng có chỉ mục. Độ dốc nội doanh nghiệp gần 1,2 theo thiết kế mô phỏng; bất đồng để chẩn đoán chứ không chứng minh ước lượng phù hợp mọi nơi.",
      ),
      `import numpy as np
import pandas as pd
from linearmodels.panel import PooledOLS, PanelOLS, RandomEffects

rng = np.random.default_rng(32)
rows = []
for firm in range(30):
    alpha = rng.normal()
    for period in range(12):
        x = 1.5 * alpha + rng.normal()
        y = 1.2 * x + alpha + rng.normal(0, 0.35)
        rows.append((firm, period, x, y))
panel = pd.DataFrame(rows, columns=["firm", "period", "x", "y"]).set_index(["firm", "period"])
assert panel.index.is_unique
panel["constant"] = 1.0
y, X = panel["y"], panel[["constant", "x"]]
for name, model in [("pooled", PooledOLS(y,X)),
                    ("fixed", PanelOLS(y,X,entity_effects=True)),
                    ("random", RandomEffects(y,X))]:
    result = model.fit(cov_type="clustered", cluster_entity=True)
    assert result.nobs == len(panel)
    print(name, "slope:", round(result.params["x"],3),
          "clustered SE:", round(result.std_errors["x"],3))`,
    ),
  ],
  volatility: [
    notebook(
      "variance-lab",
      p(
        "Estimate ARCH and GARCH on synthetic return shocks",
        "Ước lượng ARCH và GARCH trên sốc tỷ suất mô phỏng",
      ),
      "NumPy and arch",
      p(
        "Compare one-step variance forecasts and, on the same units, the corresponding standard deviations. Inspect convergence flags and standardized residuals.",
        "So dự báo phương sai một bước và độ lệch chuẩn tương ứng cùng đơn vị. Kiểm cờ hội tụ và phần dư chuẩn hóa.",
      ),
      p(
        "Both estimates return finite positive next-step variances. Taking a square root yields volatility in percentage points. Different likelihoods or parameter counts do not reveal which forecast is better on later returns.",
        "Hai ước lượng trả phương sai bước sau hữu hạn dương. Lấy căn cho biến động theo điểm phần trăm. Khả năng hợp lý hoặc số tham số khác chưa cho biết dự báo nào tốt trên tỷ suất sau.",
      ),
      `import numpy as np
from arch import arch_model

rng = np.random.default_rng(25)
eps = np.zeros(600)
h = np.ones(600)
for t in range(1, len(eps)):
    h[t] = 0.15 + 0.12 * eps[t - 1]**2 + 0.80 * h[t - 1]
    eps[t] = np.sqrt(h[t]) * rng.normal()
fit_arch = arch_model(eps[:-1], mean="Zero", vol="ARCH", p=1, rescale=False).fit(disp="off")
fit_garch = arch_model(eps[:-1], mean="Zero", vol="GARCH", p=1, q=1, rescale=False).fit(disp="off")
for name, fit in [("ARCH",fit_arch),("GARCH",fit_garch)]:
    variance = float(fit.forecast(horizon=1).variance.iloc[-1,0])
    assert np.isfinite(variance) and variance > 0
    print(name, "convergence flag:", fit.convergence_flag,
          "variance:", round(variance,4), "volatility:", round(np.sqrt(variance),4))
    standardized = fit.std_resid[np.isfinite(fit.std_resid)]
    print("standardized residuals, mean and SD:", standardized.mean(), standardized.std())
print("next squared shock, not exact variance:", round(eps[-1]**2,4))`,
    ),
    notebook(
      "gbm-lab",
      p(
        "Simulate a distribution of terminal prices",
        "Mô phỏng phân phối giá cuối kỳ",
      ),
      "NumPy",
      p(
        "Simulate 20,000 paths for one year, compare with the model mean, and distinguish the 5th–95th percentile interval from standard error. Use the same random shocks to compare volatility settings.",
        "Mô phỏng 20.000 đường cho một năm, so với kỳ vọng mô hình, tách khoảng phân vị 5–95 khỏi sai số chuẩn. Dùng cùng nhiễu ngẫu nhiên để so mức biến động.",
      ),
      p(
        "At zero volatility every path has the same terminal price. Under positive volatility the empirical mean fluctuates around the analytic mean and the terminal interval widens as volatility rises in this case.",
        "Biến động 0 cho mọi đường cùng giá cuối. Biến động dương cho trung bình mẫu dao động quanh kỳ vọng giải tích; khoảng giá cuối mở rộng khi biến động tăng trong ví dụ.",
      ),
      `import numpy as np

rng = np.random.default_rng(42)
n_paths, n_steps = 20_000, 12
S0, mu, horizon = 100.0, 0.05, 1.0
dt = horizon / n_steps
shocks = rng.standard_normal((n_paths, n_steps))
analytic = S0 * np.exp(mu * horizon)
for sigma in (0.0, 0.2, 0.4):
    increments = (mu - sigma**2 / 2)*dt + sigma*np.sqrt(dt)*shocks
    prices = S0 * np.exp(increments.cumsum(axis=1))
    terminal = prices[:, -1]
    se = terminal.std(ddof=1) / np.sqrt(n_paths)
    print(sigma, "mean:", terminal.mean(), "model_mean:", analytic,
          "model quantiles:", np.quantile(terminal, [0.05, 0.95]),
          "simulation SE:", se)
    if sigma == 0:
        assert np.allclose(terminal, analytic)`,
    ),
  ],
  machine: [
    notebook(
      "rolling-regression",
      p(
        "Backtest linear and polynomial models against a naive forecast",
        "Kiểm thử tuyến tính và đa thức với chuẩn ngây thơ",
      ),
      "NumPy and scikit-learn",
      p(
        "Compare models using walk-forward validation, select a configuration without using the last 12 months, then evaluate once on those held-back months.",
        "So mô hình bằng kiểm định cuốn chiếu, chọn cấu hình không dùng 12 tháng cuối, rồi đánh giá một lần trên các tháng đó.",
      ),
      p(
        "Model selection is based on earlier folds. The last-value baseline and chosen model use the same dates and report mean absolute error in million VND. Changing the random seed can change the errors.",
        "Chọn mô hình dựa trên phần chia trước. Chuẩn giá trị gần nhất và mô hình chọn dùng cùng ngày, báo sai số tuyệt đối trung bình bằng triệu đồng. Đổi seed có thể đổi lỗi.",
      ),
      `import numpy as np
from sklearn.base import clone
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.model_selection import TimeSeriesSplit
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

rng = np.random.default_rng(42)
t = np.arange(96)
volume = 50 + 0.25*t + 6*np.sin(2*np.pi*t/12)
cash = 25 + 0.45*volume + 0.018*(volume - 55)**2 + rng.normal(0, 1.5, len(t))
X = np.column_stack([volume[:-1], cash[:-1]])
y = cash[1:]
split = len(y) - 12
candidates = {
    "linear": LinearRegression(),
    "quadratic": make_pipeline(PolynomialFeatures(2, include_bias=False),
                                StandardScaler(), Ridge(alpha=1.0)),
}
folds = TimeSeriesSplit(n_splits=4, gap=1)
score = {}
for name, model in candidates.items():
    errors = []
    for train, test in folds.split(X[:split]):
        fitted = clone(model).fit(X[train], y[train])
        errors.append(np.mean(np.abs(y[test] - fitted.predict(X[test]))))
    score[name] = float(np.mean(errors))
chosen = min(score, key=score.get)
fitted = clone(candidates[chosen]).fit(X[:split-1], y[:split-1])
print("validation MAE:", score, "chosen:", chosen)
print("holdout MAE, model:", np.mean(np.abs(y[split:] - fitted.predict(X[split:]))))
print("holdout MAE, naive:", np.mean(np.abs(y[split:] - X[split:,1])))`,
    ),
  ],
} as const;
