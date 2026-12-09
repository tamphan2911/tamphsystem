import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { seriesExamples } from "../packages/db/prisma/learning-content/uel/r-series-examples";

const cwd = resolve("apps/web/public/course-materials/practice/r-finance");
for (const example of Object.values(seriesExamples)) {
  if (!("figure" in example)) continue;
  const height = example.figure === "balances-and-changes" ? 760 : 540;
  const script = [
    `png("series-${example.figure}.png", width = 980, height = ${height}, res = 112)`,
    'par(mar = c(4.3, 5.0, 3.1, 1.2), las = 1, cex = 1.04, bty = "l")',
    example.code,
    "invisible(dev.off())",
  ].join("\n");
  execFileSync("Rscript", ["--vanilla", "-e", script], {
    cwd,
    stdio: "inherit",
  });
}
