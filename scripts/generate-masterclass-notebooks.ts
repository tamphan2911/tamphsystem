import { writeFileSync } from "node:fs";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import { scienceLibraryLabs, scienceLibraryPlan, type ScienceLibraryKey } from "../packages/db/prisma/learning-content/data-science-library-labs";

const note = (id: string, source: string) => ({ id, cell_type: "markdown", metadata: {}, source });
const code = (id: string, source: string) => ({ ...note(id, source), cell_type: "code", execution_count: null, outputs: [] });

for (const [key, lab] of Object.entries(scienceLibraryLabs)) {
  for (const l of [0, 1] as const) for (const solved of [false, true]) {
    const chartLabels = key === "audit" ? `\nperiod_label = ${JSON.stringify(l ? "Kỳ" : "Period")}\nrate_label = ${JSON.stringify(l ? "Tỷ lệ thành công (%)" : "Success rate (%)")}` : "";
    const setup = (lab.packages ? (l ? "Cần cài " : "Requires ") + lab.packages + (l ? " trong kernel đang dùng. " : " in the selected kernel. ") : "") + lab.labels[l];
    const notebook = {
      cells: [
        note("title", `# ${lab.title[l]}\n\n${lab.task[l]}`), note("inputs", `## ${l ? "1. Dữ liệu" : "1. Inputs"}\n\n${setup}`), code("input-data", lab.setup + chartLabels),
        note("method", `## ${l ? "2. Tính và kiểm tra" : "2. Calculate and check"}\n\n${solved ? lab.answer[l] : l ? "Điền mã vào ô dưới rồi chạy lại từ đầu. Thử cả dữ liệu ban đầu và trường hợp đối chiếu được nêu trong đề." : "Complete the cell below and restart and run all cells. Check both the initial case and the comparison where requested."}`),
        code("calculation", solved ? lab.solve : `# ${l ? "Viết phần xử lý và kiểm tra ở đây." : "Write the transformation and checks here."}\npass`),
      ],
      metadata: { kernelspec: { display_name: "Python 3 (ipykernel)", language: "python", name: "python3" }, language_info: { name: "python" } },
      nbformat: 4, nbformat_minor: 5,
    };
    const file = new URL("../apps/web/public" + companionPath(scienceLibraryPlan(key as ScienceLibraryKey), l, solved), import.meta.url);
    writeFileSync(file, JSON.stringify(notebook, null, 1) + "\n");
  }
}
