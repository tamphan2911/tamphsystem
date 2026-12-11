import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { discontinuityKey } from "../packages/db/prisma/learning-content/econometrics-2/discontinuity-data";
import { graphsKey } from "../packages/db/prisma/learning-content/econometrics-2/graphs-data";
import { instrumentsKey } from "../packages/db/prisma/learning-content/econometrics-2/instruments-data";
import { overlapKey } from "../packages/db/prisma/learning-content/econometrics-2/overlap-data";
import { causalPanelKey, panelChapter, panelCsv, panelFigureId, panelRows } from "../packages/db/prisma/learning-content/econometrics-2/panel-data";
import { panelFigures } from "../packages/db/prisma/learning-content/econometrics-2/panel-figures";
import { panelReview } from "../packages/db/prisma/learning-content/econometrics-2/panel-review";
import { panelUnit } from "../packages/db/prisma/learning-content/econometrics-2/panel-unit";
import { randomizationKey } from "../packages/db/prisma/learning-content/econometrics-2/randomization-data";
import { provisionEconometricsTwoDiscontinuity, provisionEconometricsTwoDraft, provisionEconometricsTwoGraphs, provisionEconometricsTwoInstruments, provisionEconometricsTwoOverlap, provisionEconometricsTwoPanel } from "./provision-econometrics-two";

const root = new URL("../apps/web/public/course-materials/practice/econometrics-2/", import.meta.url);

test("the original data, figure, lesson order, and language-specific files agree", () => {
  const rows = readFileSync(new URL(panelCsv, root), "utf8").trimEnd().split(/\r?\n/);
  assert.equal(rows.shift(), "warehouse,period,extra_hours,demand_index,orders_base,orders_busy");
  assert.deepEqual(rows, panelRows.map((row) => Object.values(row).join(",")));
  assert.equal(new Set(panelRows.map(({ warehouse, period }) => `${warehouse}-${period}`)).size, 36);
  const figure = panelFigures[panelFigureId];
  const [pooled, adjusted] = figure.panels.map(({ plot }) => plot.frames[0]!.points!);
  assert.deepEqual(pooled!.map(({ at }) => at), panelRows.map(({ extra_hours, orders_base }) => [extra_hours, orders_base]));
  const slope = (xs: readonly { at: readonly [number, number] }[]) => {
    const x0 = xs.reduce((s, { at }) => s + at[0], 0) / xs.length;
    const y0 = xs.reduce((s, { at }) => s + at[1], 0) / xs.length;
    return xs.reduce((s, { at: [x, y] }) => s + (x - x0) * (y - y0), 0) /
      xs.reduce((s, { at: [x] }) => s + (x - x0) ** 2, 0);
  };
  assert.ok(Math.abs(slope(pooled!) - 119 / 27) < 1e-9);
  assert.ok(Math.abs(slope(adjusted!) - 2) < 1e-9);
  assert.deepEqual(panelUnit.lessons.map(({ type }) => type), ["LESSON_INTRODUCTION", ...Array(5).fill("LESSON_TEXT"), "LESSON_WORKSHOP", "LESSON_EXPLORATION"]);
  for (const { content, contentVi } of panelUnit.lessons.slice(1, 6)) {
    assert.ok(content.includes(panelChapter) && contentVi.includes(panelChapter));
  }
  const target = panelUnit.lessons.find(({ key }) => `${causalPanelKey}-${key}` === figure.target.id);
  assert.ok(target?.content.includes(panelFigureId) && target.contentVi.includes(panelFigureId));
  const lab = panelUnit.lessons[6]!;
  for (const [locale, body] of [["en", lab.content], ["vi", lab.contentVi]] as const) {
    const [prompt, answer] = body.split("::reading-answer");
    assert.ok(prompt?.includes(panelCsv) && prompt.includes(`panel-starter-${locale}.r`));
    assert.ok(!prompt.includes("solution-") && answer?.includes(`panel-solution-${locale}.r`));
  }
});

test("both R scripts verify transformed slopes, each repair, and invalid panel comparisons", () => {
  const installed = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript = process.env.ECONOMETRICS_TWO_RSCRIPT ?? (existsSync(installed) ? installed : "Rscript");
  const program = `run <- function(code) {
  env <- new.env()
  invisible(capture.output(eval(parse(text = code), envir = env)))
  env
}
before <- c("two_way <- lm(orders_base ~ extra_hours + factor(warehouse) + period, data)",
            "  within_one(values, data$warehouse)",
            "adjusted <- lm(orders_busy ~ extra_hours + factor(warehouse) + factor(period), data)")
after <- c("two_way <- lm(orders_base ~ extra_hours + factor(warehouse) + factor(period), data)",
           "  values - ave(values, data$warehouse) - ave(values, data$period) + mean(values)",
           "adjusted <- lm(orders_busy ~ extra_hours + factor(warehouse) + factor(period) + demand_index, data)")
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("panel-starter-", lang, ".r"), encoding = "UTF-8")
  fixed <- raw
  for (i in seq_along(before)) {
    stopifnot(sum(raw == before[i]) == 1L)
    fixed[raw == before[i]] <- after[i]
  }
  for (i in seq_along(before)) {
    wrong <- fixed
    wrong[wrong == after[i]] <- before[i]
    stopifnot(inherits(try(run(wrong), silent = TRUE), "try-error"))
  }
  student <- run(fixed)
  answer <- run(readLines(paste0("panel-solution-", lang, ".r"), encoding = "UTF-8"))
  for (key in c("slopes", "busy_slopes", "check_one", "check_two", "missing_slope", "xd", "yd")) stopifnot(identical(student[[key]], answer[[key]]))
  shuffled <- answer$data[36:1, ]
  stopifnot(answer$near(answer$slope(answer$residualized(shuffled$orders_base, shuffled), answer$residualized(shuffled$extra_hours, shuffled)), 2))
  bad <- rbind(shuffled, shuffled[1, ])
  stopifnot(inherits(try(answer$panel_shape(bad), silent = TRUE), "try-error"))
  bad <- shuffled
  bad$period[1] <- NA
  stopifnot(inherits(try(answer$panel_shape(bad), silent = TRUE), "try-error"))
  sparse <- subset(shuffled, !(warehouse == "W1" & period %in% c(1, 2)))
  stopifnot(!answer$panel_shape(sparse)$balanced,
            answer$near(answer$slope(answer$residualized(sparse$orders_base, sparse), answer$residualized(sparse$extra_hours, sparse)), 2))
  cat(lang, "fixed effects R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], { input: program, cwd: fileURLToPath(root), encoding: "utf8", timeout: 35000 });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const locale of ["en", "vi"]) assert.ok(result.stdout.includes(`${locale} fixed effects R rehearsal passed`));
});

test("ten distinct bilingual quiz forms cover assumptions and an R adjustment", () => {
  const { blueprint, questions, seconds } = panelReview();
  assert.equal(seconds, 1920);
  assert.ok(questions.some(({ prompt, promptVi }) => prompt.includes("lm(orders ~ extra_hours") && promptVi?.includes("lm(orders ~ extra_hours")));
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
test("panel unit appends once in order and preserves an earlier lesson and learner records", { skip: !url }, async () => {
  assert.equal(new URL(url!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: url });
  const rollback = new Error("rollback panel rehearsal");
  const courseId = "econometrics-2";
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const owner = await tx.user.create({ data: { email: "econometrics-two-panel@example.test", passwordHash: "fixture" } });
      assert.ok(await provisionEconometricsTwoDraft(tx, owner.id));
      assert.ok(await provisionEconometricsTwoGraphs(tx));
      assert.ok(await provisionEconometricsTwoOverlap(tx));
      assert.ok(await provisionEconometricsTwoDiscontinuity(tx));
      assert.equal(await provisionEconometricsTwoPanel(tx), false);
      assert.ok(await provisionEconometricsTwoInstruments(tx));
      const lesson = await tx.session.update({ where: { id: `${instrumentsKey}-introduction` }, data: { contentVi: "Bản đã sửa của giảng viên." } });
      const enrollment = await tx.enrollment.create({ data: { courseId, userId: owner.id, progressPercentage: 54 } });
      const completion = await tx.sessionCompletion.create({ data: { courseId, userId: owner.id, sessionId: lesson.id } });
      await tx.course.update({ where: { id: courseId }, data: { isPublished: true } });
      assert.equal(await provisionEconometricsTwoPanel(tx), false);
      await tx.course.update({ where: { id: courseId }, data: { isPublished: false } });
      assert.ok(await provisionEconometricsTwoPanel(tx));
      assert.equal(await provisionEconometricsTwoPanel(tx), false);
      const course = await tx.course.findUniqueOrThrow({ where: { id: courseId }, include: { modules: { orderBy: { order: "asc" }, include: { sessions: { orderBy: { order: "asc" } } } } } });
      assert.equal(course.isPublished, false);
      assert.deepEqual(course.modules.map(({ id }) => id), [randomizationKey, graphsKey, overlapKey, discontinuityKey, instrumentsKey, causalPanelKey]);
      assert.deepEqual(course.modules[5]?.sessions.map(({ id }) => id), [...panelUnit.lessons.map(({ key }) => `${causalPanelKey}-${key}`), `${causalPanelKey}-review`]);
      assert.deepEqual(await tx.session.findUnique({ where: { id: lesson.id } }), lesson);
      assert.deepEqual(await tx.enrollment.findUnique({ where: { id: enrollment.id } }), enrollment);
      assert.deepEqual(await tx.sessionCompletion.findUnique({ where: { id: completion.id } }), completion);
      throw rollback;
    }, { timeout: 30000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
