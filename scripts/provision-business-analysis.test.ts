import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { businessAnalysisCapstoneId } from "../apps/web/sites/learn/lib/projectRules";
import { businessExamPlacement } from "../packages/db/prisma/learning-content/business-analysis/exams";
import { baCourseId } from "../packages/db/prisma/learning-content/business-analysis/model";
import {
  buildBusinessAnalysisModules,
  businessAnalysisMinimum,
  businessAnalysisTeachingCount,
  provisionBusinessAnalysisDraft,
  releaseBusinessAnalysisCourse,
} from "./provision-business-analysis";

const links = (body: string) =>
  [...body.matchAll(/\]\(((?:https?:\/\/|\/course-materials\/)[^ )]+)\)/g)].map(
    (m) => m[1]!,
  );

test("the Business Analysis plan contains stable sessions, real banks, one capstone and scoped bilingual downloads", () => {
  const modules = buildBusinessAnalysisModules();
  const sessions = modules.flatMap(({ sessions }) => sessions.create);
  assert.equal(modules.length, 8);
  assert.equal(sessions.length, businessAnalysisTeachingCount + 8 + 11);
  assert.equal(new Set(sessions.map(({ id }) => id)).size, sessions.length);
  assert.equal(sessions.at(-1)!.id, businessAnalysisCapstoneId);
  assert.equal(
    sessions.filter(({ assessmentKind }) => assessmentKind === "SECTION_REVIEW")
      .length,
    8,
  );
  for (const module of modules) {
    const plan = module.sessions.create;
    assert.deepEqual(
      plan.map(({ order }) => order),
      plan.map((_, i) => i + 1),
    );
    assert.equal(plan[0]!.type, "LESSON_INTRODUCTION");
    assert.equal(
      plan.filter(({ assessmentKind }) => assessmentKind === "SECTION_REVIEW")
        .length,
      1,
    );
    if (module.id === businessExamPlacement.midtermModuleId)
      assert.deepEqual(
        plan.slice(-2).map(({ assessmentKind }) => assessmentKind),
        ["SECTION_REVIEW", "MIDTERM"],
      );
    if (module.id === businessExamPlacement.finalModuleId)
      assert.deepEqual(
        plan.slice(-3).map(({ assessmentKind }) => assessmentKind),
        ["SECTION_REVIEW", "FINAL", undefined],
      );
  }
  const assignedDownloads = new Set<string>();
  for (const session of sessions) {
    assert(session.titleVi && session.content && session.contentVi, session.id);
    const assigned = links(session.content);
    assert.deepEqual(assigned, links(session.contentVi), session.id);
    if (session.assessmentKind || session.type === "LESSON_INTRODUCTION")
      assert.equal(assigned.length, 0);
    if (session.assessmentKind) {
      assert(session.learnExercise?.create?.seconds);
      assert(session.learnBank?.create?.questions?.createMany?.data);
    }
    for (const link of assigned.filter((url) =>
      url.startsWith("/course-materials/"),
    )) {
      assert(isLessonPracticeFile(link), link);
      assert(
        statSync(new URL("../apps/web/public" + link, import.meta.url)).size >
          0,
        link,
      );
      assert(!assignedDownloads.has(link), "Repeated download: " + link);
      assignedDownloads.add(link);
    }
  }
  assert(
    assignedDownloads.has(
      "/course-materials/practice/business-analysis/capstone-pilot-claims.csv",
    ),
  );
});

const url = process.env.LEARN_DRAFT_TEST_DATABASE_URL;
test(
  "Business Analysis assembles in PostgreSQL without publishing an incomplete or manually created draft",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("Rollback Business Analysis rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "ba-rehearsal-author@example.test",
                passwordHash: "unused",
              },
            });
            assert.equal(await provisionBusinessAnalysisDraft(tx), false);
            assert.equal(await releaseBusinessAnalysisCourse(tx), false);
            if (businessAnalysisTeachingCount < businessAnalysisMinimum)
              assert.equal(
                await provisionBusinessAnalysisDraft(tx, author.id),
                false,
              );
            const manual = await tx.course.create({
              data: {
                id: baCourseId,
                authorId: author.id,
                title: "Manually created instructor draft",
                modules: { create: buildBusinessAnalysisModules() },
              },
            });
            await validateCourseAssessments(tx, baCourseId);
            assert.equal(
              await provisionBusinessAnalysisDraft(tx, author.id),
              false,
            );
            assert.equal(await releaseBusinessAnalysisCourse(tx), false);
            assert.deepEqual(
              await tx.course.findUnique({ where: { id: baCourseId } }),
              manual,
            );
            assert.equal(
              await tx.learnProvisioning.count({
                where: { key: { startsWith: baCourseId + "-" } },
              }),
              0,
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({
                where: { courseId: baCourseId },
              }),
              0,
            );
            if (businessAnalysisTeachingCount >= businessAnalysisMinimum) {
              await tx.course.delete({ where: { id: baCourseId } });
              assert.equal(
                await provisionBusinessAnalysisDraft(tx, author.id),
                true,
              );
              assert.equal(
                await provisionBusinessAnalysisDraft(tx, author.id),
                false,
              );
              const [enrolledEarly, learner] = await Promise.all(
                ["early", "learner"].map((role) =>
                  tx.user.create({
                    data: {
                      email: `ba-rehearsal-${role}@example.test`,
                      passwordHash: "unused",
                    },
                  }),
                ),
              );
              const scope = { userId: enrolledEarly!.id, courseId: baCourseId };
              const first =
                buildBusinessAnalysisModules()[0]!.sessions.create[0]!;
              const earlier = await tx.enrollment.create({
                data: { ...scope, progressPercentage: 1 },
              });
              const completion = await tx.sessionCompletion.create({
                data: { ...scope, sessionId: first.id!, method: "LEGACY" },
              });
              assert.equal(await releaseBusinessAnalysisCourse(tx), true);
              assert.equal(await releaseBusinessAnalysisCourse(tx), false);
              assert.equal(
                (
                  await tx.course.findUniqueOrThrow({
                    where: { id: baCourseId },
                  })
                ).isPublished,
                true,
              );
              const codes = await tx.learnEnrollmentCode.findMany({
                where: { courseId: baCourseId },
              });
              assert.equal(codes.length, 1);
              await redeemEnrollmentCode(
                tx,
                learner!.id,
                baCourseId,
                codes[0]!.code,
              );
              await redeemEnrollmentCode(
                tx,
                learner!.id,
                baCourseId,
                codes[0]!.code,
              );
              assert.equal(
                (
                  await tx.learnEnrollmentCode.findUniqueOrThrow({
                    where: { id: codes[0]!.id },
                  })
                ).usedCount,
                1,
              );
              assert.equal(
                await tx.enrollment.count({
                  where: { userId: learner!.id, courseId: baCourseId },
                }),
                1,
              );
              assert.deepEqual(
                await tx.sessionCompletion.findUnique({
                  where: { id: completion.id },
                }),
                completion,
              );
              assert.deepEqual(
                await tx.enrollment.findUnique({
                  where: { userId_courseId: scope },
                }),
                earlier,
              );
            }
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
