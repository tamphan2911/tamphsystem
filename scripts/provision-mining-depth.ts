import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import { methodLessons } from "../packages/db/prisma/learning-content/mining-depth/methods";
import { vizLessons } from "../packages/db/prisma/learning-content/mining-depth/visualization";
import {
  heading,
  renderLesson,
  type Lesson,
} from "../packages/db/prisma/learning-content/mining-depth/model";

const courseId = "data-mining";
const intro = "data-mining-visualization-visualization-brief";
const moduleId = "data-mining-visualization";
export const miningDepthLessons: readonly Lesson[] = [
  ...vizLessons,
  ...methodLessons,
];
const legacyHeading = [
  "## Additional examples and notes",
  "## Ví dụ và ghi chú bổ sung",
] as const;
const openingHeading = [
  "## Visualization practice path",
  "## Lộ trình thực hành trực quan hóa",
] as const;
const opening = [
  "Start by linking the business question to the chart. Then use the histogram to compare demand distributions, the scatterplot to check a pooled relationship, and the time and encoding lessons to audit what the comparison can support.",
  "Bắt đầu bằng việc nối câu hỏi vận hành với dạng đồ thị phù hợp. Sau đó dùng histogram để so phân bố nhu cầu, đồ thị phân tán để xem quan hệ trên dữ liệu gộp, rồi kiểm tra cách trình bày thời gian và nhóm trước khi kết luận.",
] as const;

export function miningOpeningText(lang: 0 | 1) {
  return [
    openingHeading[lang],
    opening[lang],
    vizLessons
      .map(
        ({ id, title }) =>
          "- [" +
          title[lang] +
          "](/courses/" +
          courseId +
          "/sessions/" +
          id +
          ")",
      )
      .join("\n"),
  ].join("\n\n");
}

export async function provisionMiningDepth(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(hashtext('learn-data-mining-visual-depth-v1'))`;
  const published = await tx.course.findUnique({
    where: { id: courseId },
    select: { isPublished: true },
  });
  if (!published?.isPublished) return;
  if (await tx.learnProvisioning.findUnique({ where: { key: "data-mining-continuous-instruction-v1" } })) return;
  const rows = await tx.session.findMany({
    where: {
      id: { in: [intro, ...miningDepthLessons.map(({ id }) => id)] },
      module: { courseId },
      assessmentKind: null,
    },
    select: { id: true, moduleId: true, content: true, contentVi: true },
  });
  let changes = 0;
  for (const id of [intro, ...miningDepthLessons.map((lesson) => lesson.id)]) {
    const row = rows.find((entry) => entry.id === id);
    if (!row?.content || !row.contentVi)
      throw new Error("Missing bilingual Data Mining lesson: " + id);
    const lesson = miningDepthLessons.find((entry) => entry.id === id);
    const marker = lesson ? heading : openingHeading;
    const already = row.content.includes(marker[0]);
    if (already !== row.contentVi.includes(marker[1]))
      throw new Error("Incomplete bilingual expansion: " + id);
    if (already) continue;
    const updated = (lang: 0 | 1) => {
      const original = (lang ? row.contentVi! : row.content!).trim();
      if (!lesson) return original + "\n\n" + miningOpeningText(lang);
      return (
        renderLesson(lesson, lang) +
        "\n\n" +
        legacyHeading[lang] +
        "\n\n" +
        original.replace(/^## /gm, "### ")
      );
    };
    const { count } = await tx.session.updateMany({
      where: row,
      data: { content: updated(0), contentVi: updated(1) },
    });
    if (!count) throw new Error("Concurrent Data Mining update: " + id);
    changes += count;
  }
  const assessments = await tx.session.findMany({
    where: {
      module: { courseId },
      OR: [
        { assessmentKind: "SECTION_REVIEW", moduleId },
        { assessmentKind: { in: ["MIDTERM", "FINAL"] } },
      ],
    },
    select: {
      id: true,
      learnBank: { select: { id: true } },
      learnExercise: { select: { blueprint: true } },
    },
  });
  if (assessments.length !== 3)
    throw new Error("Missing Data Mining visualization assessments");
  const questions = assessments.flatMap(({ id, learnBank, learnExercise }) => {
    const rules = learnExercise?.blueprint;
    if (
      !learnBank ||
      !validRules(rules) ||
      !rules.some(
        (rule) =>
          rule.poolKey === moduleId &&
          rule.kind === "SINGLE_CHOICE" &&
          rule.difficulty === "EASY",
      )
    ) {
      throw new Error("Missing Data Mining visualization question pool: " + id);
    }
    return vizLessons.flatMap(({ id: lesson, question }) =>
      !question
        ? []
        : [
            {
              id: id + "-visual-depth-v1-" + lesson.slice(moduleId.length + 1),
              bankId: learnBank.id,
              kind: "SINGLE_CHOICE" as const,
              difficulty: "EASY" as const,
              poolKey: moduleId,
              prompt: question.prompt[0],
              promptVi: question.prompt[1],
              definition: {
                options: question.options.map((option) => option[0]),
                correct: [question.correct],
              },
              definitionVi: {
                options: question.options.map((option) => option[1]),
                correct: [question.correct],
              },
            },
          ],
    );
  });
  const added = await tx.learnBankQuestion.createMany({
    data: questions,
    skipDuplicates: true,
  });
  if (changes || added.count) {
    await validateCourseAssessments(tx, courseId);
    return { lessonsAndOpening: changes, questionPlacements: added.count };
  }
}
