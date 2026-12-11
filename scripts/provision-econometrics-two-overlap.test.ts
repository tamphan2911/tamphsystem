import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { graphsKey } from "../packages/db/prisma/learning-content/econometrics-2/graphs-data";
import {
  overlapFigureId,
  overlapKey,
  overlapRows,
} from "../packages/db/prisma/learning-content/econometrics-2/overlap-data";
import { overlapFigures } from "../packages/db/prisma/learning-content/econometrics-2/overlap-figures";
import { overlapReview } from "../packages/db/prisma/learning-content/econometrics-2/overlap-review";
import { overlapUnit } from "../packages/db/prisma/learning-content/econometrics-2/overlap-unit";
import { randomizationKey } from "../packages/db/prisma/learning-content/econometrics-2/randomization-data";
import {
  provisionEconometricsTwoDraft,
  provisionEconometricsTwoGraphs,
  provisionEconometricsTwoOverlap,
} from "./provision-econometrics-two";

const root = new URL(
  "../apps/web/public/course-materials/practice/econometrics-2/",
  import.meta.url,
);

test("the comparison table agrees with the original data and supported placement", () => {
  const rows = readFileSync(new URL("shop-promotion-overlap.csv", root), "utf8")
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(rows.shift(), "shop_id,demand,offer,orders");
  assert.deepEqual(
    rows,
    overlapRows.map((row) => Object.values(row).join(",")),
  );
  assert.equal(new Set(overlapRows.map(({ shop_id }) => shop_id)).size, 32);
  const table = overlapFigures[overlapFigureId];
  assert.deepEqual(
    table.rows.map(({ cells }) => cells.slice(0, 2).map(([en]) => Number(en))),
    [
      [12, 4],
      [2, 14],
      [12, 4],
      [0, 14],
    ],
  );
  const theory = overlapUnit.lessons.find(
    ({ key }) => `${overlapKey}-${key}` === table.target.id,
  );
  assert.ok(
    theory?.content.includes(overlapFigureId) &&
      theory.contentVi.includes(overlapFigureId),
  );
  assert.equal(
    overlapUnit.lessons.filter(({ type }) => type === "LESSON_TEXT").length,
    5,
  );
  const lab = overlapUnit.lessons[6]!;
  assert.equal(lab.type, "LESSON_WORKSHOP");
  assert.equal(overlapUnit.lessons[7]?.type, "LESSON_EXPLORATION");
  for (const [locale, body] of [
    ["en", lab.content],
    ["vi", lab.contentVi],
  ] as const) {
    const [prompt, answer] = body.split("::reading-answer");
    assert.ok(
      prompt?.includes(`overlap-starter-${locale}.r`) &&
        prompt.includes("shop-promotion-overlap.csv"),
    );
    assert.ok(
      !prompt.includes("solution-") &&
        answer?.includes(`overlap-solution-${locale}.r`),
    );
  }
});

test("bilingual scripts reproduce ATE and ATT, reject each starter mistake, and handle asymmetric support", () => {
  const installed = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript =
    process.env.ECONOMETRICS_TWO_RSCRIPT ??
    (existsSync(installed) ? installed : "Rscript");
  const program = `run <- function(code) {
  env <- new.env()
  invisible(capture.output(eval(parse(text = code), envir = env)))
  env
}
before <- c("mean(differences)", "w <- rep(1, nrow(data))", "outcome <- lm(orders ~ offer + demand,")
after <- c("sum(shares * differences)", 'w <- if (target == "ATE") ifelse(treated, 1/e, 1/(1-e)) else ifelse(treated, 1, e/(1-e))',
           "outcome <- lm(orders ~ offer * demand,")
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("overlap-starter-", lang, ".r"), encoding = "UTF-8")
  corrected <- raw
  for (i in seq_along(before)) {
    stopifnot(sum(grepl(before[i], raw, fixed = TRUE)) == 1L)
    corrected <- sub(before[i], after[i], corrected, fixed = TRUE)
  }
  for (i in seq_along(before)) {
    candidate <- sub(after[i], before[i], corrected, fixed = TRUE)
    stopifnot(inherits(try(run(candidate), silent = TRUE), "try-error"))
  }
  solution <- run(readLines(paste0("overlap-solution-", lang, ".r"), encoding = "UTF-8"))
  student <- run(corrected)
  for (key in c("ate_s", "att_s", "ate_w", "att_w", "additive")) stopifnot(identical(solution[[key]], student[[key]]))
  control_only <- subset(solution$shops, !(demand == "high" & offer == 1))
  for (estimator in list(solution$stratify, function(d,t) solution$weighted(d,t)$effect, solution$standardize)) {
    stopifnot(inherits(try(estimator(control_only, "ATE"), silent=TRUE), "try-error"))
    stopifnot(solution$near(estimator(control_only, "ATT"), 2))
  }
  stopifnot(solution$near(solution$exact_att(control_only), 2))
  rebalanced <- solution$shops[rev(seq_len(nrow(solution$shops))), ]
  stopifnot(solution$near(solution$weighted(rebalanced, "ATE")$effect, 5))
  stopifnot(solution$near(solution$standardize(rebalanced, "ATT"), 20/3))
  cat(lang, "overlap R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], {
    input: program,
    cwd: fileURLToPath(root),
    encoding: "utf8",
    timeout: 35000,
  });
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  assert.match(result.stdout, /en overlap R rehearsal passed/);
  assert.match(result.stdout, /vi overlap R rehearsal passed/);
});

test("overlap review has ten rotating bilingual forms without numeric short answers", () => {
  const { blueprint, questions, seconds } = overlapReview();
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
  "overlap appends only to the expected private draft, preserving earlier work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback overlap rehearsal");
    const courseId = "econometrics-2";
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const owner = await tx.user.create({
              data: {
                email: "econometrics-two-overlap@example.test",
                passwordHash: "fixture",
              },
            });
            assert.ok(await provisionEconometricsTwoDraft(tx, owner.id));
            assert.equal(await provisionEconometricsTwoOverlap(tx), false);
            assert.ok(await provisionEconometricsTwoGraphs(tx));
            const lesson = await tx.session.update({
              where: { id: `${graphsKey}-introduction` },
              data: { contentVi: "Phần giảng viên đã sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: owner.id, progressPercentage: 31 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId, userId: owner.id, sessionId: lesson.id },
            });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionEconometricsTwoOverlap(tx), false);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.ok(await provisionEconometricsTwoOverlap(tx));
            assert.equal(await provisionEconometricsTwoOverlap(tx), false);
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
              [randomizationKey, graphsKey, overlapKey],
            );
            assert.deepEqual(
              actual.modules[2]?.sessions.map(({ id }) => id),
              [
                ...overlapUnit.lessons.map(({ key }) => `${overlapKey}-${key}`),
                `${overlapKey}-review`,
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
