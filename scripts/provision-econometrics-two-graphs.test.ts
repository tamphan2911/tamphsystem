import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  designFactors,
  graphsKey,
  pathFigureId,
} from "../packages/db/prisma/learning-content/econometrics-2/graphs-data";
import { graphFigures } from "../packages/db/prisma/learning-content/econometrics-2/graphs-figures";
import { graphsReview } from "../packages/db/prisma/learning-content/econometrics-2/graphs-review";
import { graphsUnit } from "../packages/db/prisma/learning-content/econometrics-2/graphs-unit";
import { randomizationKey } from "../packages/db/prisma/learning-content/econometrics-2/randomization-data";
import {
  provisionEconometricsTwoDraft,
  provisionEconometricsTwoGraphs,
} from "./provision-econometrics-two";

const root = new URL(
  "../apps/web/public/course-materials/practice/econometrics-2/",
  import.meta.url,
);

test("graphs and bindings match the designed variables and the lab follows theory", () => {
  const rows = readFileSync(new URL("shop-graph-design.csv", root), "utf8")
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(rows.shift(), Object.keys(designFactors).join(","));
  assert.equal(new Set(rows).size, 64);
  assert.equal(rows.length, 64);
  const figure = graphFigures[pathFigureId];
  assert.deepEqual(
    figure.panels.map(({ edges }) => edges),
    [
      [
        ["X", "D"],
        ["X", "Y"],
        ["D", "Y"],
      ],
      [
        ["D", "M"],
        ["M", "Y"],
        ["D", "Y"],
      ],
      [
        ["D", "C"],
        ["U", "C"],
        ["U", "Y"],
        ["D", "Y"],
      ],
    ],
  );
  const illustrated = graphsUnit.lessons.find(
    ({ key }) => `${graphsKey}-${key}` === figure.target.id,
  );
  assert.ok(
    illustrated?.content.includes(pathFigureId) &&
      illustrated.contentVi.includes(pathFigureId),
  );
  assert.deepEqual(
    graphsUnit.lessons.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
    ],
  );
  const lab = graphsUnit.lessons[5]!;
  for (const [locale, body] of [
    ["en", lab.content],
    ["vi", lab.contentVi],
  ] as const) {
    const [prompt, solution] = body.split("::reading-answer");
    assert.ok(
      prompt?.includes("shop-graph-design.csv") &&
        prompt.includes(`causal-graphs-starter-${locale}.r`),
    );
    assert.ok(
      !prompt.includes("solution-") &&
        solution?.includes(`causal-graphs-solution-${locale}.r`),
    );
  }
});

test("both R versions reject each wrong adjustment and reproduce the sensitivity check", () => {
  const deployedR = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript =
    process.env.ECONOMETRICS_TWO_RSCRIPT ??
    (existsSync(deployedR) ? deployedR : "Rscript");
  const program = `run <- function(code) {
  env <- new.env()
  out <- capture.output(eval(parse(text = code), envir = env))
  env
}
before <- c("conf_adjusted <- effect(lm(Y ~ D,", "med_direct <- effect(lm(Y ~ D,", "collider_adjusted <- effect(lm(Y ~ D,")
after <- c("conf_adjusted <- effect(lm(Y ~ D + X,", "med_direct <- effect(lm(Y ~ D + M,", "collider_adjusted <- effect(lm(Y ~ D + C,")
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("causal-graphs-starter-", lang, ".r"), encoding = "UTF-8", warn = FALSE)
  correct <- raw
  for (i in seq_along(before)) {
    stopifnot(sum(grepl(before[i], raw, fixed = TRUE)) == 1L)
    correct <- sub(before[i], after[i], correct, fixed = TRUE)
  }
  for (i in seq_along(before)) {
    one_bad <- sub(after[i], before[i], correct, fixed = TRUE)
    stopifnot(inherits(try(run(one_bad), silent = TRUE), "try-error"))
  }
  actual <- run(readLines(paste0("causal-graphs-solution-", lang, ".r"), encoding = "UTF-8", warn = FALSE))
  solved <- run(correct)
  for (value in c("conf_raw","conf_adjusted","med_total","med_direct","collider_raw","collider_adjusted","trial_adjusted")) {
    stopifnot(identical(actual[[value]], solved[[value]]))
  }
  louder <- actual$make_collider(3)
  stopifnot(identical(louder$Y, actual$collider$Y),
            actual$near(actual$effect(lm(Y ~ D + C, data = louder)), 1.4))
  stopifnot(inherits(try(actual$make_collider(0), silent = TRUE), "try-error"))
  cat(lang, "graph R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], {
    input: program,
    cwd: fileURLToPath(root),
    encoding: "utf8",
    timeout: 35000,
  });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  assert.match(result.stdout, /en graph R rehearsal passed/);
  assert.match(result.stdout, /vi graph R rehearsal passed/);
});

test("graphs review rotates ten bilingual forms without numeric short answers", () => {
  const { blueprint, questions, seconds } = graphsReview();
  assert.equal(seconds, 1920);
  const seen = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const draw = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(draw.length, 10);
    for (const entry of draw) {
      assert.ok(
        !seen.has(entry.id) &&
          entry.vi?.prompt &&
          entry.vi.prompt !== entry.prompt,
      );
      assert.notEqual(entry.kind, "SHORT_ANSWER");
      seen.add(entry.id);
    }
  }
});

const url = process.env.ECONOMETRICS_TWO_TEST_DATABASE_URL;
test(
  "graphs append only to the expected draft and preserve completed work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback graphs rehearsal");
    const courseId = "econometrics-2";
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionEconometricsTwoGraphs(tx), false);
            const owner = await tx.user.create({
              data: {
                email: "econometrics-two-graphs@example.test",
                passwordHash: "fixture",
              },
            });
            assert.ok(await provisionEconometricsTwoDraft(tx, owner.id));
            const lesson = await tx.session.update({
              where: { id: `${randomizationKey}-introduction` },
              data: { content: "Instructor wording." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: owner.id, progressPercentage: 25 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId, userId: owner.id, sessionId: lesson.id },
            });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionEconometricsTwoGraphs(tx), false);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: randomizationKey },
              data: { order: 2 },
            });
            assert.equal(await provisionEconometricsTwoGraphs(tx), false);
            await tx.module.update({
              where: { id: randomizationKey },
              data: { order: 1 },
            });
            assert.ok(await provisionEconometricsTwoGraphs(tx));
            assert.equal(await provisionEconometricsTwoGraphs(tx), false);
            const actual = await tx.course.findUniqueOrThrow({
              where: { id: courseId },
              include: {
                modules: {
                  orderBy: { order: "asc" },
                  include: { sessions: { orderBy: { order: "asc" } } },
                },
              },
            });
            assert.equal(actual.isPublished, false);
            assert.deepEqual(
              actual.modules.map(({ id }) => id),
              [randomizationKey, graphsKey],
            );
            assert.deepEqual(
              actual.modules[1]?.sessions.map(({ id }) => id),
              [
                ...graphsUnit.lessons.map(({ key }) => `${graphsKey}-${key}`),
                `${graphsKey}-review`,
              ],
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: lesson.id } }),
              lesson,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
