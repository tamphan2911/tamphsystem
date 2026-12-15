import { ArrowRight } from "lucide-react";
import type { ReportPart } from "../lib/researchGallery/theses/deep-model";
import { backtest, defaults } from "../lib/researchGallery/theses/deposit-model";
import { readPanel, samplePanel } from "../lib/researchGallery/theses/deposit-panel";
import { features, ForecastPlot, GridTable, InteractionPlot, number, Performance, type Locale } from "./DepositFigures";

export function DepositExhibit({ exhibit, l }: { exhibit: NonNullable<ReportPart["exhibit"]>; l: Locale }) {
  const tr = (en: string, vi: string) => l ? vi : en;
  const cls = "my-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5";
  const caption = "mt-3 text-[13px] leading-5 text-learn-muted";
  if (exhibit === "funding") return <figure className={cls}>
    <div className="grid items-center gap-3 text-[14px] sm:grid-cols-[1fr_auto_1.6fr]">
      <div className="border-l-2 border-learn-accent pl-3">
        <strong>{tr("100 in transaction deposits", "100 đơn vị tiền gửi thanh toán")}</strong>
        <p className="mt-1 font-mono">100 × ½ = +50</p>
      </div>
      <ArrowRight className="rotate-90 text-learn-muted sm:rotate-0" aria-hidden size={18}/>
      <div className="divide-y divide-learn-border">
        {[[tr("A. Hold cash", "A. Giữ tiền mặt"), "+50 − 50 = 0"], [tr("B. Fund an illiquid loan", "B. Cho vay khoản khó chuyển nhượng"), "+50 + 50 = 100"]].map(([title, formula]) =>
          <div className="flex flex-wrap items-center justify-between gap-2 py-3" key={title}><span>{title}</span><strong className="font-mono text-learn-accent">{formula}</strong></div>)}
      </div>
    </div>
    <figcaption className={caption}>{tr("Figure 1. Same funding, two alternative uses. The numbers illustrate the accounting weights in Berger and Bouwman, Table 1, not bank observations.", "Hình 1. Cùng một nguồn vốn, hai cách sử dụng. Phép tính minh họa trọng số theo Bảng 1 của Berger và Bouwman, không phải số liệu ngân hàng.")}</figcaption>
  </figure>;
  if (exhibit === "variables") return <div className={cls}>
    <GridTable caption={tr("Data dictionary · one row per bank and quarter", "Từ điển biến · mỗi dòng là một ngân hàng tại một quý")}
      headings={[tr("Symbol", "Ký hiệu"), tr("Construction", "Cách tính"), tr("Source or interpretation", "Nguồn hoặc ý nghĩa")]} rows={[
        ["D, A", tr("Customer deposits, assets (VND bn)", "Tiền gửi khách hàng, tài sản (tỷ đồng)"), tr("Consolidated balance sheet, end of quarter", "Bảng cân đối hợp nhất cuối quý")],
        ["C", "CASA (%)", tr("Issuer’s composition chart or highlights", "Biểu đồ cơ cấu hoặc chỉ tiêu ngân hàng công bố")],
        ["g", "100 × (Dₜ / Dₜ₋₁ − 1)", tr("Net change in stock, not gross inflows", "Thay đổi ròng của số dư, không phải tổng tiền nộp")],
        ["S", "100 × Dₜ / Aₜ", tr("Deposit funding share (%)", "Tỷ trọng tài sản được tài trợ bằng tiền gửi (%)")],
        ["P", "100 × (Aₜ / Aₜ₋₁ − 1) − gₜ", tr("Asset growth less deposit growth (pp)", "Chênh lệch tốc độ tăng tài sản và tiền gửi (điểm %)")],
        ["I", "(Cₜ − 35) × Pₜ / 10", tr("Interaction, not a liquidity ratio", "Biến tương tác, không phải tỷ lệ thanh khoản")],
      ]}/>
  </div>;
  if (exhibit === "timeline") return <figure className={cls}>
    <ol className="grid gap-3 text-[14px] sm:grid-cols-3">
      {[
        ["2024Q4 → 2025Q1", tr("Seasonal comparison", "Mốc cùng kỳ"), "1,514,665 → 1,509,113"],
        ["2025Q4", tr("Last input and label", "Quý cuối có dữ liệu học"), "D = 1,672,534"],
        ["2026Q1", tr("Hidden until scoring", "Chỉ mở khi chấm điểm"), "D = ?"],
      ].map(([period, label, text], i) => <li className={`border-t-2 pt-3 ${i === 2 ? "border-dashed border-learn-accent" : "border-learn-border"}`} key={period}>
        <strong>{period}</strong><div className="my-1 text-learn-muted">{label}</div><div className="font-mono text-[13px]">{l ? text?.replaceAll(",", ".") : text}</div>
      </li>)}
    </ol>
    <figcaption className={caption}>{tr("Figure 2. The last VCB split. Dates refer to reporting quarters, not publication dates. Balances in VND billion.", "Hình 2. Lần chia mẫu cuối của VCB. Mốc thời gian là quý báo cáo, không phải ngày công bố. Đơn vị: tỷ đồng.")}</figcaption>
  </figure>;
  const panel = readPanel(samplePanel("later"));
  if ("error" in panel) return null;
  const folds = backtest(panel.rows, defaults);
  const last = folds.at(-1)!;
  const fit = last.fits.interaction;
  if (exhibit === "interaction") return <div className={cls}>
    <h4 className="mb-3 text-[14px] font-semibold">{tr("Figure 4. Does the interaction help VCB? Default panel", "Hình 4. Thêm tương tác có giúp dự báo VCB tốt hơn? Mẫu mặc định")}</h4>
    <InteractionPlot folds={folds} l={l}/>
  </div>;
  if (exhibit === "solution") return <details className={cls + " text-[14px] leading-6"}>
    <summary className="cursor-pointer font-semibold text-learn-accent">{tr("Check your work · open after exporting both runs", "Lời giải tham khảo · chỉ mở sau khi đã xuất cả hai kết quả")}</summary>
    <p className="mt-3">{tr("With the earlier TCB release, VCB interaction MAE changes from 1.736 to 1.709 points. The pooled model learns different TCB growth rates, shares and product terms. Revisions also affect later lags and the standardization of every row. VCB actuals and seasonal predictions remain identical; check this by joining the exports on bank and target.", "Dùng bản TCB công bố sớm, MAE của mô hình tương tác dự báo VCB chuyển từ 1,736 xuống 1,709 điểm. Mô hình gộp học từ những tốc độ tăng trưởng, tỷ lệ và tích tương tác khác của TCB. Số thay đổi còn đi vào biến trễ các quý sau và phép chuẩn hóa mọi dòng. Thực tế và dự báo mùa vụ của VCB không đổi. Hãy ghép hai tệp theo ngân hàng và quý dự báo để kiểm tra.")}</p>
    <p className="mt-2">{tr("Restoring the later release and excluding VCB leaves only TCB for fitting. MAE rises to 6.978 while seasonality stays at 2.258. The result argues against transferring this pooled specification without checking the new bank’s range. It cannot identify the cause of the reporting discrepancy.", "Chọn lại bản sau rồi loại VCB, chỉ còn TCB để ước lượng. MAE tăng lên 6,978 trong khi mốc mùa vụ vẫn là 2,258. Không nên áp dụng nguyên mô hình gộp sang ngân hàng mới khi chưa kiểm tra phạm vi các biến. Kết quả này không xác định nguyên nhân chênh lệch giữa hai bản công bố.")}</p>
  </details>;
  if (exhibit === "scratch") return <div className={cls}>
    <GridTable caption={tr("Worked calculation · VCB 2026Q1, 26 training labels", "Tính từng bước · VCB quý I/2026, 26 quan sát huấn luyện")}
      headings={[tr("Term", "Thành phần"), "z", "β", "β × z"]}
      rows={[
        [tr("Intercept", "Hệ số chặn"), "", "", number(l, fit.intercept, 4)],
        ...fit.terms.map((term, j) => [features[j]![l], ...[term.score, term.weight, term.effect].map(v => number(l, v, 4))]),
        [tr("Forecast", "Dự báo"), "", "", <strong key="forecast" className="text-learn-accent">{number(l, fit.prediction, 4)}%</strong>],
      ]}/>
    <p className={caption}>{tr("¹ Use the centered product I. Values shown are rounded only after fitting.", "¹ Dùng tích đã điều chỉnh theo mốc 35 trong biến I. Chỉ làm tròn khi trình bày.")}</p>
    <details className="mt-3 text-[14px]"><summary className="cursor-pointer font-medium text-learn-accent">{tr("Rebuild the last fit in Python with NumPy", "Tự ước lượng lại bằng Python và NumPy")}</summary>
      <p className={caption}>{tr("Reset the lab and export results. Read deposits-VCB-backtest.csv to check the prediction. Use the panel download for this code; it needs pandas and NumPy.", "Đặt lại ứng dụng và xuất kết quả. Dùng tệp deposits-VCB-backtest.csv để đối chiếu dự báo. Đoạn mã bên dưới dùng tệp dữ liệu gốc tải từ ứng dụng, cần pandas và NumPy.")}</p>
      <pre className="mt-2 overflow-auto rounded-md bg-learn-raised p-3 text-[13px] leading-6"><code>{`import pandas as pd
import numpy as np

# ${tr("One series per bank, sorted by reporting quarter", "Sắp dữ liệu từng ngân hàng theo quý")}
df = pd.read_csv("deposits-later.csv").sort_values("bank_period")
df[["bank", "q"]] = df.bank_period.str.split("_", expand=True)
groups = df.groupby("bank")
df["g"] = 100 * groups.deposits_bn.pct_change()
df["s"] = 100 * df.deposits_bn / df.assets_bn
df["p"] = 100 * groups.assets_bn.pct_change() - df.g
df["i"] = (df.casa_pct - 35) * df.p / 10
df["season"] = groups.g.shift(3)
df["y"] = groups.g.shift(-1)
cols = ["season", "g", "s", "p", "casa_pct", "i"]

# ${tr("Only labels through 2025Q4; no 2026Q1 outcomes in training", "Chỉ dùng kết quả đến quý IV/2025 để ước lượng")}
train = df[df.q < "2025Q4"].dropna(subset=cols + ["y"])
test = df.loc[df.bank_period == "VCB_2025Q4", cols]
X, y = train[cols], train.y.to_numpy()
scale = X.std(ddof=0).replace(0, 1)
Z = ((X - X.mean()) / scale).to_numpy()
z = ((test - X.mean()) / scale).to_numpy()
beta = np.linalg.solve(Z.T @ Z + 10 * np.eye(6), Z.T @ (y - y.mean()))
print(len(y), (y.mean() + z @ beta).item())`}</code></pre>
    </details>
  </div>;
  return <figure className={cls}>
    {exhibit === "forecast" ? <ForecastPlot folds={folds} model="interaction" l={l}/> : <Performance folds={folds} l={l}/>}
    <figcaption className={caption}>{exhibit === "forecast" ? tr("Figure 3. Quarterly deposit growth (%)", "Hình 3. Tăng trưởng tiền gửi theo quý (%)") : tr("Model comparison", "So sánh mô hình")} · VCB 2024Q2–2026Q1 · λ = 10. {tr("Calculated from both banks using the later TCB comparisons.", "Tính từ dữ liệu hai ngân hàng với số TCB trong bản công bố sau.")}</figcaption>
  </figure>;
}
