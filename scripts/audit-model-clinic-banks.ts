import assert from "node:assert/strict";
import { PrismaClient, type Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules, slotKey } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  clinicLesson,
  clinicOpening,
  modelClinics,
} from "../packages/db/prisma/learning-content/model-clinics";
import { clinicQuestions } from "./provision-model-clinics";
import { miningAssessmentMarker } from "../packages/db/prisma/learning-content/mining-depth/assessment/bank";

const normal = (text: string) =>
  text.normalize("NFC").trim().toLowerCase().replace(/\s+/g, " ");
const strings = (values: unknown): values is string[] =>
  Array.isArray(values) &&
  !!values.length &&
  values.every((x) => typeof x === "string" && x.trim());
const object = (value: Prisma.JsonValue | null) =>
  value && typeof value === "object" && !Array.isArray(value) ? value : {};

async function audit(tx: Prisma.TransactionClient, courseId: string) {
  const clinics = modelClinics[courseId]!;
  const revisedMining =
    courseId === "data-mining" &&
    !!(await tx.learnProvisioning.findUnique({ where: { key: miningAssessmentMarker } }));
  await validateCourseAssessments(tx, courseId);
  const course = await tx.course.findUniqueOrThrow({
    where: { id: courseId },
    select: {
      modules: {
        select: {
          id: true,
          sessions: { select: { id: true, content: true, contentVi: true } },
        },
      },
    },
  });
  assert.deepEqual(
    course.modules.map(({ id }) => id).sort(),
    clinics.map(({ module }) => module).sort(),
  );
  for (const clinic of clinics) {
    const module = course.modules.find(({ id }) => id === clinic.module)!;
    const lesson = module.sessions.find(
      ({ id }) => id === clinicLesson(clinic),
    );
    const marker = "::reading-figure clinic-" + clinic.key;
    assert.equal(lesson?.content?.split(marker).length, 2, clinic.key);
    assert.equal(lesson?.contentVi?.split(marker).length, 2, clinic.key);
    const opening = module.sessions.find(
      ({ id }) => id === clinicOpening(courseId, clinic),
    );
    assert(
      opening?.content?.includes(
        "](/courses/" + courseId + "/sessions/" + lesson!.id + ")",
      ),
      clinic.key,
    );
    assert(
      opening?.contentVi?.includes(
        "](/courses/" + courseId + "/sessions/" + lesson!.id + ")",
      ),
      clinic.key,
    );
  }
  const assessments = await tx.session.findMany({
    where: { module: { courseId }, assessmentKind: { not: null } },
    select: {
      id: true,
      learnExercise: { select: { blueprint: true } },
      learnBank: { select: { id: true, questions: true } },
    },
  });
  let count = 0;
  let clinicCount = 0;
  for (const { id, learnBank: bank, learnExercise } of assessments) {
    const rules = learnExercise?.blueprint;
    assert(validRules(rules) && bank, id);
    const rows = new Map(bank.questions.map((row) => [row.id, row]));
    const exact = new Set<string>();
    for (const q of bank.questions) {
      const en = object(q.definition);
      const vi = object(q.definitionVi);
      assert(
        q.prompt.trim() && q.promptVi?.trim() && Object.keys(vi).length > 0,
        q.id,
      );
      if (q.kind === "MATCHING") {
        assert(
          Array.isArray(en.pairs) &&
            Array.isArray(vi.pairs) &&
            en.pairs.length >= 2 &&
            en.pairs.length === vi.pairs.length,
          q.id,
        );
        for (const pairs of [en.pairs, vi.pairs]) {
          const seenLeft = new Set<string>();
          const seenRight = new Set<string>();
          for (const pair of pairs) {
            const { left, right } = object(pair);
            assert(
              typeof left === "string" &&
                left.trim() &&
                typeof right === "string" &&
                right.trim(),
              q.id,
            );
            assert(
              !seenLeft.has(normal(left)) && !seenRight.has(normal(right)),
              q.id,
            );
            seenLeft.add(normal(left));
            seenRight.add(normal(right));
          }
        }
      } else if (q.kind === "SHORT_ANSWER") {
        assert(strings(en.accepted) && strings(vi.accepted), q.id);
      } else if (q.kind !== "ESSAY") {
        assert(
          strings(en.options) &&
            strings(vi.options) &&
            en.options.length === vi.options.length,
          q.id,
        );
        const optionCount = en.options.length;
        assert.equal(new Set(en.options.map(normal)).size, optionCount, q.id);
        assert.equal(
          new Set(vi.options.map(normal)).size,
          vi.options.length,
          q.id,
        );
        assert(
          Array.isArray(en.correct) &&
            en.correct.every(
              (i) =>
                typeof i === "number" &&
                Number.isInteger(i) &&
                i >= 0 &&
                i < optionCount,
            ),
          q.id,
        );
        assert.equal(new Set(en.correct).size, en.correct.length, q.id);
        assert(
          q.kind === "MULTIPLE_CHOICE"
            ? en.correct.length >= 2 && en.correct.length < optionCount
            : en.correct.length === 1,
          q.id,
        );
        assert.deepEqual(en.correct, vi.correct, q.id);
      }
      const fingerprint = JSON.stringify([slotKey(q), normal(q.prompt), en]);
      assert(!exact.has(fingerprint), "Exact duplicate question: " + q.id);
      exact.add(fingerprint);
    }
    for (const clinic of revisedMining ? [] : clinics) {
      for (const expected of clinicQuestions(clinic, rules, id, bank.id)) {
        const actual = rows.get(expected.id!);
        assert(actual, expected.id);
        const {
          bankId,
          kind,
          poolKey,
          difficulty,
          prompt,
          promptVi,
          definition,
          definitionVi,
        } = actual;
        assert.deepEqual(
          {
            id: actual.id,
            bankId,
            kind,
            poolKey,
            difficulty,
            prompt,
            promptVi,
            definition,
            definitionVi,
          },
          expected,
        );
        clinicCount++;
      }
    }
    count += rows.size;
  }
  return {
    courseId,
    sections: clinics.length,
    banks: assessments.length,
    questions: count,
    clinicPlacements: clinicCount,
  };
}

const db = new PrismaClient();
(async () => {
  for (const courseId of Object.keys(modelClinics)) {
    console.info(await db.$transaction((tx) => audit(tx, courseId)));
  }
})()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
