import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { fintechCapstoneDraft } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/capstone-draft";
import {
  fintechChapters,
  fintechChapterPractice,
  type FintechChapter,
} from "../packages/db/prisma/learning-content/fintech-entrepreneurship/chapter-practice";
import { fintechDraft } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/draft";
import { fintechFinal } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/final";
import {
  fintechMidterm,
  validateFintechMidtermPlacement,
} from "../packages/db/prisma/learning-content/fintech-entrepreneurship/midterm";
import { fintechCourseId as id } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/model";
import { ecosystemReview } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/ecosystem-review";
import { competitionReview } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/competition-review";
import { discoveryReview } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/discovery-review";
import { canvasReview } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/canvas-review";
import { economicsReview } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/economics-review";
import { fundingReview } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/funding-review";
import { underwritingReview } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/underwriting-review";
import { riskReview } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/risk-review";
import { composeAssessment } from "../packages/db/prisma/learning-content/assessment-banks";
import { outlineFor } from "../packages/db/prisma/learning-content/uel/outlines";

const banks = {
  ecosystem: ecosystemReview,
  competition: competitionReview,
  discovery: discoveryReview,
  canvas: canvasReview,
  economics: economicsReview,
  funding: fundingReview,
  underwriting: underwritingReview,
  risk: riskReview,
} satisfies Record<FintechChapter, typeof ecosystemReview>;
const plannedCounts = [17, 17, 17, 18, 18, 18, 22, 23] as const;
const draftMarker = id + "-draft-v1";
const releaseMarker = id + "-release-v1";
const outline = outlineFor(id);
const course = {
  id,
  title: outline.title[0],
  titleVi: outline.title[1],
  level: outline.level,
  learnIcon: outline.icon,
  isPublished: false,
  description:
    "Develop a FinTech venture concept from customer evidence through a testable Lean Canvas, unit economics, and an investor proposal. Then assess credit origination and portfolio risk separately. The primary textbook is Ash Maurya’s Running Lean, third edition. Use synthetic records and spreadsheets; no programming is required.",
  descriptionVi:
    "Phát triển ý tưởng FinTech từ bằng chứng về khách hàng đến Lean Canvas có thể kiểm chứng, hiệu quả trên mỗi đơn vị và đề xuất gọi vốn. Sau đó đánh giá riêng việc cấp tín dụng và rủi ro danh mục. Giáo trình chính là Running Lean của Ash Maurya, ấn bản thứ ba. Khóa học dùng dữ liệu giả lập và bảng tính, không cần lập trình.",
} as const;

export function buildFintechModules() {
  if (
    fintechDraft.length !== plannedCounts.length ||
    fintechDraft.some(({ lessons }, i) => lessons.length !== plannedCounts[i])
  )
    throw new Error(
      "FinTech release needs the complete 150-session teaching sequence.",
    );
  const placement = validateFintechMidtermPlacement();
  const midterm = fintechMidterm();
  const final = fintechFinal();
  const scope = fintechDraft.map(({ key, title: [title, titleVi] }) => ({
    id: id + "-" + key,
    title,
    titleVi,
  }));
  return fintechDraft.map(({ key, lessons }, index) => {
    const module = scope[index]!;
    const chapter = fintechChapters[key as FintechChapter];
    const notes = ([0, 1] as const).map((lang) =>
      [
        lang ? "## Nội dung và trình tự" : "## Topics and sequence",
        ...lessons.map(
          (lesson) => "- " + (lang ? lesson.titleVi : lesson.title),
        ),
        `\n**${lang ? "Đọc đối chiếu" : "Read alongside this section"}:** ${chapter.locator}${lang ? " (tiếng Anh)" : ""} ([Source](${chapter.source})). ${chapter.focus[lang]}`,
        lang
          ? "Thử bộ câu hỏi cuối chương trước bài ôn tập tính điểm. Mọi số liệu của đợt thử đều là giả định."
          : "Try the chapter practice before the graded review. All pilot data in the course are synthetic.",
      ].join("\n"),
    );
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = [
      {
        id: module.id + "-introduction",
        order: 1,
        type: "LESSON_INTRODUCTION",
        title: "Section introduction: " + module.title,
        titleVi: "Giới thiệu chương: " + module.titleVi,
        content: notes[0],
        contentVi: notes[1],
        estimatedMinutes: 5,
      },
      ...lessons.map(({ key, ...lesson }, i) => ({
        ...lesson,
        id: module.id + "-" + key,
        order: i + 2,
      })),
    ];
    const [content, contentVi] = fintechChapterPractice(key as FintechChapter);
    sessions.push({
      id: module.id + "-chapter-practice",
      order: sessions.length + 1,
      type: "LESSON_EXPLORATION",
      title: "Chapter practice: recall and reasoning",
      titleVi: "Luyện tập cuối chương: khái niệm và lập luận",
      content,
      contentVi,
      estimatedMinutes: 10,
    });
    function append(
      kind: LearnAssessmentKind,
      assessmentId: string,
      bank: ReturnType<typeof composeAssessment>,
      covered: typeof scope,
    ) {
      const title = assessmentTitle(kind, module);
      sessions.push({
        ...title,
        ...assessmentContent(covered, kind, placement.midtermPercent),
        id: assessmentId,
        order: sessions.length + 1,
        type: "EXERCISE_QUIZ",
        assessmentKind: kind,
        learnExercise: {
          create: { seconds: bank.seconds, blueprint: bank.blueprint },
        },
        learnBank: {
          create: {
            ...title,
            questions: {
              createMany: {
                data: bank.questions.map(
                  ({ definition, definitionVi, ...question }) => ({
                    ...question,
                    definition: definition as Prisma.InputJsonValue,
                    ...(definitionVi && {
                      definitionVi: definitionVi as Prisma.InputJsonValue,
                    }),
                  }),
                ),
              },
            },
          },
        },
      });
    }
    const reviewId = module.id + "-review";
    append(
      "SECTION_REVIEW",
      reviewId,
      composeAssessment(
        reviewId,
        [banks[key as FintechChapter]],
        "SECTION_REVIEW",
      ),
      [module],
    );
    if (module.id === placement.midtermModuleId)
      append(
        "MIDTERM",
        midterm.id,
        midterm,
        scope.filter((row) => midterm.scope.includes(row.id)),
      );
    if (module.id === placement.finalModuleId) {
      append("FINAL", final.id, final, scope);
      sessions.push({ ...fintechCapstoneDraft, order: sessions.length + 1 });
    }
    return { ...module, order: index + 1, sessions: { create: sessions } };
  });
}

async function lockCourse(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
}

export async function provisionFintechDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await lockCourse(tx);
  if (
    (await tx.course.findUnique({ where: { id }, select: { id: true } })) ||
    (await tx.learnProvisioning.count({
      where: { key: { in: [draftMarker, releaseMarker] } },
    }))
  )
    return false;
  await tx.course.create({
    data: { ...course, authorId, modules: { create: buildFintechModules() } },
  });
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: draftMarker } });
  return true;
}

export async function releaseFintechCourse(tx: Prisma.TransactionClient) {
  await lockCourse(tx);
  const markers = await tx.learnProvisioning.findMany({
    where: { key: { in: [draftMarker, releaseMarker] } },
  });
  if (markers.length !== 1 || markers[0]?.key !== draftMarker) return false;
  const saved = await tx.course.findUnique({
    where: { id },
    select: {
      isPublished: true,
      _count: { select: { enrollmentCodes: true } },
    },
  });
  if (!saved || saved.isPublished) return false;
  const planned = buildFintechModules();
  const actual = await courseSequence(tx, id);
  if (
    actual.length !== planned.length ||
    actual.some(({ id, sessions }, i) => {
      const next = planned[i]!;
      return (
        id !== next.id ||
        sessions.length !== next.sessions.create.length ||
        sessions.some((row, j) => {
          const item = next.sessions.create[j]!;
          return (
            row.id !== item.id ||
            row.type !== item.type ||
            row.order !== item.order ||
            row.assessmentKind !== (item.assessmentKind ?? null)
          );
        })
      );
    })
  )
    return false;
  validateFintechMidtermPlacement(actual);
  await validateCourseAssessments(tx, id);
  await tx.course.update({
    where: { id },
    data: {
      isPublished: true,
      ...(saved._count.enrollmentCodes === 0 && {
        enrollmentCodes: {
          create: {
            code: createEnrollmentCode(),
            label: "Default enrollment code",
          },
        },
      }),
    },
  });
  await tx.learnProvisioning.create({ data: { key: releaseMarker } });
  return true;
}
