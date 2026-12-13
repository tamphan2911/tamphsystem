import type { Prisma } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { derivativesAnalysisId } from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import { derivativesFinalScope } from "../packages/db/prisma/learning-content/derivatives-analysis/exams";
import { derivativeVietnamLessons } from "../packages/db/prisma/learning-content/derivatives-analysis/vietnam-lessons";
import {
  marketFamilyExam,
  marketFamilyExamKinds,
  marketFamilyPools,
  type MarketFamily,
} from "../packages/db/prisma/learning-content/market-family-exams";
import { securitiesAnalysisId } from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

type Tx = Prisma.TransactionClient;

export async function provisionDerivativesVietnam(tx: Tx) {
  const id = derivativesAnalysisId;
  const key = `learn-content:${id}:vietnam-theory-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (
    !(
      await tx.course.findUnique({
        where: { id },
        select: { isPublished: true },
      })
    )?.isPublished ||
    (await tx.learnProvisioning.findUnique({ where: { key } }))
  )
    return false;

  const before = await courseSequence(tx, id);
  if (before.map((module) => module.id).join() !== derivativesFinalScope.join())
    throw new Error("Unexpected Derivatives Analysis section layout.");
  const placement = assessmentPlacement(before)!;
  for (const module of before) {
    const lesson = derivativeVietnamLessons.find(
      (row) => row.moduleId === module.id,
    )!;
    if (module.sessions.some((row) => row.id === lesson.id)) continue;
    const at = module.sessions.findIndex(
      (row) =>
        row.type === "LESSON_WORKSHOP" ||
        row.assessmentKind === "SECTION_REVIEW",
    );
    if (at < 0)
      throw new Error("Missing Derivatives Analysis review: " + module.id);
    for (const row of module.sessions.slice(at).reverse())
      await tx.session.update({
        where: { id: row.id },
        data: { order: row.order + 1 },
      });
    await tx.session.create({
      data: { ...lesson, order: module.sessions[at]!.order },
    });
  }
  const after = assessmentPlacement(await courseSequence(tx, id))!;
  if (after.midtermScope.join() !== placement.midtermScope.join())
    throw new Error("The derivatives remaster would move the midterm.");
  await tx.course.updateMany({
    where: {
      id,
      description: {
        startsWith: "Read derivative contracts, price simple claims",
      },
    },
    data: {
      description:
        "Read HNX-listed futures specifications, size a VN30 hedge, and model forwards, swaps and options using no-arbitrage valuation. Follow Hull through replication, Greeks, daily margin and cash stress tests. Models and Vietnam examples are taught separately from live trading rules. No trading account or programming is required.",
      descriptionVi:
        "Đọc đặc tả hợp đồng tương lai HNX, tính vị thế phòng hộ VN30 và định giá kỳ hạn, hoán đổi, quyền chọn theo nguyên lý không chênh lệch giá. Theo giáo trình Hull để học tái tạo dòng tiền, Greeks, ký quỹ hằng ngày và kiểm tra thiếu hụt tiền. Phân biệt mô hình minh họa với quy chế giao dịch thực tế. Không cần tài khoản giao dịch hay lập trình.",
    },
  });
  await validateCourseAssessments(tx, id);
  await recalculateProvisionedProgress(tx, id);
  await tx.learnProvisioning.create({ data: { key } });
  return true;
}

const objectiveIntro = {
  en: "Question formats: single choice, multiple choice and true/false. For multiple choice, select all correct answers.",
  vi: "Dạng câu hỏi: chọn một đáp án, chọn nhiều đáp án và đúng/sai. Với câu chọn nhiều, đánh dấu tất cả đáp án đúng.",
};

function questionData(
  bankId: string,
  { definition, definitionVi, ...q }: BankQuestion,
) {
  return {
    ...q,
    bankId,
    definition: definition as Prisma.InputJsonValue,
    definitionVi: definitionVi as Prisma.InputJsonValue,
  };
}

async function reviseBankFamily(tx: Tx, id: string, family: MarketFamily) {
  const key = `learn-content:${id}:objectives-v2`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (
    !(
      await tx.course.findUnique({
        where: { id },
        select: { isPublished: true },
      })
    )?.isPublished ||
    (await tx.learnProvisioning.findUnique({ where: { key } }))
  )
    return false;
  const pools = marketFamilyPools(family, "FINAL");
  const lineup = await courseSequence(tx, id);
  const placement = assessmentPlacement(lineup)!;
  for (const kind of marketFamilyExamKinds) {
    const {
      id: sessionId,
      questions,
      blueprint,
    } = marketFamilyExam(family, kind);
    const session = await tx.session.findUniqueOrThrow({
      where: { id: sessionId },
      select: {
        content: true,
        contentVi: true,
        learnBank: { select: { id: true } },
      },
    });
    const bankId = session.learnBank!.id;
    // Existing attempts grade their immutable question JSON, not the active bank.
    await tx.learnBankQuestion.deleteMany({ where: { bankId } });
    await tx.learnBankQuestion.createMany({
      data: questions.map((q) => questionData(bankId, q)),
    });
    await tx.learnExercise.update({
      where: { sessionId },
      data: { blueprint },
    });
    const en =
      kind === "MIDTERM"
        ? session.content?.replace(
            /about \d+%/,
            `about ${placement.midtermPercent}%`,
          )
        : session.content;
    const vi =
      kind === "MIDTERM"
        ? session.contentVi?.replace(
            /khoảng \d+%/,
            `khoảng ${placement.midtermPercent}%`,
          )
        : session.contentVi;
    await tx.session.update({
      where: { id: sessionId },
      data: {
        content: [en, objectiveIntro.en].filter(Boolean).join("\n\n"),
        contentVi: [vi, objectiveIntro.vi].filter(Boolean).join("\n\n"),
      },
    });
  }
  for (const pool of pools) {
    const review = lineup
      .find((module) => module.id === pool.id)
      ?.sessions.find((s) => s.assessmentKind === "SECTION_REVIEW");
    if (!review) throw new Error("Missing review for " + pool.id);
    const bank = await tx.learnTestBank.findUniqueOrThrow({
      where: { sessionId: review.id },
      select: { id: true },
    });
    const exercise = await tx.learnExercise.findUniqueOrThrow({
      where: { sessionId: review.id },
      select: { blueprint: true },
    });
    if (!validRules(exercise.blueprint))
      throw new Error("Invalid review: " + review.id);
    const local = pool.questions
      .filter((q) => q.kind === "TRUE_FALSE")
      .slice(0, 4)
      .map((q) => ({ ...q, difficulty: "EASY" as const }));
    const candidates = [
      ...local,
      ...pool.questions.filter((q) => q.kind !== "TRUE_FALSE"),
    ];
    const additions = exercise.blueprint.flatMap((rule) =>
      candidates
        .filter((q) => rule.kind === q.kind && rule.difficulty === q.difficulty)
        .slice(0, 4)
        .map((q) =>
          questionData(bank.id, {
            ...q,
            poolKey: rule.poolKey,
            id: review.id + "-objective-v2-" + q.id,
          }),
        ),
    );
    await tx.learnBankQuestion.createMany({
      data: additions,
      skipDuplicates: true,
    });
  }
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key } });
  return true;
}

export async function reviseMarketFamilyBanks(tx: Tx) {
  const securities = await reviseBankFamily(
    tx,
    securitiesAnalysisId,
    "securities",
  );
  const derivatives = await reviseBankFamily(
    tx,
    derivativesAnalysisId,
    "derivatives",
  );
  return { securities, derivatives };
}
