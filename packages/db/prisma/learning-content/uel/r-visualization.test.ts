import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { financeRModules } from "./finance-r";
import { buildUelCourse } from "./index";
import { vizExamples, vizFiles } from "./r-visualization-examples";
import { vizLessons } from "./r-visualization-lessons";
import {
  rVisualizationModuleId,
  rVisualizationReadings,
  rVisualizationReadingsForSession,
  withoutLegacyVisualizationReferences,
} from "./r-visualization-section";
import { vizReferences } from "./r-visualization-topics";
import { vizWorkshops } from "./r-visualization-workshops";

const publicDir = resolve("apps/web/public");
const practiceDir = resolve(publicDir, "course-materials/practice/r-finance");
const specs = { ...vizLessons, ...vizWorkshops };
const assets = (body: string) =>
  [...body.matchAll(/\]\((\/course-materials\/[^)]+)\)/g)].map(
    (match) => match[1]!,
  );
const rBlocks = (body: string) =>
  [...body.matchAll(/^\x60{3}r\n([\s\S]*?)^\x60{3}$/gm)].map(
    (match) => match[1],
  );

test("R visualization retains lesson identities and includes standalone bilingual practice", () => {
  const section = (legacy: boolean) =>
    buildUelCourse("financial-software-r", financeRModules, {
      legacy,
    }).modules.find(({ id }) => id === rVisualizationModuleId)!;
  const before = section(true);
  const after = section(false);
  assert.deepEqual(
    after.sessions.map(({ key }) => key),
    before.sessions.map(({ key }) => key),
  );
  assert.equal(after.sessions[0]!.type, "LESSON_INTRODUCTION");
  const seen = new Set<string>();
  for (const session of after.sessions) {
    assert.deepEqual(assets(session.content), assets(session.contentVi));
    assert.deepEqual(rBlocks(session.content), rBlocks(session.contentVi));
    for (const path of assets(session.content)) {
      const file = resolve(publicDir, `.${path}`);
      const size = statSync(file).size;
      assert(size > 0 && size < 325_000, path);
      assert(
        !path.endsWith(".pdf"),
        "avoid repeating the reading in the lesson body",
      );
    }
    const readings = rVisualizationReadingsForSession(
      `${rVisualizationModuleId}-${session.key}`,
    );
    assert.equal(readings.length, session.key.endsWith("-worked") ? 1 : 0);
    for (const { href } of readings) {
      assert.equal(
        readFileSync(resolve(publicDir, `.${href}`))
          .subarray(0, 5)
          .toString(),
        "%PDF-",
      );
      seen.add(href);
    }
    if (session.type === "LESSON_INTRODUCTION") continue;
    const spec = specs[session.key]!;
    const example = vizExamples[spec.example];
    assert(
      assets(session.content).some((path) =>
        path.endsWith(vizFiles[example.file]),
      ),
    );
    assert(session.content.includes(example.output));
    assert(session.contentVi.includes(example.output));
    for (const body of [session.content, session.contentVi]) {
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        1,
      );
      assert(!body.includes(spec.check.solution));
    }
    assert("completionTests" in session);
    assert.deepEqual(session.completionTests, [
      { input: "", expectedOutput: spec.check.expected },
    ]);
  }
  assert.equal(seen.size, 4);
  assert.deepEqual(
    new Set(rVisualizationReadings.map(({ href }) => href)),
    seen,
  );
  assert.deepEqual(
    rVisualizationReadingsForSession(
      `${rVisualizationModuleId}-section-review-v1`,
    ),
    [],
  );
  for (const lang of [0, 1] as const) {
    assert.equal(
      withoutLegacyVisualizationReferences(
        `Test\n\n${vizReferences("hist", lang)}\n\nKeep this paragraph.`,
        lang,
      ),
      "Test\n\n\n\nKeep this paragraph.",
    );
  }
});

test(
  "the downloadable CSVs reproduce all results and editor quick checks in base R",
  {
    skip:
      !!spawnSync("Rscript", ["--version"]).error && "Rscript is not installed",
  },
  () => {
    function run(code: string) {
      return execFileSync("Rscript", ["--vanilla", "-"], {
        cwd: practiceDir,
        encoding: "utf8",
        input: `pdf(file = NULL)\n${code}\n`,
      })
        .trim()
        .replace(/ *\r?\n/g, "\n");
    }
    for (const [key, example] of Object.entries(vizExamples))
      assert.equal(run(example.code), example.output, key);
    for (const [key, { check }] of Object.entries(specs)) {
      assert.equal(run(check.solution), check.expected, key);
      assert.notEqual(run(check.starter), check.expected, key);
    }
  },
);
