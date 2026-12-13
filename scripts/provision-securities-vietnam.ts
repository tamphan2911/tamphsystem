import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  securitiesExamId,
  securitiesFinalScope,
  securitiesMidtermScope,
} from "../packages/db/prisma/learning-content/securities-analysis/exams";
import { securitiesTechnical } from "../packages/db/prisma/learning-content/securities-analysis/technical-lessons";
import {
  securitiesAnalysisId,
  securityClaimsId,
  securityComparativesId,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import { vietnamFoundations } from "../packages/db/prisma/learning-content/securities-analysis/vietnam-foundations";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

const id = securitiesAnalysisId;
const marker = "learn-content:" + id + ":vietnam-analysis-v1";
const chapters = [...vietnamFoundations, ...securitiesTechnical];
export const securitiesVietnamLessons = chapters;

export async function provisionSecuritiesVietnam(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const exists = await tx.course.findUnique({
    where: { id },
    select: { isPublished: true, description: true, descriptionVi: true },
  });
  if (
    !exists?.isPublished ||
    (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
  )
    return false;
  const before = await courseSequence(tx, id);
  if (before.map((unit) => unit.id).join() !== securitiesFinalScope.join())
    return false;
  await validateCourseAssessments(tx, id);
  const oldPlacement = assessmentPlacement(before)!;
  for (const module of before) {
    const items = chapters.filter((chapter) => chapter.module === module.id);
    if (!items.length) continue;
    const stock = module.sessions.filter(
      ({ id: sid }) => !items.some(({ id: added }) => added === sid),
    );
    const result: string[] = items
      .filter(({ position }) => position === "opening")
      .map(({ id: sid }) => sid);
    for (const row of stock) {
      if (row.assessmentKind === "SECTION_REVIEW") {
        result.push(
          ...items
            .filter(({ position }) => position === "review")
            .map(({ id: sid }) => sid),
        );
      }
      result.push(row.id);
    }
    for (const { module: moduleId, position: _position, ...lesson } of items) {
      if (!module.sessions.some(({ id: sid }) => sid === lesson.id)) {
        await tx.session.create({
          data: { ...lesson, moduleId, order: result.indexOf(lesson.id) + 1 },
        });
      }
    }
    const oldOrders = new Map(stock.map((row) => [row.id, row.order]));
    for (const [i, sid] of result.entries()) {
      if (oldOrders.has(sid) && oldOrders.get(sid) !== i + 1) {
        await tx.session.update({ where: { id: sid }, data: { order: i + 1 } });
      }
    }
  }
  const after = await courseSequence(tx, id);
  const placement = assessmentPlacement(after)!;
  if (
    placement.midtermModuleId !== oldPlacement.midtermModuleId ||
    placement.finalModuleId !== oldPlacement.finalModuleId ||
    placement.midtermScope.join() !== securitiesMidtermScope.join()
  ) {
    throw new Error(
      "The Securities Analysis update would move an existing exam.",
    );
  }
  await tx.session.updateMany({
    where: {
      id: securitiesExamId("MIDTERM"),
      ...assessmentContent(
        before.filter((unit) => oldPlacement.midtermScope.includes(unit.id)),
        "MIDTERM",
        oldPlacement.midtermPercent,
      ),
    },
    data: assessmentContent(
      after.filter((unit) => placement.midtermScope.includes(unit.id)),
      "MIDTERM",
      placement.midtermPercent,
    ),
  });

  // Add to existing slots without changing saved questions, draws, timing, or pass requirements.
  for (const sid of [
    securityClaimsId + "-review",
    securityComparativesId + "-review",
    securitiesExamId("MIDTERM"),
    securitiesExamId("FINAL"),
  ]) {
    const bank = await tx.learnTestBank.findUniqueOrThrow({
      where: { sessionId: sid },
      select: { id: true },
    });
    const targets =
      sid === securityClaimsId + "-review"
        ? chapters.filter((item) => item.module === securityClaimsId)
        : sid === securityComparativesId + "-review"
          ? securitiesTechnical
          : [
              ...securitiesTechnical,
              ...chapters.filter((item) => item.module === securityClaimsId),
            ];
    await tx.learnBankQuestion.createMany({
      skipDuplicates: true,
      data: targets.map(({ id: question, module, completionCheck }, i) => {
        const rotate = <T>(answers: readonly T[]) =>
          answers.map((_, index) => answers[(index + i) % answers.length]!);
        const correct = [(3 - (i % 3)) % 3];
        return {
          id: sid + "-vietnam-v1-" + question,
          bankId: bank.id,
          poolKey: module,
          kind: "SINGLE_CHOICE",
          difficulty: "EASY",
          prompt: completionCheck.prompt,
          promptVi: completionCheck.promptVi,
          definition: { options: rotate(completionCheck.options), correct },
          definitionVi: { options: rotate(completionCheck.optionsVi), correct },
        };
      }),
    });
  }
  await tx.course.update({
    where: { id },
    data: {
      ...(exists.description?.startsWith(
        "Read an issuer's disclosures and value individual stocks and bonds.",
      ) && {
        description:
          "Start with securities and their rights, then analyze stocks and bonds separately. Read Vietnamese brokerage research, value FPT using dated public filings, and explore historical prices with interactive charts. The bond part develops pricing, yield, duration and credit analysis. Derivatives are covered in a separate course.",
      }),
      ...(exists.descriptionVi?.startsWith(
        "Đọc thông tin do doanh nghiệp công bố và định giá từng cổ phiếu, trái phiếu.",
      ) && {
        descriptionVi:
          "Bắt đầu từ khái niệm và quyền gắn với chứng khoán, sau đó phân tích riêng cổ phiếu và trái phiếu. Đọc báo cáo của công ty chứng khoán Việt Nam, định giá FPT từ công bố có ngày và luyện đọc giá lịch sử trên đồ thị tương tác. Phần trái phiếu đi sâu vào giá, lợi suất, duration và tín dụng. Phái sinh có khóa riêng.",
      }),
    },
  });
  await validateCourseAssessments(tx, id);
  await recalculateProvisionedProgress(tx, id);
  await tx.learnProvisioning.create({ data: { key: marker } });
  return true;
}
