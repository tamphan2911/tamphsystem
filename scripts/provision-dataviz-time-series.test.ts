import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { relationshipsKey } from "../packages/db/prisma/learning-content/data-visualization/relationships-data";
import {
  contiguousMarks,
  monthlyCounts,
  monthlyCountsId,
  monthlyRollingId,
  monthlyTrendsId,
  months,
  rebase,
  recoveredApril,
  timeSeriesKey,
  trailingMean,
} from "../packages/db/prisma/learning-content/data-visualization/time-series-data";
import { timeSeriesFigures } from "../packages/db/prisma/learning-content/data-visualization/time-series-figures";
import { timeSeriesReview } from "../packages/db/prisma/learning-content/data-visualization/time-series-review";
import { timeSeriesUnit } from "../packages/db/prisma/learning-content/data-visualization/time-series-unit";
import {
  provisionDataVisualizationComparisons,
  provisionDataVisualizationDistributions,
  provisionDataVisualizationDraft,
  provisionDataVisualizationRelationships,
  provisionDataVisualizationTimeSeries,
} from "./provision-data-visualization";

const root = new URL(
  "../apps/web/public/course-materials/practice/data-visualization/",
  import.meta.url,
);
const text = (name: string) =>
  readFileSync(new URL(name, root), "utf8").replaceAll("\r\n", "\n");

test("calendar, gaps, trend marks and base align with the monthly file", () => {
  const rows = text("monthly-service-counts.csv")
    .trimEnd()
    .split("\n")
    .slice(1)
    .map((row) => row.split(","));
  assert.equal(rows.length, 17);
  assert.equal(new Set(rows.map(([month, key]) => month + key)).size, 17);
  for (const [key, data] of Object.entries(monthlyCounts)) {
    assert.deepEqual(
      months.map((month) => {
        const row = rows.find(([m, group]) => m === month && group === key);
        return row ? Number(row[2]) : null;
      }),
      data,
    );
  }
  const [desk, online] = timeSeriesFigures[monthlyCountsId].panels;
  assert.ok(desk && online);
  assert.deepEqual(desk.plot.xTicks, online.plot.xTicks);
  assert.deepEqual(desk.plot.yDomain, online.plot.yDomain);
  assert.ok(
    desk.plot.frames[0]?.points?.some(({ at }) => at[0] === 3 && at[1] === 0),
  );
  assert.deepEqual(
    online.plot.frames[0]?.lines?.map(({ points }) => points.map(([x]) => x)),
    [
      [1, 2, 3],
      [5, 6, 7, 8, 9],
    ],
  );
  const roll = trailingMean(monthlyCounts.online, 3);
  assert.deepEqual(roll, [
    null,
    null,
    168,
    null,
    null,
    null,
    194,
    602 / 3,
    210,
  ]);
  const rollingPlot =
    timeSeriesFigures[monthlyRollingId].panels[0]!.plot.frames[0];
  assert.deepEqual(
    rollingPlot?.points?.filter(({ tone }) => tone === 1).map(({ at }) => at),
    contiguousMarks(roll).flat(),
  );
  assert.deepEqual(
    rollingPlot?.lines
      ?.filter(({ dashed }) => dashed)
      .map(({ points }) => points.map(([x]) => x)),
    [[7, 8, 9]],
  );
  const restored = monthlyCounts.online.map((v) => v ?? recoveredApril);
  assert.deepEqual(trailingMean(restored, 3).slice(3, 6), [176, 550 / 3, 566 / 3]);
  assert.equal(rebase(restored, 0).at(-1), 137.5);
  assert.deepEqual(rebase([0, 1], 0), [null, null]);
  assert.deepEqual(rebase([null, 1], 0), [null, null]);
  for (const [i, entry] of Object.values(monthlyCounts).entries()) {
    const frame = timeSeriesFigures[monthlyTrendsId].panels[i]!.plot.frames[0]!;
    assert.deepEqual(
      frame.points?.map(({ at }) => at),
      contiguousMarks(rebase(entry, 0)).flat(),
    );
    assert.deepEqual(frame.lines?.[0]?.points, [
      [1, 100],
      [9, 100],
    ]);
  }
  for (const [id, figure] of Object.entries(timeSeriesFigures)) {
    const lesson = timeSeriesUnit.lessons.find(
      ({ key }) => `${timeSeriesKey}-${key}` === figure.target.id,
    );
    assert.ok(lesson?.content.includes(`::reading-figure ${id}`));
    assert.ok(lesson?.contentVi.includes(`::reading-figure ${id}`));
  }
});

test("bilingual notebooks reject both starter errors and draw real gaps and common scales", () => {
  const python = `import os, sys, nbformat
from matplotlib.path import Path
os.chdir(sys.argv[1])
changes = [
    [('data.get(month, 0)', 'data.get(month, np.nan)')],
    [('np.isfinite(window).any()', 'np.isfinite(window).all()'), ('np.nanmean(window)', 'window.mean()')]
]

for lang in ('en', 'vi'):
    for mode in ('solution', 'starter'):
        notebook = nbformat.read(f'time-series-{mode}-{lang}.ipynb', as_version=4)
        nbformat.validate(notebook)
        cells = [cell.source for cell in notebook.cells if cell.cell_type == 'code']
        if mode == 'starter':
            for repairs in changes:
                partial = cells[1]
                for before, after in repairs:
                    assert before in partial
                    partial = partial.replace(before, after)
                env = {}
                exec(cells[0], env)
                exec(partial, env)
                try:
                    exec(cells[2], env)
                except AssertionError:
                    pass
                else:
                    raise AssertionError('Each remaining starter mistake must fail.')
            for repairs in changes:
                for before, after in repairs:
                    cells[1] = cells[1].replace(before, after)
            cells[-1] = cells[-1].replace('restore_april = False', 'restore_april = True')
        env = {}
        for cell in cells:
            exec(cell, env)
        desk, online = env['count_axes']
        assert desk.get_xlim() == online.get_xlim()
        assert desk.get_ylim() == online.get_ylim() == (-8, 240)
        assert desk.lines[0].get_ydata()[2] == 0
        assert sum(code == Path.MOVETO for _,code in online.lines[0].get_path().iter_segments(remove_nans=True)) == 2
        assert sum(code == Path.MOVETO for _,code in env['rolling_ax'].lines[1].get_path().iter_segments(remove_nans=True)) == 2
        assert env['index_axes'][0].get_ylim() == env['index_axes'][1].get_ylim()
        for name in ('count_fig', 'index_fig', 'rolling_fig'):
            fig = env[name]
            fig.canvas.draw()
            assert memoryview(fig.canvas.buffer_rgba()).nbytes > 30000
        assert env['updated_index'][-1] == 137.5
        assert env['np'].isnan(env['rolling']['online'][3:6]).all()
        env['plt'].close('all')
        print(f'{lang} {mode} verified')`;
  const run = spawnSync(
    process.env.DATAVIZ_PYTHON ?? "python",
    ["-X", "utf8", "-c", python, fileURLToPath(root)],
    {
      encoding: "utf8",
      env: { ...process.env, MPLBACKEND: "Agg" },
      timeout: 45000,
    },
  );
  assert.equal(run.status, 0, String(run.error ?? run.stderr));
  const workshop = timeSeriesUnit.lessons.find(
    ({ type }) => type === "LESSON_WORKSHOP",
  )!;
  for (const [lang, body] of [
    ["en", workshop.content],
    ["vi", workshop.contentVi],
  ] as const) {
    for (const mode of ["starter", "solution"])
      assert.match(run.stdout, new RegExp(`${lang} ${mode} verified`));
    const [prompt, solution] = body.split("::reading-answer");
    assert.ok(
      prompt?.includes("monthly-service-counts.csv") &&
        prompt.includes(`time-series-starter-${lang}.ipynb`),
    );
    assert.ok(
      !prompt?.includes("-solution-") &&
        solution?.includes(`time-series-solution-${lang}.ipynb`),
    );
  }
});

test("the fifth review draws ten bilingual forms with unique items", () => {
  const { blueprint, questions } = timeSeriesReview();
  const seen = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const drawn = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(drawn.length, 10);
    for (const q of drawn) {
      assert.ok(!seen.has(q.id) && q.vi?.prompt && q.vi.prompt !== q.prompt);
      assert.notEqual(q.kind, "SHORT_ANSWER");
      seen.add(q.id);
    }
  }
});

const url = process.env.DATAVIZ_DATABASE_URL;
test(
  "the fifth unit appends once without modifying earlier teaching or progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("Rollback time-series fixture");
    const courseId = "data-visualization";
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const user = await tx.user.create({
              data: {
                email: "dataviz-time-series@example.test",
                passwordHash: "test-only",
              },
            });
            assert.ok(await provisionDataVisualizationDraft(tx, user.id));
            assert.ok(await provisionDataVisualizationComparisons(tx));
            assert.ok(await provisionDataVisualizationDistributions(tx));
            assert.equal(await provisionDataVisualizationTimeSeries(tx), false);
            assert.ok(await provisionDataVisualizationRelationships(tx));
            const edited = await tx.session.update({
              where: { id: `${relationshipsKey}-introduction` },
              data: { contentVi: "Bản giảng viên đã chỉnh." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: user.id, progressPercentage: 31 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId, userId: user.id, sessionId: edited.id },
            });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionDataVisualizationTimeSeries(tx), false);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.ok(await provisionDataVisualizationTimeSeries(tx));
            assert.equal(await provisionDataVisualizationTimeSeries(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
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
                modules: {
                  orderBy: { order: "asc" },
                  include: { sessions: { orderBy: { order: "asc" } } },
                },
              },
            });
            assert.equal(course.isPublished, false);
            assert.equal(course.modules.length, 5);
            assert.equal(course.modules[4]?.id, timeSeriesKey);
            assert.deepEqual(
              course.modules[4]?.sessions.map(({ id }) => id),
              [
                ...timeSeriesUnit.lessons.map(
                  ({ key }) => `${timeSeriesKey}-${key}`,
                ),
                `${timeSeriesKey}-review`,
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
