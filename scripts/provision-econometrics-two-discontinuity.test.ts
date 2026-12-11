import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { discontinuityChapter, discontinuityFigureId, discontinuityKey, grantCsv, grantRows } from "../packages/db/prisma/learning-content/econometrics-2/discontinuity-data";
import { discontinuityFigures } from "../packages/db/prisma/learning-content/econometrics-2/discontinuity-figures";
import { discontinuityReview } from "../packages/db/prisma/learning-content/econometrics-2/discontinuity-review";
import { discontinuityUnit } from "../packages/db/prisma/learning-content/econometrics-2/discontinuity-unit";
import { graphsKey } from "../packages/db/prisma/learning-content/econometrics-2/graphs-data";
import { overlapKey } from "../packages/db/prisma/learning-content/econometrics-2/overlap-data";
import { randomizationKey } from "../packages/db/prisma/learning-content/econometrics-2/randomization-data";
import { provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoDraft, provisionEconometricsTwoGraphs, provisionEconometricsTwoOverlap } from "./provision-econometrics-two";

const root = new URL("../apps/web/public/course-materials/practice/econometrics-2/", import.meta.url);

test("the theory precedes application; figure and bilingual files match the dataset", () => {
  const rows = readFileSync(new URL(grantCsv, root), "utf8").trimEnd().split(/\r?\n/);
  assert.equal(rows.shift(), "firm_id,score,grant,prior_orders,orders");
  assert.deepEqual(rows, grantRows.map((row) => Object.values(row).join(",")));
  assert.equal(new Set(grantRows.map(({ firm_id }) => firm_id)).size, 160);
  const figure = discontinuityFigures[discontinuityFigureId];
  assert.deepEqual(figure.panels[1]?.plot.frames[0]?.lines?.slice(0, 2).map(({ points }, i) => points.at(i === 0 ? -1 : 0)), [[0, 25], [0, 28]]);
  const [intro, ...lessons] = discontinuityUnit.lessons;
  assert.equal(intro?.type, "LESSON_INTRODUCTION");
  assert.deepEqual(lessons.map(({ type }) => type), [...Array(5).fill("LESSON_TEXT"), "LESSON_WORKSHOP", "LESSON_EXPLORATION"]);
  for (const lesson of lessons.slice(0, 5)) {
    assert.ok(lesson.content.includes(discontinuityChapter) && lesson.contentVi.includes(discontinuityChapter));
  }
  const target = lessons.find(({ key }) => `${discontinuityKey}-${key}` === figure.target.id);
  assert.ok(target?.content.includes(discontinuityFigureId) && target.contentVi.includes(discontinuityFigureId));
  const lab = lessons[5]!;
  for (const [locale, body] of [["en", lab.content], ["vi", lab.contentVi]] as const) {
    const [prompt, answer] = body.split("::reading-answer");
    assert.ok(prompt?.includes(grantCsv) && prompt.includes(`discontinuity-starter-${locale}.r`));
    assert.ok(!prompt.includes("solution-") && answer?.includes(`discontinuity-solution-${locale}.r`));
  }
});

test("both R solutions run, each starter fix is necessary, and PNG and failure checks work", () => {
  const installed = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript = process.env.ECONOMETRICS_TWO_RSCRIPT ?? (existsSync(installed) ? installed : "Rscript");
  const work = mkdtempSync(join(tmpdir(), "grant-r-"));
  try {
    for (const file of [grantCsv, ...["en", "vi"].flatMap((locale) => ["starter", "solution"].map((kind) => `discontinuity-${kind}-${locale}.r`))]) {
      copyFileSync(new URL(file, root), join(work, file));
    }
    const program = `run <- function(code) {
  env <- new.env()
  invisible(capture.output(eval(parse(text = code), envir = env)))
  env
}
before <- c("firms$x <- firms$score", "else y ~ grant + x", "jump <- right_left[2]")
after <- c("firms$x <- firms$score - cutoff", "else y ~ grant * x", "jump <- diff(right_left)")
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("discontinuity-starter-", lang, ".r"), encoding = "UTF-8")
  fixed <- raw
  for (i in seq_along(before)) {
    stopifnot(sum(grepl(before[i], raw, fixed = TRUE)) == 1L)
    fixed <- sub(before[i], after[i], fixed, fixed = TRUE)
  }
  for (i in seq_along(before)) {
    wrong <- sub(after[i], before[i], fixed, fixed = TRUE)
    stopifnot(inherits(try(run(wrong), silent = TRUE), "try-error"))
  }
  student <- run(fixed)
  answer <- run(readLines(paste0("discontinuity-solution-", lang, ".r"), encoding = "UTF-8"))
  for (key in c("estimates", "raw_gap", "counts", "diagnostics")) stopifnot(identical(student[[key]], answer[[key]]))
  stopifnot(answer$near(answer$fit_rd(answer$firms, 1.5, quadratic = TRUE)$jump, 3))
  stopifnot(inherits(try(answer$fit_rd(answer$firms, 1, quadratic = TRUE), silent = TRUE), "try-error"))
  stopifnot(answer$near(answer$fit_rd(transform(answer$firms, orders = -orders), 3)$jump, -211/75))
  stopifnot(answer$near(answer$fit_rd(answer$firms[160:1,], 3)$jump, 211/75))
  cat(lang, "regression discontinuity R rehearsal passed\\n")
}`;
    const result = spawnSync(rscript, ["--vanilla", "-"], { input: program, cwd: work, encoding: "utf8", timeout: 35000 });
    assert.equal(result.status, 0, String(result.error ?? result.stderr));
    for (const locale of ["en", "vi"]) {
      assert.ok(result.stdout.includes(`${locale} regression discontinuity R rehearsal passed`));
      const image = readFileSync(join(work, `grant-local-fit-${locale}.png`));
      assert.equal(image.subarray(1, 4).toString(), "PNG");
      assert.ok(image.length > 2500);
    }
  } finally {
    rmSync(work, { recursive: true });
  }
});

test("the review builds ten nonoverlapping bilingual forms and tests R interpretation", () => {
  const { blueprint, questions, seconds } = discontinuityReview();
  assert.equal(seconds, 1920);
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
  assert.ok(questions.some(({ prompt, promptVi }) => prompt.includes("lm(orders ~ grant + score") && promptVi?.includes("lm(orders ~ grant + score")));
});

const url = process.env.ECONOMETRICS_TWO_TEST_DATABASE_URL;
test("the draft appends once, after overlap, without changing existing learner and lesson records", { skip: !url }, async () => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  const rollback = new Error("rollback regression discontinuity rehearsal");
  const courseId = "econometrics-2";
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const owner = await tx.user.create({ data: { email: "econometrics-two-rd@example.test", passwordHash: "fixture" } });
      assert.ok(await provisionEconometricsTwoDraft(tx, owner.id));
      assert.ok(await provisionEconometricsTwoGraphs(tx));
      assert.equal(await provisionEconometricsTwoDiscontinuity(tx), false);
      assert.ok(await provisionEconometricsTwoOverlap(tx));
      const lesson = await tx.session.update({ where: { id: `${overlapKey}-introduction` }, data: { contentVi: "Bản riêng của giảng viên." } });
      const enrollment = await tx.enrollment.create({ data: { courseId, userId: owner.id, progressPercentage: 31 } });
      const completion = await tx.sessionCompletion.create({ data: { courseId, userId: owner.id, sessionId: lesson.id } });
      await tx.course.update({ where: { id: courseId }, data: { isPublished: true } });
      assert.equal(await provisionEconometricsTwoDiscontinuity(tx), false);
      await tx.course.update({ where: { id: courseId }, data: { isPublished: false } });
      assert.ok(await provisionEconometricsTwoDiscontinuity(tx));
      assert.equal(await provisionEconometricsTwoDiscontinuity(tx), false);
      const course = await tx.course.findUniqueOrThrow({ where: { id: courseId }, include: { modules: { orderBy: { order: "asc" }, include: { sessions: { orderBy: { order: "asc" } } } } } });
      assert.equal(course.isPublished, false);
      assert.deepEqual(course.modules.map(({ id }) => id), [randomizationKey, graphsKey, overlapKey, discontinuityKey]);
      assert.deepEqual(course.modules[3]?.sessions.map(({ id }) => id), [...discontinuityUnit.lessons.map(({ key }) => `${discontinuityKey}-${key}`), `${discontinuityKey}-review`]);
      assert.deepEqual(await tx.session.findUnique({ where: { id: lesson.id } }), lesson);
      assert.deepEqual(await tx.enrollment.findUnique({ where: { id: enrollment.id } }), enrollment);
      assert.deepEqual(await tx.sessionCompletion.findUnique({ where: { id: completion.id } }), completion);
      throw rollback;
    }, { timeout: 30000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
