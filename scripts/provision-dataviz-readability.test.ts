import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { renderChartAudit } from "../packages/db/prisma/learning-content/data-visualization/chart-audit-reference";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  drawQuestions,
  publicQuestions,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  visualizationExam,
  visualizationExamScope,
  visualizationMidtermScope,
} from "../packages/db/prisma/learning-content/data-visualization/exams";
import {
  capstoneId,
  overlapFigureId,
  practiceWaits,
} from "../packages/db/prisma/learning-content/data-visualization/readability-data";
import { readabilityFigures } from "../packages/db/prisma/learning-content/data-visualization/readability-figures";
import { readabilityReview } from "../packages/db/prisma/learning-content/data-visualization/readability-review";
import {
  chartAuditCapstone,
  readabilityUnit,
} from "../packages/db/prisma/learning-content/data-visualization/readability-unit";
import {
  completeDataVisualizationDraft,
  provisionDataVisualizationComparisons,
  provisionDataVisualizationDistributions,
  provisionDataVisualizationDraft,
  provisionDataVisualizationRelationships,
  provisionDataVisualizationTimeSeries,
  releaseDataVisualization,
} from "./provision-data-visualization";

const root = new URL(
  "../apps/web/public/course-materials/practice/data-visualization/",
  import.meta.url,
);

test("lesson and capstone files are separate and the native chart preserves the source counts", () => {
  const chart = readabilityFigures[overlapFigureId];
  for (const [i, waits] of Object.values(practiceWaits).entries()) {
    const points = chart.panels[i]!.plot.frames[0]!.points!;
    assert.deepEqual(
      points.map(({ at }) => at[0]),
      waits,
    );
    assert.equal(
      new Set(points.map(({ at }) => at.join(","))).size,
      waits.length,
    );
  }
  assert.equal(chart.panels.length, 2);
  assert.ok(
    readabilityUnit.lessons.some(({ content }) =>
      content.includes(overlapFigureId),
    ),
  );
  const workshop = readabilityUnit.lessons.find(
    ({ type }) => type === "LESSON_WORKSHOP",
  )!;
  for (const [locale, prompt, capstone] of [
    ["en", workshop.content, chartAuditCapstone.content],
    ["vi", workshop.contentVi, chartAuditCapstone.contentVi],
  ]) {
    const [problem, solution] = prompt!.split("::reading-answer");
    assert.ok(problem?.includes(`readability-starter-${locale}.ipynb`));
    assert.ok(solution?.includes(`readability-solution-${locale}.ipynb`));
    assert.ok(capstone?.includes(`chart-audit-project-${locale}.ipynb`));
    assert.ok(capstone?.includes("quarter-chart-audit.csv"));
    assert.ok(
      !capstone?.includes("solution-") &&
        !capstone?.includes("caption-calibration"),
    );
    const blocks = readingBlocks(renderChartAudit(capstoneId, capstone, locale === "vi" ? 1 : 0));
    const reference = `chart-audit-project-solution-${locale}.ipynb`;
    assert.ok(!existsSync(new URL(reference, root)));
    assert.ok(blocks.every(({ kind, content }) => kind !== "answer" && !content.includes(reference)));
    assert.ok(blocks.some(({ content }) => content.includes("/sessions/data-visualization-readability-repair-rounded-waits")));
  }
});

test("localized calibration notebooks execute and the capstone dataset supports all three audits", () => {
  const python = `import os, sys, nbformat
from collections import Counter
from math import isclose
os.chdir(sys.argv[1])
for lang in ('en','vi'):
    for mode in ('starter','solution'):
        book = nbformat.read(f'readability-{mode}-{lang}.ipynb', as_version=4)
        nbformat.validate(book)
        code = [cell.source for cell in book.cells if cell.cell_type == 'code']
        env = {}
        if mode == 'starter':
            for cell in code[:2]:
                exec(cell, env)
            try:
                exec(code[2], env)
            except AssertionError:
                pass
            else:
                raise AssertionError('Unedited starter must fail.')
            code[1] = code[1].replace('ys.append(1)', 'ys.append(seen[wait])')
            code[-1] = code[-1].replace('add_wait = False', 'add_wait = True')
        for cell in code:
            exec(cell, env)
        assert env['trial']['desk'].count(5) == 4
        for axes in (env['color_axes'], env['gray_axes']):
            assert axes[0].get_xlim() == axes[1].get_xlim()
            assert axes[0].get_ylim() == axes[1].get_ylim()
            assert [len(ax.collections[0].get_offsets()) for ax in axes] == [7, 8]
            assert len(axes[0].collections[0].get_paths()[0].vertices) != len(axes[1].collections[0].get_paths()[0].vertices)
        for fig in (env['plain'], env['color_chart'], env['gray_chart']):
            fig.canvas.draw()
            assert memoryview(fig.canvas.buffer_rgba()).nbytes > 30000
        env['plt'].close('all')
    book = nbformat.read(f'chart-audit-project-{lang}.ipynb', as_version=4)
    nbformat.validate(book)
    env = {}
    for cell in book.cells:
        if cell.cell_type == 'code':
            exec(cell.source, env)
    def summarize(rows, channel, missing_reports, calendar):
        selected = [r for r in rows if r['channel'] == channel]
        statuses = Counter(r['status'] for r in selected)
        times = [int(r['wait_minutes']) for r in selected if r['wait_minutes']]
        counts = Counter(r['month'] for r in selected if r['status'] != 'open')
        by_month = [None if (month, channel) in missing_reports else counts[month] for month in calendar]
        return statuses['on_time']/len(selected), Counter(times), sum(x <= 8 for x in times), len(times), by_month
    args = env['missing_reports'], env['calendar']
    desk = summarize(env['entries'], 'desk', *args)
    online = summarize(env['entries'], 'online', *args)
    after = summarize(env['changed'], 'desk', *args)
    assert isclose(desk[0], 9/15) and isclose(online[0], 6/14)
    assert desk[1][4] == 3 and desk[2:4] == (9, 12)
    assert online[2:4] == (4, 10)
    assert desk[4] == [3, 4, 5] and online[4] == [4, None, 6]
    assert isclose(after[0], 9/16) and after[1:] == desk[1:]
    assert summarize(env['changed'], 'online', *args) == online
    print(f'{lang} notebook and audit verified')`;
  const result = spawnSync(
    process.env.DATAVIZ_PYTHON ?? "python",
    ["-X", "utf8", "-c", python, fileURLToPath(root)],
    {
      encoding: "utf8",
      env: { ...process.env, MPLBACKEND: "Agg" },
      timeout: 45000,
    },
  );
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  assert.match(result.stdout, /en notebook and audit verified/);
  assert.match(result.stdout, /vi notebook and audit verified/);
  assert.equal(
    readFileSync(new URL("quarter-chart-audit.csv", root), "utf8")
      .trimEnd()
      .split(/\r?\n/).length,
    30,
  );
});

test("sixth review, midterm and final draw ten bilingual forms with no repeat within each bank", () => {
  for (const [bank, count, minutes, scope] of [
    [readabilityReview(), 10, 32, [readabilityUnit.id]],
    [visualizationExam("MIDTERM"), 12, 32, visualizationMidtermScope],
    [visualizationExam("FINAL"), 18, 48, visualizationExamScope],
  ] as const) {
    assert.equal(bank.seconds, minutes * 60);
    assert.deepEqual(
      [...new Set(bank.blueprint.map(({ poolKey }) => poolKey))],
      scope,
    );
    const seen = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const drawn = drawQuestions(
        bank.blueprint,
        bank.questions,
        seen,
        (rows) => rows,
      );
      assert.equal(drawn.length, count);
      assert.equal(publicQuestions(drawn).length, count);
      for (const q of drawn) {
        assert.ok(!seen.has(q.id) && q.vi?.prompt && q.vi.prompt !== q.prompt);
        assert.notEqual(q.kind, "SHORT_ANSWER");
        seen.add(q.id);
      }
    }
  }
});

const url = process.env.DATAVIZ_DATABASE_URL;
test(
  "curriculum completion prepares the correct draft once and preserves earlier learner work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const courseId = "data-visualization";
    const rollback = new Error("rollback curriculum rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const account = await tx.user.create({
              data: {
                email: "dataviz-readability@example.test",
                passwordHash: "test-only",
              },
            });
            assert.ok(await provisionDataVisualizationDraft(tx, account.id));
            assert.equal(await completeDataVisualizationDraft(tx), false);
            assert.equal(await releaseDataVisualization(tx), false);
            assert.ok(await provisionDataVisualizationComparisons(tx));
            assert.ok(await provisionDataVisualizationDistributions(tx));
            assert.ok(await provisionDataVisualizationRelationships(tx));
            assert.ok(await provisionDataVisualizationTimeSeries(tx));
            const lesson = await tx.session.update({
              where: { id: `${visualizationExamScope[0]}-introduction` },
              data: { contentVi: "Bài đã được chỉnh." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: account.id, progressPercentage: 27 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId, userId: account.id, sessionId: lesson.id },
            });
            const provisional = await courseSequence(tx, courseId);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(await completeDataVisualizationDraft(tx), false);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.ok(await completeDataVisualizationDraft(tx));
            assert.equal(await completeDataVisualizationDraft(tx), false);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id: courseId } }))
                .isPublished,
              false,
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({ where: { courseId } }),
              0,
            );
            await validateCourseAssessments(tx, courseId);
            const stored = await courseSequence(tx, courseId);
            assert.deepEqual(
              stored.map(({ id }) => id),
              visualizationExamScope,
            );
            assert.equal(
              stored[3]!.sessions.at(-1)?.id,
              "data-visualization-midterm",
            );
            assert.deepEqual(
              stored[5]!.sessions.slice(-2).map(({ id }) => id),
              ["data-visualization-final", capstoneId],
            );
            for (const [i, old] of provisional.entries()) {
              assert.deepEqual(
                stored[i]!.sessions.slice(0, old.sessions.length),
                old.sessions,
              );
            }
            const stale = await tx.learnEnrollmentCode.create({
              data: {
                courseId,
                code: "2222222222222222",
                label: "Expired fixture",
                expiresAt: new Date(0),
              },
            });
            assert.ok(await releaseDataVisualization(tx));
            assert.equal(await releaseDataVisualization(tx), false);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id: courseId } }))
                .isPublished,
              true,
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({ where: { courseId } }),
              2,
            );
            assert.deepEqual(
              await tx.learnEnrollmentCode.findUnique({
                where: { id: stale.id },
              }),
              stale,
            );
            const { code } = await tx.learnEnrollmentCode.findFirstOrThrow({
              where: { courseId, label: "Default enrollment code" },
            });
            const newLearner = await tx.user.create({
              data: {
                email: "dataviz-release-enrollment@example.test",
                passwordHash: "test-only",
              },
            });
            await redeemEnrollmentCode(tx, newLearner.id, courseId, code);
            assert.equal(
              await tx.enrollment.count({
                where: { courseId, userId: newLearner.id },
              }),
              1,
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
