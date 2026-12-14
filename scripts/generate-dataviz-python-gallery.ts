import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import {
  galleryRecipes,
  notebook,
  vietnamUrbanSource,
} from "../packages/db/prisma/learning-content/data-visualization/python-gallery/curriculum";
import {
  p,
  pythonCode,
  type Recipe,
} from "../packages/db/prisma/learning-content/data-visualization/python-gallery/model";

const check = process.argv.includes("--check");
const root = new URL(
  "public/course-materials/practice/data-visualization/",
  new URL("../apps/web/", import.meta.url),
);
if (!check) mkdirSync(root, { recursive: true });

export function buildNotebook(item: Recipe, lang: 0 | 1, solution: boolean) {
  const cell = (cell_type: "markdown" | "code", source: string, i: number) => ({
    cell_type,
    id: createHash("sha256")
      .update(item.key + ":" + i)
      .digest("hex")
      .slice(0, 12),
    metadata: {},
    source: source.split(/(?<=\n)/),
    ...(cell_type === "code" ? { execution_count: null, outputs: [] } : {}),
  });
  const run = (input: string) =>
    "fig, ax, order = draw(" + input + ")\nplt.show()";
  const source =
    item.key === "rebased-vietnam"
      ? "\n\n[" +
        p(
          "Source: World Bank WDI, urban population (% of total), Viet Nam",
          "Nguồn: World Bank WDI, tỷ lệ dân số thành thị, Việt Nam",
        )[lang] +
        "](" +
        vietnamUrbanSource +
        ") (CC BY 4.0)."
      : "";
  const cells: readonly (readonly [Parameters<typeof cell>[0], string])[] = [
    [
      "markdown",
      "# " +
        item.title[lang] +
        "\n\n" +
        item.theory[lang] +
        "\n\n" +
        item.read[lang] +
        source,
    ],
    [
      "markdown",
      p(
        "## Prepare the data and chart function\n\nRun in a Python 3 kernel with NumPy, Matplotlib 3.10+, and, where imported, pandas, Seaborn 0.13.2+ and SciPy. The data are embedded.",
        "## Chuẩn bị dữ liệu và hàm vẽ\n\nChạy bằng kernel Python 3 có NumPy, Matplotlib từ 3.10 và pandas, Seaborn từ 0.13.2, SciPy ở những ô có nhập chúng. Dữ liệu có sẵn trong notebook.",
      )[lang],
    ],
    ["code", pythonCode(item, lang)],
    [
      "markdown",
      p(
        "## First chart\n\nRun the reference case. Check the axes and describe the comparison before changing inputs.",
        "## Hình đầu tiên\n\nChạy tình huống chuẩn. Kiểm tra các trục và diễn giải phép so trước khi đổi đầu vào.",
      )[lang],
    ],
    ["code", run(item.params[0])],
    [
      "markdown",
      p("## Try a variation", "## Tự vẽ một biến thể")[lang] +
        "\n\n" +
        item.task[lang],
    ],
    [
      "code",
      (solution
        ? p("# Worked input", "# Đầu vào lời giải")[lang]
        : p(
            "# TODO: Change the argument in draw(...) using the task above.",
            "# TODO: Sửa đối số trong draw(...) theo yêu cầu ở trên.",
          )[lang]) +
        "\n" +
        run(item.params[solution ? 2 : 1]),
    ],
    [
      "markdown",
      p(
        "## Verify your result\n\nThese checks verify the changed input or chart outputs; they cannot check your written interpretation.",
        "## Đối chiếu kết quả\n\nÔ sau kiểm tra đầu vào đã sửa hoặc kết quả của hình, không thay cho phần diễn giải của bạn.",
      )[lang],
    ],
    ["code", item.check],
    ...(solution
      ? [
          [
            "markdown",
            p("## Interpretation", "## Diễn giải")[lang] +
              "\n\n" +
              item.answer[lang],
          ] as const,
        ]
      : []),
  ];
  return {
    cells: cells.map(([type, source], index) => cell(type, source, index)),
    metadata: {
      kernelspec: {
        display_name: "Python 3",
        language: "python",
        name: "python3",
      },
      language_info: {
        name: "python",
        file_extension: ".py",
        mimetype: "text/x-python",
      },
    },
    nbformat: 4,
    nbformat_minor: 5,
  };
}

for (const item of galleryRecipes) {
  for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      const path = new URL(
        "public" + notebook(item.key, lang, solution),
        new URL("../apps/web/", import.meta.url),
      );
      const output =
        JSON.stringify(buildNotebook(item, lang, solution), null, 2) + "\n";
      if (check) {
        if (readFileSync(path, "utf8").replace(/\r\n/g, "\n") !== output)
          throw new Error("Stale gallery notebook: " + path);
      } else writeFileSync(path, output);
    }
  }
}
