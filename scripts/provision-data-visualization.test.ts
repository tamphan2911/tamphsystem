import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  publicQuestions,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  baselineFigureId,
  baselineWorkshopId,
  branchRates,
  branches,
  encodingsKey,
} from "../packages/db/prisma/learning-content/data-visualization/encodings-data";
import { encodingsReview } from "../packages/db/prisma/learning-content/data-visualization/encodings-review";
import { encodingsUnit } from "../packages/db/prisma/learning-content/data-visualization/encodings-unit";
import {
  dataVisualizationId,
  visualMaterials,
} from "../packages/db/prisma/learning-content/data-visualization/model";
import { readingFigureCatalog } from "../packages/db/prisma/learning-content/lesson-figures";
import { provisionDataVisualizationDraft } from "./provision-data-visualization";

const root = new URL(`../apps/web/public${visualMaterials}/`, import.meta.url);
const read = (name: string) =>
  readFileSync(new URL(name, root), "utf8").replaceAll("\r\n", "\n");

test("the data, two chart panels and bilingual workshop agree on rates and baselines", () => {
  const workshop = encodingsUnit.lessons.find(
    ({ key }) => key === "audit-a-cropped-chart",
  )!;
  assert.deepEqual(read("branch-service-week.csv").trim().split("\n"), [
    "branch,eligible,on_time",
    ...branches.map(
      ({ code, received, onTime }) => `${code},${received},${onTime}`,
    ),
  ]);
  const figure = readingFigureCatalog[baselineFigureId];
  assert.equal(figure.target.id, baselineWorkshopId);
  assert.deepEqual(
    figure.panels.map(({ plot }) => plot.yDomain),
    [
      [80, 100],
      [0, 100],
    ],
  );
  for (const { plot } of figure.panels) {
    assert.deepEqual(
      plot.frames[0]!.rects!.map((row) => row[3]),
      [88, 92, 90],
    );
    assert.deepEqual(
      plot.xTicks?.map(([, name]) => name[0]),
      branchRates.map(({ code }) => code),
    );
    assert.ok(
      plot.frames[0]!.rects!.every((row) => row[2] === plot.yDomain?.[0]),
    );
  }
  for (const [lang, field] of [
    ["en", "content"],
    ["vi", "contentVi"],
  ] as const) {
    const blocks = readingBlocks(workshop[field]);
    assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
    assert.ok(
      blocks.some(
        (block) =>
          block.kind === "directive" &&
          block.content === `::reading-figure ${baselineFigureId}`,
      ),
    );
    assert.match(
      blocks.find(
        ({ kind, content }) =>
          kind === "text" && content.includes("branch-service-week"),
      )!.content,
      new RegExp(`encodings-starter-${lang}\\.ipynb`),
    );
    assert.match(
      blocks.find(({ kind }) => kind === "answer")!.content,
      new RegExp(`encodings-solution-${lang}\\.ipynb`),
    );
    for (const name of [
      "branch-service-week.csv",
      `encodings-starter-${lang}.ipynb`,
      `encodings-solution-${lang}.ipynb`,
    ])
      assert.ok(isLessonPracticeFile(`${visualMaterials}/${name}`));
  }
});

test("both localized notebooks execute, expose the flawed starter, and verify the repair", () => {
  const script = `import sys
import nbformat
from pathlib import Path
import os
os.chdir(sys.argv[1])
for lang in ('en', 'vi'):
    for kind in ('starter', 'solution'):
        nb = nbformat.read(Path(f'encodings-{kind}-{lang}.ipynb'), as_version=4)
        nbformat.validate(nb)
        env = {}
        code = [cell.source for cell in nb.cells if cell.cell_type == 'code']
        for i, cell in enumerate(code):
            if kind == 'starter' and i == 3:
                try:
                    exec(cell, env)
                except AssertionError:
                    continue
                raise RuntimeError('Unchanged starter passed')
            exec(cell, env)
        assert env['base'] == {'A': 88.0, 'B': 92.0, 'C': 90.0}
        assert [list(a.get_ylim()) for a in env['axes']] == [[80.0, 100.0], [0.0, 100.0]]
        if kind == 'solution':
            assert env['new_rates'] == {'A': 88.0, 'B': 89.0, 'C': 90.0}
            assert [list(a.get_ylim()) for a in env['fig_repaired'].axes] == [[0.0, 100.0], [85.0, 95.0]]
        else:
            exec(code[2].replace('bar_min = 80','bar_min = 0').replace('dot_min, dot_max = 0, 100','dot_min, dot_max = 85, 95'), env)
            exec(code[3], env)
            exec(code[4].replace('new_b_on_time = 92','new_b_on_time = 89'), env)
            assert env['new_rates']['B'] == 89.0
        env['plt'].close('all')
        print(f'{lang} {kind} verified')`;
  const result = spawnSync(
    process.env.DATAVIZ_PYTHON ?? "python",
    ["-X", "utf8", "-c", script, fileURLToPath(root)],
    {
      env: { ...process.env, MPLBACKEND: "Agg" },
      encoding: "utf8",
      timeout: 45_000,
    },
  );
  assert.equal(result.status, 0, String(result.error ?? result.stderr));
  for (const lang of ["en", "vi"])
    for (const kind of ["starter", "solution"])
      assert.match(result.stdout, new RegExp(`${lang} ${kind} verified`));
});

test("the encodings review supports ten distinct bilingual forms", () => {
  const { blueprint, questions } = encodingsReview();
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
    assert.ok(
      publicQuestions(form).every((q) => !Object.hasOwn(q, "definition")),
    );
  }
});

const url = process.env.DATAVIZ_DATABASE_URL;
test(
  "provisioning keeps Data Visualization unpublished and preserves prior edits",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Data Visualization draft");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionDataVisualizationDraft(tx), false);
            const actor = await tx.user.create({
              data: {
                email: "dataviz-draft-fixture@example.test",
                passwordHash: "test-only",
              },
            });
            assert.equal(
              await provisionDataVisualizationDraft(tx, actor.id),
              true,
            );
            const course = await tx.course.findUniqueOrThrow({
              where: { id: dataVisualizationId },
              include: {
                enrollmentCodes: true,
                modules: {
                  include: {
                    sessions: {
                      orderBy: { order: "asc" },
                      include: {
                        learnBank: {
                          select: { _count: { select: { questions: true } } },
                        },
                      },
                    },
                  },
                },
              },
            });
            assert.equal(course.level, "INTERMEDIATE");
            assert.equal(course.isPublished, false);
            assert.equal(course.enrollmentCodes.length, 0);
            assert.deepEqual(
              course.modules.map(({ id }) => id),
              [encodingsKey],
            );
            const rows = course.modules[0]!.sessions;
            assert.deepEqual(
              rows.map(({ id }) => id),
              [
                ...encodingsUnit.lessons.map(
                  ({ key }) => `${encodingsKey}-${key}`,
                ),
                `${encodingsKey}-review`,
              ],
            );
            assert.ok(
              rows.every(({ titleVi, contentVi }) => titleVi && contentVi),
            );
            assert.ok((rows.at(-1)?.learnBank?._count.questions ?? 0) >= 100);
            const edited = await tx.session.update({
              where: { id: rows[0]!.id },
              data: { contentVi: "Phần được giảng viên chỉnh sửa." },
            });
            assert.equal(
              await provisionDataVisualizationDraft(tx, actor.id),
              false,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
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
