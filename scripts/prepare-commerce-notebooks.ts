import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { commerceLabs, commerceNotebook } from "../packages/db/prisma/learning-content/ecommerce/labs";

const markdown = (id: string, source: string) => ({ id, cell_type: "markdown", metadata: {}, source });
const code = (id: string, source: string) => ({ id, cell_type: "code", metadata: {}, execution_count: null, outputs: [], source });

for (const [key, lab] of Object.entries(commerceLabs)) {
  const sample = lab.tests[0]!;
  for (const lang of [0, 1] as const) for (const solved of [false, true]) {
    const [load, , ...rest] = (solved ? lab.solution : lab.starter).split("\n");
    const print = rest.pop()!;
    const processing = rest.join("\n").replace("# TODO: compute result from payload.", lang
      ? "# Hoan thanh: tinh result tu payload." : "# TODO: compute result from payload.");
    const cells = [
      markdown("instructions", `# ${lab.title[lang]}\n\n${lab.task[lang]}\n\n${lang
        ? "Chạy các ô từ trên xuống dưới. Dữ liệu mẫu nằm ngay trong notebook; không cần cài thêm thư viện."
        : "Run the cells from top to bottom. The sample data are embedded; no extra libraries are required."}`),
      markdown("data-heading", lang ? "## 1. Nạp dữ liệu mẫu" : "## 1. Load the sample data"),
      code("data", `${load}\npayload = json.loads(${JSON.stringify(sample.input)})`),
      markdown("model-heading", lang ? "## 2. Xử lý dữ liệu" : "## 2. Process the data"),
      ...(solved ? [markdown("solution-explanation", lab.explain[lang])] : []),
      code("model", processing),
      markdown("check-heading", lang ? `## 3. Kiểm tra kết quả\nVới dữ liệu mẫu, kết quả cần là \`${sample.expectedOutput}\`.`
        : `## 3. Check your work\nThe expected output for the sample is \`${sample.expectedOutput}\`.`),
      code("check", print),
    ];
    const path = `apps/web/public${commerceNotebook(key, lang, solved)}`;
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, JSON.stringify({ cells, metadata: { kernelspec: { display_name: "Python 3", language: "python", name: "python3" } }, nbformat: 4, nbformat_minor: 5 }, null, 2) + "\n");
  }
}
