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
import { staggeredKey } from "../packages/db/prisma/learning-content/econometrics-2/staggered-data";
import { syntheticChapter, syntheticCsv, syntheticFigureId, syntheticKey, syntheticRows } from "../packages/db/prisma/learning-content/econometrics-2/synthetic-data";
import { syntheticFigures } from "../packages/db/prisma/learning-content/econometrics-2/synthetic-figures";
import { syntheticReview } from "../packages/db/prisma/learning-content/econometrics-2/synthetic-review";
import { syntheticUnit } from "../packages/db/prisma/learning-content/econometrics-2/synthetic-unit";
import { provisionEconometricsTwoDid, provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoDraft, provisionEconometricsTwoGraphs, provisionEconometricsTwoInstruments, provisionEconometricsTwoOverlap, provisionEconometricsTwoPanel, provisionEconometricsTwoStaggered, provisionEconometricsTwoSynthetic } from "./provision-econometrics-two";

const root = new URL("../apps/web/public/course-materials/practice/econometrics-2/", import.meta.url);

test("the figure, original CSV and bilingual lesson resources agree", () => {
  const rows = readFileSync(new URL(syntheticCsv, root), "utf8").trimEnd().split(/\r?\n/);
  assert.equal(rows.shift(), "port,role,period,wait_minutes");
  assert.deepEqual(rows, syntheticRows.map((row) => Object.values(row).join(",")));
  assert.equal(new Set(syntheticRows.map(({ port, period }) => `${port}-${period}`)).size, 60);
  const figure = syntheticFigures[syntheticFigureId];
  const [level, gap] = figure.panels.map(({ plot }) => plot.frames[0]!.lines!);
  for (const [date, value] of level![1]!.points) {
    const cell = (p: string) => syntheticRows.find(({ port, period }) => port === p && period === date)!.wait_minutes;
    assert.ok(Math.abs(value - (0.6 * cell("North") + 0.4 * cell("South"))) < 1e-9);
    assert.ok(Math.abs(gap![0]!.points[date - 1]![1] - (cell("Harbor") - value)) < 1e-9);
  }
  assert.deepEqual(gap![0]!.points.slice(6), [[7, -3], [8, -4], [9, -5], [10, -6]]);
  assert.deepEqual(syntheticUnit.lessons.map(({ type }) => type), ["LESSON_INTRODUCTION", ...Array(5).fill("LESSON_TEXT"), "LESSON_WORKSHOP", "LESSON_EXPLORATION"]);
  for (const { content, contentVi } of syntheticUnit.lessons.slice(1, 6)) assert.ok(content.includes(syntheticChapter) && contentVi.includes(syntheticChapter));
  const target = syntheticUnit.lessons.find(({ key }) => `${syntheticKey}-${key}` === figure.target.id);
  assert.ok(target?.content.includes(syntheticFigureId) && target.contentVi.includes(syntheticFigureId));
  const lab = syntheticUnit.lessons[6]!;
  for (const [locale, body] of [["en", lab.content], ["vi", lab.contentVi]] as const) {
    const [prompt, answer] = body.split("::reading-answer");
    assert.ok(prompt?.includes(syntheticCsv) && prompt.includes(`synthetic-starter-${locale}.r`));
    assert.ok(!prompt.includes("solution-") && answer?.includes(`synthetic-solution-${locale}.r`));
  }
});

test("both R labs reject the three starter mistakes and never fit on held-out periods", () => {
  const installed = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript = process.env.ECONOMETRICS_TWO_RSCRIPT ?? (existsSync(installed) ? installed : "Rscript");
  const program = `run <- function(code) {
  env <- new.env()
  invisible(capture.output(eval(parse(text = code), envir = env)))
  env
}
before <- c('for_fit <- seq_len(nrow(paths))', 'gap <- fitted - paths[, target]', 'data$role != "treated"')
after <- c('for_fit <- train', 'gap <- paths[, target] - fitted', 'data$role == "donor"')
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("synthetic-starter-", lang, ".r"), encoding = "UTF-8")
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
  answer <- run(readLines(paste0("synthetic-solution-", lang, ".r"), encoding = "UTF-8"))
  for (key in c("base", "bad", "short_fit", "leave_out", "placebos")) stopifnot(identical(learner[[key]], answer[[key]]))
  paths <- answer$paths
  paths[7:10, "Harbor"] <- paths[7:10, "Harbor"] + 50
  refit <- answer$fit_control(paths, "Harbor", rev(answer$donor_names), 1:6, 7)
  stopifnot(identical(refit$weights, answer$base$weights), answer$near(refit$gap[7:10] - answer$base$gap[7:10], rep(50,4)))
  paths[5:6, "Harbor"] <- paths[5:6, "Harbor"] + 10
  held <- answer$fit_control(paths, "Harbor", answer$donor_names, 1:4, 5)
  stopifnot(identical(held$weights, answer$short_fit$weights))
  stopifnot(inherits(try(answer$fit_control(paths, "Harbor", answer$donor_names, 1:7, 7), silent = TRUE), "try-error"))
  stopifnot(inherits(try(answer$port_matrix(answer$data[-1, ]), silent = TRUE), "try-error"))
  stopifnot(answer$near(answer$leave_out[, "post_mean"], c(-3,-2)), answer$near(answer$pre_validation["post_rmspe"], sqrt(.02)))
  cat(lang, "synthetic control R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], { input: program, cwd: fileURLToPath(root), encoding: "utf8", timeout: 35000 });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const locale of ["en", "vi"]) assert.ok(result.stdout.includes(`${locale} synthetic control R rehearsal passed`));
});

test("ten rotating bilingual quiz forms test donor selection, diagnostics and R", () => {
  const { blueprint, questions, seconds } = syntheticReview();
  assert.equal(seconds, 1920);
  assert.ok(questions.some(({ prompt, promptVi }) => prompt.includes("fit_weights(paths[pre, ], donors)") && promptVi?.includes("fit_weights(paths[pre, ], donors)")));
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
test("synthetic control appends once while preserving previous learner and lesson data", { skip: !url }, async () => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  const rollback = new Error("rollback synthetic control rehearsal");
  const courseId = "econometrics-2";
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const owner = await tx.user.create({ data: { email: "econometrics-two-synthetic@example.test", passwordHash: "fixture" } });
      assert.ok(await provisionEconometricsTwoDraft(tx, owner.id));
      for (const append of [provisionEconometricsTwoGraphs, provisionEconometricsTwoOverlap, provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoInstruments, provisionEconometricsTwoPanel, provisionEconometricsTwoDid]) assert.ok(await append(tx));
      assert.equal(await provisionEconometricsTwoSynthetic(tx), false);
      assert.ok(await provisionEconometricsTwoStaggered(tx));
      const lesson = await tx.session.update({ where: { id: `${staggeredKey}-introduction` }, data: { contentVi: "Bản riêng do giảng viên sửa." } });
      const enrollment = await tx.enrollment.create({ data: { courseId, userId: owner.id, progressPercentage: 72 } });
      const completion = await tx.sessionCompletion.create({ data: { courseId, userId: owner.id, sessionId: lesson.id } });
      await tx.course.update({ where: { id: courseId }, data: { isPublished: true } });
      assert.equal(await provisionEconometricsTwoSynthetic(tx), false);
      await tx.course.update({ where: { id: courseId }, data: { isPublished: false } });
      assert.ok(await provisionEconometricsTwoSynthetic(tx));
      assert.equal(await provisionEconometricsTwoSynthetic(tx), false);
      const course = await tx.course.findUniqueOrThrow({ where: { id: courseId }, include: { modules: { orderBy: { order: "asc" }, include: { sessions: { orderBy: { order: "asc" } } } } } });
      assert.equal(course.isPublished, false);
      assert.deepEqual(course.modules.map(({ id }) => id), [randomizationKey, graphsKey, overlapKey, discontinuityKey, instrumentsKey, causalPanelKey, didKey, staggeredKey, syntheticKey]);
      assert.deepEqual(course.modules[8]?.sessions.map(({ id }) => id), [...syntheticUnit.lessons.map(({ key }) => `${syntheticKey}-${key}`), `${syntheticKey}-review`]);
      assert.deepEqual(await tx.session.findUnique({ where: { id: lesson.id } }), lesson);
      assert.deepEqual(await tx.enrollment.findUnique({ where: { id: enrollment.id } }), enrollment);
      assert.deepEqual(await tx.sessionCompletion.findUnique({ where: { id: completion.id } }), completion);
      throw rollback;
    }, { timeout: 30000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
