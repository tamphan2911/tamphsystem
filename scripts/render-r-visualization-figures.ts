import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { vizExamples } from "../packages/db/prisma/learning-content/uel/r-visualization-examples";

const cwd = resolve("apps/web/public/course-materials/practice/r-finance");
for (const example of Object.values(vizExamples)) {
  if (!("figure" in example)) continue;
  execFileSync(
    "Rscript",
    [
      "--vanilla",
      "-e",
      [
        `png("viz-${example.figure}.png", width = 960, height = 520, res = 120)`,
        'par(mar = c(4.2, 4.4, 3.1, 1.1), las = 1, cex = 1.08, bty = "l")',
        example.code,
        "invisible(dev.off())",
      ].join("\n"),
    ],
    { cwd, stdio: "inherit" },
  );
}
