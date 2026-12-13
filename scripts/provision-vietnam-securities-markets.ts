import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import type { ExamKind } from "../packages/db/prisma/learning-content/objective-exams";
import { vietnamMarketAssessment } from "../packages/db/prisma/learning-content/vietnam-securities-markets/exams";
import {
  replacesTradingSlot,
  tradingAssessmentBlueprint,
  tradingAssessmentQuestions,
  tradingPool,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/trading-assessment";
import {
  marketChapters,
  vietnamMarketUnits,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/products";
import { vietnamMarketCourseId as id } from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";
import {
  hgiWorkedExample,
  stockVenueReading,
  stockVenueRules,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/trading-rule-comparison";

const tradingDetailId = id + "-trading-order-book";
const sectionOpeningId = id + "-trading-introduction";
const tradingDetailKey = "learn-content:" + id + ":trading-rules-2026-12";
const orderBookLessonId = id + "-trading-priority";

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

export async function provisionVietnamMarketTradingDetail(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (
    await tx.learnProvisioning.findUnique({ where: { key: tradingDetailKey } })
  )
    return false;
  const path = [tradingDetailId, sectionOpeningId];
  const lessons = await tx.session.findMany({
    where: { id: { in: path }, module: { courseId: id } },
  });
  if (lessons.length !== path.length) return false;

  // Append only the new blocks to published lessons, preserving any instructor edits.
  for (const { id: sessionId, content, contentVi } of lessons) {
    const append = (body: string | null, lang: 0 | 1) => {
      const original = body?.trimEnd() ?? "";
      const additions =
        sessionId === tradingDetailId
          ? [stockVenueRules[lang], hgiWorkedExample[lang]]
          : [stockVenueReading[lang]];
      const newBlocks = additions.filter((block) => !original.includes(block));
      return newBlocks.length
        ? [original, ...newBlocks].filter(Boolean).join("\n\n")
        : body;
    };
    const en = append(content, 0);
    const vi = append(contentVi, 1);
    if (en === content && vi === contentVi) continue;
    const changed = await tx.session.updateMany({
      where: { id: sessionId, content, contentVi },
      data: { content: en, contentVi: vi },
    });
    if (changed.count !== 1)
      throw new Error(
        "Vietnam market lesson changed during provisioning: " + sessionId,
      );
  }
  await tx.learnProvisioning.create({ data: { key: tradingDetailKey } });
  return true;
}

export async function provisionVietnamMarketOrderBook(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const directive = "::vietnam-order-book";
  const lesson = await tx.session.findUnique({
    where: { id: orderBookLessonId, module: { courseId: id } },
    select: { content: true, contentVi: true },
  });
  if (!lesson) return false;
  const append = (content: string | null) =>
    content?.split(/\r?\n/).includes(directive)
      ? content
      : [content?.trimEnd(), directive].filter(Boolean).join("\n\n");
  const content = append(lesson.content);
  const contentVi = append(lesson.contentVi);
  if (content === lesson.content && contentVi === lesson.contentVi)
    return false;
  const changed = await tx.session.updateMany({
    where: { id: orderBookLessonId, ...lesson },
    data: { content, contentVi },
  });
  if (changed.count !== 1)
    throw new Error("Trading lesson changed during order-book provisioning.");
  return true;
}

export async function provisionVietnamMarketTradingBank(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const key = "learn-content:" + id + ":trading-order-assessment-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return false;
  if (!(await tx.course.findUnique({ where: { id }, select: { id: true } })))
    return false;
  for (const [sessionId, kind] of [
    [tradingPool + "-review", "SECTION_REVIEW"],
    [id + "-midterm", "MIDTERM"],
    [id + "-final", "FINAL"],
  ] as const) {
    const session = await tx.session.findUniqueOrThrow({
      where: { id: sessionId, module: { courseId: id } },
      select: {
        learnBank: {
          select: {
            id: true,
            questions: {
              where: { poolKey: tradingPool },
              select: {
                id: true,
                poolKey: true,
                kind: true,
                difficulty: true,
              },
            },
          },
        },
        learnExercise: { select: { blueprint: true } },
      },
    });
    const bank = session.learnBank;
    if (!bank || !session.learnExercise)
      throw new Error("Missing trading assessment: " + sessionId);
    const { blueprint } = session.learnExercise;
    if (
      !validRules(blueprint) ||
      blueprint.some(
        (rule) =>
          !["SINGLE_CHOICE", "MULTIPLE_CHOICE", "TRUE_FALSE"].includes(
            rule.kind,
          ),
      )
    )
      throw new Error("Invalid objective trading assessment: " + sessionId);
    const next = tradingAssessmentBlueprint(blueprint, kind);
    const rows = tradingAssessmentQuestions(sessionId, kind);
    const ids = new Set(rows.map((row) => row.id));
    // Saved attempts grade the frozen questions on the attempt, not these live pool rows.
    const retired = bank.questions
      .filter((row) => replacesTradingSlot(row, kind) && !ids.has(row.id))
      .map((row) => row.id);
    await tx.learnBankQuestion.deleteMany({
      where: { bankId: bank.id, id: { in: retired } },
    });
    await tx.learnBankQuestion.createMany({
      skipDuplicates: true,
      data: rows.map(({ definition, definitionVi, ...row }) => ({
        ...row,
        bankId: bank.id,
        definition: definition as Prisma.InputJsonValue,
        definitionVi: definitionVi as Prisma.InputJsonValue,
      })),
    });
    if (next !== blueprint)
      await tx.learnExercise.update({
        where: { sessionId },
        data: { blueprint: next },
      });
  }
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key } });
  return true;
}
