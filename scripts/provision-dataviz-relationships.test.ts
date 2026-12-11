import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { drawQuestions } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  branchGroups,
  branchMean95,
  branchMeanId,
  branchScatterId,
  fitBranchLine,
  relationshipsKey,
} from "../packages/db/prisma/learning-content/data-visualization/relationships-data";
import { relationshipFigures } from "../packages/db/prisma/learning-content/data-visualization/relationships-figures";
import { relationshipsReview } from "../packages/db/prisma/learning-content/data-visualization/relationships-review";
import { relationshipsUnit } from "../packages/db/prisma/learning-content/data-visualization/relationships-unit";
import { distributionsKey } from "../packages/db/prisma/learning-content/data-visualization/distributions-data";
import {
  provisionDataVisualizationComparisons,
  provisionDataVisualizationDistributions,
  provisionDataVisualizationDraft,
  provisionDataVisualizationRelationships,
} from "./provision-data-visualization";

const root = new URL(
  "../apps/web/public/course-materials/practice/data-visualization/",
  import.meta.url,
);
const get = (name: string) =>
  readFileSync(new URL(name, root), "utf8").replaceAll("\r\n", "\n");
const close = (a: number, b: number) =>
  assert.ok(Math.abs(a - b) < 1e-8, `${a} != ${b}`);

test("the branch log, chart marks, axes and worked numbers agree", () => {
  const groups = [branchGroups.neighborhood, branchGroups.regional];
  const csv = get("branch-staffing.csv")
    .trimEnd()
    .split("\n")
    .slice(1)
    .map((row) => row.split(","));
  assert.equal(new Set(csv.map(([id]) => id)).size, 12);
  for (const [key, rows] of Object.entries(branchGroups)) {
    assert.deepEqual(
      csv
        .filter((row) => row[1] === key)
        .map((row) => row.slice(2).map(Number)),
      rows,
    );
  }
  const [all, grouped] = relationshipFigures[branchScatterId].panels;
  const frame = (plot: typeof all.plot) => plot.frames[0]!;
  assert.deepEqual(all.plot.xDomain, grouped.plot.xDomain);
  assert.deepEqual(all.plot.yDomain, grouped.plot.yDomain);
  assert.deepEqual(
    frame(all.plot).points?.map(({ at }) => at),
    groups.flat(),
  );
  assert.deepEqual(
    frame(grouped.plot).points,
    groups.flatMap((rows, tone) => rows.map((at) => ({ at, tone }))),
  );
  const [pooledLine] = frame(all.plot).lines!;
  const groupedLines = frame(grouped.plot).lines!;
  for (const [line, rows, lower, upper] of [
    [pooledLine!, groups.flat(), 4, 13],
    [groupedLines[0]!, groups[0], 4, 9],
    [groupedLines[1]!, groups[1], 8, 13],
  ] as const) {
    assert.deepEqual(
      line.points.map(([x]) => x),
      [lower, upper],
    );
    close(line.points[0]![1], fitBranchLine(rows).predict(lower));
    close(line.points[1]![1], fitBranchLine(rows).predict(upper));
  }
  close(fitBranchLine(groups.flat()).slope, 0.9879518072);
  for (const rows of groups) close(fitBranchLine(rows).slope, -0.7428571429);
  const [raw, interval] = relationshipFigures[branchMeanId].panels;
  assert.deepEqual(raw.plot.xDomain, interval.plot.xDomain);
  assert.deepEqual(
    frame(raw.plot).points?.map(({ at: [x] }) => x),
    groups[0].map(([, y]) => y),
  );
  assert.equal(
    new Set(frame(raw.plot).points?.map(({ at }) => at.join(","))).size,
    6,
  );
  const { mean, lower, upper } = branchMean95(groups[0]);
  close(lower, 5.515873885);
  close(upper, 8.484126115);
  assert.equal(mean, 7);
  assert.deepEqual(
    frame(interval.plot).points?.map(({ at: [x] }) => x),
    [lower, upper, mean],
  );
  for (const id of [branchScatterId, branchMeanId] as const) {
    const figure = relationshipFigures[id];
    const lesson = relationshipsUnit.lessons.find(
      ({ key }) => `${relationshipsKey}-${key}` === figure.target.id,
    );
    assert.ok(lesson);
    assert.ok(lesson.content.includes(`::reading-figure ${id}`));
    assert.ok(lesson.contentVi.includes(`::reading-figure ${id}`));
  }
});

test("both notebook languages execute corrected code and draw the comparisons", () => {
  const python = `import os, sys, nbformat
os.chdir(sys.argv[1])
group_bad = 'fit(np.concatenate(list(grouped.values())))'
group_ok = 'fit(data)'
mean_bad = 't.ppf(confidence, df=n) * sd'
mean_ok = 't.ppf((1 + confidence) / 2, df=n - 1) * sd / np.sqrt(n)'

for lang in ('en', 'vi'):
    for mode in ('solution', 'starter'):
        notebook = nbformat.read(f'relationships-{mode}-{lang}.ipynb', as_version=4)
        nbformat.validate(notebook)
        cells = [cell.source for cell in notebook.cells if cell.cell_type == 'code']
        env = {}
        if mode == 'starter':
            for failed, other_bad, other_ok in [(group_bad, mean_bad, mean_ok), (mean_bad, group_bad, group_ok)]:
                assert failed in cells[1]
                exec(cells[0], env)
                exec(cells[1].replace(other_bad, other_ok), env)
                try:
                    exec(cells[2], env)
                except AssertionError:
                    pass
                else:
                    raise AssertionError('Each unrepaired calculation must fail by itself.')
            cells[1] = cells[1].replace(group_bad, group_ok).replace(mean_bad, mean_ok)
            cells[-1] = cells[-1].replace('add_branch = False', 'add_branch = True')
        for cell in cells:
            exec(cell, env)
        assert env['scatter_ax'][0].get_xlim() == env['scatter_ax'][1].get_xlim() == (3, 14)
        assert env['scatter_ax'][0].get_ylim() == env['scatter_ax'][1].get_ylim() == (3, 20)
        assert len(env['scatter_ax'][0].collections[0].get_offsets()) == 12
        assert [len(artist.get_offsets()) for artist in env['scatter_ax'][1].collections] == [6, 6]
        assert [list(line.get_xdata()) for line in env['scatter_ax'][1].lines] == [[4, 9], [8, 13]]
        assert sum(collection.get_offsets().shape[0] for collection in env['interval_ax'][0].collections) == 6
        assert env['interval_ax'][0].get_xlim() == env['interval_ax'][1].get_xlim()
        assert len(env['interval_ax'][1].containers) == 1
        assert len(env['groups']['neighborhood']) == 6
        assert len(env['trial']['neighborhood']) == 7
        for figure in (env['scatter_fig'], env['interval_fig']):
            figure.canvas.draw()
            assert memoryview(figure.canvas.buffer_rgba()).nbytes > 30000
        env['plt'].close('all')
        print(f'{lang} {mode} verified')`;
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
  for (const lang of ["en", "vi"])
    for (const mode of ["starter", "solution"])
      assert.match(result.stdout, new RegExp(`${lang} ${mode} verified`));
  const workshop = relationshipsUnit.lessons.find(
    ({ type }) => type === "LESSON_WORKSHOP",
  )!;
  for (const [lang, body] of [
    ["en", workshop.content],
    ["vi", workshop.contentVi],
  ] as const) {
    const [prompt, solution] = body.split("::reading-answer");
    assert.ok(prompt?.includes(`relationships-starter-${lang}.ipynb`));
    assert.ok(prompt?.includes("branch-staffing.csv"));
    assert.ok(!prompt?.includes("-solution-"));
    assert.ok(solution?.includes(`relationships-solution-${lang}.ipynb`));
  }
});

test("the timed review rotates ten distinct forms with bilingual keys", () => {
  const { blueprint, questions } = relationshipsReview();
  const seen = new Set<string>();
  for (let form = 0; form < 10; form++) {
    const draw = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(draw.length, 10);
    for (const q of draw) {
      assert.ok(!seen.has(q.id) && q.vi?.prompt && q.vi.prompt !== q.prompt);
      assert.notEqual(q.kind, "SHORT_ANSWER");
      seen.add(q.id);
    }
  }
});

const url = process.env.DATAVIZ_DATABASE_URL;
test(
  "unit four appends once to the correct draft and preserves course progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback relationship rehearsal");
    const courseId = "data-visualization";
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const user = await tx.user.create({
              data: {
                email: "dataviz-relationships-fixture@example.test",
                passwordHash: "test-only",
              },
            });
            assert.ok(await provisionDataVisualizationDraft(tx, user.id));
            assert.ok(await provisionDataVisualizationComparisons(tx));
            assert.equal(
              await provisionDataVisualizationRelationships(tx),
              false,
            );
            assert.ok(await provisionDataVisualizationDistributions(tx));
            const edited = await tx.session.update({
              where: { id: `${distributionsKey}-introduction` },
              data: { content: "Instructor adaptation." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: user.id, progressPercentage: 24 },
            });
            const completion = await tx.sessionCompletion.create({
              data: { courseId, userId: user.id, sessionId: edited.id },
            });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(
              await provisionDataVisualizationRelationships(tx),
              false,
            );
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.ok(await provisionDataVisualizationRelationships(tx));
            assert.equal(
              await provisionDataVisualizationRelationships(tx),
              false,
            );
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
            assert.equal(course.modules.length, 4);
            assert.equal(course.modules[3]?.id, relationshipsKey);
            assert.deepEqual(
              course.modules[3]?.sessions.map(({ id }) => id),
              [
                ...relationshipsUnit.lessons.map(
                  ({ key }) => `${relationshipsKey}-${key}`,
                ),
                `${relationshipsKey}-review`,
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
