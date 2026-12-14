import type { LearnAssessmentKind, Prisma, SessionType } from "@repo/db";
import {
  hasRotationCapacity,
  isProgressive,
  validRules,
} from "./exerciseRules";

export const assessmentLabels: Record<LearnAssessmentKind, string> = {
  SECTION_REVIEW: "Section review",
  MIDTERM: "Midterm exam",
  FINAL: "Final exam",
};

type ModuleSequence = {
  id: string;
  sessions: readonly {
    id?: string;
    type: SessionType;
    assessmentKind?: LearnAssessmentKind | null;
  }[];
};

function assessedModules<T extends ModuleSequence>(modules: readonly T[]) {
  return modules.filter(({ sessions }) =>
    !sessions.length || sessions.some(({ type, assessmentKind }) =>
      type !== "LESSON_EXPLORATION" || assessmentKind,
    ),
  );
}

function isInstructional(session: ModuleSequence["sessions"][number]) {
  return (
    !session.assessmentKind &&
    session.type !== "LESSON_EXPLORATION" &&
    session.type !== "PROJECT" &&
    session.type !== "EXERCISE_QUIZ" &&
    session.type !== "EXERCISE_ESSAY"
  );
}

export function assessmentPlacement(sequence: readonly ModuleSequence[]) {
  const modules = assessedModules(sequence);
  if (!modules.length) return null;
  const weights = modules.map(
    (module) => module.sessions.filter(isInstructional).length,
  );
  const total = weights.reduce((sum, count) => sum + count, 0);
  if (total < 2) return null;
  if (modules.length === 1) {
    const count = Math.max(1, Math.min(total - 1, Math.round(total * 0.7)));
    return {
      midtermModuleId: modules[0]!.id,
      finalModuleId: modules[0]!.id,
      midtermScope: [modules[0]!.id],
      midtermPercent: Math.round((100 * count) / total),
      midtermAfterSessionId:
        modules[0]!.sessions.filter(isInstructional)[count - 1]?.id,
    };
  }
  let midterm = -1;
  let closest = Infinity;
  let seen = 0;
  for (let i = 0; i < Math.max(1, modules.length - 1); i++) {
    seen += weights[i]!;
    if (weights[i] === 0 || (seen === total && modules.length > 1)) continue;
    const diff = Math.abs(seen - total * 0.7);
    if (diff <= closest) {
      closest = diff;
      midterm = i;
    }
  }
  if (midterm === -1) return null;
  return {
    midtermModuleId: modules[midterm]!.id,
    finalModuleId: modules.at(-1)!.id,
    midtermScope: modules.slice(0, midterm + 1).map(({ id }) => id),
    midtermPercent: total
      ? Math.round(
          (100 *
            weights
              .slice(0, midterm + 1)
              .reduce((sum, count) => sum + count, 0)) /
            total,
        )
      : 0,
    midtermAfterSessionId: undefined,
  };
}

export async function courseSequence(
  tx: Prisma.TransactionClient,
  courseId: string,
) {
  return tx.module.findMany({
    where: { courseId },
    orderBy: [{ order: "asc" }, { id: "asc" }],
    select: {
      id: true,
      title: true,
      titleVi: true,
      sessions: {
        orderBy: [{ order: "asc" }, { id: "asc" }],
        select: { id: true, order: true, type: true, assessmentKind: true },
      },
    },
  });
}

export const courseAssessmentMessage =
  "Prepare a ready section review, midterm, and final exam before publishing.";

export async function validateCourseAssessments(
  tx: Prisma.TransactionClient,
  courseId: string,
) {
  const sequence = await courseSequence(tx, courseId);
  const modules = assessedModules(sequence);
  const placement = assessmentPlacement(sequence);
  if (!placement) throw new Error(courseAssessmentMessage);
  const lookups = [
    ...modules.map(({ id }) => ({ id, kind: "SECTION_REVIEW" as const })),
    { id: placement.midtermModuleId, kind: "MIDTERM" as const },
    { id: placement.finalModuleId, kind: "FINAL" as const },
  ];
  const assessments = await tx.session.findMany({
    where: { module: { courseId }, assessmentKind: { not: null } },
    select: {
      moduleId: true,
      assessmentKind: true,
      learnExercise: { select: { blueprint: true } },
      learnBank: {
        select: {
          questions: {
            select: { kind: true, difficulty: true, poolKey: true },
          },
        },
      },
    },
  });
  if (assessments.length !== lookups.length)
    throw new Error(courseAssessmentMessage);
  for (const module of modules) {
    const review = module.sessions.findIndex(
      (item) => item.assessmentKind === "SECTION_REVIEW",
    );
    const midterm = module.sessions.findIndex(
      (item) => item.assessmentKind === "MIDTERM",
    );
    const final = module.sessions.findIndex(
      (item) => item.assessmentKind === "FINAL",
    );
    if (
      review === -1 ||
      module.sessions
        .slice(review + 1)
        .some((item) => !item.assessmentKind && item.type !== "PROJECT") ||
      (midterm !== -1 &&
        (placement.midtermAfterSessionId
          ? module.sessions[midterm - 1]?.id !== placement.midtermAfterSessionId
          : midterm <= review)) ||
      (final !== -1 &&
        module.sessions
          .slice(final + 1)
          .some((item) => item.type !== "PROJECT")) ||
      module.sessions.some(
        (item, i) => item.type === "PROJECT" && (final === -1 || i <= final),
      )
    ) {
      throw new Error(courseAssessmentMessage);
    }
  }
  for (const entry of lookups) {
    const assessment = assessments.find(
      (row) => row.moduleId === entry.id && row.assessmentKind === entry.kind,
    );
    const blueprint = assessment?.learnExercise?.blueprint;
    if (
      !validRules(blueprint) ||
      !isProgressive(blueprint) ||
      !hasRotationCapacity(blueprint, assessment?.learnBank?.questions ?? [])
    )
      throw new Error(courseAssessmentMessage);
    if (entry.kind === "SECTION_REVIEW") {
      if (
        blueprint.reduce((sum, rule) => sum + rule.count, 0) < 8 ||
        blueprint.some((rule) => rule.poolKey && rule.poolKey !== entry.id)
      )
        throw new Error(courseAssessmentMessage);
    } else {
      const scope =
        entry.kind === "MIDTERM"
          ? placement.midtermScope
          : modules.map(({ id }) => id);
      if (
        scope.some((id) => !blueprint.some((rule) => rule.poolKey === id)) ||
        blueprint.some((rule) => !rule.poolKey || !scope.includes(rule.poolKey))
      )
        throw new Error(courseAssessmentMessage);
    }
  }
}

export function assessmentTitle(
  kind: LearnAssessmentKind,
  module: { title: string; titleVi: string | null },
) {
  return kind === "SECTION_REVIEW"
    ? {
        title: `Section review: ${module.title}`,
        titleVi: `Ôn tập chương: ${module.titleVi ?? module.title}`,
      }
    : kind === "MIDTERM"
      ? { title: "Midterm exam", titleVi: "Bài thi giữa kỳ" }
      : { title: "Final exam", titleVi: "Bài thi cuối kỳ" };
}

type Scope = readonly { title: string; titleVi: string | null }[];

export function assessmentContent(
  scope: Scope,
  kind: LearnAssessmentKind,
  percent?: number,
) {
  const intro =
    kind === "SECTION_REVIEW"
      ? "Review the section from foundational ideas through applied problems."
      : kind === "MIDTERM"
        ? `This exam covers the following sections. It is placed after about ${percent}% of the instructional sessions.`
        : "This cumulative exam covers all sections in the course.";
  const introVi =
    kind === "SECTION_REVIEW"
      ? "Ôn tập từ kiến thức nền đến bài toán vận dụng của chương."
      : kind === "MIDTERM"
        ? `Bài thi bao quát các chương dưới đây và nằm sau khoảng ${percent}% số buổi học.`
        : "Bài thi tổng hợp bao quát tất cả các chương trong khóa học.";
  return {
    content: `${intro}\n\n## Coverage\n\n${scope.map((item) => `- ${item.title}`).join("\n")}\n\nQuestions progress from fundamentals to harder applications. The topic mix, points, and time limit are the same on every attempt.`,
    contentVi: `${introVi}\n\n## Phạm vi\n\n${scope.map((item) => `- ${item.titleVi ?? item.title}`).join("\n")}\n\nCâu hỏi tăng dần từ kiến thức nền đến vận dụng. Tỷ trọng chủ đề, điểm và thời gian không đổi giữa các lượt làm.`,
  };
}

export async function prepareAssessmentSessions(
  tx: Prisma.TransactionClient,
  courseId: string,
) {
  const key = `learn-assessments:${courseId}`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
  const course = await tx.course.findUniqueOrThrow({
    where: { id: courseId },
    select: { isPublished: true },
  });
  const sequence = await courseSequence(tx, courseId);
  const modules = assessedModules(sequence);
  const placement = assessmentPlacement(sequence);
  if (!placement)
    throw new Error(
      "Add at least two instructional sessions before preparing assessments.",
    );
  const before = modules.flatMap((m) =>
    m.sessions.map((s) => ({ ...s, moduleId: m.id })),
  );
  const scope = modules.filter((m) => placement.midtermScope.includes(m.id));
  const next = new Map<string, string[]>();
  async function ensure(
    module: (typeof modules)[number],
    kind: LearnAssessmentKind,
    coverage: typeof modules,
  ) {
    const existing = before.find(
      (s) =>
        s.assessmentKind === kind &&
        (kind !== "SECTION_REVIEW" || s.moduleId === module.id),
    );
    if (existing) {
      if (existing.moduleId !== module.id) {
        const attempts = await tx.learnExerciseAttempt.count({
          where: { exercise: { sessionId: existing.id } },
        });
        if (attempts || course.isPublished)
          throw new Error(
            "An existing exam cannot be moved after publication or attempts.",
          );
        await tx.session.update({
          where: { id: existing.id },
          data: {
            moduleId: module.id,
            ...assessmentContent(coverage, kind, placement!.midtermPercent),
          },
        });
      }
      return existing.id;
    }
    const title = assessmentTitle(kind, module);
    return (
      await tx.session.create({
        data: {
          ...title,
          ...assessmentContent(coverage, kind, placement!.midtermPercent),
          moduleId: module.id,
          assessmentKind: kind,
          type: "EXERCISE_QUIZ",
          order: 1,
          learnBank: { create: { title: title.title, titleVi: title.titleVi } },
        },
        select: { id: true },
      })
    ).id;
  }
  for (const module of modules) {
    const regular = module.sessions
      .filter((s) => !s.assessmentKind && s.type !== "PROJECT")
      .map(({ id }) => id);
    const review = await ensure(module, "SECTION_REVIEW", [module]);
    const ids = [...regular, review];
    if (placement.midtermModuleId === module.id) {
      const midterm = await ensure(module, "MIDTERM", scope);
      if (placement.midtermAfterSessionId)
        ids.splice(
          ids.indexOf(placement.midtermAfterSessionId) + 1,
          0,
          midterm,
        );
      else ids.push(midterm);
    }
    if (placement.finalModuleId === module.id)
      ids.push(await ensure(module, "FINAL", modules));
    ids.push(
      ...module.sessions
        .filter((s) => s.type === "PROJECT")
        .map(({ id }) => id),
    );
    next.set(module.id, ids);
  }
  for (const ids of next.values()) {
    for (const [offset, id] of ids.entries()) {
      const old = before.find((session) => session.id === id);
      if (old?.order !== offset + 1)
        await tx.session.update({ where: { id }, data: { order: offset + 1 } });
    }
  }
}
