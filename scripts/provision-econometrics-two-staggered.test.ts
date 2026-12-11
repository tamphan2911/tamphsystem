import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { didKey } from "../packages/db/prisma/learning-content/econometrics-2/did-data";
import { discontinuityKey } from "../packages/db/prisma/learning-content/econometrics-2/discontinuity-data";
import { graphsKey } from "../packages/db/prisma/learning-content/econometrics-2/graphs-data";
import { instrumentsKey } from "../packages/db/prisma/learning-content/econometrics-2/instruments-data";
import { overlapKey } from "../packages/db/prisma/learning-content/econometrics-2/overlap-data";
import { causalPanelKey } from "../packages/db/prisma/learning-content/econometrics-2/panel-data";
import { randomizationKey } from "../packages/db/prisma/learning-content/econometrics-2/randomization-data";
import { staggeredChapter, staggeredCsv, staggeredFigureId, staggeredKey, staggeredRows } from "../packages/db/prisma/learning-content/econometrics-2/staggered-data";
import { staggeredFigures } from "../packages/db/prisma/learning-content/econometrics-2/staggered-figures";
import { staggeredReview } from "../packages/db/prisma/learning-content/econometrics-2/staggered-review";
import { staggeredUnit } from "../packages/db/prisma/learning-content/econometrics-2/staggered-unit";
import { provisionEconometricsTwoDid, provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoDraft, provisionEconometricsTwoGraphs, provisionEconometricsTwoInstruments, provisionEconometricsTwoOverlap, provisionEconometricsTwoPanel, provisionEconometricsTwoStaggered } from "./provision-econometrics-two";

const root = new URL("../apps/web/public/course-materials/practice/econometrics-2/", import.meta.url);

test("the cohort matrix agrees with CSV effects, and the bilingual resources follow the theory", () => {
  const rows = readFileSync(new URL(staggeredCsv, root), "utf8").trimEnd().split(/\r?\n/);
  assert.equal(rows.shift(), "depot,period,adoption,treated,on_time");
  assert.deepEqual(rows, staggeredRows.map((row) => Object.values(row).join(",")));
  assert.equal(new Set(staggeredRows.map(({ depot, period }) => `${depot}-${period}`)).size, 70);
  const figure = staggeredFigures[staggeredFigureId];
  const average = (g: number, t: number) => {
    const data = staggeredRows.filter(({ adoption, period }) => adoption === g && period === t);
    return data.reduce((sum, { on_time }) => sum + on_time, 0) / data.length;
  };
  for (const [i, g] of [2, 4, 6].entries()) {
    for (const [j, t] of [2, 3, 4, 5, 6, 7].entries()) {
      const value = t < g ? "–" : String(average(g, t) - average(g, g - 1) - (average(0, t) - average(0, g - 1)));
      assert.deepEqual(figure.rows[i]!.cells[j], [value, value]);
    }
  }
  assert.deepEqual(staggeredUnit.lessons.map(({ type }) => type), ["LESSON_INTRODUCTION", ...Array(6).fill("LESSON_TEXT"), "LESSON_WORKSHOP", "LESSON_EXPLORATION"]);
  for (const { content, contentVi } of staggeredUnit.lessons.slice(1, 7)) assert.ok(content.includes(staggeredChapter) && contentVi.includes(staggeredChapter));
  const target = staggeredUnit.lessons.find(({ key }) => `${staggeredKey}-${key}` === figure.target.id);
  assert.ok(target?.content.includes(staggeredFigureId) && target.contentVi.includes(staggeredFigureId));
  const lab = staggeredUnit.lessons[7]!;
  for (const [locale, body] of [["en", lab.content], ["vi", lab.contentVi]] as const) {
    const [prompt, answer] = body.split("::reading-answer");
    assert.ok(prompt?.includes(staggeredCsv) && prompt.includes(`staggered-starter-${locale}.r`));
    assert.ok(!prompt.includes("solution-") && answer?.includes(`staggered-solution-${locale}.r`));
  }
});

test("both R labs check weights, support, imputation, and every starter repair", () => {
  const installed = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript = process.env.ECONOMETRICS_TWO_RSCRIPT ?? (existsSync(installed) ? installed : "Rscript");
  const program = `run <- function(code) {
  env <- new.env()
  invisible(capture.output(eval(parse(text = code), envir = env)))
  env
}
before <- c('d$adoption > g)', 'mean(d$change[controls]) else 0', 'estimate <- if (nrow(d)) mean(d$att)')
after <- c('d$adoption > t)', 'mean(d$change[controls]) else NA_real_', 'estimate <- if (nrow(d)) weighted.mean(d$att, d$n_treated)')
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("staggered-starter-", lang, ".r"), encoding = "UTF-8")
  fixed <- raw
  for (i in seq_along(before)) {
    stopifnot(sum(grepl(before[i], raw, fixed = TRUE)) == 1L)
    fixed <- sub(before[i], after[i], fixed, fixed = TRUE)
  }
  for (i in seq_along(before)) {
    wrong <- sub(after[i], before[i], fixed, fixed = TRUE)
    stopifnot(inherits(try(run(wrong), silent = TRUE), "try-error"))
  }
  learner <- run(fixed)
  answer <- run(readLines(paste0("staggered-solution-", lang, ".r"), encoding = "UTF-8"))
  for (key in c("cells", "weights", "profile", "common", "unsupported", "imputed")) stopifnot(identical(learner[[key]], answer[[key]]))
  d <- answer$data
  stopifnot(identical(answer$cell_effects(d[70:1, ]), answer$cells))
  stopifnot(all(is.na(answer$cell_effects(subset(d, adoption > 0), "never")$att)))
  stopifnot(all(is.na(answer$event_profile(answer$no_never, 4:5, common_cohorts = TRUE)$att)))
  stopifnot(inherits(try(answer$cell_effects(d[-1, ]), silent = TRUE), "try-error"))
  invalid <- transform(d, treated = ifelse(depot == "D2-1" & period == 4, 0, treated))
  stopifnot(inherits(try(answer$cell_effects(invalid), silent = TRUE), "try-error"))
  cat(lang, "staggered adoption R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], { input: program, cwd: fileURLToPath(root), encoding: "utf8", timeout: 35000 });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const locale of ["en", "vi"]) assert.ok(result.stdout.includes(`${locale} staggered adoption R rehearsal passed`));
});

test("ten rotating bilingual forms reason about comparison groups, aggregation and R", () => {
  const { blueprint, questions, seconds } = staggeredReview();
  assert.equal(seconds, 1920);
  assert.ok(questions.some(({ prompt, promptVi }) => prompt.includes("d$adoption > t") && promptVi?.includes("d$adoption > t")));
  const used = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const draw = drawQuestions(blueprint, questions, used, (rows) => rows);
    assert.equal(draw.length, 10);
    for (const q of draw) {
      assert.ok(!used.has(q.id) && q.vi?.prompt && q.vi.prompt !== q.prompt);
      assert.notEqual(q.kind, "SHORT_ANSWER");
      used.add(q.id);
    }
  }
});

const url = process.env.ECONOMETRICS_TWO_TEST_DATABASE_URL;
test("staggered adoption appends once, retaining earlier edits and learner records", { skip: !url }, async () => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  const rollback = new Error("rollback staggered adoption rehearsal");
  const courseId = "econometrics-2";
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const owner = await tx.user.create({ data: { email: "econometrics-two-staggered@example.test", passwordHash: "fixture" } });
      assert.ok(await provisionEconometricsTwoDraft(tx, owner.id));
      assert.ok(await provisionEconometricsTwoGraphs(tx));
      assert.ok(await provisionEconometricsTwoOverlap(tx));
      assert.ok(await provisionEconometricsTwoDiscontinuity(tx));
      assert.ok(await provisionEconometricsTwoInstruments(tx));
      assert.ok(await provisionEconometricsTwoPanel(tx));
      assert.equal(await provisionEconometricsTwoStaggered(tx), false);
      assert.ok(await provisionEconometricsTwoDid(tx));
      const lesson = await tx.session.update({ where: { id: `${didKey}-introduction` }, data: { contentVi: "Bản do giảng viên biên tập." } });
      const enrollment = await tx.enrollment.create({ data: { courseId, userId: owner.id, progressPercentage: 71 } });
      const completion = await tx.sessionCompletion.create({ data: { courseId, userId: owner.id, sessionId: lesson.id } });
      await tx.course.update({ where: { id: courseId }, data: { isPublished: true } });
      assert.equal(await provisionEconometricsTwoStaggered(tx), false);
      await tx.course.update({ where: { id: courseId }, data: { isPublished: false } });
      assert.ok(await provisionEconometricsTwoStaggered(tx));
      assert.equal(await provisionEconometricsTwoStaggered(tx), false);
      const course = await tx.course.findUniqueOrThrow({ where: { id: courseId }, include: { modules: { orderBy: { order: "asc" }, include: { sessions: { orderBy: { order: "asc" } } } } } });
      assert.equal(course.isPublished, false);
      assert.deepEqual(course.modules.map(({ id }) => id), [randomizationKey, graphsKey, overlapKey, discontinuityKey, instrumentsKey, causalPanelKey, didKey, staggeredKey]);
      assert.deepEqual(course.modules[7]?.sessions.map(({ id }) => id), [...staggeredUnit.lessons.map(({ key }) => `${staggeredKey}-${key}`), `${staggeredKey}-review`]);
      assert.deepEqual(await tx.session.findUnique({ where: { id: lesson.id } }), lesson);
      assert.deepEqual(await tx.enrollment.findUnique({ where: { id: enrollment.id } }), enrollment);
      assert.deepEqual(await tx.sessionCompletion.findUnique({ where: { id: completion.id } }), completion);
      throw rollback;
    }, { timeout: 30000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
