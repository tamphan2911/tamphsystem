import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { branches } from "../packages/db/prisma/learning-content/data-visualization/encodings-data";
import {
  byBranch,
  comparisonsKey,
  compositionFigureId,
  compositionWorkshopId,
  outcomes,
  rankingsFigureId,
  serviceMix,
} from "../packages/db/prisma/learning-content/data-visualization/comparisons-data";
import { comparisonsUnit } from "../packages/db/prisma/learning-content/data-visualization/comparisons-unit";
import { comparisonsReview } from "../packages/db/prisma/learning-content/data-visualization/comparisons-review";
import { visualMaterials } from "../packages/db/prisma/learning-content/data-visualization/model";
import { readingFigureCatalog } from "../packages/db/prisma/learning-content/lesson-figures";
import {
  provisionDataVisualizationComparisons,
  provisionDataVisualizationDraft,
} from "./provision-data-visualization";

const root = new URL(`../apps/web/public${visualMaterials}/`, import.meta.url);

test("the linked data reconcile to unit one and both sites' visual encodings", () => {
  assert.deepEqual(
    readFileSync(new URL("branch-channel-week.csv", root), "utf8")
      .trim()
      .split(/\r?\n/),
    [
      "branch,channel,on_time,late,open",
      ...serviceMix.map((r) =>
        [r.branch, r.channel, ...outcomes.map((k) => r[k])].join(","),
      ),
    ],
  );
  assert.deepEqual(
    byBranch.map(({ branch, eligible, counts }) => ({
      code: branch,
      received: eligible,
      onTime: counts[0],
    })),
    branches,
  );
  const [count, rate] = readingFigureCatalog[rankingsFigureId].panels;
  assert.deepEqual(
    count!.plot.xTicks?.map(([, v]) => v[0]),
    ["A", "C", "B"],
  );
  assert.deepEqual(
    rate!.plot.xTicks?.map(([, v]) => v[0]),
    ["B", "C", "A"],
  );
  assert.deepEqual(
    count!.plot.frames[0]?.rects?.map((r) => r[3]),
    [400, 200, 100],
  );
  assert.deepEqual(
    rate!.plot.frames[0]?.points?.map(({ at }) => at[1]),
    [92, 90, 88],
  );
  const stack = readingFigureCatalog[compositionFigureId];
  assert.equal(stack.target.id, compositionWorkshopId);
  assert.deepEqual(
    stack.panels[0]!.plot.frames[0]!.rects!.map(([, , lower, upper]) =>
      Number((upper - lower).toFixed(2)),
    ),
    [88, 9.25, 2.75, 92, 5, 3, 90, 6.5, 3.5],
  );
  const ws = comparisonsUnit.lessons.find(
    ({ key }) => key === "audit-service-mix",
  )!;
  for (const [lang, field] of [
    ["en", "content"],
    ["vi", "contentVi"],
  ] as const) {
    const blocks = readingBlocks(ws[field]);
    assert.ok(
      blocks.some(
        ({ kind, content }) =>
          kind === "directive" &&
          content === `::reading-figure ${compositionFigureId}`,
      ),
    );
    assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
    assert.match(
      blocks.find(({ kind }) => kind === "answer")!.content,
      new RegExp(`comparisons-solution-${lang}\\.ipynb`),
    );
    const text = blocks
      .filter(({ kind }) => kind === "text")
      .map(({ content }) => content)
      .join("\n");
    assert.match(text, new RegExp(`comparisons-starter-${lang}\\.ipynb`));
    assert.doesNotMatch(text, /comparisons-solution/);
    for (const name of [
      "branch-channel-week.csv",
      `comparisons-starter-${lang}.ipynb`,
      `comparisons-solution-${lang}.ipynb`,
    ])
      assert.ok(isLessonPracticeFile(`${visualMaterials}/${name}`));
  }
});

test("localized starter repairs and solution notebooks reproduce rates, charts and the changed cohort", () => {
  const python = `import os, sys, nbformat
from pathlib import Path
os.chdir(sys.argv[1])
for lang in ('en', 'vi'):
    for kind in ('starter', 'solution'):
        nb = nbformat.read(Path(f'comparisons-{kind}-{lang}.ipynb'), as_version=4)
        nbformat.validate(nb)
        code = [c.source for c in nb.cells if c.cell_type == 'code']
        env = {}
        exec(code[0], env)
        if kind == 'starter':
            exec(code[1], env)
            try:
                exec(code[2], env)
            except (AssertionError, TypeError):
                pass
            else:
                raise RuntimeError('Unchanged starter was accepted')
            code[1] = code[1].replace('return total, None', 'return total, ({key: 100 * counts[key] / total for key in outcomes} if total else None)')
            code[4] = code[4].replace('added_open = 0', 'added_open = 2')
        for cell in code[1:]:
            exec(cell, env)
        assert env['count_order'] == ['A','C','B'] and env['rate_order'] == ['B','C','A']
        assert [p.get_height() for p in env['count_ax'].patches] == [400,200,100]
        assert list(env['rate_ax'].lines[0].get_ydata()) == [92,90,88]
        assert len(env['mix_ax'].patches) == 9 and env['mix_ax'].get_ylim() == (0,100)
        assert len({p.get_hatch() for p in env['mix_ax'].patches}) == 3
        assert all(abs(x-100) < 1e-10 for x in env['base'])
        assert env['per_channel']['A','online'][0] == 300 and env['per_channel']['B','online'][0] == 30
        assert env['per_channel']['A','online'][1]['on_time'] > env['per_channel']['B','online'][1]['on_time']
        assert env['n_b'] == 102 and abs(env['b_shares']['on_time'] - 100*92/102) < 1e-10
        assert env['n_revised'] == 702 and abs(env['revised_shares']['on_time'] - 100*624/702) < 1e-10
        for figure in (env['fig'], env['fig_mix'], env['fig_channel']):
            figure.canvas.draw()
            assert len(figure.canvas.buffer_rgba()) > 100
        env['plt'].close('all')
        print(f'{lang} {kind} verified')`;
  const result = spawnSync(
    process.env.DATAVIZ_PYTHON ?? "python",
    ["-X", "utf8", "-c", python, fileURLToPath(root)],
    {
      env: { ...process.env, MPLBACKEND: "Agg" },
      encoding: "utf8",
      timeout: 45_000,
    },
  );
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const lang of ["en", "vi"])
    for (const mode of ["starter", "solution"])
      assert.match(result.stdout, new RegExp(`${lang} ${mode} verified`));
});

test("the second timed review draws ten distinct forms in both languages", () => {
  const { blueprint, questions } = comparisonsReview();
  const seen = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const form = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(form.length, 10);
    for (const row of form) {
      assert.ok(
        !seen.has(row.id) && row.vi?.prompt && row.vi.prompt !== row.prompt,
      );
      assert.notEqual(row.kind, "SHORT_ANSWER");
      seen.add(row.id);
    }
  }
});

const url = process.env.DATAVIZ_DATABASE_URL;
test(
  "unit two appends only to the correct draft and preserves the earlier teaching and progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Dataviz comparisons fixture");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const actor = await tx.user.create({
              data: {
                email: "dataviz-compare-fixture@example.test",
                passwordHash: "test-only",
              },
            });
            assert.equal(
              await provisionDataVisualizationDraft(tx, actor.id),
              true,
            );
            const id = "data-visualization";
            const previous = await tx.module.findFirstOrThrow({
              where: { courseId: id },
              include: { sessions: { orderBy: { order: "asc" } } },
            });
            const first = await tx.session.update({
              where: { id: previous.sessions[0]!.id },
              data: { contentVi: "Nội dung do giảng viên chỉnh sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId: id, userId: actor.id, progressPercentage: 29 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId: id, userId: actor.id, sessionId: first.id },
            });
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(
              await provisionDataVisualizationComparisons(tx),
              false,
            );
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            assert.equal(await provisionDataVisualizationComparisons(tx), true);
            assert.equal(
              await provisionDataVisualizationComparisons(tx),
              false,
            );
            const course = await tx.course.findUniqueOrThrow({
              where: { id },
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
              [previous.id, comparisonsKey],
            );
            assert.deepEqual(
              course.modules[0]!.sessions.map(({ id }) => id),
              previous.sessions.map(({ id }) => id),
            );
            assert.deepEqual(
              course.modules[1]!.sessions.map(({ id }) => id),
              [
                ...comparisonsUnit.lessons.map(
                  ({ key }) => `${comparisonsKey}-${key}`,
                ),
                `${comparisonsKey}-review`,
              ],
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: first.id } }),
              first,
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
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
