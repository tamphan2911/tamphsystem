import type { Prisma, LearnAssessmentKind } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { isDeepStrictEqual } from "node:util";
import { taxAssessment } from "../packages/db/prisma/learning-content/taxation-in-vietnam/assessment";
import {
  taxCurriculum,
  taxDescription,
  legacyVatSessions,
  previousTaxCurriculum,
  taxModuleId,
  taxTitle,
  taxUnits,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/curriculum";
import { administration } from "../packages/db/prisma/learning-content/taxation-in-vietnam/compliance";
import { opening } from "../packages/db/prisma/learning-content/taxation-in-vietnam/lesson";
import { taxCourseId as id } from "../packages/db/prisma/learning-content/taxation-in-vietnam/sources";
import { vatDepthQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/vat-assessment";
import { taxExamQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/exam-bank";
import { taxDepthQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/depth-bank";
import { customsLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/customs-lab-bank";
import { exciseLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/excise-lab-bank";
import { vatLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/vat-lab-bank";
import { citLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/cit-lab-bank";
import { pitLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/pit-lab-bank";
import {
  citClinicCurriculum,
  customsClinicCurriculum,
  exciseClinicCurriculum,
  exciseCitation,
  expandedTaxCurriculum,
  otherTaxModule,
  pitClinicCurriculum,
  previousDepthCurriculum,
  vatClinicCurriculum,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/expanded-curriculum";
import {
  taxMockModuleId,
  taxMockSession,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/mock-final";

const mockModule = {
  id: taxMockModuleId,
  title: "Mock final practice",
  titleVi: "Luyện đề thi thử cuối kỳ",
  sessions: { create: [taxMockSession] },
};

type ModuleLabel = { id: string; title: string; titleVi: string };
const typedDirections = {
  content:
    "For calculation items, show your work separately, then enter only the requested number in the stated unit and precision. Decimal points and commas are accepted; do not insert thousands separators. For short text, enter the requested term. Select every correct option where instructed.",
  contentVi:
    "Với bài tính, làm các bước ra nháp rồi chỉ nhập số được hỏi, đúng đơn vị và số chữ số thập phân. Chấp nhận dấu chấm hoặc dấu phẩy thập phân; không nhập dấu phân cách hàng nghìn. Với câu trả lời ngắn bằng chữ, nhập đúng tên khái niệm được hỏi. Câu chọn nhiều đáp án yêu cầu chọn đầy đủ phương án đúng.",
};
const examContent = (
  scope: ModuleLabel[],
  kind: LearnAssessmentKind,
  percent?: number,
) => {
  const content = assessmentContent(scope, kind, percent);
  return {
    content: `${content.content}\n\n${typedDirections.content}`,
    contentVi: `${content.contentVi}\n\n${typedDirections.contentVi}`,
  };
};

const createAssessment = (
  sessionId: string,
  kind: LearnAssessmentKind,
  scope: ModuleLabel[],
  keys: string[],
  order: number,
  percent?: number,
): Prisma.SessionCreateWithoutModuleInput => {
  const { blueprint, questions, seconds } = taxAssessment(
    sessionId,
    keys,
    kind,
  );
  const title = assessmentTitle(kind, scope.at(-1)!);
  return {
    ...title,
    ...examContent(scope, kind, percent),
    id: sessionId,
    order,
    type: "EXERCISE_QUIZ",
    assessmentKind: kind,
    learnExercise: { create: { seconds, blueprint } },
    learnBank: {
      create: {
        ...title,
        questions: {
          createMany: {
            data: questions.map((row) => ({
              ...row,
              definition: row.definition as Prisma.InputJsonValue,
              definitionVi: row.definitionVi as Prisma.InputJsonValue,
            })),
          },
        },
      },
    },
  };
};

export function buildTaxationCourse() {
  const placement = assessmentPlacement(taxCurriculum);
  if (!placement || placement.midtermScope.length !== 6)
    throw new Error("Unexpected tax exam scope");
  const moduleKeys = taxUnits.map(({ key }) => key);
  const modules = expandedTaxCurriculum.map(
    (
      { sessions, ...module },
      index,
    ): Prisma.ModuleCreateWithoutCourseInput => ({
      ...module,
      order: index + 1,
      sessions: {
        create: [
          ...sessions.map((session, i) => ({ ...session, order: i + 1 })),
          createAssessment(
            `${module.id}-review`,
            "SECTION_REVIEW",
            [module],
            [moduleKeys[index]!],
            sessions.length + 1,
          ),
          ...(module.id === placement.midtermModuleId
            ? [
                createAssessment(
                  `${id}-midterm`,
                  "MIDTERM",
                  taxCurriculum.slice(0, index + 1),
                  moduleKeys.slice(0, index + 1),
                  sessions.length + 2,
                  placement.midtermPercent,
                ),
              ]
            : []),
          ...(module.id === placement.finalModuleId
            ? [
                createAssessment(
                  `${id}-final`,
                  "FINAL",
                  taxCurriculum,
                  moduleKeys,
                  sessions.length + 2,
                ),
              ]
            : []),
        ],
      },
    }),
  );
  return [
    ...modules,
    {
      ...otherTaxModule,
      order: modules.length + 1,
      sessions: {
        create: otherTaxModule.sessions.map((session, i) => ({
          ...session,
          order: i + 1,
        })),
      },
    },
    { ...mockModule, order: modules.length + 2 },
  ];
}

export async function provisionTaxationMockFinal(tx: Prisma.TransactionClient) {
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `${id}:release-v1` },
    }))
  )
    return;
  if (await tx.module.findUnique({ where: { id: taxMockModuleId } })) return;
  const last = await tx.module.aggregate({
    where: { courseId: id },
    _max: { order: true },
  });
  await tx.module.create({
    data: { ...mockModule, courseId: id, order: (last._max.order ?? 0) + 1 },
  });
  await validateCourseAssessments(tx, id);
}

type TaxSection = (typeof expandedTaxCurriculum)[number];

async function extendTaxSection(
  tx: Prisma.TransactionClient,
  original: TaxSection,
  expanded: TaxSection,
) {
  const before = original.sessions[0]!;
  const after = expanded.sessions[0]!;
  await tx.session.updateMany({
    where: {
      id: before.id,
      content: before.content,
      contentVi: before.contentVi,
    },
    data: { content: after.content, contentVi: after.contentVi },
  });
  const current = await tx.session.findMany({
    where: { moduleId: expanded.id },
    orderBy: [{ order: "asc" }, { id: "asc" }],
    select: { id: true, order: true },
  });
  const present = new Set(current.map((row) => row.id));
  const insertions = new Map<string, typeof expanded.sessions>();
  let next: string | undefined;
  for (const lesson of expanded.sessions.slice().reverse()) {
    if (present.has(lesson.id)) {
      next = lesson.id;
    } else if (next && lesson.type === "LESSON_EXPLORATION") {
      const pending = insertions.get(next) ?? [];
      pending.unshift(lesson);
      insertions.set(next, pending);
    }
  }
  if (!insertions.size) return;
  // Keep the order of manually added sessions; insert before the next seeded lesson.
  let shift = 0;
  for (const row of current) {
    for (const lesson of insertions.get(row.id) ?? []) {
      await tx.session.create({
        data: { ...lesson, moduleId: expanded.id, order: row.order + shift++ },
      });
    }
    if (shift)
      await tx.session.update({
        where: { id: row.id },
        data: { order: row.order + shift },
      });
  }
}

export async function expandTaxationDepth(tx: Prisma.TransactionClient) {
  const key = `${id}:theory-depth-v4`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `${id}:release-v1` },
    }))
  )
    return;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) {
    const corrected = otherTaxModule.sessions.find(({ id }) =>
      id.endsWith("-environmental-protection-tax"),
    )!;
    await tx.session.updateMany({
      where: {
        id: corrected.id,
        content: corrected.content.replace(
          "Circular 159/2012/TT-BTC",
          "Decree 159/2012/NĐ-CP",
        ),
        contentVi: corrected.contentVi.replace(
          "Thông tư 159/2012/TT-BTC",
          "Nghị định 159/2012/NĐ-CP",
        ),
      },
      data: { content: corrected.content, contentVi: corrected.contentVi },
    });
    return;
  }

  for (const [i, expanded] of previousDepthCurriculum.entries()) {
    const original = taxCurriculum[i]!;
    if (expanded === original) continue;
    await extendTaxSection(tx, original, expanded);
  }

  if (
    !(await tx.module.findUnique({
      where: { id: otherTaxModule.id },
      select: { id: true },
    }))
  ) {
    const mock = await tx.module.findUniqueOrThrow({
      where: { id: taxMockModuleId },
      select: { order: true },
    });
    await tx.module.updateMany({
      where: { courseId: id, order: { gte: mock.order } },
      data: { order: { increment: 1 } },
    });
    await tx.module.create({
      data: {
        id: otherTaxModule.id,
        title: otherTaxModule.title,
        titleVi: otherTaxModule.titleVi,
        courseId: id,
        order: mock.order,
        sessions: {
          create: otherTaxModule.sessions.map((session, i) => ({
            ...session,
            order: i + 1,
          })),
        },
      },
    });
  }

  const keys = taxUnits.map((unit) => unit.key);
  const midterm = assessmentPlacement(taxCurriculum)!.midtermScope.length;
  const checkpoints = [
    ...keys.map((unit) => ({
      sessionId: `${taxModuleId(unit)}-review`,
      scope: [unit],
    })),
    { sessionId: `${id}-midterm`, scope: keys.slice(0, midterm) },
    { sessionId: `${id}-final`, scope: keys },
  ];
  let added = 0;
  for (const { sessionId, scope } of checkpoints) {
    const questions = taxDepthQuestions(sessionId, scope);
    if (!questions.length) continue;
    const { id: bankId } = await tx.learnTestBank.findUniqueOrThrow({
      where: { sessionId },
      select: { id: true },
    });
    const { count } = await tx.learnBankQuestion.createMany({
      skipDuplicates: true,
      data: questions.map((row) => ({
        ...row,
        bankId,
        definition: row.definition as Prisma.InputJsonValue,
        definitionVi: row.definitionVi as Prisma.InputJsonValue,
      })),
    });
    added += count;
  }
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key } });
  console.info(
    `[learn] Expanded taxation theory and added ${added} bilingual bank entries`,
  );
}

export async function provisionTaxationCustomsClinic(
  tx: Prisma.TransactionClient,
) {
  await provisionTaxClinic(
    tx,
    "customs",
    "customs-clinic-v5",
    previousDepthCurriculum,
    customsClinicCurriculum,
    customsLabQuestions,
  );
}

export async function provisionTaxationExciseClinic(
  tx: Prisma.TransactionClient,
) {
  await provisionTaxClinic(
    tx,
    "excise",
    "excise-clinic-v6",
    customsClinicCurriculum,
    exciseClinicCurriculum,
    exciseLabQuestions,
  );
}

export async function provisionTaxationVatClinic(tx: Prisma.TransactionClient) {
  await provisionTaxClinic(
    tx,
    "vat",
    "vat-clinic-v7",
    exciseClinicCurriculum,
    vatClinicCurriculum,
    vatLabQuestions,
  );
}

export async function provisionTaxationCitClinic(tx: Prisma.TransactionClient) {
  await provisionTaxClinic(
    tx,
    "cit",
    "cit-clinic-v8",
    vatClinicCurriculum,
    citClinicCurriculum,
    citLabQuestions,
  );
}

export async function provisionTaxationPitClinic(tx: Prisma.TransactionClient) {
  await provisionTaxClinic(
    tx,
    "pit",
    "pit-clinic-v9",
    citClinicCurriculum,
    pitClinicCurriculum,
    pitLabQuestions,
  );
}

export async function provisionTaxCalculationWorkshops(tx: Prisma.TransactionClient) {
  const key = `${id}:calculation-workshops-v10`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (
    !(await tx.learnProvisioning.findUnique({ where: { key: `${id}:pit-clinic-v9` } })) ||
    (await tx.learnProvisioning.findUnique({ where: { key } }))
  )
    return;
  for (const [i, before] of pitClinicCurriculum.entries()) {
    const after = expandedTaxCurriculum[i]!;
    if (after.sessions.length > before.sessions.length)
      await extendTaxSection(tx, before, after);
  }
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key } });
  console.info("[learn] Added five bilingual tax calculation workshops");
}

async function provisionTaxClinic(
  tx: Prisma.TransactionClient,
  section: "customs" | "excise" | "vat" | "cit" | "pit",
  version: string,
  before: readonly TaxSection[],
  after: readonly TaxSection[],
  questionBank: typeof customsLabQuestions,
) {
  const key = `${id}:${version}`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `${id}:theory-depth-v4` },
    })) ||
    (await tx.learnProvisioning.findUnique({ where: { key } }))
  )
    return;

  const moduleId = taxModuleId(section);
  const original = before.find((module) => module.id === moduleId)!;
  const expanded = after.find((module) => module.id === moduleId)!;
  await extendTaxSection(tx, original, expanded);
  for (const baseline of original.sessions.slice(1)) {
    const next = expanded.sessions.find(({ id }) => id === baseline.id)!;
    if (
      next.content === baseline.content &&
      next.contentVi === baseline.contentVi
    )
      continue;
    await tx.session.updateMany({
      where: {
        id: baseline.id,
        content: baseline.content,
        contentVi: baseline.contentVi,
      },
      data: { content: next.content, contentVi: next.contentVi },
    });
  }
  if (section === "excise") {
    await tx.session.updateMany({
      where: {
        id: taxMockSession.id,
        content: taxMockSession.content,
        contentVi: taxMockSession.contentVi,
      },
      data: {
        content: exciseCitation(taxMockSession.content),
        contentVi: exciseCitation(taxMockSession.contentVi),
      },
    });
  }
  let added = 0;
  for (const sessionId of [
    `${moduleId}-review`,
    `${id}-midterm`,
    `${id}-final`,
  ]) {
    const { id: bankId } = await tx.learnTestBank.findUniqueOrThrow({
      where: { sessionId },
      select: { id: true },
    });
    const { count } = await tx.learnBankQuestion.createMany({
      skipDuplicates: true,
      data: questionBank(sessionId, [section]).map((question) => ({
        ...question,
        bankId,
        definition: question.definition as Prisma.InputJsonValue,
        definitionVi: question.definitionVi as Prisma.InputJsonValue,
      })),
    });
    added += count;
  }
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key } });
  console.info(
    `[learn] Added ${section} clinic lessons and ${added} bilingual bank entries`,
  );
}

export async function provisionTaxationInVietnam(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  const existingIcon = await tx.course.findUnique({
    where: { learnIcon: id },
    select: { id: true },
  });
  await tx.course.create({
    data: {
      id,
      authorId,
      level: "INTERMEDIATE",
      isPublished: false,
      learnIcon: existingIcon ? null : id,
      title: taxTitle[0],
      titleVi: taxTitle[1],
      description: taxDescription[0],
      descriptionVi: taxDescription[1],
      modules: { create: buildTaxationCourse() },
    },
  });
  await validateCourseAssessments(tx, id);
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
  await tx.learnProvisioning.create({ data: { key: `${id}:release-v1` } });
  return true;
}

export async function alignTaxationTextbookMap(tx: Prisma.TransactionClient) {
  const key = `${id}:textbook-map-v2`;
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `${id}:release-v1` },
    })) ||
    (await tx.learnProvisioning.findUnique({ where: { key } }))
  )
    return;
  await tx.session.updateMany({
    where: {
      id: `${taxModuleId(administration.key)}-overview`,
      content: opening(administration, 0, true, true),
      contentVi: opening(administration, 1, true, true),
    },
    data: {
      content: opening(administration, 0),
      contentVi: opening(administration, 1),
    },
  });
  await tx.learnProvisioning.create({ data: { key } });
}

export async function reviseVietnamVat(tx: Prisma.TransactionClient) {
  const key = `${id}:vat-depth-v2`;
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `${id}:release-v1` },
    })) ||
    (await tx.learnProvisioning.findUnique({ where: { key } }))
  )
    return;

  const moduleId = taxModuleId("vat");
  const revised = taxCurriculum.find((unit) => unit.id === moduleId)!.sessions;
  let updated = 0;
  for (const baseline of legacyVatSessions) {
    const lesson = revised.find((session) => session.id === baseline.id)!;
    const { count } = await tx.session.updateMany({
      where: {
        id: baseline.id,
        content: baseline.content,
        contentVi: baseline.contentVi,
      },
      data: {
        content: lesson.content,
        contentVi: lesson.contentVi,
        estimatedMinutes: lesson.estimatedMinutes,
        ...(baseline.title !== lesson.title
          ? { title: lesson.title, titleVi: lesson.titleVi }
          : {}),
      },
    });
    updated += count;
  }

  let added = 0;
  for (const sessionId of [
    `${moduleId}-review`,
    `${id}-midterm`,
    `${id}-final`,
  ]) {
    const bank = await tx.learnTestBank.findUniqueOrThrow({
      where: { sessionId },
      select: { id: true },
    });
    const { count } = await tx.learnBankQuestion.createMany({
      skipDuplicates: true,
      data: vatDepthQuestions(sessionId).map((row) => ({
        ...row,
        bankId: bank.id,
        definition: row.definition as Prisma.InputJsonValue,
        definitionVi: row.definitionVi as Prisma.InputJsonValue,
      })),
    });
    added += count;
  }
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key } });
  console.info(
    `[learn] VAT depth: updated ${updated} existing lessons, added ${added} bank questions`,
  );
}

export async function reviseTaxationExamPrep(tx: Prisma.TransactionClient) {
  const key = `${id}:exam-prep-v3`;
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `${id}:release-v1` },
    })) ||
    (await tx.learnProvisioning.findUnique({ where: { key } }))
  )
    return;

  let lessons = 0;
  for (const [index, unit] of taxCurriculum.entries()) {
    for (const [position, next] of unit.sessions.entries()) {
      const before = previousTaxCurriculum[index]!.sessions[position]!;
      if (
        next.content === before.content &&
        next.contentVi === before.contentVi
      )
        continue;
      const { count } = await tx.session.updateMany({
        where: {
          id: before.id,
          content: before.content,
          contentVi: before.contentVi,
        },
        data: {
          content: next.content,
          contentVi: next.contentVi,
          title: next.title,
          titleVi: next.titleVi,
          estimatedMinutes: next.estimatedMinutes,
        },
      });
      lessons += count;
    }
  }

  const keys = taxUnits.map((unit) => unit.key);
  const placement = assessmentPlacement(taxCurriculum)!;
  const checkpoints = [
    ...taxCurriculum.map((module, i) => ({
      sessionId: `${module.id}-review`,
      kind: "SECTION_REVIEW" as const,
      keys: [keys[i]!],
      scope: [module],
      percent: undefined,
    })),
    {
      sessionId: `${id}-midterm`,
      kind: "MIDTERM" as const,
      keys: keys.slice(0, placement.midtermScope.length),
      scope: taxCurriculum.slice(0, placement.midtermScope.length),
      percent: placement.midtermPercent,
    },
    {
      sessionId: `${id}-final`,
      kind: "FINAL" as const,
      keys,
      scope: taxCurriculum,
      percent: undefined,
    },
  ];
  let questions = 0;
  let assessments = 0;
  for (const checkpoint of checkpoints) {
    const { sessionId, kind, scope, percent } = checkpoint;
    const current = await tx.session.findUniqueOrThrow({
      where: { id: sessionId },
      select: {
        learnExercise: { select: { blueprint: true, seconds: true } },
        learnBank: { select: { id: true } },
      },
    });
    const before = taxAssessment(sessionId, checkpoint.keys, kind, "original");
    const next = taxAssessment(sessionId, checkpoint.keys, kind);
    const stored = current.learnExercise;
    if (!current.learnBank || !stored)
      throw new Error(`Missing tax assessment: ${sessionId}`);
    const { count } = await tx.learnBankQuestion.createMany({
      skipDuplicates: true,
      data: taxExamQuestions(sessionId, checkpoint.keys).map((row) => ({
        ...row,
        bankId: current.learnBank!.id,
        definition: row.definition as Prisma.InputJsonValue,
        definitionVi: row.definitionVi as Prisma.InputJsonValue,
      })),
    });
    questions += count;
    if (
      !isDeepStrictEqual(stored.blueprint, before.blueprint) ||
      stored.seconds !== before.seconds
    )
      continue;
    await tx.learnExercise.update({
      where: { sessionId },
      data: {
        blueprint: next.blueprint as Prisma.InputJsonValue,
        seconds: next.seconds,
      },
    });
    const originalText = assessmentContent(scope, kind, percent);
    await tx.session.updateMany({
      where: { id: sessionId, ...originalText },
      data: examContent(scope, kind, percent),
    });
    assessments++;
  }
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key } });
  console.info(
    `[learn] Tax exam preparation: ${lessons} lessons, ${assessments} assessment formats and ${questions} questions updated`,
  );
}
