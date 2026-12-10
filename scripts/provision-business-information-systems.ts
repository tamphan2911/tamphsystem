import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { accountingReview } from "../packages/db/prisma/learning-content/business-information-systems/accounting-review";
import { accountingRows } from "../packages/db/prisma/learning-content/business-information-systems/accounting-workshop";
import { bisCapstone } from "../packages/db/prisma/learning-content/business-information-systems/capstone";
import { enterpriseReview } from "../packages/db/prisma/learning-content/business-information-systems/enterprise-review";
import { enterpriseRows } from "../packages/db/prisma/learning-content/business-information-systems/enterprise-workshop";
import {
  bisExam,
  bisMidtermScope,
  bisScope,
} from "../packages/db/prisma/learning-content/business-information-systems/exams";
import { fulfillmentReview } from "../packages/db/prisma/learning-content/business-information-systems/fulfillment-review";
import { fulfillmentRows } from "../packages/db/prisma/learning-content/business-information-systems/fulfillment-workshop";
import { integrationReview } from "../packages/db/prisma/learning-content/business-information-systems/integration-review";
import { integrationRows } from "../packages/db/prisma/learning-content/business-information-systems/integration-workshop";
import { bisCourseId as id } from "../packages/db/prisma/learning-content/business-information-systems/model";
import { organizationReview } from "../packages/db/prisma/learning-content/business-information-systems/organization-review";
import { organizationRows } from "../packages/db/prisma/learning-content/business-information-systems/organization-workshop";
import { payablesReview } from "../packages/db/prisma/learning-content/business-information-systems/payables-review";
import { payablesRows } from "../packages/db/prisma/learning-content/business-information-systems/payables-workshop";
import { procurementReview } from "../packages/db/prisma/learning-content/business-information-systems/procurement-review";
import { procurementRows } from "../packages/db/prisma/learning-content/business-information-systems/procurement-workshop";
import { salesReview } from "../packages/db/prisma/learning-content/business-information-systems/sales-review";
import { salesRows } from "../packages/db/prisma/learning-content/business-information-systems/sales-workshop";
import { outlineFor } from "../packages/db/prisma/learning-content/uel/outlines";

const outline = outlineFor(id);
const marker = `${id}-release-v1`;
const planned = {
  organization: [organizationRows, organizationReview],
  enterprise: [enterpriseRows, enterpriseReview],
  accounting: [accountingRows, accountingReview],
  procurement: [procurementRows, procurementReview],
  payables: [payablesRows, payablesReview],
  sales: [salesRows, salesReview],
  fulfillment: [fulfillmentRows, fulfillmentReview],
  integration: [integrationRows, integrationReview],
} as const satisfies Record<(typeof bisScope)[number], readonly unknown[]>;

const moduleId = (key: string) => `${id}-${key}`;

export function buildBusinessInformationSystemsModules() {
  const modules = bisScope.map((key) => {
    const lessons = planned[key][0]();
    const { title, titleVi } = lessons[0]!;
    const sectionId = moduleId(key);
    return {
      id: sectionId,
      title,
      titleVi,
      sessions: lessons.map(({ key, ...lesson }, i) => ({
        ...lesson,
        id: `${sectionId}-${key}`,
        order: i + 1,
      })),
    };
  });
  const placement = assessmentPlacement(modules);
  if (
    !placement ||
    placement.midtermScope.join() !== bisMidtermScope.map(moduleId).join()
  )
    throw new Error(
      "Business Information Systems exam and lesson scopes disagree.",
    );
  const scope = modules.map(({ id, title, titleVi }) => ({
    id,
    title,
    titleVi,
  }));
  const midterm = bisExam("MIDTERM");
  const final = bisExam("FINAL");

  return modules.map(({ sessions: lessons, ...module }, index) => {
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = [...lessons];
    const append = (
      kind: LearnAssessmentKind,
      sessionId: string,
      bank: ReturnType<typeof bisExam>,
      covered: typeof scope,
    ) => {
      const title = assessmentTitle(kind, module);
      sessions.push({
        id: sessionId,
        ...title,
        ...assessmentContent(covered, kind, placement.midtermPercent),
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
    };
    append(
      "SECTION_REVIEW",
      `${module.id}-review`,
      planned[bisScope[index]!][1](),
      [scope[index]!],
    );
    if (module.id === placement.midtermModuleId)
      append(
        "MIDTERM",
        `${id}-midterm`,
        midterm,
        scope.slice(0, bisMidtermScope.length),
      );
    if (module.id === placement.finalModuleId) {
      append("FINAL", `${id}-final`, final, scope);
      sessions.push({ ...bisCapstone, order: sessions.length + 1 });
    }
    return { ...module, order: index + 1, sessions: { create: sessions } };
  });
}

export async function provisionBusinessInformationSystems(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  if (
    await tx.learnProvisioning.findUnique({
      where: { key: marker },
      select: { key: true },
    })
  )
    return false;
  const modules = buildBusinessInformationSystemsModules();
  const iconInUse = await tx.course.findUnique({
    where: { learnIcon: outline.icon },
    select: { id: true },
  });
  await tx.course.create({
    data: {
      id,
      authorId,
      title: outline.title[0],
      titleVi: outline.title[1],
      description:
        "Follow Magal and Word's Integrated Business Processes with ERP Systems to understand how organizations connect purchasing, sales, warehouses and accounting. Learn the concepts before tracing original records in no-code workshops. Each section includes ungraded self-checks and a timed review. The course includes a midterm, final and instructor-graded cutover capstone. No SAP account or programming is required.",
      descriptionVi:
        "Theo giáo trình Integrated Business Processes with ERP Systems của Magal và Word, tìm hiểu cách doanh nghiệp kết nối mua hàng, bán hàng, kho và kế toán. Nắm lý thuyết trước khi lần theo chứng từ trong bài thực hành không cần lập trình. Mỗi phần có bài tự kiểm không tính điểm và bài ôn tập có giới hạn thời gian. Khóa học có giữa kỳ, cuối kỳ và bài tổng hợp nghiệm thu chuyển hệ thống do giảng viên chấm. Không cần tài khoản SAP.",
      level: outline.level,
      learnIcon: iconInUse ? null : outline.icon,
      isPublished: false,
      modules: { create: modules },
    },
  });
  await validateCourseAssessments(tx, id);
  const actual = await courseSequence(tx, id);
  if (
    actual.length !== modules.length ||
    actual.some(({ id, sessions }, i) => {
      const expected = modules[i]!;
      return (
        id !== expected.id ||
        sessions.map(({ id }) => id).join() !==
          expected.sessions.create.map(({ id }) => id).join()
      );
    })
  )
    throw new Error(
      "Stored Business Information Systems sequence differs from its reviewed draft.",
    );
  await tx.course.update({
    where: { id },
    data: {
      isPublished: true,
      enrollmentCodes: {
        create: {
          code: createEnrollmentCode(),
          label: "Default enrollment code",
        },
      },
    },
  });
  await tx.learnProvisioning.create({ data: { key: marker } });
  return true;
}
