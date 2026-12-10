import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { withAuditedEconomicsReading } from "../packages/db/prisma/learning-content/economics-assigned-readings";
import {
  legacyMicroReadingFocus,
  legacyMicroResources,
  microResources,
} from "../packages/db/prisma/learning-content/microeconomics/resource-plan";
import {
  microTheory,
  withMicroTheory,
} from "../packages/db/prisma/learning-content/microeconomics/theory-first";
import { readingLink } from "../packages/db/prisma/learning-content/reading-guides";
import { provisionMicroeconomicsTheory } from "./provision-microeconomics-theory";

const courseId = "microeconomics";
const idFor = (topic: string) => `${courseId}-${topic}`;
const pdfs = (body: string) =>
  [...body.matchAll(/\/further-reading\/(micro-[\w-]+)\.pdf/g)].map(
    (m) => m[1],
  );
const audited = (
  key: string,
  body: string,
  lang: 0 | 1,
  placement: "stored" | "learner" = "learner",
) =>
  withAuditedEconomicsReading(
    courseId,
    idFor(key.split("-")[0]!),
    idFor(key),
    body,
    lang,
    placement,
  )!;

test("moving exact Microeconomics readings is idempotent and removes only the old stock placements", () => {
  for (const lang of [0, 1] as const) {
    const example = lang ? "## Ví dụ có lời giải" : "## Worked example";
    const oldPrefix = lang ? "Đọc thêm: " : "Further reading: ";
    for (const [key, file] of Object.entries(legacyMicroResources)) {
      if (!file || microResources[key] === file) continue;
      const target = Object.keys(microResources).find(
        (key) => microResources[key] === file,
      )!;
      const original = `Theory\n\n${example}\n\nCase\n\n[Instructor link](https://example.org/notes)`;
      const legacy = legacyMicroReadingFocus[file]?.[lang];
      const previous = audited(key, original, lang, "stored");
      assert.equal(audited(key, previous, lang), original);
      if (legacy)
        assert.equal(
          audited(
            key,
            original +
              "\n\n" +
              oldPrefix +
              readingLink(file, lang) +
              " " +
              legacy,
            lang,
          ),
          original,
        );
      const moved = audited(target, original, lang);
      assert.deepEqual(pdfs(moved), [file]);
      assert(moved.indexOf(file) < moved.indexOf(example));
      assert.equal(audited(target, moved, lang), moved);
      assert(moved.endsWith("[Instructor link](https://example.org/notes)"));
    }
  }
});

test("the new model explanation comes before the figure and leaves the worked case and answer intact", () => {
  for (const lang of [0, 1] as const) {
    const example = lang ? "## Ví dụ có lời giải" : "## Worked example";
    const figure = "![Axis and slope](/figure.svg)";
    const tail = `${example}\n\nExample\n\n::reading-answer\n\nAnswer\n\n::end-reading-answer`;
    const body = withMicroTheory(
      microTheory["markets-market-boundary"],
      `Theory\n\n${figure}\n\n${tail}`,
      lang,
    );
    assert(
      body.indexOf(microTheory["markets-market-boundary"].text[lang]) <
        body.indexOf(figure),
    );
    assert(body.endsWith(tail));
  }
});

const url = process.env.LEARN_MICRO_THEORY_DATABASE_URL;
test(
  "preserve all Microeconomics sessions, assessments and learner records on populated PostgreSQL",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const snapshot = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
                include: {
                  learnExercise: true,
                  learnBank: {
                    include: { questions: { orderBy: { id: "asc" } } },
                  },
                },
              });
            const before = await snapshot();
            const find = (key: string) =>
              before.find((session) => session.id === idFor(key))!;
            const targetIds = Object.keys(microTheory);
            const edited = find("consumer-concept-workshop");
            const complete = find("markets-price-elasticity");
            const exam = before.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            );
            const rules = exam?.learnExercise?.blueprint;
            assert(
              edited.contentVi &&
                exam?.learnExercise &&
                exam.learnBank &&
                validRules(rules),
            );
            const draw = drawQuestions(
              rules,
              exam.learnBank.questions as BankQuestion[],
              new Set(),
              (rows) => rows,
            );
            const question = draw.find((q) => q.kind === "SINGLE_CHOICE");
            assert(question);
            const student = await tx.user.create({
              data: {
                email: "micro-theory@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: student.id, progressPercentage: 33 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: student.id,
                sessionId: complete.id,
                method: "READING_TIME",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: student.id,
                sessionId: edited.id,
                readingSeconds: 92,
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: exam.learnExercise.id,
                deadlineAt: new Date("2027-01-01T10:00:00Z"),
                questions: JSON.parse(JSON.stringify(draw)),
                answers: { [question.id]: "1" },
              },
            });
            const update = (contentVi: string) =>
              tx.session.update({
                where: { id: edited.id },
                data: { contentVi },
              });
            const custom =
              edited.contentVi + "\n\nGhi chú riêng của giảng viên.";
            await update(custom);
            assert.equal(
              await provisionMicroeconomicsTheory(tx),
              targetIds.length - 1,
            );
            assert.equal(await provisionMicroeconomicsTheory(tx), 0);
            const preserved = await tx.session.findUniqueOrThrow({
              where: { id: edited.id },
            });
            assert.equal(preserved.content, edited.content);
            assert.equal(preserved.contentVi, custom);
            await update(edited.contentVi);
            assert.equal(await provisionMicroeconomicsTheory(tx), 1);
            assert.equal(await provisionMicroeconomicsTheory(tx), 0);
            const after = await snapshot();
            assert.equal(after.length, before.length);
            assert.equal(
              after.filter(
                ({ learnBank, learnExercise }) => learnBank && learnExercise,
              ).length,
              28,
            );
            const seen = [new Set<string>(), new Set<string>()] as const;
            const changed = [];
            for (const [i, original] of before.entries()) {
              const { content: en, contentVi: vi, ...unchanged } = original;
              const { content, contentVi, ...rest } = after[i]!;
              assert.deepEqual(rest, unchanged, original.id);
              const key = original.id.slice(courseId.length + 1);
              if (en !== content || vi !== contentVi) {
                changed.push(key);
                assert(en && vi && content && contentVi);
                const theory = microTheory[key as keyof typeof microTheory];
                assert.equal(content, withMicroTheory(theory, en, 0));
                assert.equal(contentVi, withMicroTheory(theory, vi, 1));
              }
              for (const [lang, body] of [
                [0, content],
                [1, contentVi],
              ] as const) {
                if (!body) continue;
                const visible = withAuditedEconomicsReading(
                  courseId,
                  original.moduleId,
                  original.id,
                  body,
                  lang,
                )!;
                const file = microResources[key];
                assert.deepEqual(
                  pdfs(visible),
                  file ? [file] : [],
                  original.id,
                );
                if (!file) continue;
                assert(!seen[lang].has(file), file);
                seen[lang].add(file);
                const caseAt = visible.search(
                  lang
                    ? /^## (?:Ví dụ có lời giải|Tình huống có lời giải|Chi phí ảnh hưởng đến bên thứ ba)$/m
                    : /^## (?:Worked example|Walk through the case|The spillover)$/m,
                );
                assert(caseAt > visible.indexOf(file), original.id);
              }
            }
            assert.deepEqual(changed.sort(), targetIds.sort());
            assert.deepEqual(
              seen.map((files) => files.size),
              [11, 11],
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
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: {
                    userId: student.id,
                    sessionId: edited.id,
                  },
                },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            throw new Rollback();
          },
          { timeout: 30_000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
