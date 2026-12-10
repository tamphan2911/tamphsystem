import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { projectSlotsFor } from "../apps/web/sites/learn/lib/projectRules";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { analyticsFoundations } from "../packages/db/prisma/learning-content/large-scale-data-analytics/foundations";
import { courseFiles } from "../packages/db/prisma/learning-content/large-scale-data-analytics/contract";
import { readingHeadings } from "../packages/db/prisma/learning-content/reading-structure";
import {
  drawQuestions,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { provisionAnalyticsFoundations } from "./provision-analytics-foundations";
import {
  analyticsCourseId,
  analyticsSequence,
  buildAnalyticsModules,
  provisionAnalyticsDraft,
  releaseAnalyticsCourse,
} from "./provision-large-scale-data-analytics";

test("the publication model places all assessments and the capstone after the intended instruction", () => {
  const modules = buildAnalyticsModules();
  const sessions = modules.flatMap(({ sessions }) => sessions!.create!);
  assert.equal(modules.length, 6);
  assert.equal(sessions.length, 160);
  assert.equal(new Set(sessions.map(({ id }) => id)).size, sessions.length);
  assert.equal(
    sessions.filter(({ assessmentKind }) => assessmentKind === "SECTION_REVIEW")
      .length,
    6,
  );
  assert.deepEqual(
    sessions.slice(-3).map(({ assessmentKind }) => assessmentKind),
    ["SECTION_REVIEW", "FINAL", undefined],
  );
  assert.equal(projectSlotsFor(sessions.at(-1)!.id!).length, 2);
});

test("assembled lesson links match in both languages and point to existing local materials", () => {
  const sessions = buildAnalyticsModules().flatMap(
    ({ sessions }) => sessions!.create!,
  );
  const assets = new URL("../apps/web/public/", import.meta.url);
  const links = (body: string) =>
    Array.from(
      body.matchAll(/\]\(((?:https?:\/\/|\/course-materials\/)[^ )]+)\)/g),
      ([, url]) => url!,
    );
  for (const session of sessions) {
    assert(session.content && session.contentVi, session.id);
    const assigned = links(session.content);
    assert.deepEqual(links(session.contentVi), assigned, session.id);
    if (session.assessmentKind || session.type === "LESSON_INTRODUCTION")
      assert.deepEqual(assigned, [], session.id);
    for (const url of assigned.filter((value) =>
      value.startsWith("/course-materials/"),
    )) {
      assert(statSync(new URL(url.slice(1), assets)).size > 0, url);
      if (url.includes("/practice/") && !url.endsWith(".svg"))
        assert(isLessonPracticeFile(url), url);
    }
  }
});

test("concept instruction and the assigned foundations precede the worked examples in both languages", () => {
  const modules = buildAnalyticsModules();
  let found = 0;
  for (const module of modules) {
    const lessons = module.sessions!.create as Array<{
      id: string;
      content: string;
      contentVi: string;
      type: string;
    }>;
    assert(lessons[1]?.content.startsWith("## Foundations"), module.id);
    for (const lesson of lessons) {
      const key = lesson.id.slice(module.id!.length + 1);
      const target = Object.hasOwn(analyticsFoundations, key);
      for (const lang of [0, 1] as const) {
        const body = lang ? lesson.contentVi : lesson.content;
        const concept = body.indexOf("## " + readingHeadings.concept[lang]);
        if (concept < 0) {
          assert(!target, lesson.id);
          continue;
        }
        const worked = body.indexOf("## " + readingHeadings.worked[lang]);
        assert(
          concept < worked && worked < body.indexOf("::reading-answer"),
          lesson.id,
        );
        if (!target) continue;
        assert(
          body.startsWith(lang ? "## Kiến thức nền" : "## Foundations"),
          lesson.id,
        );
        assert(!body.slice(worked).includes("https://"), lesson.id);
        if (lang === 0) found++;
      }
    }
  }
  assert.equal(found, Object.keys(analyticsFoundations).length);
});

const url = process.env.LEARN_DRAFT_TEST_DATABASE_URL;
test(
  "the pre-foundation release retains its lessons, test banks, progress and frozen midterm",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const courseId = analyticsCourseId;
            const author = await tx.user.create({
              data: {
                email: "analytics-before-foundations@example.test",
                passwordHash: "not-a-login",
              },
            });
            assert(await provisionAnalyticsDraft(tx, author.id));
            assert(await releaseAnalyticsCourse(tx));
            // A new release already includes the theory; reconstruct the old
            // lesson bodies without changing the published course or bank shape.
            for (const { key, lessons } of analyticsSequence) {
              for (const lesson of lessons) {
                if (!Object.hasOwn(analyticsFoundations, lesson.key)) continue;
                let { content, contentVi } = lesson;
                if (lesson.key === "counts-before-scaling") {
                  // This lesson's setup instructions changed in the same rollout.
                  const file = `${courseFiles}/shipments.csv`;
                  content = content.replace(
                    /^\[Download shipments\.csv\][^\n]+/m,
                    () =>
                      `[Download shipments.csv](${file}) and run the example locally in the same folder with Python 3.12 and pandas 2.2.3. Use \x60python -m pip install pandas==2.2.3\x60 in an isolated environment. Import the ID as a string so 001 stays distinct from 1. Promised and elapsed hours are measured in hours; nullable integers let blank elapsed values remain missing. Check the ID is unique before grouping; otherwise one duplicated shipment can count twice.`,
                  );
                  contentVi = contentVi.replace(
                    /^\[Tải shipments\.csv\][^\n]+/m,
                    () =>
                      `[Tải shipments.csv](${file}) và chạy ví dụ trên máy trong cùng thư mục với Python 3.12 và pandas 2.2.3. Trong môi trường riêng, cài bằng \x60python -m pip install pandas==2.2.3\x60. Đọc mã dưới dạng chuỗi để 001 không thành 1. Hai cột thời gian tính theo giờ; kiểu số nguyên chấp nhận giá trị thiếu cho phép ô thời gian thực tế tiếp tục bỏ trống. Kiểm tra mã không trùng trước khi phân nhóm, nếu không một vận đơn có thể bị đếm hai lần.`,
                  );
                }
                await tx.session.update({
                  where: { id: `${courseId}-${key}-${lesson.key}` },
                  data: { content, contentVi },
                });
              }
            }
            const snapshot = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
                include: {
                  learnExercise: true,
                  learnBank: {
                    include: { questions: { orderBy: { id: "asc" } } },
                  },
                },
              });
            const before = await snapshot();
            assert.equal(before.length, 160);
            assert.equal(before.filter(({ learnBank }) => learnBank).length, 8);
            const edited = before.find(({ id }) =>
              id.endsWith("-explain-before-running"),
            );
            const midterm = before.find(
              ({ assessmentKind }) => assessmentKind === "MIDTERM",
            );
            const rules = midterm?.learnExercise?.blueprint;
            assert(
              edited?.content &&
                edited.contentVi &&
                midterm?.learnExercise &&
                midterm.learnBank &&
                validRules(rules),
            );
            const draw = drawQuestions(
              rules,
              midterm.learnBank.questions as BankQuestion[],
              new Set(),
              (rows) => rows,
            );
            assert.equal(draw.length, 12);
            const { id: userId } = await tx.user.create({
              data: {
                email: "analytics-foundations-rehearsal@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId, courseId, progressPercentage: 28 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId,
                courseId,
                sessionId: edited.id,
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { userId, sessionId: edited.id, readingSeconds: 90 },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId,
                exerciseId: midterm.learnExercise.id,
                questions: JSON.parse(JSON.stringify(draw)),
                answers: {},
                deadlineAt: new Date(Date.now() + 120_000),
              },
            });
            const custom = edited.contentVi + "\n\nGhi chú của giảng viên.";
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: custom },
            });
            assert.equal(await provisionAnalyticsFoundations(tx), 15);
            assert.equal(await provisionAnalyticsFoundations(tx), 0);
            const retained = await tx.session.findUniqueOrThrow({
              where: { id: edited.id },
            });
            assert.equal(retained.contentVi, custom);
            assert.equal(retained.content, edited.content);
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi },
            });
            assert.equal(await provisionAnalyticsFoundations(tx), 1);
            assert.equal(await provisionAnalyticsFoundations(tx), 0);
            const after = await snapshot();
            assert.equal(after.length, before.length);
            const code = (body: string | null) =>
              body?.match(/```(?:python|sql|text)\n[\s\S]*?\n```/g) ?? [];
            const changed = new Set<string>();
            for (const [
              i,
              { content, contentVi, ...original },
            ] of before.entries()) {
              const { content: en, contentVi: vi, ...row } = after[i]!;
              assert.deepEqual(row, original, original.id);
              if (en !== content || vi !== contentVi) {
                assert(
                  en?.startsWith("## Foundations") &&
                    vi?.startsWith("## Kiến thức nền"),
                  original.id,
                );
                assert.deepEqual(code(en), code(content), original.id);
                assert.deepEqual(code(vi), code(contentVi), original.id);
                changed.add(original.id.slice(original.moduleId.length + 1));
              }
            }
            assert.deepEqual(
              changed,
              new Set(Object.keys(analyticsFoundations)),
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: { userId, sessionId: edited.id } },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            const { isPublished } = await tx.course.findUniqueOrThrow({
              where: { id: courseId },
            });
            assert(isPublished);
            await validateCourseAssessments(tx, courseId);
            throw new Rollback();
          },
          { timeout: 30_000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);

test(
  "rehearses draft, guarded release and enrollment without modifying prior work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const client = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            assert.equal(
              await tx.course.count({ where: { id: analyticsCourseId } }),
              0,
            );
            const author = await tx.user.create({
              data: {
                email: "analytics-provision-audit@example.test",
                passwordHash: "not-a-login-hash",
                name: "Analytics audit author",
              },
            });
            const older = await tx.course.create({
              data: {
                title: "Existing course",
                learnIcon: "large-scale-data",
                authorId: author.id,
                isPublished: true,
                modules: {
                  create: {
                    title: "Existing module",
                    order: 1,
                    sessions: {
                      create: {
                        type: "EXERCISE_QUIZ",
                        title: "Existing exercise",
                        order: 1,
                        learnExercise: {
                          create: { seconds: 600, blueprint: [] },
                        },
                      },
                    },
                  },
                },
              },
              include: {
                modules: {
                  include: { sessions: { include: { learnExercise: true } } },
                },
              },
            });
            const prior = older.modules[0]!.sessions[0]!;
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: author.id,
                courseId: older.id,
                sessionId: prior.id,
                method: "TIMED_EXERCISE",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: author.id,
                exerciseId: prior.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T10:00:00Z"),
                questions: [{ id: "old-question", prompt: "Frozen question" }],
                answers: { "old-question": "0" },
              },
            });

            assert.equal(await provisionAnalyticsDraft(tx), false);
            assert.equal(await releaseAnalyticsCourse(tx), false);
            await tx.course.create({
              data: {
                id: analyticsCourseId,
                title: "Instructor draft",
                authorId: author.id,
              },
            });
            assert.equal(await provisionAnalyticsDraft(tx, author.id), false);
            assert.equal(await releaseAnalyticsCourse(tx), false);
            await tx.course.delete({ where: { id: analyticsCourseId } });
            assert.equal(await provisionAnalyticsDraft(tx, author.id), true);
            const draft = await tx.course.findUniqueOrThrow({
              where: { id: analyticsCourseId },
            });
            assert.equal(draft.isPublished, false);
            assert.equal(
              draft.learnIcon,
              null,
              "Keep the existing course icon assignment",
            );
            await validateCourseAssessments(tx, analyticsCourseId);
            const sessions = { module: { courseId: analyticsCourseId } };
            assert.equal(await tx.session.count({ where: sessions }), 160);
            const coding = await tx.session.findFirstOrThrow({
              where: { ...sessions, type: "EXERCISE_CODING" },
            });
            assert(
              Array.isArray(coding.completionTests) &&
                coding.completionTests.length === 5,
            );
            await tx.session.update({
              where: { id: coding.id },
              data: { contentVi: "Bản sửa của giảng viên." },
            });
            assert.equal(await provisionAnalyticsDraft(tx, author.id), false);
            await tx.session.update({
              where: { id: coding.id },
              data: { order: 999 },
            });
            assert.equal(
              await releaseAnalyticsCourse(tx),
              false,
              "Do not publish a reordered draft",
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({
                where: { courseId: analyticsCourseId },
              }),
              0,
            );
            await tx.session.update({
              where: { id: coding.id },
              data: { order: coding.order },
            });

            const review = await tx.session.findFirstOrThrow({
              where: { ...sessions, assessmentKind: "SECTION_REVIEW" },
              include: { learnExercise: true },
            });
            const draftAttempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: author.id,
                exerciseId: review.learnExercise!.id,
                deadlineAt: attempt.deadlineAt,
                questions: [{ id: "draft", prompt: "Frozen draft question" }],
                answers: {},
              },
            });

            assert.equal(await releaseAnalyticsCourse(tx), true);
            const grant = await tx.learnEnrollmentCode.findFirstOrThrow({
              where: { courseId: analyticsCourseId },
            });
            await redeemEnrollmentCode(
              tx,
              author.id,
              analyticsCourseId,
              grant.code,
            );
            assert(
              await tx.enrollment.findUnique({
                where: {
                  userId_courseId: {
                    userId: author.id,
                    courseId: analyticsCourseId,
                  },
                },
              }),
            );
            assert.equal(await releaseAnalyticsCourse(tx), false);
            assert.equal(await tx.session.count({ where: sessions }), 160);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: coding.id } }))
                .contentVi,
              "Bản sửa của giảng viên.",
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: draftAttempt.id },
              }),
              draftAttempt,
            );
            await tx.course.update({
              where: { id: analyticsCourseId },
              data: { isPublished: false },
            });
            assert.equal(
              await releaseAnalyticsCourse(tx),
              false,
              "Do not override intentional unpublication",
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({
                where: { courseId: analyticsCourseId },
              }),
              1,
            );
            throw new Rollback();
          },
          { timeout: 30_000 },
        ),
        Rollback,
      );
    } finally {
      await client.$disconnect();
    }
  },
);
