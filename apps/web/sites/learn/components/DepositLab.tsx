"use client";

import { useMemo, useState } from "react";
import { ChartNoAxesCombined, Database, Download, ExternalLink, GitFork, RotateCcw, Upload } from "lucide-react";
import { backtest, contrast, defaults, models, scores, type Fold, type Model } from "../lib/researchGallery/theses/deposit-model";
import { header, readPanel, releases, samplePanel, sourceKeys, type Balance, type Vintage } from "../lib/researchGallery/theses/deposit-panel";
import { features, ForecastPlot, GridTable, InteractionPlot, names, number, Performance, type Locale } from "./DepositFigures";

const action = "learn-action inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-learn-border px-3 py-2 text-[13px] font-medium hover:bg-learn-hover disabled:cursor-not-allowed disabled:opacity-50";
const box = "min-w-0 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5";
const note = "text-[14px] leading-6 text-learn-muted";
const select = "learn-input block min-h-10 w-full rounded-md px-2 text-[14px] font-medium";
const field = "grid min-w-0 gap-1.5 text-[13px] text-learn-muted";
const issues = {
  format: ["Check the header, unique keys (VCB_2025Q4) and decimal points.", "Kiểm tra tên cột, mã không trùng (VCB_2025Q4) và dấu chấm thập phân."],
  range: ["Use 1 ≤ deposits ≤ assets ≤ 10¹⁰ and CASA in [0, 100] or blank.", "Cần 1 ≤ tiền gửi ≤ tài sản ≤ 10¹⁰ và CASA trong [0, 100] hoặc để trống."],
  gap: ["Each bank needs consecutive quarters, oldest first.", "Mỗi ngân hàng phải có các quý liên tiếp, từ cũ đến mới."],
  size: ["Maximum 500 rows and 40 KB.", "Tối đa 500 dòng và 40 KB."],
  file: ["Could not read file.", "Không đọc được tệp."],
} as const;

function download(name: string, csv: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "deposits-" + name + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Explain({ fold, model, l }: { fold: Fold; model: Model; l: Locale }) {
  const fmt = (v: number) => number(l, v, 4);
  const tr = (en: string, vi: string) => l ? vi : en;
  if (model === "seasonal") return <p className={note}>{tr("Use the growth recorded four quarters before the target. This rule does not use a fitted coefficient.", "Lấy tốc độ tăng trưởng đúng bốn quý trước quý dự báo. Quy tắc này không cần ước lượng hệ số.")} {fold.target} = {fmt(fold.x[0]!)}%.</p>;
  const fit = fold.fits[model];
  return <div className="space-y-4">
    <p className="font-mono text-[14px]">{tr("Training mean", "Trung bình mẫu học")} {fmt(fit.intercept)} + {tr("sum of terms", "tổng đóng góp")} ({fmt(fit.prediction - fit.intercept)}) = {fmt(fit.prediction)}%</p>
    {"terms" in fit ? <>
      <GridTable caption={tr("How this ridge forecast was built", "Các thành phần của dự báo Ridge")}
        headings={[tr("Variable", "Biến"), "x", "μ", "σ", "z", "β", "β × z"]}
        rows={fit.terms.map((t, j) => [features[j]![l], ...[t.value, t.center, t.scale, t.score, t.weight, t.effect].map(fmt)])} />
      <p className={note}>{tr("Means and population standard deviations come from training rows only. If σ is zero, z = 0. Each β × z is a contribution in percentage points, not a causal effect.", "Trung bình và độ lệch chuẩn (chia cho n) chỉ tính trên tập huấn luyện. Nếu σ bằng 0 thì đặt z = 0. Tích β × z cho biết số điểm phần trăm đóng góp vào dự báo, không phải tác động nhân quả.")} {model === "interaction" && tr("¹ (CASA − 35) × gap / 10.", "¹ (CASA − 35) × chênh lệch / 10.")}</p>
    </> : <>
      <GridTable caption={tr("Boosting path · 0.1 × the selected leaf mean", "Từng vòng tăng cường · 0,1 × trung bình tại lá được chọn")}
        headings={["#", tr("Split", "Quy tắc"), "x", "≤", ">", tr("Added", "Cộng thêm")]}
        rows={fit.steps.map((s, i) => [i + 1, features[s.feature]![l] + " ≤ " + fmt(s.split), fmt(fold.x[s.feature]!), fmt(s.left), fmt(s.right), fmt(s.effect)])} />
      <p className={note}>{tr("The two leaf columns show mean residuals before shrinking. Training stops after 20 rounds or when no valid split improves squared error. The interaction uses (CASA − 35) × gap / 10.", "Hai cột lá hiển thị phần dư trung bình trước khi nhân với tốc độ học. Dừng sau 20 vòng hoặc khi không còn cách chia hợp lệ làm giảm tổng bình phương sai số. Biến tương tác bằng (CASA − 35) × chênh lệch / 10.")}</p>
    </>}
  </div>;
}

function Comparison({ folds, l }: { folds: Fold[]; l: Locale }) {
  const tr = (en: string, vi: string) => l ? vi : en;
  const fmt = (n: number) => number(l, n, 3);
  const rows = [
    [tr("Add CASA", "Thêm CASA"), folds, "pressure", "mix"],
    [tr("Add interaction", "Thêm tương tác"), folds, "mix", "interaction"],
    [tr("Interaction: gap > 0", "Tương tác: chênh lệch > 0"), folds.filter(f => f.x[3]! > 0), "mix", "interaction"],
    [tr("Interaction: gap ≤ 0", "Tương tác: chênh lệch ≤ 0"), folds.filter(f => f.x[3]! <= 0), "mix", "interaction"],
  ] as const;
  return <div className="space-y-3">
    <GridTable caption={tr("Does the extra information help?", "Thông tin bổ sung có giúp dự báo tốt hơn?")}
      headings={[tr("Change", "Thay đổi"), tr("Wins", "Số quý tốt hơn"), "Δ MAE", tr("Omit one score", "Bỏ một quý chấm điểm")]}
      rows={rows.map(([title, set, base, extra]) => {
        const result = contrast(set, base, extra);
        return [title, result ? result.wins + "/" + set.length : "–", result ? fmt(result.gain) : "–", result?.range ? result.range.map(fmt).join(" … ") : "–"];
      })} />
    <p className={note}>{tr("Positive Δ MAE means less error. First compare funding with CASA, then CASA with the interaction. The last column drops one scored quarter at a time without refitting. Its range is a sensitivity check, not a confidence interval.", "Δ MAE dương nghĩa là sai số giảm. So mô hình nguồn vốn với mô hình thêm CASA, rồi so mô hình CASA với mô hình thêm tương tác. Cột cuối lần lượt bỏ từng quý khi tính điểm, không ước lượng lại. Khoảng này dùng để xem độ nhạy, không phải khoảng tin cậy.")}</p>
  </div>;
}

function Sources({ rows, l, vintage }: { rows: Balance[]; l: Locale; vintage: Vintage }) {
  return <GridTable caption={l ? "Số liệu cuối quý · tỷ đồng, CASA tính theo %" : "Quarter-end balances · VND billion, CASA in %"}
    headings={[l ? "Kỳ" : "Quarter", l ? "Tiền gửi" : "Deposits", l ? "Tài sản" : "Assets", "CASA", l ? "Tài liệu" : "Evidence"]}
    rows={rows.map(r => [r.bank + " · " + r.period, number(l, r.deposits, 0), number(l, r.assets, 0), r.casa == null ? "–" : number(l, r.casa, 1),
      vintage === "local" ? (l ? "Tệp riêng" : "Local") : <div className="flex flex-wrap justify-end gap-x-3">
        {sourceKeys(r.bank, r.period, vintage).map(key => <a key={key} className="inline-flex items-center gap-1 whitespace-nowrap text-learn-accent hover:underline" href={releases[key][1]}>{releases[key][0]}<ExternalLink size={13}/></a>)}
      </div>])} />;
}

const tabs = [
  { icon: ChartNoAxesCombined, label: ["Forecasts", "Dự báo"] },
  { icon: GitFork, label: ["Diagnostics", "Phân tích mô hình"] },
  { icon: Database, label: ["Data & sources", "Dữ liệu và nguồn"] },
] as const;
export function DepositLab({ l }: { l: Locale }) {
  const tr = (en: string, vi: string) => l ? vi : en;
  const fmt = (v: number) => number(l, v);
  const pp = tr("pp", "điểm %");
  const [tab, setTab] = useState(0);
  const [config, setConfig] = useState(defaults);
  const [model, setModel] = useState<Model>("interaction");
  const [vintage, setVintage] = useState<Vintage>("later");
  const [local, setLocal] = useState("");
  const [error, setError] = useState("");
  const [period, setPeriod] = useState("");
  const csv = vintage === "local" ? local : samplePanel(vintage);
  const rows = useMemo(() => {
    const parsed = readPanel(csv);
    return "rows" in parsed ? parsed.rows : [];
  }, [csv]);
  const banks = [...new Set(rows.map(r => r.bank))];
  const bank = banks.includes(config.bank) ? config.bank : banks[0]!;
  const holdout = config.holdout && banks.length > 1;
  const folds = useMemo(() => backtest(rows, { ...config, bank, holdout }), [rows, config, bank, holdout]);
  const fold = folds.find(f => f.target === period) ?? folds.at(-1);
  const gain = contrast(folds, "seasonal", model);
  function reset() {
    setConfig(defaults);
    setPeriod("");
    setModel("interaction");
    setVintage("later");
    setLocal("");
    setError("");
    setTab(0);
  }
  function exportRun() {
    const lines = [["bank","origin","target","vintage","holdout","lambda","requested_quarters","n","trained_through","training_banks","seasonal_lag","last_growth","deposit_share","asset_gap","casa","interaction_term","actual_pct",...models.map(m => m + "_pct")],
      ...folds.map(f => [f.bank, f.origin, f.target, vintage, holdout, config.penalty, config.horizon, f.n, f.last, f.banks.join("|"), ...f.x, f.actual, ...models.map(m => f.predictions[m])])];
    download(bank + "-backtest", lines.map(row => row.join(",")).join("\r\n"));
  }
  const periodChoice = fold && <label className="flex items-center gap-2 text-[13px] text-learn-muted">{tr("Target", "Quý dự báo")}<select className={select + " !w-auto"} value={fold.target} onChange={e => setPeriod(e.target.value)}>{folds.map(f => <option key={f.target}>{f.target}</option>)}</select></label>;
  return <div className="space-y-5" data-deposit-lab>
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-learn-border">
      <nav aria-label={tr("Analysis", "Phân tích")} className="flex flex-wrap gap-x-4 sm:gap-x-6">
        {tabs.map(({ label, icon: Icon }, i) => <button key={i} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}
          className={`inline-flex min-h-11 cursor-pointer items-center gap-2 border-b-2 text-[14px] font-medium ${tab === i ? "border-learn-accent text-learn-accent" : "border-transparent text-learn-muted hover:text-learn-text"}`}>
          <Icon size={16} aria-hidden className="hidden sm:block" />{label[l]}</button>)}
      </nav>
      <div className="flex gap-2 pb-2">
        <button className={action} onClick={reset}><RotateCcw size={15} />{tr("Reset", "Đặt lại")}</button>
        <button className={action} onClick={exportRun} disabled={!fold}><Download size={15}/>{tr("Export results", "Xuất kết quả")}</button>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-[0.7fr_1.2fr_1.35fr_0.65fr_0.65fr_1.1fr]">
      <label className={field}>{tr("Test bank", "Ngân hàng thử")}<select className={select} value={bank} onChange={e => setConfig({ ...config, bank: e.target.value })}>{banks.map(b => <option key={b}>{b}</option>)}</select></label>
      <label className={field}>{tr("Training set", "Tập huấn luyện")}<select className={select} value={holdout ? "exclude" : "all"} onChange={e => setConfig({ ...config, holdout: e.target.value === "exclude" })}>
        <option value="all">{tr("Pooled banks", "Gộp ngân hàng")}</option><option disabled={banks.length < 2} value="exclude">{tr("Exclude ", "Loại ")}{bank}</option>
      </select></label>
      <label className={field}>{tr("Forecast model", "Mô hình dự báo")}<select className={select} value={model} onChange={e => setModel(e.target.value as Model)}>{models.map(m => <option key={m} value={m}>{names[m][l]}</option>)}</select></label>
      <label className={field}>{tr("Ridge penalty", "Hệ số phạt λ")}<select className={select} value={config.penalty} onChange={e => setConfig({ ...config, penalty: Number(e.target.value) })}>{[1, 5, 10, 25, 100].map(n => <option key={n}>{n}</option>)}</select></label>
      <label className={field}>{tr("Test quarters", "Số quý thử")}<select className={select} value={config.horizon} onChange={e => setConfig({ ...config, horizon: Number(e.target.value) })}>{[4, 6, 8, 12].map(n => <option key={n}>{n}</option>)}</select></label>
      <label className={field}>{tr("TCB 2024 source", "Nguồn TCB 2024")}<select className={select} value={vintage} onChange={e => setVintage(e.target.value as Vintage)}>
        <option value="later">TCB · 1Q25</option><option value="earlier">TCB · 3Q24</option>{local && <option value="local">{tr("Local CSV", "CSV riêng")}</option>}
      </select></label>
    </div>
    {tab === 2 ? <section className="space-y-4">
      <div className={box + " space-y-3"}>
        <h2 className="text-[18px] font-semibold">{tr("Quarterly bank panel", "Dữ liệu ngân hàng theo quý")} · {rows.length} {tr("observations", "quan sát")}</h2>
        <p className={note}>{vintage === "local" ? tr("Local data replaces the full panel. Source links apply only to the published sample.", "Dữ liệu riêng thay toàn bộ mẫu. Liên kết tài liệu chỉ áp dụng cho mẫu công bố.") :
          tr("Switch the TCB source to change the first three quarters of 2024 together. VCB reports rounded CASA ratios and uses a different definition. Blank CASA values in 2022 are not filled. The source switch is a sensitivity check, not a full archive of initial releases.", "Đổi nguồn TCB sẽ thay đồng thời ba quý đầu năm 2024. VCB công bố tỷ lệ CASA làm tròn và dùng định nghĩa khác. Các ô CASA trống của năm 2022 được giữ nguyên. Hai bản báo cáo giúp kiểm tra độ nhạy, chưa đủ để tái hiện tất cả lần công bố đầu tiên.")}</p>
        <div className="flex flex-wrap gap-2">
          <button className={action} onClick={() => download(vintage, csv)}><Download size={15}/>{tr("Download panel", "Tải dữ liệu")}</button>
          <label className={action + " focus-within:outline-2"}><Upload size={15}/>{tr("Import CSV", "Nhập CSV")}<input className="sr-only" type="file" accept=".csv,.tsv" onChange={async e => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            if (file.size > 40000) return setError(issues.size[l]);
            try {
              const raw = await file.text();
              const parsed = readPanel(raw);
              if ("error" in parsed) return setError(issues[parsed.error][l] + (parsed.line ? tr(" Line ", " Dòng ") + parsed.line : ""));
              setLocal(raw.replaceAll("\t", ","));
              setVintage("local");
              setConfig({ ...defaults, bank: parsed.rows.some(row => row.bank === bank) ? bank : parsed.rows[0]!.bank });
              setError("");
              setPeriod("");
            } catch { setError(issues.file[l]); }
          }}/></label>
        </div>
        {error && <p role="alert" className="text-[14px] text-[var(--learn-error)]">{error} {tr("Previous panel retained.", "Vẫn giữ bộ dữ liệu trước.")}</p>}
        <p className={note}><code className="break-all">{header}</code><br/>{tr("Local only. Use keys like VCB_2023Q1; one row per consecutive quarter. Amounts in VND billion, ratios as 33.4, not 0.334. Use at least 12 consecutive quarters for a single bank. Maximum 500 rows.", "Chỉ xử lý trên máy. Dùng mã như VCB_2023Q1, mỗi quý liên tiếp một dòng. Số tiền tính bằng tỷ đồng, tỷ lệ ghi 33.4 thay vì 0.334. Cần ít nhất 12 quý liên tiếp nếu chỉ có một ngân hàng. Tối đa 500 dòng.")}</p>
      </div>
      <Sources rows={rows} vintage={vintage} l={l}/>
    </section> : !fold || !gain ? <p role="status" className={box}>{tr("No eligible test quarter. A prediction needs five prior balances, origin CASA and at least six earlier training outcomes. Check gaps and bank exclusion.", "Không có quý đủ điều kiện. Mỗi dự báo cần năm số dư trước đó, CASA tại quý gốc và ít nhất sáu quan sát đã có kết quả để huấn luyện. Kiểm tra dữ liệu thiếu và ngân hàng bị loại.")}</p> : <>
      <p role="status" className={note}>{bank} · {folds[0]!.target} – {folds.at(-1)!.target} · {folds.length}/{config.horizon} {tr("quarters scored", "quý được chấm")} · {tr("Retrospective, not a live forecast.", "Kiểm thử trên dữ liệu quá khứ, không phải dự báo hiện hành.")} {folds.length < config.horizon && tr("Earlier quarters lack five lags, CASA or six training labels.", "Các kỳ trước thiếu năm số dư, CASA hoặc sáu kết quả huấn luyện.")}</p>
      {tab === 0 ? <>
        <dl className="grid grid-cols-2 gap-y-4 border-y border-learn-border py-4 sm:grid-cols-4">
          {[
            [tr("Forecast", "Dự báo") + " · " + fold.target, fmt(fold.predictions[model]) + "%"],
            [tr("Actual", "Thực tế") + " · " + fold.target, fmt(fold.actual) + "%"],
            [tr("Mean absolute error", "Sai số tuyệt đối TB"), fmt(scores(folds, model).mae) + " " + pp],
            [tr("MAE saved vs seasonal", "MAE giảm so với cùng kỳ"), (gain.gain > 0 ? "+" : "") + fmt(gain.gain) + " " + pp],
          ].map(([label, value]) => <div key={label} className="border-l-2 border-learn-border px-3 first:border-learn-accent">
            <dt className="text-[13px] text-learn-muted">{label}</dt><dd className="mt-1 text-[20px] font-semibold tabular-nums sm:text-[24px]">{value}</dd>
          </div>)}
        </dl>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,1fr)]">
          <section className={box}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">{tr("Deposit growth · QoQ", "Tăng trưởng tiền gửi theo quý")}</h2>{periodChoice}
            </div>
            <ForecastPlot folds={folds} l={l} model={model} focus={fold} select={setPeriod}/>
            <p className={note}>{fold.target} · {tr("Signed error", "Sai số có dấu")}: {fmt(fold.predictions[model] - fold.actual)} {pp}. {tr("A positive error means overprediction.", "Sai số dương nghĩa là dự báo cao hơn thực tế.")}</p>
            <button className="mt-3 inline-flex cursor-pointer items-center gap-2 text-[14px] font-medium text-learn-accent hover:underline" onClick={() => setTab(1)}><GitFork size={16}/>{tr("Explain this forecast", "Giải thích dự báo này")}</button>
          </section>
          <section className={box}>
            <Performance folds={folds} model={model} l={l} select={setModel}/>
            <p className={note + " mt-3"}>{tr("Lower MAE and RMSE are better. Bias averages signed errors. Only ridge models change with λ.", "MAE và RMSE càng thấp càng tốt. Độ chệch là trung bình sai số có dấu. Chỉ các mô hình Ridge thay đổi theo λ.")}</p>
          </section>
        </div>
        <GridTable caption={tr("Forecast ledger · quarterly growth (%)", "Đối chiếu theo quý · tăng trưởng (%)")}
          headings={[tr("Target", "Quý"), tr("Train n", "Mẫu học"), tr("Actual", "Thực tế"), ...models.map(m => names[m][l])]}
          selected={folds.indexOf(fold)} rows={folds.map(f => [<button key={f.target} className="cursor-pointer text-learn-accent hover:underline" onClick={() => setPeriod(f.target)}>{f.target}</button>, f.n, fmt(f.actual), ...models.map(m => fmt(f.predictions[m]))])} />
      </> : <>
        <section className={box + " space-y-4"}>
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-[18px] font-semibold">{names[model][l]} · {bank}</h2>{periodChoice}</div>
          <p className={note}>{tr("Inputs through", "Dữ liệu đầu vào đến")} {fold.origin}. {tr("Training outcomes through", "Kết quả huấn luyện đến")} {fold.last} · n = {fold.n} ({fold.banks.join(", ")}). {tr("The test bank’s own past remains available as input even when excluded from fitting.", "Ngay cả khi không dùng ngân hàng này để ước lượng, vẫn cần lịch sử của chính ngân hàng đó làm đầu vào dự báo.")}</p>
          <Explain fold={fold} model={model} l={l}/>
        </section>
        <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Comparison folds={folds} l={l}/>
          <InteractionPlot folds={folds} l={l}/>
        </div>
      </>}
    </>}
  </div>;
}
