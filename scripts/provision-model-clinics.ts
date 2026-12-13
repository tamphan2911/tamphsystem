import type { LearnDifficulty, Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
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

const selectContent = { id: true, content: true, contentVi: true } as const;

export async function provisionModelClinics(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(hashtext('learn-model-clinics-v1'))`;
  const report: Record<
    string,
    { lessons: number; openings: number; questions: number }
  > = {};
  for (const [courseId, clinics] of Object.entries(modelClinics)) {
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
      if (!test.learnBank || !Array.isArray(blueprint)) {
        throw new Error("Missing model clinic assessment bank: " + test.id);
      }
      for (const clinic of active) {
        if (
          test.assessmentKind === "SECTION_REVIEW" &&
          clinic.module !== test.moduleId
        )
          continue;
        const pool = blueprint.find(
          (rule) =>
            rule &&
            typeof rule === "object" &&
            !Array.isArray(rule) &&
            rule.kind === "SINGLE_CHOICE" &&
            rule.poolKey === clinic.module &&
            rule.difficulty === "EASY" &&
            typeof rule.count === "number" &&
            rule.count > 0,
        );
        if (!pool) continue;
        const { prompt, options, correct } = clinic.check;
        rows.push({
          id: test.id + "-model-clinic-v1-" + clinic.key,
          bankId: test.learnBank.id,
          poolKey: clinic.module,
          kind: "SINGLE_CHOICE",
          difficulty: "EASY" satisfies LearnDifficulty,
          prompt: prompt[0],
          promptVi: prompt[1],
          definition: {
            options: options.map((option) => option[0]),
            correct: [correct],
          },
          definitionVi: {
            options: options.map((option) => option[1]),
            correct: [correct],
          },
        });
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
            ),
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
