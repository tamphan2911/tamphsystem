import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  validRules,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  clinicLesson,
  clinicOpening,
  modelClinics,
} from "../packages/db/prisma/learning-content/model-clinics";
import {
  clinicHeader,
  clinicText,
  openingHeader,
  type Clinic,
} from "../packages/db/prisma/learning-content/model-clinics/model";
import { previousMiningAssessmentMarker } from "../packages/db/prisma/learning-content/mining-depth/assessment/bank";

const selectContent = { id: true, content: true, contentVi: true } as const;

export function clinicQuestions(
  clinic: Clinic,
  rules: readonly Rule[],
  testId: string,
  bankId: string,
): Prisma.LearnBankQuestionCreateManyInput[] {
  const slot = (
    kind: Rule["kind"],
    difficulties: readonly Rule["difficulty"][],
  ) =>
    difficulties
      .map((difficulty) =>
        rules.find(
          (rule) =>
            rule.kind === kind &&
            rule.poolKey === clinic.module &&
            rule.difficulty === difficulty,
        ),
      )
      .find(Boolean);
  const make = (
    item: Clinic["check"] | NonNullable<Clinic["applied"]>,
    rule: Rule,
    suffix: string,
  ) => {
    const correct =
      typeof item.correct === "number" ? [item.correct] : [...item.correct];
    return {
      id: testId + "-model-clinic-v1-" + clinic.key + suffix,
      bankId,
      poolKey: clinic.module,
      kind: rule.kind,
      difficulty: rule.difficulty,
      prompt: item.prompt[0],
      promptVi: item.prompt[1],
      definition: { options: item.options.map((option) => option[0]), correct },
      definitionVi: {
        options: item.options.map((option) => option[1]),
        correct,
      },
    };
  };
  const easy = slot("SINGLE_CHOICE", ["EASY"]);
  const applied = clinic.applied && slot("MULTIPLE_CHOICE", ["MEDIUM", "HARD"]);
  return [
    ...(easy ? [make(clinic.check, easy, "")] : []),
    ...(clinic.applied && applied
      ? [make(clinic.applied, applied, "-applied")]
      : []),
  ];
}

export async function provisionModelClinics(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(hashtext('learn-model-clinics-v1'))`;
  const report: Record<
    string,
    { lessons: number; openings: number; questions: number }
  > = {};
  for (const [courseId, clinics] of Object.entries(modelClinics)) {
    const revisedMining =
      courseId === "data-mining" &&
      !!(await tx.learnProvisioning.findUnique({ where: { key: previousMiningAssessmentMarker } }));
    const course = await tx.course.findUnique({
      where: { id: courseId },
      select: { isPublished: true },
    });
    if (!course?.isPublished) continue;
    const counts = { lessons: 0, openings: 0, questions: 0 };
    const active: Clinic[] = [];
    const sessions = await tx.session.findMany({
      where: {
        module: { courseId },
        id: {
          in: clinics.flatMap((clinic) => [
            clinicLesson(clinic),
            clinicOpening(courseId, clinic),
          ]),
        },
        assessmentKind: null,
      },
      select: { ...selectContent, moduleId: true },
    });
    const byId = new Map(sessions.map((row) => [row.id, row]));

    for (const clinic of clinics) {
      const lesson = byId.get(clinicLesson(clinic));
      const intro = byId.get(clinicOpening(courseId, clinic));
      if (
        !lesson?.content ||
        !lesson.contentVi ||
        lesson.moduleId !== clinic.module ||
        !intro?.content ||
        !intro.contentVi ||
        intro.moduleId !== clinic.module
      ) {
        throw new Error(
          "Missing bilingual model clinic targets: " + clinic.key,
        );
      }
      const marker = "::reading-figure clinic-" + clinic.key;
      if (
        lesson.content.includes(marker) !== lesson.contentVi.includes(marker)
      ) {
        throw new Error("One-sided model clinic: " + clinic.key);
      }
      if (!lesson.content.includes(marker)) {
        const { count } = await tx.session.updateMany({
          where: lesson,
          data: {
            content: lesson.content.trimEnd() + "\n\n" + clinicText(clinic, 0),
            contentVi:
              lesson.contentVi.trimEnd() + "\n\n" + clinicText(clinic, 1),
          },
        });
        if (!count) throw new Error("Concurrent lesson edit: " + lesson.id);
        counts.lessons += count;
      }
      if (
        intro.content.includes(openingHeader[0]) !==
        intro.contentVi.includes(openingHeader[1])
      ) {
        throw new Error("One-sided model clinic opening: " + clinic.key);
      }
      if (!intro.content.includes(openingHeader[0])) {
        const next = (lang: 0 | 1) =>
          [
            openingHeader[lang],
            clinic.opening[lang],
            "[" +
              clinicHeader[lang].slice(3) +
              " " +
              clinic.title[lang] +
              "](/courses/" +
              courseId +
              "/sessions/" +
              clinicLesson(clinic) +
              ").",
          ].join("\n\n");
        const { count } = await tx.session.updateMany({
          where: intro,
          data: {
            content: intro.content.trimEnd() + "\n\n" + next(0),
            contentVi: intro.contentVi.trimEnd() + "\n\n" + next(1),
          },
        });
        if (!count) throw new Error("Concurrent opening edit: " + intro.id);
        counts.openings += count;
      }
      active.push(clinic);
    }

    if (revisedMining) {
      if (counts.lessons || counts.openings) report[courseId] = counts;
      continue;
    }
    const tests = await tx.session.findMany({
      where: {
        module: { courseId },
        OR: [
          {
            assessmentKind: "SECTION_REVIEW",
            moduleId: { in: active.map(({ module }) => module) },
          },
          { assessmentKind: { in: ["MIDTERM", "FINAL"] } },
        ],
      },
      select: {
        id: true,
        moduleId: true,
        assessmentKind: true,
        learnBank: { select: { id: true } },
        learnExercise: { select: { blueprint: true } },
      },
    });
    const rows: Prisma.LearnBankQuestionCreateManyInput[] = [];
    for (const test of tests) {
      const blueprint = test.learnExercise?.blueprint;
      if (!test.learnBank || !validRules(blueprint)) {
        throw new Error("Missing model clinic assessment bank: " + test.id);
      }
      for (const clinic of active) {
        if (
          test.assessmentKind === "SECTION_REVIEW" &&
          clinic.module !== test.moduleId
        )
          continue;
        rows.push(
          ...clinicQuestions(clinic, blueprint, test.id, test.learnBank.id),
        );
      }
    }
    for (const clinic of active) {
      const expected = tests.filter(
        (test) =>
          test.assessmentKind === "FINAL" ||
          (test.assessmentKind === "SECTION_REVIEW" &&
            test.moduleId === clinic.module),
      );
      if (
        expected.length !== 2 ||
        expected.some(
          ({ id }) =>
            !rows.some(
              (row) => row.id === id + "-model-clinic-v1-" + clinic.key,
            ) ||
            (clinic.applied &&
              tests.some(
                (test) =>
                  test.id === id && test.assessmentKind === "SECTION_REVIEW",
              ) &&
              !rows.some(
                (row) =>
                  row.id === id + "-model-clinic-v1-" + clinic.key + "-applied",
              )),
        )
      ) {
        throw new Error(
          "Missing eligible section/final question slot: " + clinic.key,
        );
      }
    }
    counts.questions = (
      await tx.learnBankQuestion.createMany({
        data: rows,
        skipDuplicates: true,
      })
    ).count;
    if (counts.lessons || counts.openings || counts.questions) {
      await validateCourseAssessments(tx, courseId);
      report[courseId] = counts;
    }
  }
  return report;
}
