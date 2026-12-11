import assert from "node:assert/strict";
import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";

const modules = process.env.CODEX_NODE_MODULES;
if (!modules)
  throw new Error(
    "Set CODEX_NODE_MODULES to the bundled workspace dependency path.",
  );
const python = process.env.CODEX_PYTHON_BIN;
const formatter = process.env.CODEX_SPREADSHEET_FORMATTER;
if (!python || !formatter)
  throw new Error(
    "Set CODEX_PYTHON_BIN and CODEX_SPREADSHEET_FORMATTER to the bundled Python and spreadsheet formatter.",
  );
const { Workbook, SpreadsheetFile } = createRequire(
  resolve(modules, "artifact-loader.cjs"),
)("@oai/artifact-tool");
const output = resolve("apps/web/public/course-materials/practice/data-mining");
const previews = resolve(tmpdir(), "tamph-mining-workbooks");
await mkdir(previews, { recursive: true });
const font = "Helvetica Neue";
const fill = "#FFF2CC";
const dark = "#233B50";
const accent = "#336B87";
const fmt = { pct: "0%", count: "#,##0", distance: "0.0000" };

function table(sheet, address, headers, rows) {
  const col = address.charCodeAt(0) - 65;
  const row = Number(address.slice(1)) - 1;
  const cells = sheet.getRangeByIndexes(
    row,
    col,
    rows.length + 1,
    headers.length,
  );
  cells.values = [headers, ...rows];
  cells.format.rowHeight = 14;
  const head = sheet.getRangeByIndexes(row, col, 1, headers.length);
  head.format.fill = "#F2F2F2";
  head.format.font.bold = true;
  head.format.horizontalAlignment = "center";
  if (col === 1) sheet.getCell(row, 0).values = [["x"]];
}

function results(sheet, address, formulas, solution, format) {
  const range = sheet.getRange(address);
  if (format) range.setNumberFormat(format);
  range.format.horizontalAlignment = "right";
  if (solution) range.formulas = formulas;
  else range.format.fill = fill;
}

function chart(sheet, chartTitle, source, format, from, to, color) {
  const graph = sheet.charts.add(
    "bar",
    source.map((range) => sheet.getRange(range)),
  );
  graph.setPosition(from, to);
  graph.title = chartTitle;
  graph.hasLegend = false;
  graph.series.items[0].fill = color;
  graph.apply({
    barOptions: { direction: "column", grouping: "clustered", gapWidth: 95 },
    titleTextStyle: { fontSize: 12, typeface: font },
    xAxis: {
      textStyle: { typeface: font, fontSize: 10 },
      majorGridlines: { visible: false },
      minorGridlines: { visible: false },
    },
    yAxis: {
      min: 0,
      numberFormatCode: format,
      numberFormatSourceLinked: false,
      textStyle: { typeface: font, fontSize: 10 },
    },
  });
}

const exercises = {
  workflow: {
    title: [
      "Totals for the 10:00 order review",
      "Tổng giá trị đơn tại mốc rà soát 10:00",
    ],
    widths: [20, 25, 22, 22, 25],
    size: "F13",
    run(s, vi, sol) {
      table(
        s,
        "B5",
        vi
          ? ["Mã đơn", "Giá trị món (nghìn đồng)"]
          : ["Order ID", "Item value (thousand VND)"],
        [
          ["A", 150],
          ["A", 80],
          ["B", 310],
          ["C", 140],
          ["C", 90],
        ],
      );
      table(
        s,
        "E5",
        vi
          ? ["Mã đơn", "Tổng đơn (nghìn đồng)"]
          : ["Order ID", "Total (thousand VND)"],
        [
          ["A", null],
          ["B", null],
          ["C", null],
        ],
      );
      results(
        s,
        "F6:F8",
        [6, 7, 8].map((r) => [`=SUMIFS($C$6:$C$10,$B$6:$B$10,E${r})`]),
        sol,
        fmt.count,
      );
      if (sol)
        s.getRange("E10").values = [
          [vi ? "Rà soát: B và A" : "Review: B and A"],
        ];
      return ["F6:F8", [[230], [310], [230]]];
    },
  },
  visualization: {
    title: [
      "Returns by channel in a 14-day window",
      "Đơn trả theo kênh trong 14 ngày",
    ],
    widths: [15, 15, 15, 15, 3, 16, 16, 16, 16, 16, 16],
    size: "L21",
    run(s, vi, sol) {
      table(
        s,
        "B5",
        vi
          ? ["Kênh", "Đã giao", "Đã trả", "Tỷ lệ trả"]
          : ["Channel", "Delivered", "Returned", "Return rate"],
        [
          ["Web", 100, 6, null],
          [vi ? "Ứng dụng" : "App", 40, 6, null],
          [vi ? "Đối tác" : "Partner", 20, 4, null],
        ],
      );
      results(
        s,
        "E6:E8",
        [6, 7, 8].map((r) => [`=IFERROR(D${r}/C${r},"n.a.")`]),
        sol,
        fmt.pct,
      );
      if (sol) {
        chart(
          s,
          vi ? "Số đơn trả" : "Returned orders",
          ["B5:B8", "D5:D8"],
          "0",
          "B10",
          "F21",
          dark,
        );
        chart(
          s,
          vi
            ? "Tỷ lệ trả trên số đơn đã giao"
            : "Returns as a share of deliveries",
          ["B5:B8", "E5:E8"],
          fmt.pct,
          "G10",
          "L21",
          accent,
        );
      }
      return ["E6:E8", [[0.06], [0.15], [0.2]]];
    },
  },
  similarity: {
    title: ["Distance from a new order", "Khoảng cách tới đơn hàng mới"],
    widths: [22, 18, 26, 20, 23],
    size: "F12",
    run(s, vi, sol) {
      table(
        s,
        "B5",
        vi
          ? [
              "Đơn",
              "Khoảng cách (km)",
              "Giá trị (nghìn đồng)",
              "Bình phương gốc",
              "Sau khi đổi thang",
            ]
          : [
              "Order",
              "Distance (km)",
              "Basket (thousand VND)",
              "Raw squared",
              "Rescaled squared",
            ],
        [
          [vi ? "Đơn mới" : "New order", 10, 200, null, null],
          ["A", 11, 240, null, null],
          ["B", 16, 202, null, null],
        ],
      );
      s.getRange("B10:D10").values = [
        [vi ? "Đơn vị tham chiếu" : "Reference units", 10, 100],
      ];
      results(
        s,
        "E7:E8",
        [7, 8].map((r) => [`=(C${r}-$C$6)^2+(D${r}-$D$6)^2`]),
        sol,
        fmt.count,
      );
      results(
        s,
        "F7:F8",
        [7, 8].map((r) => [`=((C${r}-$C$6)/$C$10)^2+((D${r}-$D$6)/$D$10)^2`]),
        sol,
        fmt.distance,
      );
      return [
        "E7:F8",
        [
          [1601, 0.17],
          [40, 0.3604],
        ],
      ];
    },
  },
  evaluation: {
    title: [
      "Two return-review thresholds",
      "So sánh hai ngưỡng rà soát đơn trả",
    ],
    widths: [19, 15, 20, 15, 15, 16, 16],
    size: "H20",
    run(s, vi, sol) {
      table(
        s,
        "B5",
        vi
          ? ["Mã đơn", "Điểm", "Đã trả (1=có)", "Cờ 0,80", "Cờ 0,60"]
          : [
              "Order ID",
              "Score",
              "Return (1=yes)",
              "Flag at 0.80",
              "Flag at 0.60",
            ],
        [
          ["A", 0.9, 1, null, null],
          ["B", 0.8, 0, null, null],
          ["C", 0.6, 1, null, null],
          ["D", 0.5, 0, null, null],
          ["E", 0.4, 1, null, null],
          ["F", 0.2, 0, null, null],
        ],
      );
      s.getRange("C6:C11").setNumberFormat("0.00");
      const cutoffs = [0.8, 0.6];
      results(
        s,
        "E6:F11",
        Array.from({ length: 6 }, (_, i) =>
          cutoffs.map((cutoff) => `=IF(C${i + 6}>=${cutoff},1,0)`),
        ),
        sol,
        "0",
      );
      table(
        s,
        "B14",
        vi
          ? [
              "Ngưỡng",
              "Số cờ",
              "Đúng",
              "Bỏ sót",
              "Precision",
              "Recall",
              "Trong giới hạn",
            ]
          : [
              "Threshold",
              "Alerts",
              "True alerts",
              "Missed",
              "Precision",
              "Recall",
              "Within capacity",
            ],
        cutoffs.map((cutoff) => [cutoff, null, null, null, null, null, null]),
      );
      s.getRange("B15:B16").setNumberFormat("0.00");
      s.getRange("B18:C18").values = [
        [vi ? "Giới hạn rà soát" : "Review capacity", 3],
      ];
      results(
        s,
        "C15:H16",
        ["E", "F"].map((col, i) => {
          const r = i + 15;
          return [
            `=SUM(${col}6:${col}11)`,
            `=COUNTIFS(${col}6:${col}11,1,$D$6:$D$11,1)`,
            `=SUM($D$6:$D$11)-D${r}`,
            `=IFERROR(D${r}/C${r},"n.a.")`,
            `=IFERROR(D${r}/SUM($D$6:$D$11),"n.a.")`,
            `=IF(C${r}<=$C$18,"${vi ? "Có" : "Yes"}","${vi ? "Không" : "No"}")`,
          ];
        }),
        sol,
      );
      s.getRange("F15:G16").setNumberFormat("0.0%");
      const yes = vi ? "Có" : "Yes";
      return [
        "C15:H16",
        [
          [2, 1, 2, 0.5, 1 / 3, yes],
          [3, 2, 1, 2 / 3, 2 / 3, yes],
        ],
      ];
    },
  },
};

function verify(actual, expected) {
  assert.equal(actual.length, expected.length);
  for (const [i, row] of expected.entries()) {
    assert.equal(actual[i].length, row.length);
    row.forEach((value, j) => {
      if (typeof value === "number")
        assert(Math.abs(actual[i][j] - value) < 1e-9, JSON.stringify(actual));
      else assert.equal(actual[i][j], value);
    });
  }
}

for (const [key, data] of Object.entries(exercises)) {
  for (const vi of [false, true]) {
    for (const sol of [false, true]) {
      const name = `workshop-${key}-${sol ? "solution" : "starter"}-${vi ? "vi" : "en"}`;
      const wb = Workbook.create();
      const sheet = wb.worksheets.add(vi ? "Thực hành" : "Practice");
      sheet.showGridLines = false;
      const area = sheet.getRange("A1:" + data.size);
      area.format.font = { name: font, size: 10, color: "#18212B" };
      area.format.verticalAlignment = "center";
      sheet.getRange("A:A").format.columnWidth = 2.83203125;
      data.widths.forEach((width, i) => {
        const col = String.fromCharCode(66 + i);
        sheet.getRange(col + ":" + col).format.columnWidth = width;
      });
      sheet.getRange("B2").values = [[data.title[Number(vi)]]];
      sheet.getRange("B3").values = [[sheet.name]];
      sheet.getRange("B2").format.font = {
        name: font,
        size: 14,
        bold: true,
        color: dark,
      };
      sheet.getRange("B2").format.rowHeight = 24;
      sheet.getRange("B2:" + data.size[0] + "2").format.borders = {
        bottom: { style: "thin", color: "#A1B7C4" },
      };
      const [address, expected] = data.run(sheet, vi, sol);
      wb.recalculate();
      const range = sheet.getRange(address);
      if (sol) verify(range.values, expected);
      else
        assert(
          range.values.flat().every((v) => v == null),
          name,
        );
      if (sol && key === "evaluation") {
        sheet.getRange("C18").values = [[2]];
        wb.recalculate();
        assert.equal(sheet.getRange("H16").values[0][0], vi ? "Không" : "No");
        assert.equal(sheet.getRange("H15").values[0][0], vi ? "Có" : "Yes");
        sheet.getRange("C18").values = [[3]];
        wb.recalculate();
        verify(range.values, expected);
      }
      if (sol && key === "visualization") {
        sheet.getRange("C8").values = [[0]];
        wb.recalculate();
        assert.equal(sheet.getRange("E8").values[0][0], "n.a.");
        sheet.getRange("C8").values = [[20]];
        wb.recalculate();
        verify(range.values, expected);
      }
      const preview = await wb.render({
        sheetName: sheet.name,
        range: "A1:" + data.size,
        scale: 1,
        format: "png",
      });
      await writeFile(
        resolve(previews, name + ".png"),
        new Uint8Array(await preview.arrayBuffer()),
      );
      const xlsx = await SpreadsheetFile.exportXlsx(wb);
      const staged = resolve(previews, name + ".xlsx");
      await xlsx.save(staged);
      const formatted = spawnSync(
        python,
        [
          "-X",
          "utf8",
          "-c",
          "import os, runpy, sys\n" +
            "if not hasattr(os, 'fchmod'): os.fchmod = lambda fd, mode: None\n" +
            "sys.argv.pop(0)\nrunpy.run_path(sys.argv[0], run_name='__main__')",
          formatter,
          staged,
          "--middle",
          "--print-output",
          sheet.name,
        ],
        { encoding: "utf8" },
      );
      assert.equal(
        formatted.status,
        0,
        formatted.stderr || formatted.error?.message,
      );
      await copyFile(staged, resolve(output, name + ".xlsx"));
      console.log(name, "checked and exported");
    }
  }
}

// All artifacts and preview files are closed before the renderer is torn down.
setTimeout(() => process.exit(0), 200).ref();
