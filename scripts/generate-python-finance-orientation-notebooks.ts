import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  financeOrientationAnswer,
  financeOrientationNotebookPath,
  financeOrientationQuestion,
} from "../packages/db/prisma/learning-content/uel/python-finance-orientation-depth";

const root = new URL("../apps/web/public/", import.meta.url);
const note = (id: string, source: string) => ({
  id,
  cell_type: "markdown",
  metadata: {},
  source: source.match(/[^\n]*\n|[^\n]+$/g) ?? [],
});
const code = (id: string, source: string) => ({
  ...note(id, source),
  cell_type: "code",
  execution_count: null,
  outputs: [],
});
for (const lang of [0, 1] as const) {
  for (const solution of [false, true]) {
    const title = solution
      ? lang ? "# Lời giải: thu ròng sau phí" : "# Solution: sale proceeds after fees"
      : lang ? "# Thực hành: thu ròng sau phí" : "# Practice: sale proceeds after fees";
    const inputs = [
      "quantity = 20",
      "price_vnd = 25_000",
      `fee_percent = '${solution ? "0" : "0.2"}'`,
      "fixed_fee_vnd = 1_000",
    ].join("\n");
    const method = [
      "from decimal import Decimal",
      "",
      "gross_vnd = quantity * price_vnd",
      "fee_fraction = Decimal(fee_percent) / 100",
      "proportional_fee_vnd = gross_vnd * fee_fraction",
      "net_vnd = gross_vnd - proportional_fee_vnd - fixed_fee_vnd",
      "print(f'{gross_vnd:.0f}, {proportional_fee_vnd:.0f}, {fixed_fee_vnd:.0f}, {net_vnd:.0f}')",
    ].join("\n");
    const cells = [
      note("task", title + "\n\n" + (solution ? financeOrientationAnswer : financeOrientationQuestion)[lang]),
      note("inputs-label", lang
        ? "## 1. Đầu vào\n\nGiá và phí cố định tính bằng đồng. Nhập phí tỷ lệ theo phần trăm: `'0.2'` nghĩa là 0,2%."
        : "## 1. Inputs\n\nPrice and the fixed fee are in VND. Enter the variable fee as a percent: `'0.2'` means 0.2%."),
      code("inputs", inputs),
      note("method-label", lang
        ? "## 2. Tính tiền thu ròng\n\nChia phần trăm cho 100 trước khi nhân với thu gộp. Kết quả in theo thứ tự: thu gộp, phí tỷ lệ, phí cố định, thu ròng (đồng)."
        : "## 2. Calculate net proceeds\n\nDivide the percent by 100 before multiplying by gross proceeds. Output order: gross proceeds, proportional fee, fixed fee, net proceeds (all VND)."),
      code("result", method),
    ];
    const notebook = {
      cells,
      metadata: {
        kernelspec: { language: "python", display_name: "Python 3 (ipykernel)", name: "python3" },
        language_info: { name: "python" },
      },
      nbformat: 4,
      nbformat_minor: 5,
    };
    const output = fileURLToPath(new URL("." + financeOrientationNotebookPath(lang, solution), root));
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, JSON.stringify(notebook, null, 1) + "\n");
  }
}
