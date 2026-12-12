import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  guideMachineLearningConcept,
  mlConceptGuides,
} from "../packages/db/prisma/learning-content/uel/ml-concept-guides";
import {
  mlInheritedUpdates,
  mlInheritedSections,
} from "../packages/db/prisma/learning-content/uel/ml-inherited";
import {
  mlLessonCompanion,
  mlLessonNotebooks,
  mlNotebookLessonUpdates,
} from "../packages/db/prisma/learning-content/uel/ml-lesson-notebooks";
import { provisionMlConceptGuides } from "./provision-ml-concept-guides";

const prefix = "machine-learning-";
const stems = Object.keys(mlConceptGuides);
const concepts = new Set(stems.map((stem) => `${prefix}${stem}-concept`));

test("concept guides point to matching runnable notebooks without exposing answers", () => {
  for (const stem of stems) {
    const section = stem.split("-")[0] as keyof typeof mlInheritedSections;
    const id = `${prefix}${stem}`;
    const original = mlInheritedUpdates(section).find(
      (row) => row.id === `${id}-concept`,
    )!;
    const notebook = mlLessonNotebooks.find(
      ({ key }) => key === `${stem}-lesson`,
    )!;
    for (const lang of [0, 1] as const) {
      const content = guideMachineLearningConcept(
        lang ? original.contentVi : original.content,
        stem,
        lang,
      );
      for (const role of ["worked", "practice"] as const) {
        assert.ok(
          content.includes(
            `](/courses/machine-learning/sessions/${id}-${role})`,
          ),
        );
        const lesson = mlNotebookLessonUpdates().find(
          (row) => row.id === `${id}-${role}`,
        )!;
        const blocks = readingBlocks(lang ? lesson.contentVi : lesson.content);
        const comp = mlLessonCompanion(notebook);
        assert.ok(
          blocks.some(
            (b) =>
              b.kind === "text" &&
              b.content.includes(companionPath(comp, lang)),
          ),
        );
        assert.equal(
          blocks.some(
            (b) =>
              b.content.includes(companionPath(comp, lang, true)) &&
              b.kind !== "answer",
          ),
          false,
        );
        assert.equal(
          blocks.some(
            (b) =>
              b.kind === "answer" &&
              b.content.includes(companionPath(comp, lang, true)),
          ),
          role === "practice",
        );
      }
      for (const solution of [false, true]) {
        const path = `apps/web/public${companionPath(mlLessonCompanion(notebook), lang, solution)}`;
        const nb = JSON.parse(readFileSync(path, "utf8")) as {
          cells: { cell_type: string; source: string }[];
        };
        const code = nb.cells
          .filter(({ cell_type }) => cell_type === "code")
          .map(({ source }) => source)
          .join("\n\n");
        const run = spawnSync(
          process.env.PYTHON_BIN ?? "python",
          ["-X", "utf8", "-"],
          {
            input: code,
            cwd: "apps/web/public/course-materials/practice/machine-learning",
            encoding: "utf8",
            timeout: 6000,
          },
        );
        assert.equal(run.status, 0, path + ": " + (run.stderr || run.error));
        assert.equal(
          run.stdout.trimEnd().replaceAll("\r\n", "\n"),
          notebook.worked.expected +
            (solution ? `\n${notebook.solution.expected}` : ""),
          path,
        );
      }
    }
  }
});

const url = process.env.ML_CONCEPT_GUIDES_TEST_DATABASE_URL;
test(
  "updates only matching concept lessons and does not point stock content at changed workshops",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("ML concept guide rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId: "machine-learning" } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await sessions();
            const custom = before.find(
              (row) => row.id === `${prefix}${stems[0]}-practice`,
            )!;
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi + "\n\nNội dung riêng." },
            });
            assert.equal(await provisionMlConceptGuides(tx), stems.length - 1);
            assert.equal(await provisionMlConceptGuides(tx), 0);
            assert.deepEqual(
              await tx.session.findUnique({
                where: { id: `${prefix}${stems[0]}-concept` },
                include: { learnExercise: true },
              }),
              before.find((row) => row.id === `${prefix}${stems[0]}-concept`),
            );
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: custom.contentVi },
            });
            assert.equal(await provisionMlConceptGuides(tx), 1);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [i, row] of after.entries()) {
              const previous = before[i]!;
              const stem = row.id.slice(prefix.length, -"-concept".length);
              assert.deepEqual(
                row,
                concepts.has(row.id)
                  ? {
                      ...previous,
                      content: guideMachineLearningConcept(
                        previous.content!,
                        stem,
                        0,
                      ),
                      contentVi: guideMachineLearningConcept(
                        previous.contentVi!,
                        stem,
                        1,
                      ),
                    }
                  : previous,
              );
            }
            await validateCourseAssessments(tx, "machine-learning");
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
