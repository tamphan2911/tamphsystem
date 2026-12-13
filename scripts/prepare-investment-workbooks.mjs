import { copyFile, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const runtime =
  process.env.CODEX_SPREADSHEET_RUNTIME ??
  join(
    homedir(),
    ".cache",
    "codex-runtimes",
    "codex-primary-runtime",
    "dependencies",
    "node",
  );
const require = createRequire(join(runtime, "artifact-workbook-loader.cjs"));
const { Workbook, SpreadsheetFile } = await import(
  pathToFileURL(require.resolve("@oai/artifact-tool")).href
);
const data = JSON.parse(
  await readFile(
    new URL(
      "../packages/db/prisma/learning-content/financial-investment/vietnam-market-2025.json",
      import.meta.url,
    ),
    "utf8",
  ),
);
const output = fileURLToPath(
  new URL(
    "../apps/web/public/course-materials/practice/financial-investment/",
    import.meta.url,
  ),
);
const exportDir = await mkdtemp(join(tmpdir(), "financial-investment-xlsx-"));
const source = "https://cafef.vn/du-lieu/lich-su-giao-dich-kse-1.chn";
const blue = "#145A92";
const fill = "#E9F4FA";
const pct = "0.00%;(0.00%);–";
const pp = '0.00" pp";(0.00" pp");–';
const cols = ["B", "C", "D", "E"];
const security = ["FPT", "VCB", "HPG"];

for (const vi of [false, true])
  for (const solution of [false, true]) {
    const wb = Workbook.create();
    const [returns, frontier, exposure, drift, attribution, raw] = [
      "Returns",
      "Frontier",
      "Exposure",
      "Drift",
      "Attribution",
      "Data",
    ].map((name) => wb.worksheets.add(name));
    const t = (en, vn) => (vi ? vn : en);
    const value = (sheet, cell, v) => {
      sheet.getRange(cell).values = [[v]];
    };
    const calc = (sheet, cell, formula) => {
      sheet.getRange(cell).formulas = [[formula]];
    };
    const entry = (sheet, range, rows) => {
      if (solution) sheet.getRange(range).formulas = rows;
      else sheet.getRange(range).format.fill = fill;
    };
    const header = (sheet, row, cells) => {
      const range = sheet.getRangeByIndexes(row - 1, 0, 1, cells.length);
      range.values = [cells];
      range.format.fill = "#243F57";
      range.format.font = {
        name: "Arial",
        size: 10,
        bold: true,
        color: "#FFFFFF",
      };
      range.format.wrapText = true;
      range.format.rowHeight = 31;
    };
    function init(sheet, title, note, lastCol = "H", row = 120) {
      sheet.showGridLines = false;
      const body = sheet.getRange("A1:" + lastCol + row);
      body.format.font = { name: "Arial", size: 10, color: "#1E3348" };
      body.format.rowHeight = 16;
      body.format.columnWidth = 16;
      sheet.getRange("A:A").format.columnWidth = 32;
      const titleCell = sheet.getRange("A2:" + lastCol + "2");
      titleCell.merge();
      value(sheet, "A2", title);
      titleCell.format.font = {
        name: "Arial",
        size: 14,
        bold: true,
        color: "#173E61",
      };
      const notes = sheet.getRange("A3:" + lastCol + "3");
      notes.merge();
      value(sheet, "A3", note);
      notes.format.wrapText = true;
      notes.format.rowHeight = 30;
      sheet.freezePanes.freezeRows(5);
    }

    init(
      raw,
      t("Historical daily closes", "Giá đóng cửa lịch sử"),
      t(
        "2025-02-04 to 2025-06-13. Stocks: provider-adjusted, thousand VND/share. VN-Index: unadjusted index points.",
        "Từ 4/2 đến 13/6/2025. Cổ phiếu: giá điều chỉnh theo nguồn, nghìn đồng/cổ phiếu. VN-Index: điểm chỉ số giá.",
      ),
    );
    header(raw, 5, [t("Date", "Ngày"), ...security, "VN-Index"]);
    raw.getRange("A6:E95").values = data.map(([date, ...prices]) => [
      (Date.parse(date + "T00:00:00Z") - Date.UTC(1899, 11, 30)) / 86400000,
      ...prices,
    ]);
    raw.getRange("A6:A95").setNumberFormat("yyyy-mm-dd");
    raw.getRange("B6:E95").setNumberFormat("0.00");
    value(raw, "A97", "Source");
    value(raw, "B97", source);

    init(
      returns,
      t(
        "Daily returns and compounded wealth",
        "Tỷ suất ngày và giá trị lũy kế",
      ),
      t(
        "Dates begin after the starting price. Enter each simple return as current close / previous close − 1 in B6:E94.",
        "Ngày bắt đầu sau giá gốc. Nhập tỷ suất bằng giá hiện tại chia giá trước rồi trừ 1 ở B6:E94.",
      ),
    );
    header(returns, 5, [t("Date", "Ngày"), ...security, "VN-Index"]);
    const returnRows = Array.from({ length: 89 }, (_, i) =>
      cols.map(
        (col) => "=Data!" + col + (7 + i) + "/Data!" + col + (6 + i) + "-1",
      ),
    );
    returns.getRange("A6:A94").formulas = returnRows.map((_, i) => [
      "=Data!A" + (i + 7),
    ]);
    returns.getRange("A6:A94").setNumberFormat("yyyy-mm-dd");
    entry(returns, "B6:E94", returnRows);
    returns.getRange("B6:E97").setNumberFormat(pct);
    returns.getRange("A96:A98").values = [
      [t("Daily mean", "Tỷ suất ngày bình quân")],
      [t("Daily sample volatility", "Độ biến động ngày trong mẫu")],
      [t("End wealth (base 100)", "Giá trị cuối kỳ (gốc 100)")],
    ];
    entry(returns, "B96:E98", [
      cols.map(
        (c) =>
          "=IF(COUNT(" +
          c +
          "6:" +
          c +
          "94)=89,AVERAGE(" +
          c +
          "6:" +
          c +
          '94),"")',
      ),
      cols.map(
        (c) =>
          "=IF(COUNT(" +
          c +
          "6:" +
          c +
          "94)=89,STDEV(" +
          c +
          "6:" +
          c +
          '94),"")',
      ),
      cols.map((c) => "=Data!" + c + "95/Data!" + c + "6*100"),
    ]);
    returns.getRange("B98:E98").setNumberFormat("0.00");

    init(
      frontier,
      t("FPT and VCB feasible portfolios", "Danh mục khả thi gồm FPT và VCB"),
      t(
        "Complete Returns first. Treat the mean and variance as sample estimates. The correlation override changes only the scenario line.",
        "Làm Returns trước. Trung bình và phương sai là ước lượng mẫu. Ô tương quan thay thế chỉ làm thay đổi đường kịch bản.",
      ),
      "H",
      121,
    );
    frontier.getRange("A5:A10").values = [
      [t("FPT daily variance", "Phương sai ngày FPT")],
      [t("VCB daily variance", "Phương sai ngày VCB")],
      [t("Sample covariance", "Hiệp phương sai mẫu")],
      [t("Observed correlation", "Tương quan quan sát")],
      [t("Scenario correlation", "Tương quan kịch bản")],
      [
        t(
          "Exact long-only min FPT weight",
          "Tỷ trọng FPT tối thiểu hóa rủi ro",
        ),
      ],
    ];
    const complete = "COUNT(Returns!B6:C94)=178";
    const guarded = (expr) => "=IF(" + complete + "," + expr + ',"")';
    entry(frontier, "B5:B8", [
      [guarded("VAR(Returns!B6:B94)")],
      [guarded("VAR(Returns!C6:C94)")],
      [guarded("COVAR(Returns!B6:B94,Returns!C6:C94)*89/88")],
      [guarded("B7/SQRT(B5*B6)")],
    ]);
    value(frontier, "B9", 0.9);
    frontier.getRange("B9").format.fill = fill;
    frontier.getRange("B9").format.font = { color: blue };
    entry(frontier, "B10", [
      [
        guarded(
          "IF(ABS(B5+B6-2*B7)<0.000000001,0,MAX(0,MIN(1,(B6-B7)/(B5+B6-2*B7))))",
        ),
      ],
    ]);
    frontier.getRange("B5:B7").setNumberFormat("0.000000");
    frontier.getRange("B8:B9").setNumberFormat("0.0000");
    frontier.getRange("B10").setNumberFormat(pct);
    header(frontier, 13, [
      t("FPT weight", "Tỷ trọng FPT"),
      t("Sample mean", "Tỷ suất bình quân"),
      t("Observed volatility", "Biến động quan sát"),
      t("Scenario volatility", "Biến động kịch bản"),
    ]);
    frontier.getRange("A14:A114").values = Array.from(
      { length: 101 },
      (_, i) => [i / 100],
    );
    entry(
      frontier,
      "B14:D114",
      Array.from({ length: 101 }, (_, i) => {
        const a = "A" + (14 + i);
        const vari =
          a + "^2*$B$5+(1-" + a + ")^2*$B$6+2*" + a + "*(1-" + a + ")*";
        return [
          guarded(
            a +
              "*AVERAGE(Returns!B6:B94)+(1-" +
              a +
              ")*AVERAGE(Returns!C6:C94)",
          ),
          guarded("SQRT(MAX(0," + vari + "$B$7))"),
          guarded(
            'IF(ABS($B$9)>1,"Invalid",SQRT(MAX(0,' +
              vari +
              "$B$9*SQRT($B$5*$B$6))))",
          ),
        ];
      }),
    );
    frontier.getRange("A14:D114").setNumberFormat(pct);

    init(
      exposure,
      t("Daily market exposure", "Độ nhạy thị trường theo ngày"),
      t(
        "Use the matched Returns rows. The VN-Index is a price proxy. Compare covariance/variance with SLOPE and report the window.",
        "Dùng các dòng cùng ngày trong Returns. VN-Index là chỉ số giá. So hiệp phương sai/phương sai với SLOPE và ghi khoảng ngày.",
      ),
    );
    header(exposure, 5, [
      t("Stock", "Mã"),
      "Beta",
      t("Daily intercept", "Hệ số chặn ngày"),
      "SLOPE",
      t("Difference", "Chênh lệch"),
    ]);
    exposure.getRange("A6:A8").values = security.map((s) => [s]);
    entry(
      exposure,
      "B6:E8",
      security.map((_, i) => {
        const c = "Returns!" + cols[i] + "6:" + cols[i] + "94",
          m = "Returns!E6:E94",
          r = i + 6;
        const guard = (exp) => "=IF(COUNT(" + c + ")=89," + exp + ',"")';
        return [
          guard("COVAR(" + c + "," + m + ")/VARP(" + m + ")"),
          guard("AVERAGE(" + c + ")-B" + r + "*AVERAGE(" + m + ")"),
          guard("SLOPE(" + c + "," + m + ")"),
          guard("B" + r + "-D" + r),
        ];
      }),
    );
    exposure.getRange("B6:E8").setNumberFormat("0.0000");
    exposure.getRange("C6:C8").setNumberFormat("0.0000%");

    init(
      drift,
      t("Buy-and-hold drift and alerts", "Tỷ trọng tự trôi và cảnh báo"),
      t(
        "No trades or flows. Weights are fractions of total wealth. An alert is not an executed trade.",
        "Không có giao dịch hay dòng tiền ngoài. Tỷ trọng tính trên tổng tài sản. Cảnh báo không phải lệnh đã khớp.",
      ),
      "H",
      117,
    );
    drift.getRange("A5:E5").values = [
      [
        t("Opening weights / FPT band", "Tỷ trọng đầu kỳ / biên FPT"),
        ...security,
        t("Band", "Biên"),
      ],
    ];
    drift.getRange("B6:E6").values = [[0.5, 0.3, 0.2, 0.03]];
    drift.getRange("B6:E6").setNumberFormat(pct);
    drift.getRange("B6:E6").format.fill = fill;
    header(drift, 8, [
      t("Date", "Ngày"),
      ...security,
      t("Total (start 1)", "Tổng (gốc 1)"),
      t("FPT weight", "Tỷ trọng FPT"),
      t("Breach? (1/0)", "Vượt biên? (1/0)"),
    ]);
    drift.getRange("A9:A98").formulas = data.map((_, i) => [
      "=Data!A" + (i + 6),
    ]);
    drift.getRange("A9:A98").setNumberFormat("yyyy-mm-dd");
    entry(
      drift,
      "B9:G98",
      data.map((_, i) => {
        const r = i + 9,
          d = i + 6;
        return [
          ...cols
            .slice(0, 3)
            .map((c) => "=" + c + "$6*Data!" + c + d + "/Data!" + c + "$6"),
          "=SUM(B" + r + ":D" + r + ")",
          "=IF(E" + r + ">0,B" + r + "/E" + r + ',"")',
          '=IF(ABS(SUM($B$6:$D$6)-1)>0.000001,"",IF(ABS(F' +
            r +
            "-$B$6)>$E$6,1,0))",
        ];
      }),
    );
    drift.getRange("B9:E98").setNumberFormat("0.0000");
    drift.getRange("F9:F98").setNumberFormat(pct);
    drift.getRange("A100:A101").values = [
      [t("First breach", "Ngày đầu vượt biên")],
      [t("Final FPT weight", "Tỷ trọng FPT cuối kỳ")],
    ];
    entry(drift, "B100:B101", [
      ['=IFERROR(INDEX(A9:A98,MATCH(1,G9:G98,0)),"")'],
      ["=F98"],
    ]);
    drift.getRange("B100").setNumberFormat("yyyy-mm-dd");
    drift.getRange("B101").setNumberFormat(pct);

    init(
      attribution,
      t(
        "Allocation effect against equal weights",
        "Hiệu ứng phân bổ so với chuẩn chia đều",
      ),
      t(
        "One holding period, same stocks and returns on both sides, no flows. The starting weights differ.",
        "Một kỳ nắm giữ, hai bên có cùng mã và tỷ suất, không có dòng tiền ngoài. Tỷ trọng đầu kỳ khác nhau.",
      ),
    );
    header(attribution, 5, [
      t("Stock", "Mã"),
      t("Portfolio", "Danh mục"),
      t("Benchmark", "Chuẩn"),
      t("Period return", "Tỷ suất cả kỳ"),
      t("Allocation effect (pp)", "Hiệu ứng (điểm %)"),
    ]);
    attribution.getRange("A6:A8").values = security.map((s) => [s]);
    attribution.getRange("B6:C8").formulas = security.map((_, i) => [
      "=Drift!" + cols[i] + "6",
      "=1/3",
    ]);
    entry(
      attribution,
      "D6:E8",
      security.map((_, i) => {
        const r = i + 6,
          c = cols[i];
        return [
          "=Data!" + c + "95/Data!" + c + "6-1",
          "=(B" + r + "-C" + r + ")*(D" + r + "-$B$11)*100",
        ];
      }),
    );
    attribution.getRange("A10:A14").values = [
      [t("Portfolio return", "Tỷ suất danh mục")],
      [t("Benchmark return", "Tỷ suất chuẩn")],
      [t("Active return (pp)", "Chênh lệch (điểm %)")],
      [t("Allocation total (pp)", "Tổng phân bổ (điểm %)")],
      [t("Reconciliation gap (pp)", "Sai số đối chiếu (điểm %)")],
    ];
    entry(attribution, "B10:B14", [
      ["=SUMPRODUCT(B6:B8,D6:D8)"],
      ["=SUMPRODUCT(C6:C8,D6:D8)"],
      ["=(B10-B11)*100"],
      ["=SUM(E6:E8)"],
      ["=B12-B13"],
    ]);
    attribution.getRange("B6:D8").setNumberFormat(pct);
    attribution.getRange("B10:B11").setNumberFormat(pct);
    attribution.getRange("E6:E8").setNumberFormat(pp);
    attribution.getRange("B12:B14").setNumberFormat(pp);

    wb.recalculate();
    if (solution) {
      const checkpoints = [
        [returns, "B6", 0.00064008778346758],
        [frontier, "B8", 0.5711271212790631],
        [frontier, "B10", 0.2793629436636516],
        [exposure, "B6", 1.0357865781604545],
        [drift, "B101", 0.4582085547066214],
        [attribution, "B12", -2.8888541459406374],
        [attribution, "B14", 0],
      ];
      for (const [sheet, cell, expected] of checkpoints) {
        const found = sheet.getRange(cell).values[0][0];
        if (typeof found !== "number" || Math.abs(found - expected) > 1e-8)
          throw new Error(sheet.name + "!" + cell + ": " + found);
      }
      value(frontier, "B9", 0.57);
      wb.recalculate();
      const near = frontier.getRange("D64").values[0][0];
      value(frontier, "B9", 0.9);
      wb.recalculate();
      const stressed = frontier.getRange("D64").values[0][0];
      if (!(stressed > near))
        throw new Error("Correlation input did not update volatility");
      if (vi) {
        const preview = await wb.render({
          sheetName: "Frontier",
          range: "A2:H19",
          scale: 1,
          format: "png",
        });
        await writeFile(
          join(tmpdir(), "investment-frontier-excel-vi.png"),
          new Uint8Array(await preview.arrayBuffer()),
        );
      }
    }
    const name =
      "vietnam-portfolio-" +
      (solution ? "solution" : "starter") +
      "-" +
      (vi ? "vi" : "en") +
      ".xlsx";
    const file = join(exportDir, name);
    await (await SpreadsheetFile.exportXlsx(wb)).save(file);
    await copyFile(file, join(output, name));
    console.log(join(output, name));
  }
