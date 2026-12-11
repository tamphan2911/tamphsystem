import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { discontinuityKey } from "../packages/db/prisma/learning-content/econometrics-2/discontinuity-data";
import { graphsKey } from "../packages/db/prisma/learning-content/econometrics-2/graphs-data";
import { instrumentCsv, instrumentFigureId, instrumentRows, instrumentsChapter, instrumentsKey } from "../packages/db/prisma/learning-content/econometrics-2/instruments-data";
import { instrumentsFigures } from "../packages/db/prisma/learning-content/econometrics-2/instruments-figures";
import { instrumentsReview } from "../packages/db/prisma/learning-content/econometrics-2/instruments-review";
import { instrumentsUnit } from "../packages/db/prisma/learning-content/econometrics-2/instruments-unit";
import { overlapKey } from "../packages/db/prisma/learning-content/econometrics-2/overlap-data";
import { randomizationKey } from "../packages/db/prisma/learning-content/econometrics-2/randomization-data";
import { provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoDraft, provisionEconometricsTwoGraphs, provisionEconometricsTwoInstruments, provisionEconometricsTwoOverlap } from "./provision-econometrics-two";

const root = new URL("../apps/web/public/course-materials/practice/econometrics-2/", import.meta.url);

test("the data, local figure, and language-specific lesson files agree", () => {
  const rows = readFileSync(new URL(instrumentCsv, root), "utf8").trimEnd().split(/\r?\n/);
  assert.equal(rows.shift(), "firm_id,design,score,offer,trained,orders");
  assert.deepEqual(rows, instrumentRows.map((row) => Object.values(row).join(",")));
  assert.equal(new Set(instrumentRows.map(({ firm_id }) => firm_id)).size, 480);
  const figure = instrumentsFigures[instrumentFigureId];
  assert.deepEqual(figure.panels.map((panel) => panel.plot.frames[0]?.lines?.slice(0, 2).map(({ points }, i) => points.at(i === 0 ? -1 : 0))), [[[0, 0.25], [0, 0.75]], [[0, 21.5], [0, 24.5]]]);
  for (const panel of figure.panels) {
    const frame = panel.plot.frames[0]!;
    for (const { at: [x, y], tone } of frame.points!) {
      const [[x0, y0], [x1, y1]] = frame.lines![tone]!.points as readonly [readonly [number, number], readonly [number, number]];
      assert.ok(Math.abs(y - (y0 + (y1 - y0) * (x - x0) / (x1 - x0))) < 1e-10);
    }
  }
  const types = instrumentsUnit.lessons.map(({ type }) => type);
  assert.deepEqual(types, ["LESSON_INTRODUCTION", ...Array(6).fill("LESSON_TEXT"), "LESSON_WORKSHOP", "LESSON_EXPLORATION"]);
  for (const { content, contentVi } of instrumentsUnit.lessons.slice(1, 7)) {
    assert.ok(content.includes(instrumentsChapter) && contentVi.includes(instrumentsChapter));
  }
  const target = instrumentsUnit.lessons.find(({ key }) => `${instrumentsKey}-${key}` === figure.target.id);
  assert.ok(target?.content.includes(instrumentFigureId) && target.contentVi.includes(instrumentFigureId));
  const lab = instrumentsUnit.lessons[7]!;
  for (const [locale, body] of [["en", lab.content], ["vi", lab.contentVi]] as const) {
    const [prompt, answer] = body.split("::reading-answer");
    assert.ok(prompt?.includes(instrumentCsv) && prompt.includes(`instruments-starter-${locale}.r`));
    assert.ok(!prompt.includes("solution-") && answer?.includes(`instruments-solution-${locale}.r`));
  }
});

test("both R solutions run and each incorrect starter line fails independently", () => {
  const installed = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript = process.env.ECONOMETRICS_TWO_RSCRIPT ?? (existsSync(installed) ? installed : "Rscript");
  const program = `run <- function(code) {
  env <- new.env()
  invisible(capture.output(eval(parse(text = code), envir = env)))
  env
}
before <- c("  reduced_form", "second <- lm(orders ~ trained", "unname(tapply(data$orders, data$offer, mean))")
after <- c("  reduced_form / first_stage", "second <- lm(orders ~ predicted", "unname(predict(lm(orders ~ offer * x, local), at_cutoff))")
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("instruments-starter-", lang, ".r"), encoding = "UTF-8")
  fixed <- raw
  for (i in seq_along(before)) {
    idx <- which(startsWith(raw, before[i]) | grepl(before[i], raw, fixed = TRUE))
    if (i == 1) idx <- which(raw == before[i])
    stopifnot(length(idx) == 1L)
    fixed[idx] <- sub(before[i], after[i], fixed[idx], fixed = TRUE)
  }
  for (i in seq_along(before)) {
    wrong <- sub(after[i], before[i], fixed, fixed = TRUE)
    stopifnot(inherits(try(run(wrong), silent = TRUE), "try-error"))
  }
  student <- run(fixed)
  answer <- run(readLines(paste0("instruments-solution-", lang, ".r"), encoding = "UTF-8"))
  for (key in c("s", "w", "r2", "r4", "ar_grid", "direct_ratios")) stopifnot(identical(student[[key]], answer[[key]]))
  reversed <- answer$lottery(transform(answer$strong, offer = 1 - offer))
  stopifnot(answer$near(reversed[1:4], c(-0.5,-3,6,6)))
  adjusted <- answer$fuzzy_rd(transform(answer$fuzzy, orders = orders - 4*offer), 2)
  stopifnot(answer$near(adjusted["cutoff_Wald"], -2))
  stopifnot(inherits(try(answer$fuzzy_rd(answer$fuzzy, 0.5), silent = TRUE), "try-error"))
  stopifnot(inherits(try(answer$fuzzy_rd(transform(answer$fuzzy, trained = 1L), 2), silent = TRUE), "try-error"))
  cat(lang, "instrumental variables R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], { input: program, cwd: fileURLToPath(root), encoding: "utf8", timeout: 35000 });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const locale of ["en", "vi"]) assert.ok(result.stdout.includes(`${locale} instrumental variables R rehearsal passed`));
});

test("ten rotating bilingual assessments cover design and R code without numeric short answers", () => {
  const { blueprint, questions, seconds } = instrumentsReview();
  assert.equal(seconds, 1920);
  assert.ok(questions.some(({ prompt, promptVi }) => prompt.includes("lm(trained ~ offer + size") && promptVi?.includes("lm(trained ~ offer + size")));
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
test("instrument lessons append once after RD and do not replace edits or learner records", { skip: !url }, async () => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  const rollback = new Error("rollback IV rehearsal");
  const courseId = "econometrics-2";
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const owner = await tx.user.create({ data: { email: "econometrics-two-iv@example.test", passwordHash: "fixture" } });
      assert.ok(await provisionEconometricsTwoDraft(tx, owner.id));
      assert.ok(await provisionEconometricsTwoGraphs(tx));
      assert.ok(await provisionEconometricsTwoOverlap(tx));
      assert.equal(await provisionEconometricsTwoInstruments(tx), false);
      assert.ok(await provisionEconometricsTwoDiscontinuity(tx));
      const lesson = await tx.session.update({ where: { id: `${discontinuityKey}-introduction` }, data: { contentVi: "Nội dung giảng viên đã hiệu chỉnh." } });
      const enrollment = await tx.enrollment.create({ data: { courseId, userId: owner.id, progressPercentage: 43 } });
      const completion = await tx.sessionCompletion.create({ data: { courseId, userId: owner.id, sessionId: lesson.id } });
      await tx.course.update({ where: { id: courseId }, data: { isPublished: true } });
      assert.equal(await provisionEconometricsTwoInstruments(tx), false);
      await tx.course.update({ where: { id: courseId }, data: { isPublished: false } });
      assert.ok(await provisionEconometricsTwoInstruments(tx));
      assert.equal(await provisionEconometricsTwoInstruments(tx), false);
      const course = await tx.course.findUniqueOrThrow({ where: { id: courseId }, include: { modules: { orderBy: { order: "asc" }, include: { sessions: { orderBy: { order: "asc" } } } } } });
      assert.equal(course.isPublished, false);
      assert.deepEqual(course.modules.map(({ id }) => id), [randomizationKey, graphsKey, overlapKey, discontinuityKey, instrumentsKey]);
      assert.deepEqual(course.modules[4]?.sessions.map(({ id }) => id), [...instrumentsUnit.lessons.map(({ key }) => `${instrumentsKey}-${key}`), `${instrumentsKey}-review`]);
      assert.deepEqual(await tx.session.findUnique({ where: { id: lesson.id } }), lesson);
      assert.deepEqual(await tx.enrollment.findUnique({ where: { id: enrollment.id } }), enrollment);
      assert.deepEqual(await tx.sessionCompletion.findUnique({ where: { id: completion.id } }), completion);
      throw rollback;
    }, { timeout: 30000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
