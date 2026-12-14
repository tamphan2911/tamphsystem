import { mkdirSync, writeFileSync } from "node:fs";
import {
  mlOpeningDepth,
  mlOpeningNotebookPath,
  mlOpeningNotebookPractice,
  type MlSectionKey,
} from "../packages/db/prisma/learning-content/uel/ml-section-opening-depth";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = new URL("../apps/web/public/", import.meta.url);
for (const key of Object.keys(mlOpeningDepth) as MlSectionKey[]) {
  const item = mlOpeningDepth[key];
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      const [setup, calculation] = mlOpeningNotebookPractice(key, solution);
      const note = (id: string, source: string) => ({
        id,
        cell_type: "markdown",
        metadata: {},
        source: source
          .split("\n")
          .map((line, i, parts) => line + (i === parts.length - 1 ? "" : "\n")),
      });
      const code = (id: string, source: string) => ({
        ...note(id, source),
        cell_type: "code",
        execution_count: null,
        outputs: [],
      });
      const first = lang
        ? "### 1. Dữ liệu và thiết lập"
        : "### 1. Inputs and settings";
      const second = lang
        ? "### 2. Tính và kiểm kết quả"
        : "### 2. Calculate and check the result";
      const title = lang ? "# Tự luyện mô hình" : "# Model practice";
      const instructions = solution ? item.answer[lang] : item.task[lang];
      const cells = [
        note("task", title + "\n\n" + instructions),
        note("inputs", first),
        code("setup", setup),
        note("method", second),
        code("result", calculation),
      ];
      const notebook = {
        cells,
        metadata: {
          kernelspec: {
            language: "python",
            display_name: "Python 3 (ipykernel)",
            name: "python3",
          },
          language_info: { name: "python" },
        },
        nbformat: 4,
        nbformat_minor: 5,
      };
      const output = fileURLToPath(
        new URL("." + mlOpeningNotebookPath(key, lang, solution), root),
      );
      mkdirSync(dirname(output), { recursive: true });
      writeFileSync(output, JSON.stringify(notebook, null, 1) + "\n");
    }
  }
}
