import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { financeRModules } from "./finance-r";
import { buildUelCourse } from "./index";
import { seriesExamples, seriesFiles } from "./r-series-examples";
import {
  rSeriesLessons,
  rSeriesModuleId,
  rSeriesReview,
} from "./r-series-section";

const publicDir = resolve("apps/web/public");
const practiceDir = resolve(publicDir, "course-materials/practice/r-finance");
const code = (body: string) =>
  [...body.matchAll(/^\x60{3}r\n([\s\S]*?)^\x60{3}$/gm)].map(
    (match) => match[1]!,
  );
const files = (body: string) =>
  [...body.matchAll(/\]\((\/course-materials\/[^)]+\.(?:csv|png))\)/g)].map(
    (match) => match[1]!,
  );

test("time-series revision preserves the sequence and uses the same runnable material in both languages", () => {
  const section = (legacy: boolean) =>
    buildUelCourse("financial-software-r", financeRModules, {
      legacy,
    }).modules.find(({ id }) => id === rSeriesModuleId)!;
  const old = section(true);
  const current = section(false);
  assert.equal(current.sessions.length, 19);
  assert.deepEqual(
    current.sessions.map(({ key }) => key),
    old.sessions.map(({ key }) => key),
  );
  const seen = new Set<string>();
  for (const session of current.sessions) {
    assert.deepEqual(code(session.content), code(session.contentVi));
    assert(code(session.content).length > 0, session.key);
    const paths = files(session.content);
    assert.deepEqual(paths, files(session.contentVi));
    assert(
      paths.some((path) => path.endsWith(".csv")),
      session.key,
    );
    for (const path of paths) {
      const asset = readFileSync(resolve(publicDir, `.${path}`));
      assert(asset.length > 0 && asset.length < 180_000, path);
      seen.add(path);
    }
    if (session.type === "LESSON_INTRODUCTION") continue;
    const spec = rSeriesLessons[session.key]!;
    assert("completionTests" in session);
    assert.deepEqual(session.completionTests, [
      { input: "", expectedOutput: spec.check.expected },
    ]);
    for (const body of [session.content, session.contentVi]) {
      assert(!body.includes(spec.check.solution), session.key);
      assert(body.includes(seriesExamples[spec.example].output), session.key);
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        1,
      );
    }
  }
  assert.equal(seen.size, 7);
  assert.deepEqual(files(rSeriesReview[0]), files(rSeriesReview[1]));
  assert.deepEqual(code(rSeriesReview[0]), code(rSeriesReview[1]));
  for (const name of Object.values(seriesFiles))
    assert(files(rSeriesReview[0]).some((path) => path.endsWith(name)));
});

function run(source: string) {
  return execFileSync("Rscript", ["--vanilla", "-e", `pdf(NULL)\n${source}`], {
    cwd: practiceDir,
    encoding: "utf8",
  })
    .trim()
    .replace(/ +\n/g, "\n");
}

const hasR = !spawnSync("Rscript", ["--version"]).error;
test(
  "base R reproduces every console result and quick check using the published CSVs",
  {
    skip: !hasR && "Rscript is not installed",
  },
  () => {
    for (const [key, { code, output }] of Object.entries(seriesExamples))
      assert.equal(run(code), output, key);
    for (const [key, { check }] of Object.entries(rSeriesLessons)) {
      assert.equal(run(check.solution), check.expected, key);
      assert.notEqual(run(check.starter), check.expected, key);
    }
    assert.equal(run(code(rSeriesReview[0])[0]!), "2 2.16");
  },
);

test(
  "a change to January 2024 actuals cannot affect predictions made in December 2023",
  {
    skip: !hasR && "Rscript is not installed",
  },
  () => {
    const preparation = seriesExamples.rolling.code.split("\ntarget <- ")[0]!;
    const output =
      '\ncat(round(pred[1, ], 5), "\\n"); cat(round(pred[2, ], 5), "\\n")';
    const original = run(preparation + output).split("\n");
    const laterChange = preparation.replace(
      "\norigins <- ",
      '\ny[date == "2024-01-01"] <- y[date == "2024-01-01"] + 10\norigins <- ',
    );
    const modified = run(laterChange + output).split("\n");
    assert.equal(original[0], modified[0]);
    assert.notEqual(original[1], modified[1]);
  },
);
