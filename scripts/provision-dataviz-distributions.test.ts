import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { comparisonsKey } from "../packages/db/prisma/learning-content/data-visualization/comparisons-data";
import {
  distributionsKey,
  recordedWaits,
  waitBins,
  waitCdfFigureId,
  waitDensityFigureId,
  waitEcdf,
  waitEdges,
  waitSamples,
} from "../packages/db/prisma/learning-content/data-visualization/distributions-data";
import { distributionFigures } from "../packages/db/prisma/learning-content/data-visualization/distributions-figures";
import { distributionsReview } from "../packages/db/prisma/learning-content/data-visualization/distributions-review";
import { distributionsUnit } from "../packages/db/prisma/learning-content/data-visualization/distributions-unit";
import { encodingsKey } from "../packages/db/prisma/learning-content/data-visualization/encodings-data";
import { visualMaterials } from "../packages/db/prisma/learning-content/data-visualization/model";
import {
  provisionDataVisualizationComparisons,
  provisionDataVisualizationDistributions,
  provisionDataVisualizationDraft,
} from "./provision-data-visualization";

const root = new URL(`../apps/web/public${visualMaterials}/`, import.meta.url);
const close = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`);

test("the original data and figures agree on bin area, coverage and exact ECDF thresholds", () => {
  const file = readFileSync(new URL("service-waits.csv", root), "utf8")
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(file.shift(), "request_id,channel,minutes");
  assert.deepEqual(
    file.map((row) => row.split(",").slice(1)),
    Object.entries(waitSamples).flatMap(([key, values]) =>
      values.map((v) => [key, String(v ?? "")]),
    ),
  );
  for (const [i, values] of Object.values(recordedWaits).entries()) {
    const bins = waitBins(values, waitEdges);
    assert.deepEqual(
      bins.map((b) => b.count),
      i === 0 ? [4, 4, 1, 1] : [2, 6, 8, 2],
    );
    close(
      bins.reduce((n, b) => n + (b.upper - b.lower) * b.height, 0),
      100,
    );
    const { plot } = distributionFigures[waitDensityFigureId].panels[i]!;
    assert.deepEqual(
      plot.frames[0]!.rects!.map((rect) => rect[3]),
      bins.map((bin) => bin.height),
    );
    assert.deepEqual(plot.yDomain, [0, 5]);
  }
  assert.deepEqual(waitEcdf([0, 0, 1], 0, 2).slice(0, 3), [
    [0, 0],
    [0, 0],
    [0, 200 / 3],
  ]);
  assert.equal(waitBins([0, 20, 60], waitEdges).at(-1)?.count, 1);
  const cdf = distributionFigures[waitCdfFigureId].panels[0]!.plot.frames[0]!;
  assert.deepEqual(
    cdf.points?.map(({ at }) => at),
    [
      [20, 90],
      [20, 800 / 18],
    ],
  );
  for (const line of cdf.lines!) {
    assert.deepEqual(line.points.at(-1), [60, 100]);
    assert.ok(
      line.points.every(
        ([x, y], i) =>
          i === 0 ||
          (x >= line.points[i - 1]![0] && y >= line.points[i - 1]![1]),
      ),
    );
  }
  const workshop = distributionsUnit.lessons.find(
    ({ key }) => key === "compare-service-waits",
  )!;
  for (const [lang, field] of [
    ["en", "content"],
    ["vi", "contentVi"],
  ] as const) {
    const blocks = readingBlocks(workshop[field]);
    assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
    assert.ok(
      blocks
        .find(({ kind }) => kind === "answer")!
        .content.includes(`distributions-solution-${lang}.ipynb`),
    );
    const task = blocks
      .filter(({ kind }) => kind === "text")
      .map(({ content }) => content)
      .join("\n");
    assert.ok(
      task.includes(`distributions-starter-${lang}.ipynb`) &&
        task.includes("service-waits.csv"),
    );
    assert.doesNotMatch(task, /distributions-solution/);
    for (const name of [
      "service-waits.csv",
      `distributions-starter-${lang}.ipynb`,
      `distributions-solution-${lang}.ipynb`,
    ])
      assert.ok(isLessonPracticeFile(`${visualMaterials}/${name}`));
  }
});

test("localized notebooks reject the flawed calculations and render all plots after repair", () => {
  const python = `import os, sys, nbformat
from pathlib import Path
os.chdir(sys.argv[1])
for lang in ('en','vi'):
    for kind in ('starter','solution'):
        nb = nbformat.read(Path(f'distributions-{kind}-{lang}.ipynb'), as_version=4)
        nbformat.validate(nb)
        code = [cell.source for cell in nb.cells if cell.cell_type == 'code']
        env = {}
        exec(code[0], env)
        if kind == 'starter':
            exec(code[1], env)
            try:
                exec(code[2], env)
            except AssertionError:
                pass
            else:
                raise RuntimeError('Unchanged starter passed')
            code[1] = code[1].replace('return counts.astype(float)', 'return 100 * counts / (len(values) * widths)').replace(' < x)', ' <= x)')
            code[4] = code[4].replace('if False', 'if True')
        for cell in code[1:]:
            exec(cell, env)
        assert env['shares'] == {'desk': 9/10, 'online': 8/18}
        assert env['after'] == 8/19 and env['new_counts'][-1] == 3
        assert len({ax.get_ylim() for ax in env['fig_hist'].axes}) == 1
        assert len(env['fig_hist'].axes) == 4 and all(len(ax.patches) == 4 for ax in env['fig_hist'].axes)
        assert sum(collection.get_offsets().shape[0] for collection in env['box_ax'].collections) == 28
        assert len(env['ecdf_ax'].lines) == 5
        assert len(env['observed']['online']) == 18
        for figure in (env['fig_hist'], env['fig_ecdf'], env['fig_box']):
            figure.canvas.draw()
            assert memoryview(figure.canvas.buffer_rgba()).nbytes > 30000
        env['plt'].close('all')
        print(f'{lang} {kind} verified')`;
  const result = spawnSync(
    process.env.DATAVIZ_PYTHON ?? "python",
    ["-X", "utf8", "-c", python, fileURLToPath(root)],
    {
      env: { ...process.env, MPLBACKEND: "Agg" },
      encoding: "utf8",
      timeout: 45000,
    },
  );
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const lang of ["en", "vi"])
    for (const mode of ["starter", "solution"])
      assert.match(result.stdout, new RegExp(`${lang} ${mode} verified`));
});

test("the distributions review rotates ten bilingual forms without numeric short answers", () => {
  const { blueprint, questions } = distributionsReview();
  const seen = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const form = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(form.length, 10);
    for (const q of form) {
      assert.ok(!seen.has(q.id) && q.vi?.prompt && q.vi.prompt !== q.prompt);
      assert.notEqual(q.kind, "SHORT_ANSWER");
      seen.add(q.id);
    }
  }
});

const url = process.env.DATAVIZ_DATABASE_URL;
test(
  "the third unit appends to the expected unpublished sequence without replacing learner work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback distributions draft");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const user = await tx.user.create({
              data: {
                email: "dataviz-distribution-fixture@example.test",
                passwordHash: "test-only",
              },
            });
            assert.equal(
              await provisionDataVisualizationDraft(tx, user.id),
              true,
            );
            assert.equal(
              await provisionDataVisualizationDistributions(tx),
              false,
            );
            assert.equal(await provisionDataVisualizationComparisons(tx), true);
            const courseId = "data-visualization";
            const saved = await tx.session.update({
              where: { id: `${comparisonsKey}-introduction` },
              data: { contentVi: "Giữ phần giảng viên đã sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: user.id, progressPercentage: 18 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId, userId: user.id, sessionId: saved.id },
            });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(
              await provisionDataVisualizationDistributions(tx),
              false,
            );
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.equal(
              await provisionDataVisualizationDistributions(tx),
              true,
            );
            assert.equal(
              await provisionDataVisualizationDistributions(tx),
              false,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: saved.id } }),
              saved,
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
            const course = await tx.course.findUniqueOrThrow({
              where: { id: courseId },
              include: {
                enrollmentCodes: true,
                modules: {
                  orderBy: { order: "asc" },
                  include: { sessions: { orderBy: { order: "asc" } } },
                },
              },
            });
            assert.equal(course.isPublished, false);
            assert.equal(course.enrollmentCodes.length, 0);
            assert.deepEqual(
              course.modules.map(({ id }) => id),
              [encodingsKey, comparisonsKey, distributionsKey],
            );
            assert.deepEqual(
              course.modules[2]!.sessions.map(({ id }) => id),
              [
                ...distributionsUnit.lessons.map(
                  ({ key }) => `${distributionsKey}-${key}`,
                ),
                `${distributionsKey}-review`,
              ],
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
