import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { syntheticKey } from "../packages/db/prisma/learning-content/econometrics-2/synthetic-data";
import { timeSeriesCsv, timeSeriesFigureId, timeSeriesKey, timeSeriesReadings, timeSeriesRows } from "../packages/db/prisma/learning-content/econometrics-2/time-series-data";
import { econometricsTimeSeriesFigures } from "../packages/db/prisma/learning-content/econometrics-2/time-series-figures";
import { timeSeriesReview } from "../packages/db/prisma/learning-content/econometrics-2/time-series-review";
import { timeSeriesUnit } from "../packages/db/prisma/learning-content/econometrics-2/time-series-unit";
import { provisionEconometricsTwoDid, provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoDraft, provisionEconometricsTwoGraphs, provisionEconometricsTwoInstruments, provisionEconometricsTwoOverlap, provisionEconometricsTwoPanel, provisionEconometricsTwoStaggered, provisionEconometricsTwoSynthetic, provisionEconometricsTwoTimeSeries } from "./provision-econometrics-two";

const root = new URL("../apps/web/public/course-materials/practice/econometrics-2/", import.meta.url);

test("the rolling-origin figure, readings, and bilingual downloads match the dataset", () => {
  const rows = readFileSync(new URL(timeSeriesCsv, root), "utf8").trimEnd().split(/\r?\n/);
  assert.equal(rows.shift(), "period,month,demand_change,released_signal,scheduled_input,reactive_input,output_scheduled,output_reactive");
  assert.deepEqual(rows, timeSeriesRows.map((row) => Object.values(row).join(",")));
  assert.equal(new Set(timeSeriesRows.map(({ month }) => month)).size, 144);
  const figure = econometricsTimeSeriesFigures[timeSeriesFigureId];
  assert.deepEqual(figure.rows.map(({ cells }) => cells[1]?.[0]), ["81", "82", "83"]);
  assert.deepEqual(timeSeriesUnit.lessons.map(({ type }) => type), ["LESSON_INTRODUCTION", ...Array(6).fill("LESSON_TEXT"), "LESSON_WORKSHOP", "LESSON_EXPLORATION"]);
  for (const { content, contentVi } of timeSeriesUnit.lessons.slice(1, 7)) {
    assert.ok(Object.values(timeSeriesReadings).some((url) => content.includes(url) && contentVi.includes(url)));
  }
  const target = timeSeriesUnit.lessons.find(({ key }) => `${timeSeriesKey}-${key}` === figure.target.id);
  assert.ok(target?.content.includes(timeSeriesFigureId) && target.contentVi.includes(timeSeriesFigureId));
  const lab = timeSeriesUnit.lessons[7]!;
  for (const [locale, body] of [["en", lab.content], ["vi", lab.contentVi]] as const) {
    const [prompt, answer] = body.split("::reading-answer");
    assert.ok(prompt?.includes(timeSeriesCsv) && prompt.includes(`time-series-starter-${locale}.r`));
    assert.ok(!prompt.includes("solution-") && answer?.includes(`time-series-solution-${locale}.r`));
  }
});

test("R changes no previously issued forecast when future outcomes change and verifies HAC contrasts", () => {
  const installed = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript = process.env.ECONOMETRICS_TWO_RSCRIPT ?? (existsSync(installed) ? installed : "Rscript");
  const program = `run <- function(code) {
  env <- new.env()
  invisible(capture.output(eval(parse(text = code), envir = env)))
  env
}
before <- c('signal_lag <- data$released_signal', 'inputs$period <= i', 'sum(contrast^2 * diag(v))')
after <- c('signal_lag <- lag_by(data$released_signal)', 'inputs$period < i', 'drop(crossprod(contrast, v %*% contrast))')
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("time-series-starter-", lang, ".r"), encoding = "UTF-8")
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
  answer <- run(readLines(paste0("time-series-solution-", lang, ".r"), encoding = "UTF-8"))
  for (key in c("fc", "early", "late", "point_estimates", "uncertainty")) stopifnot(identical(learner[[key]], answer[[key]]))
  original <- answer$data
  changed <- original
  changed$demand_change[90:144] <- changed$demand_change[90:144] + 40
  changed$released_signal[90:144] <- changed$released_signal[90:144] - 15
  revised <- answer$rolling(answer$forecast_inputs(changed), 81)
  scored <- c("last", "ar", "adl")
  stopifnot(identical(revised[1:10, scored], answer$fc[1:10, scored]),
            !identical(revised[11:64, scored], answer$fc[11:64, scored]))
  stopifnot(inherits(try(answer$forecast_inputs(original[-40, ]), silent = TRUE), "try-error"),
            inherits(try(answer$forecast_inputs(original[144:1, ]), silent = TRUE), "try-error"))
  x <- model.matrix(answer$scheduled)
  score <- x * residuals(answer$scheduled)
  bread <- solve(crossprod(x))
  stopifnot(answer$near(answer$hac(answer$scheduled, 0), bread %*% crossprod(score) %*% bread))
  stopifnot(answer$near(round(answer$early["RMSE", ], 3), c(1.438,1.324,0.593)),
            answer$near(round(answer$late["RMSE", ], 3), c(0.985,1.184,1.756)),
            answer$near(round(answer$point_estimates[, "cumulative"], 3), c(2.028,2.469)),
            answer$near(round(answer$uncertainty["HAC", ], 3), c(0.080,0.161)))
  cat(lang, "applied time series R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], { input: program, cwd: fileURLToPath(root), encoding: "utf8", timeout: 35000 });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const locale of ["en", "vi"]) assert.ok(result.stdout.includes(`${locale} applied time series R rehearsal passed`));
});

test("ten rotating bilingual forms test release timing, code and inference without numeric short answers", () => {
  const { blueprint, questions, seconds } = timeSeriesReview();
  assert.equal(seconds, 1920);
  assert.ok(questions.some(({ prompt, promptVi }) => prompt.includes("lm(y ~ y_lag + released_signal") && promptVi?.includes("lm(y ~ y_lag + released_signal")));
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
test("time series appends to the private draft without overwriting earlier work", { skip: !url }, async () => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  const rollback = new Error("rollback applied time series rehearsal");
  const courseId = "econometrics-2";
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const owner = await tx.user.create({ data: { email: "econometrics-two-time-series@example.test", passwordHash: "fixture" } });
      assert.ok(await provisionEconometricsTwoDraft(tx, owner.id));
      for (const append of [provisionEconometricsTwoGraphs, provisionEconometricsTwoOverlap, provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoInstruments, provisionEconometricsTwoPanel, provisionEconometricsTwoDid, provisionEconometricsTwoStaggered]) assert.ok(await append(tx));
      assert.equal(await provisionEconometricsTwoTimeSeries(tx), false);
      assert.ok(await provisionEconometricsTwoSynthetic(tx));
      const lesson = await tx.session.update({ where: { id: `${syntheticKey}-introduction` }, data: { contentVi: "Nội dung do giảng viên hiệu chỉnh." } });
      const enrollment = await tx.enrollment.create({ data: { courseId, userId: owner.id, progressPercentage: 81 } });
      const completion = await tx.sessionCompletion.create({ data: { courseId, userId: owner.id, sessionId: lesson.id } });
      const earlierModules = await tx.module.findMany({ where: { courseId }, orderBy: { order: "asc" }, select: { id: true } });
      await tx.course.update({ where: { id: courseId }, data: { isPublished: true } });
      assert.equal(await provisionEconometricsTwoTimeSeries(tx), false);
      await tx.course.update({ where: { id: courseId }, data: { isPublished: false } });
      assert.ok(await provisionEconometricsTwoTimeSeries(tx));
      assert.equal(await provisionEconometricsTwoTimeSeries(tx), false);
      const course = await tx.course.findUniqueOrThrow({ where: { id: courseId }, include: { modules: { orderBy: { order: "asc" }, include: { sessions: { orderBy: { order: "asc" } } } } } });
      assert.equal(course.isPublished, false);
      assert.deepEqual(course.modules.map(({ id }) => id), [...earlierModules.map(({ id }) => id), timeSeriesKey]);
      assert.deepEqual(course.modules[9]?.sessions.map(({ id }) => id), [...timeSeriesUnit.lessons.map(({ key }) => `${timeSeriesKey}-${key}`), `${timeSeriesKey}-review`]);
      assert.deepEqual(await tx.session.findUnique({ where: { id: lesson.id } }), lesson);
      assert.deepEqual(await tx.enrollment.findUnique({ where: { id: enrollment.id } }), enrollment);
      assert.deepEqual(await tx.sessionCompletion.findUnique({ where: { id: completion.id } }), completion);
      throw rollback;
    }, { timeout: 30000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
