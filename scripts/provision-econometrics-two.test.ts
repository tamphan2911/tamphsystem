import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  counterfactualFigureId,
  randomizationKey,
  shopSchedule,
} from "../packages/db/prisma/learning-content/econometrics-2/randomization-data";
import { randomizationFigures } from "../packages/db/prisma/learning-content/econometrics-2/randomization-figures";
import { randomizationReview } from "../packages/db/prisma/learning-content/econometrics-2/randomization-review";
import { randomizationUnit } from "../packages/db/prisma/learning-content/econometrics-2/randomization-unit";
import {
  buildEconometricsTwoFoundations,
  provisionEconometricsTwoDraft,
} from "./provision-econometrics-two";

const root = new URL(
  "../apps/web/public/course-materials/practice/econometrics-2/",
  import.meta.url,
);
const read = (name: string) => readFileSync(new URL(name, root), "utf8");

test("the draft curriculum places theory before the lab and uses the matching local downloads", () => {
  assert.deepEqual(
    read("shop-promotion-design.csv").trim().split(/\r?\n/).slice(1),
    shopSchedule.map((row) => row.join(",")),
  );
  const figure = randomizationFigures[counterfactualFigureId];
  assert.equal(figure.branches.length, 2);
  const theory = randomizationUnit.lessons.find(
    ({ key }) => `${randomizationKey}-${key}` === figure.target.id,
  )!;
  assert.ok(
    theory.content.includes(counterfactualFigureId) &&
      theory.contentVi.includes(counterfactualFigureId),
  );
  const rows = randomizationUnit.lessons;
  assert.equal(rows.filter(({ type }) => type === "LESSON_TEXT").length, 5);
  assert.equal(rows[6]?.type, "LESSON_WORKSHOP");
  assert.equal(rows[7]?.type, "LESSON_EXPLORATION");
  for (const [lang, body] of [
    ["en", rows[6]!.content],
    ["vi", rows[6]!.contentVi],
  ]) {
    const [prompt, solution] = body!.split("::reading-answer");
    assert.ok(
      prompt?.includes("shop-promotion-design.csv") &&
        prompt.includes(`randomization-starter-${lang}.r`),
    );
    assert.ok(!prompt.includes("solution-"));
    assert.ok(solution?.includes(`randomization-solution-${lang}.r`));
  }
  const run = buildEconometricsTwoFoundations().sessions!.create;
  assert.ok(Array.isArray(run));
  assert.equal(run[8]?.assessmentKind, "SECTION_REVIEW");
});

test("both R scripts run, each bad starter function fails independently, and exact inference handles ties and changed data", () => {
  const deployedR = "C:/Program Files/R/R-4.5.3/bin/Rscript.exe";
  const rscript =
    process.env.ECONOMETRICS_TWO_RSCRIPT ??
    (existsSync(deployedR) ? deployedR : "Rscript");
  const program = `select_bad <- "  schedule$y0"
select_ok <- "  ifelse(z == 1L, schedule$y1, schedule$y0)"
tail_bad <- "sum(null_distribution > observed_gap)"
tail_ok <- "sum(abs(null_distribution) >= abs(observed_gap) - 1e-10)"
run <- function(code) {
  env <- new.env()
  out <- capture.output(eval(parse(text = code), envir = env))
  env
}
for (lang in c("en", "vi")) {
  raw <- readLines(paste0("randomization-starter-", lang, ".r"), encoding = "UTF-8", warn = FALSE)
  stopifnot(sum(grepl(select_bad, raw, fixed = TRUE)) == 1L, sum(grepl(tail_bad, raw, fixed = TRUE)) == 1L)
  selection_only <- sub(tail_bad, tail_ok, raw, fixed = TRUE)
  tail_only <- sub(select_bad, select_ok, raw, fixed = TRUE)
  stopifnot(inherits(try(run(selection_only), silent = TRUE), "try-error"))
  stopifnot(inherits(try(run(tail_only), silent = TRUE), "try-error"))
  solved <- run(sub(select_bad, select_ok, selection_only, fixed = TRUE))
  actual <- run(readLines(paste0("randomization-solution-", lang, ".r"), encoding = "UTF-8", warn = FALSE))
  stopifnot(identical(solved$test_complete, actual$test_complete),
            identical(solved$test_blocked, actual$test_blocked))
  z <- c(1L, 1L, 0L, 0L)
  allocations <- actual$all_assignments(4L, 2L)
  tied <- actual$exact_test(rep(3, 4), z, allocations)
  stopifnot(unname(tied["p_value"]) == 1, unname(tied["extreme"]) == 6)
  extreme <- actual$exact_test(c(1, 2, 3, 4), z, allocations)
  stopifnot(unname(extreme["statistic"]) == -2, unname(extreme["extreme"]) == 2)
  stopifnot(inherits(try(actual$exact_test(1:4, z, allocations[, -1L, drop = FALSE]), silent = TRUE), "try-error"))
  stopifnot(inherits(try(actual$mean_gap(1:4, rep(1L, 4)), silent = TRUE), "try-error"))
  cat(lang, "R rehearsal passed\\n")
}`;
  const result = spawnSync(rscript, ["--vanilla", "-"], {
    cwd: fileURLToPath(root),
    input: program,
    encoding: "utf8",
    timeout: 35000,
  });
  assert.equal(
    result.status,
    0,
    String(result.error ?? result.stderr ?? result.stdout),
  );
  assert.match(result.stdout, /en R rehearsal passed/);
  assert.match(result.stdout, /vi R rehearsal passed/);
});

test("the opening review supports ten rotating, bilingual forms without numeric short answers", () => {
  const { blueprint, questions, seconds } = randomizationReview();
  assert.equal(seconds, 1920);
  const seen = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const draw = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(draw.length, 10);
    for (const q of draw) {
      assert.ok(!seen.has(q.id) && q.vi?.prompt && q.vi.prompt !== q.prompt);
      assert.notEqual(q.kind, "SHORT_ANSWER");
      seen.add(q.id);
    }
  }
});

const url = process.env.ECONOMETRICS_TWO_TEST_DATABASE_URL;
test(
  "Econometrics II is a separate idempotent draft and does not overwrite edited content or progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback econometrics II fixture");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            const existing = await tx.course.findUnique({
              where: { id: "econometrics" },
            });
            const teacher = await tx.user.create({
              data: {
                email: "econometrics-two-draft@example.test",
                passwordHash: "fixture",
              },
            });
            assert.equal(await provisionEconometricsTwoDraft(tx), false);
            assert.ok(await provisionEconometricsTwoDraft(tx, teacher.id));
            const courseId = "econometrics-2";
            const saved = await tx.session.update({
              where: { id: `${randomizationKey}-introduction` },
              data: { contentVi: "Nội dung giảng viên giữ lại." },
            });
            const progress = await tx.enrollment.create({
              data: { userId: teacher.id, courseId, progressPercentage: 15 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId, sessionId: saved.id, userId: teacher.id },
            });
            assert.equal(
              await provisionEconometricsTwoDraft(tx, teacher.id),
              false,
            );
            const actual = await tx.course.findUniqueOrThrow({
              where: { id: courseId },
              include: {
                modules: {
                  include: { sessions: { orderBy: { order: "asc" } } },
                },
                enrollmentCodes: true,
              },
            });
            assert.equal(actual.level, "ADVANCED");
            assert.equal(actual.isPublished, false);
            assert.equal(actual.enrollmentCodes.length, 0);
            assert.equal(actual.modules.length, 1);
            assert.equal(actual.modules[0]?.id, randomizationKey);
            assert.equal(actual.modules[0]?.sessions.length, 9);
            assert.equal(
              actual.modules[0]?.sessions.at(-1)?.assessmentKind,
              "SECTION_REVIEW",
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: saved.id } }),
              saved,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: progress.id } }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.course.findUnique({ where: { id: "econometrics" } }),
              existing,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await client.$disconnect();
    }
  },
);
