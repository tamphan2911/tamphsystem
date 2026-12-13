import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import type { ExamKind } from "../packages/db/prisma/learning-content/objective-exams";
import { vietnamMarketAssessment } from "../packages/db/prisma/learning-content/vietnam-securities-markets/exams";
import {
  marketChapters,
  vietnamMarketUnits,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/products";
import { vietnamMarketCourseId as id } from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";

export function buildVietnamMarketUnits(): Prisma.ModuleCreateWithoutCourseInput[] {
  const placement = assessmentPlacement(
    vietnamMarketUnits.map(({ id, lessons }) => ({ id, sessions: lessons })),
  );
  if (!placement)
    throw new Error("Missing Vietnam market assessment placement.");
  return vietnamMarketUnits.map(({ lessons, ...unit }, i) => {
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = lessons.map(
      (lesson, j) => ({ ...lesson, order: j + 1 }),
    );
    const add = (kind: ExamKind, indices: number[], percent?: number) => {
      const scope = indices.map((j) => vietnamMarketUnits[j]!);
      const assessmentId =
        kind === "SECTION_REVIEW"
          ? unit.id + "-review"
          : id + "-" + kind.toLowerCase();
      const { seconds, blueprint, questions } = vietnamMarketAssessment(
        assessmentId,
        indices.map((j) => marketChapters[j]!.key),
        kind,
      );
      const title = assessmentTitle(kind, unit);
      const content = assessmentContent(scope, kind, percent);
      sessions.push({
        id: assessmentId,
        ...title,
        order: sessions.length + 1,
        content:
          content.content +
          "\n\nFormats: single choice, multiple choice and true/false. For multiple choice, select all correct answers.",
        contentVi:
          content.contentVi +
          "\n\nDạng câu hỏi: chọn một đáp án, chọn nhiều đáp án và đúng/sai. Với câu chọn nhiều, đánh dấu tất cả đáp án đúng.",
        type: "EXERCISE_QUIZ",
        assessmentKind: kind,
        learnExercise: { create: { seconds, blueprint } },
        learnBank: {
          create: {
            ...title,
            questions: {
              createMany: {
                data: questions.map(({ definition, definitionVi, ...q }) => ({
                  ...q,
                  definition: definition as Prisma.InputJsonValue,
                  definitionVi: definitionVi as Prisma.InputJsonValue,
                })),
              },
            },
          },
        },
      });
    };
    add("SECTION_REVIEW", [i]);
    if (unit.id === placement.midtermModuleId)
      add(
        "MIDTERM",
        Array.from({ length: i + 1 }, (_, j) => j),
        placement.midtermPercent,
      );
    if (unit.id === placement.finalModuleId)
      add(
        "FINAL",
        vietnamMarketUnits.map((_, j) => j),
      );
    return { ...unit, order: i + 1, sessions: { create: sessions } };
  });
}

export async function provisionVietnamSecuritiesMarkets(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  await tx.course.create({
    data: {
      id,
      authorId,
      level: "BASIC",
      learnIcon: "vietnam-markets",
      isPublished: true,
      title: "Securities Markets in Vietnam",
      titleVi: "Thị trường chứng khoán Việt Nam",
      description:
        "A beginner’s guide to Vietnam’s securities market: its history and scale, HOSE, HNX and UPCoM, issuance, matching, settlement and investor protection. Learn to read official notices and reconstruct an order without opening a trading account.",
      descriptionVi:
        "Nhập môn thị trường chứng khoán Việt Nam: lịch sử, quy mô, HOSE, HNX và UPCoM, phát hành, khớp lệnh, thanh toán và bảo vệ nhà đầu tư. Thực hành đọc công bố chính thức và theo dõi một lệnh giao dịch mà không cần mở tài khoản.",
      modules: { create: buildVietnamMarketUnits() },
      enrollmentCodes: {
        create: {
          code: createEnrollmentCode(),
          label: "Default enrollment code",
        },
      },
    },
  });
  await validateCourseAssessments(tx, id);
  return true;
}
