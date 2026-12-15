import { p } from "./module-kit";

type Lab = readonly [unit: string, topic: string, focus: readonly [string, string], setup: string, worked: string];
export const financeAuditLabs: readonly Lab[] = [
  ["python", "environment", p("Restart the kernel and run in order. Print the interpreter path, then compute the valuation from the declared inputs without creating a scratch variable.", "Khởi động lại kernel và chạy lần lượt. In đường dẫn trình thông dịch rồi tính giá trị từ đầu vào đã khai báo, không tạo biến qua ô nháp."),
    `import sys
cash = 110
rate = .10
print(sys.executable)`,
    `value = cash / (1 + rate)
assert round(value, 2) == 100
print(round(value, 2))`],
  ["python", "operators", p("Keep None and zero separate. Apply a waiver only to supplied balances from zero through the inclusive threshold. Return 'missing', 'waived', or 'charge'.", "Tách None khỏi 0. Chỉ miễn phí nếu đã có số dư, từ 0 đến ngưỡng và gồm cả ngưỡng. Trả về 'missing', 'waived' hoặc 'charge'."),
    `balances = [None, 0, 100, 101, -1]
limit = 100`,
    `def status(value):
    if value is None:
        return "missing"
    return "waived" if 0 <= value <= limit else "charge"
result = [status(x) for x in balances]
assert result == ["missing", "waived", "waived", "charge", "charge"]
print(result)`],
  ["collections", "temporal-grain", p("Count repeated firm-date pairs. Compare the source labels before deciding that a row is duplicated.", "Đếm cặp doanh nghiệp và ngày bị lặp. Kiểm tra nhãn nguồn trước khi kết luận dòng bị trùng."),
    `from collections import Counter
rows = [("A","2025-01","original"),("A","2025-01","revision"),
        ("A","2025-02","original"),("B","2025-01","original")]`,
    `counts = Counter((firm, period) for firm, period, _ in rows)
duplicates = {key: count for key, count in counts.items() if count > 1}
assert duplicates == {("A", "2025-01"): 2}
print(duplicates, [source for firm, period, source in rows if (firm, period) in duplicates])`],
  ["collections", "text-source", p("Keep forecasts separate from observations. At the March cutoff return only released actual amounts and count later notes separately.", "Tách dự báo khỏi số đã quan sát. Tại mốc tháng Ba, chỉ lấy số thực tế đã công bố và đếm riêng ghi chú đến sau."),
    `notes = [(1,"forecast",80),(2,"actual",75),(4,"actual",82)]
cutoff = 3`,
    `known = [amount for month, kind, amount in notes if month <= cutoff and kind == "actual"]
later = sum(month > cutoff for month, _, _ in notes)
assert known == [75] and later == 1
print(known, later)`],
  ["numpy", "ndarray", p("Demonstrate what integer storage does to a fractional return; then store it in a separate float array and inspect both types.", "Thử gán tỷ suất có phần lẻ vào mảng số nguyên; sau đó lưu vào mảng số thực riêng và kiểm tra kiểu của hai mảng."),
    `import numpy as np
integer_amounts = np.array([0, 2])
value = .025`,
    `bad = integer_amounts.copy()
bad[0] = value
returns = np.zeros(2, dtype=float)
returns[0] = value
assert bad[0] == 0 and returns[0] == .025
print(bad.dtype, returns.dtype, bad.tolist(), returns.tolist())`],
  ["numpy", "views", p("Create a stress function that copies the first column before applying a shock. Run it twice and verify the original and both results.", "Viết hàm lấy bản sao của cột đầu trước khi áp cú sốc. Chạy hai lần và kiểm tra bản gốc cùng hai kết quả."),
    `import numpy as np
baseline = np.array([[10., 20.], [12., 22.]])
original = baseline.copy()
shock = .90`,
    `def stress(table):
    scenario = table[:, 0].copy()
    scenario *= shock
    return scenario
a, b = stress(baseline), stress(baseline)
assert np.array_equal(a,b) and np.array_equal(baseline,original)
print(a.tolist())`],
  ["pandas", "series-index", p("Align weights and returns by ticker before multiplying. Reconcile the contribution from ticker A and the total.", "Căn trọng số và tỷ suất theo mã trước khi nhân. Đối chiếu đóng góp của mã A và tổng."),
    `import pandas as pd
returns = pd.Series({"A": .10, "B": -.05})
weights = pd.Series({"B": .75, "A": .25})`,
    `assert set(returns.index) == set(weights.index)
contribution = returns * weights
assert round(contribution["A"], 4) == .025
assert round(contribution.sum(), 4) == -.0125
print(contribution, contribution.sum())`],
  ["pandas", "pivot-group", p("Compute branch conversion and the overall rate. Do not average the branch percentages.", "Tính tỷ lệ từng chi nhánh và tỷ lệ chung. Không lấy trung bình đơn giản các tỷ lệ chi nhánh."),
    `import pandas as pd
rows = pd.DataFrame({"branch":["A","B"],"converted":[5,12],"eligible":[10,100]})`,
    `rows["rate"] = rows.converted / rows.eligible
overall = rows.converted.sum() / rows.eligible.sum()
assert overall == 17/110 and round(rows.rate.mean(), 2) == .31
print(rows, overall)`],
  ["plots", "figure-axes", p("Index these same-currency observations to 100 at the first shared date. Keep the later missing value as NaN; do not interpolate it.", "Đưa các giá cùng đồng tiền về 100 tại ngày đầu có đủ hai mã. Giữ giá trị thiếu sau đó là NaN, không tự nội suy."),
    `import matplotlib.pyplot as plt
import numpy as np
dates = [1,2,3,4]
paths = np.array([[90.,99.,110.,121.],[np.nan,40.,np.nan,44.]])`,
    `start = 1
indexed = 100 * paths[:,start:] / paths[:,start,None]
assert np.all(indexed[:,0] == 100) and np.isnan(indexed[1,1])
fig, ax = plt.subplots()
for y,label in zip(indexed,["Fund A","Fund B"]):
    ax.plot(dates[start:], y, marker="o", label=label)
ax.set(xlabel="Date index",ylabel="Base = 100")
ax.legend()
print(indexed)
plt.show()`],
  ["plots", "facets", p("Plot two return panels with the same percentage axes. Mark zero and count each sample. Which portfolio has the larger range?", "Vẽ hai ô tỷ suất với cùng thang phần trăm. Đánh dấu 0 và ghi cỡ mẫu. Danh mục nào có khoảng dao động lớn hơn?"),
    `import matplotlib.pyplot as plt
returns = [[-1,0,2],[-4,1,3]]`,
    `fig, axes = plt.subplots(1,2,sharex=True,sharey=True)
ranges = []
for i,(ax,values) in enumerate(zip(axes,returns)):
    ax.plot(range(1,len(values)+1),values,marker="o")
    ax.axhline(0,color="grey")
    ax.set(xlabel="Date index", ylabel="Return (%)", title=f"{i+1}: n={len(values)}")
    ranges.append(max(values)-min(values))
assert ranges == [3,7] and axes[0].get_ylim() == axes[1].get_ylim()
print(ranges)
plt.show()`],
  ["series", "decomposition", p("Fit an illustrative additive seasonal profile using training rows only. Keep two periods per cycle for this short teaching case, verify additive reconstruction, then compare to a seasonal lag benchmark.", "Ước lượng thành phần mùa vụ cộng chỉ từ dữ liệu huấn luyện. Ví dụ nhỏ dùng chu kỳ hai kỳ; kiểm tra cộng lại đúng rồi so với dự báo lặp kỳ mùa vụ."),
    `values = [10,16,12,18,14,20]
cutoff = 4
period = 2`,
    `train, test = values[:cutoff], values[cutoff:]
trend = sum(train)/len(train)
season = [sum(train[j::period])/len(train[j::period])-trend for j in range(period)]
residual = [v-trend-season[i%period] for i,v in enumerate(train)]
assert [trend+season[i%period]+e for i,e in enumerate(residual)] == train
predictions = [trend+season[i%period] for i in range(len(test))]
mae = lambda pred: sum(abs(a-b) for a,b in zip(pred,test))/len(test)
assert mae(predictions) == 3 and mae(train[-period:]) == 2
print(season, predictions, mae(predictions), mae(train[-period:]))`],
  ["series", "arima-python", p("Compare two forecasts on the same chronological holdout when residual seasonality remains. Record the forecast origin, horizon and MAE before considering seasonal ARIMA.", "So hai dự báo trên cùng kỳ giữ lại khi phần dư còn mùa vụ. Ghi mốc dự báo, số kỳ và MAE trước khi cân nhắc ARIMA mùa vụ."),
    `actual = [102,121,101]
origin = "2024-12"
predictions = {"nonseasonal":[109,110,110],"seasonal":[100,119,103]}`,
    `errors = {name: sum(abs(y-p) for y,p in zip(actual, forecast))/len(actual)
          for name,forecast in predictions.items()}
assert errors["seasonal"] == 2 and errors["nonseasonal"] == 9
print(origin, len(actual), errors)`],
  ["series", "irr", p("For cash flows −100, +230, −132, evaluate NPV at two candidate roots and at a 15% hurdle. Current cost occurs at period zero.", "Với dòng tiền −100, +230, −132, tính NPV tại hai nghiệm thử và tại suất yêu cầu 15%. Khoản chi đầu tiên nằm ở kỳ 0."),
    `cash = [-100,230,-132]
rates = [.10,.15,.20]`,
    `def npv(rate):
    return sum(amount/(1+rate)**t for t,amount in enumerate(cash))
result = [round(npv(rate), 6) for rate in rates]
assert abs(result[0]) < 1e-6 and abs(result[2]) < 1e-6 and result[1] > 0
print(result)`],
  ["panels", "fama-french", p("Join asset returns to a separate monthly HML return table. Report unmatched dates and do not substitute a firm characteristic for the factor.", "Ghép tỷ suất tài sản với bảng tỷ suất HML tháng riêng. Báo tháng không ghép được; không dùng đặc điểm của doanh nghiệp thay tỷ suất nhân tố."),
    `import pandas as pd
asset = pd.DataFrame({"month":["2025-01","2025-02","2025-03"],"excess":[.01,.02,-.01],"book_to_market":[.7,.7,.8]})
factors = pd.DataFrame({"month":["2025-01","2025-03"],"HML":[.004,-.006]})`,
    `joined = asset.merge(factors,on="month",how="left",validate="one_to_one",indicator=True)
unmatched = joined.loc[joined["_merge"].eq("left_only"),"month"].tolist()
assert unmatched == ["2025-02"] and joined.HML.notna().sum() == 2
print(joined[["month","excess","HML"]])`],
  ["panels", "random-effects", p("Compare pooled and within slopes on the same panel. These are not a fitted random-effects model; use the contrast to explain why a reported larger random-effects coefficient needs an assumption check.", "So hệ số gộp và hệ số nội nhóm trên cùng dữ liệu bảng. Đây chưa phải mô hình tác động ngẫu nhiên; dùng chênh lệch để giải thích vì sao hệ số tác động ngẫu nhiên lớn hơn cần kiểm tra giả định."),
    `import numpy as np
import pandas as pd
panel = pd.DataFrame({"firm":["A","A","B","B"],"x":[1,2,3,4],"y":[2,3,8,9]})`,
    `pooled = np.polyfit(panel.x,panel.y,1)[0]
within = panel[["x","y"]] - panel.groupby("firm")[["x","y"]].transform("mean")
slope = (within.x*within.y).sum()/(within.x**2).sum()
assert np.isclose(pooled,2.6) and np.isclose(slope,1)
print(pooled,slope)`],
  ["volatility", "conditional-variance", p("Use the same GARCH state for two opposite shocks of equal magnitude. Compare both forecasts and label their units.", "Dùng cùng trạng thái GARCH cho hai cú sốc trái dấu cùng độ lớn. So hai dự báo và ghi đơn vị."),
    `omega, alpha, beta = .00001, .10, .85
past = .0004
shocks = [-.02,.02]`,
    `forecasts = [omega+alpha*e**2+beta*past for e in shocks]
assert forecasts[0] == forecasts[1] and round(forecasts[0],5) == .00039
print(forecasts, "squared return")`],
  ["volatility", "gbm", p("Use one trading day as 1/252 year. Compare equal positive and negative draw paths, then make volatility zero and verify that the draw no longer matters.", "Dùng một ngày giao dịch bằng 1/252 năm. So đường đi với hai số ngẫu nhiên đối dấu, rồi đặt biến động bằng 0 để kiểm tra kết quả không còn phụ thuộc số ngẫu nhiên."),
    `from math import exp,sqrt
start, mu, vol = 100,.06,.20
dt = 1/252
draws = [-1,1]`,
    `def end(sigma,z):
    return start*exp((mu-.5*sigma**2)*dt+sigma*sqrt(dt)*z)
with_risk = [end(vol,z) for z in draws]
no_risk = [end(0,z) for z in draws]
assert with_risk[0] < with_risk[1] and no_risk == [start*exp(mu*dt)]*2
print(with_risk,no_risk)`],
  ["python-ml", "linear-model", p("Compare two models using mean absolute error on the same later quarter. Keep dollar values in the original unit and report the errors before choosing.", "So hai mô hình bằng sai số tuyệt đối trung bình trên cùng quý sau. Giữ đơn vị tiền gốc và báo sai số trước khi chọn."),
    `actual = [100,130,160]
models = {"one predictor":[108,125,155],"two predictors":[85,135,179]}`,
    `errors = {name: sum(abs(y-v) for y,v in zip(actual,pred))/len(actual)
          for name,pred in models.items()}
assert errors["one predictor"] == 6 and errors["two predictors"] == 13
print(errors)`],
  ["python-ml", "nonlinear", p("Fit a line and a quadratic on the same training inputs. Compare both on the same held-out inputs, then inspect a point outside the observed feature range.", "Khớp đường thẳng và bậc hai trên cùng đầu vào huấn luyện. So trên cùng tập giữ lại rồi xem dự báo ở điểm ngoài khoảng đầu vào đã quan sát."),
    `import numpy as np
x,y = [0,1,2,3],[4,6,8,10.2]
test_x,test_y = [1.5,2.5],[7,9]
stress_x = 15`,
    `for degree in (1,2):
    model = np.polyfit(x,y,degree)
    pred = np.polyval(model,test_x)
    print(degree, np.round(pred,3),np.mean(np.abs(pred-test_y)),np.polyval(model,stress_x))
assert stress_x > max(x)`],
];
