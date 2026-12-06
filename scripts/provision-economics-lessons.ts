import type { Prisma } from "@prisma/client";
import {
  buildMacroeconomics,
  macroeconomics,
} from "../packages/db/prisma/learning-content/macroeconomics";
import {
  buildMicroeconomics,
  microAssessmentVariants,
  microBlueprint,
  microeconomics,
  quizInstructions,
} from "../packages/db/prisma/learning-content/microeconomics";
import { microEnrichment } from "../packages/db/prisma/learning-content/microeconomics/enrichment";
import type { EconomicsSession } from "../packages/db/prisma/learning-content/economics-sessions";
import type { BankQuestion } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  assessmentContent,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

type Tx = Prisma.TransactionClient;

function quizSession(
  id: string,
  title: readonly [string, string],
  order: number,
  minutes: number,
  questions: BankQuestion[],
) {
  return {
    id,
    order,
    title: title[0],
    titleVi: title[1],
    content: quizInstructions(0),
    contentVi: quizInstructions(1),
    type: "EXERCISE_QUIZ" as const,
    learnExercise: {
      create: { seconds: minutes * 60, blueprint: microBlueprint },
    },
    learnBank: {
      create: {
        title: title[0],
        titleVi: title[1],
        questions: {
          createMany: {
            data: questions.map(
              ({ definition, definitionVi, poolKey, ...question }) => ({
                ...question,
                definition: definition as Prisma.InputJsonValue,
                definitionVi: definitionVi as Prisma.InputJsonValue,
              }),
            ),
          },
        },
      },
    },
  };
}

const sessionRow = (
  prefix: string,
  { key, ...item }: EconomicsSession,
  order: number,
) => ({
  ...item,
  id: `${prefix}-${key}`,
  order,
});

export async function provisionMacroeconomics(tx: Tx, authorId?: string) {
  const marker = "macroeconomics-uel-v1";
  if (
    !authorId ||
    (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
  )
    return false;
  if (await tx.course.count({ where: { id: macroeconomics.id } })) return false;
  const chapters = buildMacroeconomics();
  await tx.course.create({
    data: {
      ...macroeconomics,
      authorId,
      enrollmentCodes: {
        create: {
          code: createEnrollmentCode(),
          label: "Default enrollment code",
        },
      },
      modules: {
        create: chapters.map((chapter, i) => {
          const id = `${macroeconomics.id}-${chapter.key}`;
          const { caseStudy, checkpoint, quiz } = chapter;
          const checkpointOrder = chapter.sequence.length + 1;
          return {
            id,
            order: i + 1,
            title: chapter.title[0],
            titleVi: chapter.title[1],
            sessions: {
              create: [
                ...chapter.sequence.map((item, j) =>
                  sessionRow(id, item, j + 1),
                ),
                quizSession(
                  id + "-checkpoint",
                  checkpoint.title,
                  checkpointOrder,
                  checkpoint.minutes,
                  checkpoint.questions,
                ),
                sessionRow(id, caseStudy, checkpointOrder + 1),
                quizSession(
                  id + "-practice",
                  quiz.title,
                  checkpointOrder + 2,
                  quiz.minutes,
                  quiz.questions,
                ),
              ],
            },
          };
        }),
      },
    },
  });
  await tx.learnProvisioning.create({ data: { key: marker } });
  return true;
}

export async function enrichMicroeconomics(tx: Tx) {
  const marker = "microeconomics-eco1001-mixed-lessons-v2";
  const courseId = microeconomics.id;
  if (
    (await tx.learnProvisioning.findUnique({ where: { key: marker } })) ||
    !(await tx.learnProvisioning.findUnique({
      where: { key: "microeconomics-eco1001-v1" },
    }))
  )
    return;
  const modules = await courseSequence(tx, courseId);
  if (!modules.length) return;
  for (const [index, chapter] of buildMicroeconomics().entries()) {
    const prefix = `${courseId}-${chapter.key}`;
    const module = modules.find((row) => row.id === prefix);
    const add = microEnrichment(chapter.key, index);
    if (!add || !module) continue;
    const initial = module.sessions.filter((row) => !row.assessmentKind);
    const assessed = module.sessions.filter((row) => row.assessmentKind);
    const guideId = `${prefix}-${add.workshop.key}`;
    await tx.session.create({
      data: { ...sessionRow(prefix, add.workshop, 1), moduleId: prefix },
    });
    const insert = [guideId];
    for (const activity of [add.lab, add.video]) {
      if (!activity) continue;
      const row = sessionRow(prefix, activity, 1);
      await tx.session.create({ data: { ...row, moduleId: prefix } });
      insert.push(row.id);
    }
    const clinic = sessionRow(prefix, add.clinic, 1);
    await tx.session.create({ data: { ...clinic, moduleId: prefix } });
    const sorted = initial.map((row) => row.id);
    const middle = initial.findIndex(
      (row) => row.type === "EXERCISE_QUIZ" || row.type === "EXERCISE_ESSAY",
    );
    const after = middle === -1 ? sorted.length : middle;
    sorted.splice(Math.min(2, after), 0, guideId);
    sorted.splice(Math.min(4, after + 1), 0, ...insert.slice(1));
    // The new guided calculation belongs before the older timed rehearsals.
    const firstTimed =
      middle === -1 ? sorted.length : sorted.indexOf(initial[middle]!.id);
    sorted.splice(firstTimed, 0, clinic.id);
    if (add.practice) {
      const id = `${prefix}-additional-practice`;
      const title = [
        `Applied practice: ${chapter.title[0]}`,
        `Luyện tập vận dụng: ${chapter.title[1]}`,
      ] as const;
      await tx.session.create({
        data: {
          moduleId: prefix,
          ...quizSession(
            id,
            title,
            1,
            20,
            microAssessmentVariants(chapter.key, 90 + index),
          ),
        },
      });
      sorted.push(id);
    }
    sorted.push(...assessed.map((row) => row.id));
    for (const [position, id] of sorted.entries()) {
      if (module.sessions.find((row) => row.id === id)?.order === position + 1)
        continue;
      await tx.session.update({ where: { id }, data: { order: position + 1 } });
    }
  }
  const refreshed = await courseSequence(tx, courseId);
  const midtermIndex = refreshed.findIndex((row) =>
    row.sessions.some((session) => session.assessmentKind === "MIDTERM"),
  );
  if (midtermIndex !== -1) {
    const counts = refreshed.map(
      (row) =>
        row.sessions.filter(
          (item) =>
            !item.assessmentKind &&
            item.type !== "EXERCISE_QUIZ" &&
            item.type !== "EXERCISE_ESSAY",
        ).length,
    );
    const percent = Math.round(
      (100 * counts.slice(0, midtermIndex + 1).reduce((a, b) => a + b, 0)) /
        counts.reduce((a, b) => a + b, 0),
    );
    const midterm = refreshed[midtermIndex]!.sessions.find(
      (item) => item.assessmentKind === "MIDTERM",
    )!;
    await tx.session.update({
      where: { id: midterm.id },
      data: assessmentContent(
        refreshed.slice(0, midtermIndex + 1),
        "MIDTERM",
        percent,
      ),
    });
  }
  await tx.course.updateMany({
    where: {
      id: courseId,
      description: microeconomics.description,
      descriptionVi: microeconomics.descriptionVi,
    },
    data: {
      description:
        "A first-year course based on UEL’s ECO1001 syllabus. Learn scarcity, markets, consumer choice, production and costs, market power, and factor markets through worked calculations, guided practice, and interactive diagrams. Basic algebra is enough; no programming is required.",
      descriptionVi:
        "Khóa học năm nhất theo đề cương ECO1001 của Trường Đại học Kinh tế - Luật. Học khan hiếm, thị trường, lựa chọn tiêu dùng, sản xuất và chi phí, quyền lực thị trường và thị trường yếu tố qua bài tính có lời giải, thực hành có hướng dẫn và đồ thị tương tác. Chỉ cần đại số cơ bản, không cần lập trình.",
    },
  });
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
}
