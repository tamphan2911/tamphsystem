import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { didChapter, didCsv, didFigureId, didKey, didRows } from "../packages/db/prisma/learning-content/econometrics-2/did-data";
import { didFigures } from "../packages/db/prisma/learning-content/econometrics-2/did-figures";
import { didReview } from "../packages/db/prisma/learning-content/econometrics-2/did-review";
import { didUnit } from "../packages/db/prisma/learning-content/econometrics-2/did-unit";
import { discontinuityKey } from "../packages/db/prisma/learning-content/econometrics-2/discontinuity-data";
import { graphsKey } from "../packages/db/prisma/learning-content/econometrics-2/graphs-data";
import { instrumentsKey } from "../packages/db/prisma/learning-content/econometrics-2/instruments-data";
import { overlapKey } from "../packages/db/prisma/learning-content/econometrics-2/overlap-data";
import { causalPanelKey } from "../packages/db/prisma/learning-content/econometrics-2/panel-data";
import { randomizationKey } from "../packages/db/prisma/learning-content/econometrics-2/randomization-data";
import { provisionEconometricsTwoDid, provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoDraft, provisionEconometricsTwoGraphs, provisionEconometricsTwoInstruments, provisionEconometricsTwoOverlap, provisionEconometricsTwoPanel } from "./provision-econometrics-two";

const root = new URL("../apps/web/public/course-materials/practice/econometrics-2/", import.meta.url);

test("data, parallel-trends figure, lesson order and downloads agree", () => {
  const rows = readFileSync(new URL(didCsv, root), "utf8").trimEnd().split(/\r?\n/);
  assert.equal(rows.shift(), "center,week,rollout,parcels_base,parcels_early,parcels_shock,manual_queue_shock");
  assert.deepEqual(rows, didRows.map((row) => Object.values(row).join(",")));
  assert.equal(new Set(didRows.map(({ center, week }) => `${center}-${week}`)).size, 48);
  const figure = didFigures[didFigureId];
  const [base, shock] = figure.panels.map(({ plot }) => plot.frames[0]!.lines!);
  assert.deepEqual(base![0]!.points, shock![0]!.points);
  assert.deepEqual(base![1]!.points.slice(0, 3), shock![1]!.points.slice(0, 3));
  assert.deepEqual(base![1]!.points.slice(3), [[0, 35], [1, 39], [2, 42]]);
  assert.deepEqual(shock![1]!.points.slice(3), [[0, 37], [1, 41], [2, 44]]);
  assert.deepEqual(base![2]!.points, [[-1, 30], [0, 32], [1, 35], [2, 37]]);
  assert.deepEqual(base![2]!.points, shock![2]!.points);
  assert.deepEqual(didUnit.lessons.map(({ type }) => type), ["LESSON_INTRODUCTION", ...Array(6).fill("LESSON_TEXT"), "LESSON_WORKSHOP", "LESSON_EXPLORATION"]);
  for (const { content, contentVi } of didUnit.lessons.slice(1, 7)) {
    assert.ok(content.includes(didChapter) && contentVi.includes(didChapter));
  }
  const target = didUnit.lessons.find(({ key }) => `${didKey}-${key}` === figure.target.id);
  assert.ok(target?.content.includes(didFigureId) && target.contentVi.includes(didFigureId));
  const lab = didUnit.lessons[7]!;
  for (const [locale, body] of [["en", lab.content], ["vi", lab.contentVi]] as const) {
    const [prompt, answer] = body.split("::reading-answer");
    assert.ok(prompt?.includes(didCsv) && prompt.includes(`did-starter-${locale}.r`));
    assert.ok(!prompt.includes("solution-") && answer?.includes(`did-solution-${locale}.r`));
  }
});

test("both R labs reproduce the estimation, diagnose violations, and reject malformed panels", () => {
  const installed = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript = process.env.ECONOMETRICS_TWO_RSCRIPT ?? (existsSync(installed) ? installed : "Rscript");
  const program = `run <- function(code) {
  env <- new.env()
  invisible(capture.output(eval(parse(text = code), envir = env)))
  env
}
before <- c("cells[2, 1] + 0", '["after"]', "normalized <- raw - raw[1]")
after <- c("cells[2, 1] + change[1]", '["rollout:after"]', "normalized <- raw - raw[match(reference, periods)]")
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("did-starter-", lang, ".r"), encoding = "UTF-8")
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
  answer <- run(readLines(paste0("did-solution-", lang, ".r"), encoding = "UTF-8"))
  for (key in c("base", "events", "early_reference", "manual")) stopifnot(identical(learner[[key]], answer[[key]]))
  d <- answer$centers
  sign <- answer$two_by_two(transform(d, rollout = 1 - rollout), "parcels_base", -1, 0)
  stopifnot(answer$near(sign$contrast, -3), answer$near(sign$interaction, -3))
  stopifnot(identical(answer$event_gaps(d[48:1, ], "parcels_early", -2), answer$early_reference))
  stopifnot(inherits(try(answer$event_gaps(d[-1, ], "parcels_base", -1), silent = TRUE), "try-error"))
  stopifnot(inherits(try(answer$event_gaps(rbind(d, d[1, ]), "parcels_base", -1), silent = TRUE), "try-error"))
  d$rollout[1] <- 1 - d$rollout[1]
  stopifnot(inherits(try(answer$event_gaps(d, "parcels_base", -1), silent = TRUE), "try-error"))
  cat(lang, "difference-in-differences R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], { input: program, cwd: fileURLToPath(root), encoding: "utf8", timeout: 35000 });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const locale of ["en", "vi"]) assert.ok(result.stdout.includes(`${locale} difference-in-differences R rehearsal passed`));
});

test("ten rotating bilingual quiz forms reason about design and R", () => {
  const { blueprint, questions, seconds } = didReview();
  assert.equal(seconds, 1920);
  assert.ok(questions.some(({ prompt, promptVi }) => prompt.includes("lm(parcels ~ rollout * after") && promptVi?.includes("lm(parcels ~ rollout * after")));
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
test("DiD appends once in order while preserving earlier edits and learner records", { skip: !url }, async () => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  const rollback = new Error("rollback DiD rehearsal");
  const courseId = "econometrics-2";
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const owner = await tx.user.create({ data: { email: "econometrics-two-did@example.test", passwordHash: "fixture" } });
      assert.ok(await provisionEconometricsTwoDraft(tx, owner.id));
      assert.ok(await provisionEconometricsTwoGraphs(tx));
      assert.ok(await provisionEconometricsTwoOverlap(tx));
      assert.ok(await provisionEconometricsTwoDiscontinuity(tx));
      assert.ok(await provisionEconometricsTwoInstruments(tx));
      assert.equal(await provisionEconometricsTwoDid(tx), false);
      assert.ok(await provisionEconometricsTwoPanel(tx));
      const lesson = await tx.session.update({ where: { id: `${causalPanelKey}-introduction` }, data: { contentVi: "Nội dung riêng của giảng viên." } });
      const enrollment = await tx.enrollment.create({ data: { courseId, userId: owner.id, progressPercentage: 62 } });
      const completion = await tx.sessionCompletion.create({ data: { courseId, userId: owner.id, sessionId: lesson.id } });
      await tx.course.update({ where: { id: courseId }, data: { isPublished: true } });
      assert.equal(await provisionEconometricsTwoDid(tx), false);
      await tx.course.update({ where: { id: courseId }, data: { isPublished: false } });
      assert.ok(await provisionEconometricsTwoDid(tx));
      assert.equal(await provisionEconometricsTwoDid(tx), false);
      const course = await tx.course.findUniqueOrThrow({ where: { id: courseId }, include: { modules: { orderBy: { order: "asc" }, include: { sessions: { orderBy: { order: "asc" } } } } } });
      assert.equal(course.isPublished, false);
      assert.deepEqual(course.modules.map(({ id }) => id), [randomizationKey, graphsKey, overlapKey, discontinuityKey, instrumentsKey, causalPanelKey, didKey]);
      assert.deepEqual(course.modules[6]?.sessions.map(({ id }) => id), [...didUnit.lessons.map(({ key }) => `${didKey}-${key}`), `${didKey}-review`]);
      assert.deepEqual(await tx.session.findUnique({ where: { id: lesson.id } }), lesson);
      assert.deepEqual(await tx.enrollment.findUnique({ where: { id: enrollment.id } }), enrollment);
      assert.deepEqual(await tx.sessionCompletion.findUnique({ where: { id: completion.id } }), completion);
      throw rollback;
    }, { timeout: 30000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
