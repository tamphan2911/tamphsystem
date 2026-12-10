import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  mlTheoryBody,
  mlTheoryFirst,
} from "../packages/db/prisma/learning-content/uel/ml-theory-first";
import { provisionMlTheoryFirst } from "./provision-ml-theory-first";

const courseId = "machine-learning";
const topics = Object.entries(mlTheoryFirst);
const idFor = (topic: string) => `${courseId}-${topic}-concept`;

test("each ML opening teaches the model and assigns one distinct passage before the worked material", () => {
  assert.equal(new Set(topics.map(([, theory]) => theory.page)).size, 8);
  const example = "```python\nprint(1)\n```";
  for (const [topic, theory] of topics) {
    for (const lang of [0, 1] as const) {
      const body = mlTheoryBody(theory, example, lang);
      assert.ok(
        body.startsWith(
          lang ? "## Định nghĩa và phạm vi" : "## Definition and scope",
        ),
        topic,
      );
      const positions = [
        theory.definition[lang],
        theory.mechanism[lang],
        theory.limits[lang],
        `#page=${theory.page}`,
        theory.reading[lang],
        example,
      ].map((part) => body.indexOf(part));
      assert.ok(
        positions.every(
          (at, i) => at >= 0 && (i === 0 || at > positions[i - 1]!),
        ),
        topic,
      );
      assert.ok(body.endsWith(example), topic);
    }
  }
});

const url = process.env.LEARN_ML_THEORY_DATABASE_URL;
test(
  "update eight stock ML readings without changing sequence, exercises, progress or frozen attempts",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const scope = { module: { courseId } };
            const selection = {
              where: scope,
              orderBy: { id: "asc" },
              include: {
                learnExercise: true,
                learnBank: {
                  include: { questions: { orderBy: { id: "asc" } } },
                },
              },
            } as const;
            const before = await tx.session.findMany(selection);
            const edited = before.find((row) => row.id === idFor("svm-margin"));
            const completed = before.find(
              (row) => row.id === idFor("bayes-bayes-rule"),
            );
            const midterm = before.find(
              (row) => row.assessmentKind === "MIDTERM",
            );
            assert.ok(edited?.contentVi && completed && midterm?.learnExercise);
            assert.ok(midterm.learnBank?.questions.length);
            const student = await tx.user.create({
              data: {
                email: "ml-theory-rehearsal@example.test",
                passwordHash: "not-a-login",
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId,
                sessionId: completed.id,
                method: "READING_TIME",
              },
            });
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: midterm.learnExercise.id,
                deadlineAt: new Date("2027-01-01T10:00:00Z"),
                questions: [{ id: "frozen-ml", prompt: "Saved question" }],
                answers: { "frozen-ml": "1" },
              },
            });
            const custom =
              edited.contentVi + "\n\nGhi chú riêng của giảng viên.";
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: custom },
            });
            assert.equal(await provisionMlTheoryFirst(tx), 7);
            assert.equal(await provisionMlTheoryFirst(tx), 0);
            const preserved = await tx.session.findUniqueOrThrow({
              where: { id: edited.id },
            });
            assert.equal(preserved.content, edited.content);
            assert.equal(preserved.contentVi, custom);
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi },
            });
            assert.equal(await provisionMlTheoryFirst(tx), 1);
            assert.equal(await provisionMlTheoryFirst(tx), 0);

            const expected = new Map(
              topics.map(([topic, theory]) => [idFor(topic), theory]),
            );
            const after = await tx.session.findMany(selection);
            assert.equal(after.length, before.length);
            const changed: string[] = [];
            for (const [i, row] of before.entries()) {
              const theory = expected.get(row.id);
              if (!theory) {
                assert.deepEqual(after[i], row);
                continue;
              }
              assert.ok(row.content && row.contentVi);
              const following = before
                .filter(
                  (candidate) =>
                    candidate.moduleId === row.moduleId &&
                    candidate.order > row.order,
                )
                .sort((a, b) => a.order - b.order);
              assert.equal(
                following[0]?.id,
                row.id.replace(/-concept$/, "-worked"),
              );
              assert.equal(
                following[1]?.id,
                row.id.replace(/-concept$/, "-practice"),
              );
              assert.deepEqual(after[i], {
                ...row,
                content: mlTheoryBody(theory, row.content, 0),
                contentVi: mlTheoryBody(theory, row.contentVi, 1),
              });
              changed.push(row.id);
            }
            assert.deepEqual(changed.sort(), [...expected.keys()].sort());
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
            );
            throw new Rollback();
          },
          { timeout: 20_000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
