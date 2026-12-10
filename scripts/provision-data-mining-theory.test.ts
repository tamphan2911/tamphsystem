import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  type BankQuestion,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  miningTheory,
  withMiningTheory,
} from "../packages/db/prisma/learning-content/uel/data-mining-theory";
import { provisionDataMiningTheory } from "./provision-data-mining-theory";

const courseId = "data-mining";
const idFor = (topic: string) => `${courseId}-${topic}`;
const concepts = Object.keys(miningTheory).map((topic) =>
  idFor(topic + "-concept"),
);
const early = [
  "similarity-distance-concept",
  "text-uel-mining-text-reading",
].map(idFor);
const notebook = idFor("text-text-notebook");
const webWorkshop = idFor("web-uel-mining-web-code");
const expectedIds = [...concepts, ...early, notebook, webWorkshop].sort();
const headings = [
  "## Definition and scope",
  "## Định nghĩa và phạm vi",
] as const;
const urls = (body: string) =>
  [...body.matchAll(/\]\((https?:[^)]+)\)/g)].map((match) => match[1]);

test("foundation and exact reading precede a case in both languages without duplicating an assigned passage", () => {
  for (const topic of ["features-pca", "web-coverage"] as const) {
    const theory = miningTheory[topic];
    for (const lang of [0, 1] as const) {
      const original = lang
        ? "## Tình huống cần xử lý\n\nDữ liệu"
        : "## The decision\n\nCase inputs";
      const retained =
        "[Textbook](https://example.org/chapter). Check the passage.";
      const input =
        topic === "features-pca"
          ? original +
            (lang
              ? "\n\n## Đọc thêm (tiếng Anh)\n\n"
              : "\n\n## Related reading\n\n") +
            retained
          : original;
      const body = withMiningTheory(theory, input, lang);
      assert(body.startsWith(headings[lang]));
      assert(body.endsWith(original));
      assert.equal(urls(body).length, 1);
      assert(
        body.indexOf(theory.definition[lang]) <
          body.indexOf(theory.reasoning[lang]),
      );
      assert(
        body.indexOf(theory.reasoning[lang]) <
          body.indexOf(theory.limits[lang]),
      );
      assert(body.indexOf(theory.limits[lang]) < body.indexOf(urls(body)[0]!));
    }
  }
});

const url = process.env.LEARN_MINING_THEORY_DATABASE_URL;
test(
  "populated Data Mining refresh preserves the no-code path, instructor edits, banks, completion and an actual saved draw",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const query = {
              where: { module: { courseId } },
              orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
              include: {
                learnExercise: true,
                learnBank: {
                  include: { questions: { orderBy: { id: "asc" } } },
                },
              },
            } as const;
            const snapshot = () =>
              tx.session.findMany({ ...query, orderBy: [...query.orderBy] });
            const before = await snapshot();
            const edited = before.find(
              (s) => s.id === idFor("features-pca-concept"),
            );
            const midterm = before.find((s) => s.assessmentKind === "MIDTERM");
            assert(
              edited?.contentVi && midterm?.learnExercise && midterm.learnBank,
            );
            const draw = drawQuestions(
              midterm.learnExercise.blueprint as Rule[],
              midterm.learnBank.questions as BankQuestion[],
              new Set(),
              (rows) => rows,
            );
            const question = draw.find((q) => q.kind === "SINGLE_CHOICE");
            assert(question);
            const student = await tx.user.create({
              data: {
                email: "mining-foundations@example.test",
                passwordHash: "not-a-login",
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId,
                sessionId: idFor("workflow-grain-concept"),
                method: "READING_TIME",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: midterm.learnExercise.id,
                deadlineAt: new Date("2027-01-01T10:00:00Z"),
                questions: JSON.parse(JSON.stringify(draw)),
                answers: { [question.id]: "1" },
              },
            });
            const modifyTranslation = (contentVi: string) =>
              tx.session.update({
                where: { id: edited.id },
                data: { contentVi },
              });
            const custom =
              edited.contentVi + "\n\nGhi chú riêng của giảng viên.";
            await modifyTranslation(custom);
            assert.equal(
              await provisionDataMiningTheory(tx),
              expectedIds.length - 1,
            );
            assert.equal(await provisionDataMiningTheory(tx), 0);
            const preserved = await tx.session.findUniqueOrThrow({
              where: { id: edited.id },
            });
            assert.equal(preserved.content, edited.content);
            assert.equal(preserved.contentVi, custom);
            await modifyTranslation(edited.contentVi);
            assert.equal(await provisionDataMiningTheory(tx), 1);
            assert.equal(await provisionDataMiningTheory(tx), 0);
            const after = await snapshot();
            assert.equal(after.length, before.length);
            assert.equal(
              after.filter((s) => s.learnBank && s.learnExercise).length,
              11,
            );
            const changed: string[] = [];
            for (const [i, original] of before.entries()) {
              const { content, contentVi, ...unchanged } = original;
              const { content: en, contentVi: vi, ...rest } = after[i]!;
              assert.deepEqual(rest, unchanged, original.id);
              assert(
                !rest.codingLanguage &&
                  !rest.initialCode &&
                  rest.type !== "EXERCISE_CODING",
                original.id,
              );
              if (rest.type !== "LESSON_EXPLORATION")
                assert.doesNotMatch(
                  (en ?? "") + (vi ?? ""),
                  /^```python\s*$/m,
                  original.id,
                );
              if (en === content && vi === contentVi) continue;
              changed.push(original.id);
              assert(en && vi && content && contentVi);
              if (!concepts.includes(original.id)) continue;
              const next = after[i + 1];
              assert.equal(
                next?.id,
                original.id.replace(/-concept$/, "-worked"),
              );
              assert.equal(
                after[i + 2]?.id,
                original.id.replace(/-concept$/, "-practice"),
              );
              for (const [lang, oldBody, newBody] of [
                [0, content, en],
                [1, contentVi, vi],
              ] as const) {
                assert(newBody.startsWith(headings[lang]), original.id);
                const links = urls(newBody);
                assert.equal(links.length, new Set(links).size, original.id);
                for (const link of urls(oldBody))
                  assert(links.includes(link), original.id);
              }
            }
            assert.deepEqual(changed.sort(), expectedIds);
            const findAt = (name: string) =>
              after.findIndex((s) => s.id === idFor(name));
            const find = (name: string) => after[findAt(name)]!;
            const workshop = find("web-uel-mining-web-code");
            for (const body of [workshop.content!, workshop.contentVi!]) {
              assert.deepEqual(urls(body), [
                "https://w3c.github.io/dwbp/bp.html#provenance",
              ]);
            }
            assert(
              findAt("similarity-distance-concept") <
                findAt("similarity-watch-4b5d3muPQmA"),
            );
            assert.match(
              find("similarity-distance-concept").content!,
              /## From distance to clusters[\s\S]+nearest center/,
            );
            assert(
              findAt("generalization-errors-concept") <
                findAt("generalization-uel-mining-generalization-code"),
            );
            assert.match(
              find("generalization-errors-concept").content!,
              /chronological|keep a later cohort separate/,
            );
            const text = find("text-uel-mining-text-reading");
            assert(
              text.content!.indexOf("Term frequency") <
                text.content!.indexOf("## Worked example"),
            );
            assert(
              text.contentVi!.indexOf("Tần số từ") <
                text.contentVi!.indexOf("## Ví dụ có lời giải"),
            );
            const savedNotebook = find("text-text-notebook");
            const code = (body: string) =>
              /^```python\n([\s\S]+?)\n```$/m.exec(body)?.[1];
            const program = code(savedNotebook.content!);
            assert(program);
            assert.equal(program, code(savedNotebook.contentVi!));
            assert.equal(
              program,
              code(before[findAt("text-text-notebook")]!.content!),
            );
            assert.equal(savedNotebook.type, "LESSON_EXPLORATION");
            assert.match(
              savedNotebook.content!,
              /optional[\s\S]+Anaconda Navigator[\s\S]+Jupyter Notebook/,
            );
            const run = spawnSync(
              process.env.PYTHON_BIN ?? "python",
              ["-c", program],
              { encoding: "utf8", timeout: 15_000 },
            );
            assert.equal(run.status, 0, run.error?.message ?? run.stderr);
            assert.deepEqual(
              run.stdout.match(/First two equal: (True|False)/g),
              ["First two equal: True", "First two equal: False"],
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            throw new Rollback();
          },
          { timeout: 25_000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
