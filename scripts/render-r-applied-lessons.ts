import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { appliedRSections } from "../packages/db/prisma/learning-content/uel/r-applied";
import {
  figuresPath,
  practicePath,
  runsFor,
} from "../packages/db/prisma/learning-content/uel/r-applied/model";

const root = resolve("apps/web/public");
const figures = resolve(root, `.${figuresPath}`);
const outputFile = resolve(
  "packages/db/prisma/learning-content/uel/r-applied/outcomes.json",
);
const verify = process.argv.includes("--check");
if (!verify) mkdirSync(figures, { recursive: true });

const jobs = appliedRSections.flatMap((section) => [
  ...Object.keys(section.lessons).flatMap((slug) =>
    Object.entries(runsFor(section, slug)).map(([mode, code]) => ({
      id: `${section.key}/${slug}/${mode}`,
      code,
      figure:
        slug === section.figure.lesson && mode === "worked"
          ? section.key
          : null,
    })),
  ),
  { id: `${section.key}/editor`, code: section.check.solution, figure: null },
]);

// Isolate variables for each example, without paying for a new R process per run.
const script = jobs
  .map(({ id, code, figure }) => {
    const device =
      figure && !verify
        ? `png(${JSON.stringify(resolve(figures, figure + ".png"))}, width = 960, height = 540, res = 112)`
        : "pdf(NULL)";
    return `cat(">>> ${id}\\n")
tryCatch(local({
  ${device}
  par(mar = c(4.2, 4.7, 3, 1.1), las = 1, bty = "l")
  ${code}
  invisible(dev.off())
}), error = function(e) stop(${JSON.stringify(id)} , ": ", conditionMessage(e), call. = FALSE))`;
  })
  .join("\n");
const run = spawnSync("Rscript", ["--vanilla", "-"], {
  cwd: resolve(root, `.${practicePath}`),
  input: script,
  encoding: "utf8",
});
if (run.status !== 0 || run.error)
  throw new Error(run.stderr?.trim() || run.error?.message || "Base R failed.");
const stdout = run.stdout;
const results = Object.fromEntries(
  stdout
    .trim()
    .split(/^>>> /m)
    .filter(Boolean)
    .map((entry) => {
      const newline = entry.indexOf("\n");
      return [
        entry.slice(0, newline),
        entry
          .slice(newline + 1)
          .trim()
          .replace(/ +$/gm, ""),
      ];
    }),
);
for (const section of appliedRSections) {
  const id = `${section.key}/editor`;
  if (results[id] !== section.check.expected)
    throw new Error(
      `${id}: expected ${section.check.expected}, observed ${results[id]}`,
    );
}
if (
  Object.keys(results).length !== jobs.length ||
  Object.values(results).some((output) => !output || /NaN|\bInf\b/.test(output))
)
  throw new Error("A worked example did not produce finite results.");
const json = JSON.stringify(results, null, 2) + "\n";
if (verify) {
  if (json !== readFileSync(outputFile, "utf8"))
    throw new Error(
      "Base R results have changed. Inspect and regenerate the published examples.",
    );
} else {
  writeFileSync(outputFile, json);
}
console.info(
  `Checked ${jobs.length} R runs across ${appliedRSections.length} sections.`,
);
