import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { assessmentPlacement, courseSequence } from "../apps/web/sites/learn/lib/assessmentStructure";
import { drawQuestions, hasRotationCapacity, publicQuestions, validRules, type BankQuestion } from "../apps/web/sites/learn/lib/exerciseRules";
import { projectRubricFor, projectSlotsFor, requiresProjectInstructor } from "../apps/web/sites/learn/lib/projectRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { ethicsSections } from "../packages/db/prisma/learning-content/professional-ethics/curriculum";
import { ethicsCases } from "../packages/db/prisma/learning-content/professional-ethics/case-files";
import { ethicsFigures } from "../packages/db/prisma/learning-content/professional-ethics/figures";
import { ethicsCapstoneId, ethicsId, ethicsReadHref, ethicsSessionId } from "../packages/db/prisma/learning-content/professional-ethics/model";
import { buildEthicsModules, provisionProfessionalEthics, remasterProfessionalEthics } from "./provision-professional-ethics";

test("BFFH066 publishes a theory-first bilingual learning path with real assigned files", () => {
  const modules = buildEthicsModules();
  const sessions = modules.flatMap((m) => m.sessions.create);
  const ids = new Set(sessions.map(({ id }) => id));
  assert.equal(ids.size, 55);
  assert.equal(modules.length, 8);
  assert.equal(sessions.filter(({ type }) => type === "LESSON_TEXT").length, 19);
  for (const [index, { sessions }] of modules.entries()) {
    const section = ethicsSections[index]!;
    assert.equal(sessions.create[0]?.type, "LESSON_INTRODUCTION");
    assert.deepEqual(sessions.create.slice(1, section.lessons.length + 1).map(({ type }) => type), section.lessons.map(() => "LESSON_TEXT"));
    const workshop = sessions.create[section.lessons.length + 1]!;
    assert.equal(workshop.type, "LESSON_WORKSHOP");
    assert.equal(readingBlocks(workshop.content!).at(-1)?.kind, "answer");
    const path = ethicsReadHref(section.key);
    assert.equal(readFileSync("apps/web/public" + path).subarray(0, 5).toString(), "%PDF-");
    for (const lang of [0, 1] as const) {
      const field = lang ? "contentVi" : "content";
      const open = sessions.create[0]![lang ? "contentVi" : "content"]!;
      assert(open.includes(path));
      assert(open.includes("CC BY 4.0"));
      assert(open.includes(section.reading.source));
      const practice = sessions.create.find(({ id }) => id === ethicsSessionId(section.key, "practice"))![lang ? "contentVi" : "content"]!;
      assert.equal(readingBlocks(practice).filter(({ kind }) => kind === "answer").length, 4);
      const documented = ethicsCases[section.key as keyof typeof ethicsCases];
      assert(open.includes(documented.title[lang]));
      assert(workshop[field]!.includes(documented.url));
      assert.equal(readingBlocks(workshop[field]!).filter(({ kind }) => kind === "answer").length, 2);
      for (const { check } of section.lessons) assert(!practice.includes(check[0][lang]));
      for (const session of sessions.create) {
        const content = session[lang ? "contentVi" : "content"]!;
        assert(content.trim().length >= 120, session.id);
        if (session.type === "LESSON_TEXT") {
          const theory = content.indexOf(lang ? "## Khái niệm và phạm vi" : "## Definition and scope");
          const example = content.indexOf(lang ? "## Phân tích ví dụ" : "## Worked example");
          assert(theory >= 0 && example > theory, session.id);
          assert(content.trim().split(/\s+/).length >= 200, session.id);
          assert.equal(readingBlocks(content).filter(({ kind }) => kind === "answer").length, 2, session.id);
        }
        if (session.type === "PROJECT" || session.id?.endsWith("-group-presentation")) {
          assert(readingBlocks(content).some(({ kind }) => kind === "answer"));
        }
        for (const [, lessonId] of content.matchAll(new RegExp(`/courses/${ethicsId}/sessions/([a-z-]+)`, "g"))) assert(ids.has(lessonId), lessonId);
        for (const [, marker] of content.matchAll(/^::reading-figure ([a-z-]+)$/gm)) assert.deepEqual(ethicsFigures[marker as keyof typeof ethicsFigures].target, { id: session.id });
      }
    }
  }
  assert.equal(projectSlotsFor(ethicsCapstoneId).length, 2);
  assert.equal(projectRubricFor(ethicsCapstoneId).length, 5);
  assert(requiresProjectInstructor(ethicsCapstoneId));
});

test("all ten BFFH066 assessments have bilingual ten-attempt rotation and private grading keys", () => {
  const modules = buildEthicsModules();
  const placement = assessmentPlacement(modules.map((m) => ({ ...m, sessions: m.sessions.create })));
  assert.equal(placement?.midtermModuleId, `${ethicsId}-markets`);
  const rows = modules.flatMap((m) => m.sessions.create).filter(({ assessmentKind }) => assessmentKind);
  assert.equal(rows.length, 10);
  assert.equal(rows.reduce((n, row) => n + (row.learnBank!.create!.questions!.createMany!.data as BankQuestion[]).length, 0), 960);
  for (const row of rows) {
    const rules = row.learnExercise!.create!.blueprint;
    const questions = row.learnBank!.create!.questions!.createMany!.data as BankQuestion[];
    assert(validRules(rules));
    assert(hasRotationCapacity(rules, questions));
    const signatures = new Set(questions.map((q) => `${q.poolKey}:${q.kind}:${q.difficulty}:${q.prompt}`));
    assert.equal(signatures.size, questions.length);
    for (const q of questions) {
      assert(q.promptVi && q.prompt !== q.promptVi);
      if (q.kind === "ESSAY") {
        assert.equal(q.definition.rubric?.length, 4);
        assert.equal(q.definitionVi?.rubric?.length, 4);
      } else {
        assert.equal(new Set(q.definition.options).size, q.definition.options?.length);
        assert.deepEqual(q.definition.correct, q.definitionVi?.correct);
      }
    }
    const excluded = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const draw = drawQuestions(rules, questions, excluded, (values) => values);
      assert.equal(draw.length, rules.reduce((n, r) => n + r.count, 0));
      assert(draw.every((q) => q.vi && !excluded.has(q.id)));
      assert(publicQuestions(draw).every((q) => !Object.hasOwn(q, "definition")));
      draw.forEach(({ id }) => excluded.add(id));
    }
  }
});

const databaseUrl = process.env.ETHICS_TEST_DATABASE_URL;
test("BFFH066 installs within one PostgreSQL transaction and reruns without duplicates", { skip: !databaseUrl }, async () => {
  assert.equal(new URL(databaseUrl!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: databaseUrl });
  const rollback = new Error("discard the local BFFH066 fixture");
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const { id } = await tx.user.findFirstOrThrow({ select: { id: true } });
      assert.equal(await provisionProfessionalEthics(tx, id), true);
      assert.equal(await provisionProfessionalEthics(tx, id), false);
      assert.equal(await remasterProfessionalEthics(tx), false);
      const course = await tx.course.findUniqueOrThrow({ where: { id: ethicsId }, select: { isPublished: true, _count: { select: { enrollmentCodes: true } } } });
      assert(course.isPublished);
      assert.equal(course._count.enrollmentCodes, 1);
      const sequence = await courseSequence(tx, ethicsId);
      assert.equal(sequence.flatMap(({ sessions }) => sessions).length, 55);
      assert.equal(await tx.learnBankQuestion.count({ where: { bank: { session: { module: { courseId: ethicsId } } } } }), 960);
      // Simulate an existing v1 install and verify only the course prose is updated.
      await tx.learnProvisioning.delete({ where: { key: `learn-content:${ethicsId}:bffh066-remaster-v2` } });
      const sampleId = ethicsSessionId("integrity", "standards");
      await tx.session.update({ where: { id: sampleId }, data: { content: "v1 English", contentVi: "v1 Vietnamese" } });
      const bankIds = () => tx.learnTestBank.findMany({ where: { session: { module: { courseId: ethicsId } } }, select: { id: true }, orderBy: { id: "asc" } });
      const before = await bankIds();
      assert.equal(await remasterProfessionalEthics(tx), true);
      assert.equal(await remasterProfessionalEthics(tx), false);
      const sample = await tx.session.findUniqueOrThrow({ where: { id: sampleId } });
      assert(sample.content?.includes("## Worked example"));
      assert(sample.contentVi?.includes("## Phân tích ví dụ"));
      assert.deepEqual(await bankIds(), before);
      throw rollback;
    }, { timeout: 25000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
