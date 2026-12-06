import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { prisma } from "@repo/db";
import { accessExercise, gradeWrittenAttempt } from "./attemptStore";
import { checkLearnGradingApi } from "./aiGrader";
import {
  claimGradingJob,
  processGradingJob,
  retryGradingJob,
} from "./gradingWorker";
import {
  answerLanguageHint,
  displayedWrittenFeedback,
  gradingDelay,
  gradingDue,
  readProjectEvaluation,
  readWrittenGrades,
  writtenQuestions,
} from "./gradingRules";
import { projectFileSlots, projectRubric } from "./projectRules";
import { gradeProject, submitProject } from "./projectStore";
import type { FrozenQuestion } from "./exerciseRules";
import { gradingTrialCourse, gradingTrialSession } from "./gradingTrial";
import { provisionGradingTrial } from "../../../../../scripts/provision-grading-trial";

const basic = {
  difficulty: "EASY",
  points: 1,
  options: [],
  left: [],
  right: [],
  matchIds: [],
} as const;
const questions = [
  {
    ...basic,
    id: "exact",
    kind: "SHORT_ANSWER",
    prompt: "Two plus two?",
    definition: { accepted: ["four", "bốn"] },
  },
  {
    ...basic,
    id: "written",
    kind: "ESSAY",
    prompt: "Explain opportunity cost.",
    definition: { rubric: [["alternative", "phương án"]] },
  },
  {
    ...basic,
    id: "alternative",
    kind: "SHORT_ANSWER",
    prompt: "What does marginal mean?",
    definition: { accepted: ["additional"] },
  },
  {
    ...basic,
    id: "blank",
    kind: "ESSAY",
    prompt: "No answer",
    definition: { rubric: [["blank"]] },
  },
] as unknown as FrozenQuestion[];
const answers = {
  exact: " BỐN ",
  written: "Value of the best alternative not chosen.",
  alternative: "An additional unit.",
  blank: " ",
};
const feedback = {
  en: "The explanation identifies the alternative. Specify the most valuable feasible alternative.",
  vi: "Câu trả lời nêu phương án thay thế. Hãy xác định phương án khả thi có giá trị cao nhất.",
};
const rubric = Object.fromEntries(projectRubric.map(({ key }) => [key, 2]));
const criteria = Object.fromEntries(
  projectRubric.map(({ key }) => [key, feedback]),
);

test("written interpretation is queued without changing exact matches or blank answers", () => {
  assert.deepEqual(
    writtenQuestions(questions, answers).map(({ question, number }) => [
      question.id,
      number,
    ]),
    [
      ["written", 2],
      ["alternative", 3],
    ],
  );
  const submitted = new Date("2026-12-06T00:00:00Z");
  assert.equal(
    gradingDue(submitted).releaseAt.getTime() - submitted.getTime(),
    30 * 60_000,
  );
  assert.equal(
    readWrittenGrades(
      [{ id: "unexpected", fraction: 1, feedback }],
      ["written"],
    ),
    null,
  );
  assert.equal(
    readWrittenGrades(
      [{ id: "written", fraction: 1.5, feedback }],
      ["written"],
    ),
    null,
  );
  assert.equal(
    readWrittenGrades(
      [
        { id: "written", fraction: 0, feedback },
        { id: "written", fraction: 1, feedback },
      ],
      ["written", "alternative"],
    ),
    null,
  );
  assert.ok(
    readProjectEvaluation({ review: false, rubric, criteria, feedback }),
  );
  assert.equal(
    readProjectEvaluation({ review: true, rubric, criteria, feedback }),
    null,
  );
  assert.equal(
    readProjectEvaluation({
      review: false,
      rubric: { ...rubric, methods: 100 },
      criteria,
      feedback,
    }),
    null,
  );
});

test("AI feedback follows the answer language and older feedback still displays", () => {
  assert.equal(
    answerLanguageHint(
      "Thu nhập khả dụng là phần thu nhập còn lại sau khi đóng thuế và nhận trợ cấp.",
    ),
    "vi",
  );
  assert.equal(
    answerLanguageHint("Disposable income is the amount after net taxes."),
    null,
  );
  assert.equal(answerLanguageHint("The code example is `'vì' + 'là'`."), null);
  const single = { language: "vi", text: feedback.vi } as const;
  assert.equal(displayedWrittenFeedback(single, "en"), feedback.vi);
  assert.equal(displayedWrittenFeedback(feedback, "en"), feedback.en);
  assert.equal(
    readWrittenGrades(
      [{ id: "written", fraction: 1, feedback }],
      ["written"],
      25,
      true,
    ),
    null,
  );
  assert.deepEqual(
    readWrittenGrades(
      [{ id: "written", fraction: 1, feedback: single }],
      ["written"],
      25,
      true,
    )?.[0]?.feedback,
    single,
  );
});

test("the connection check uses a synthetic structured request and reports rejection", async (t) => {
  const original = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = "fixture-only";
  t.after(() => {
    if (original === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = original;
  });
  const fetch = t.mock.method(
    globalThis,
    "fetch",
    async (url: string, req: RequestInit) => {
      assert.equal(url, "https://api.openai.com/v1/responses");
      const body = JSON.parse(String(req.body));
      assert.equal(body.store, false);
      assert.equal(body.text.format.strict, true);
      const items = JSON.parse(body.input[0].content[0].text);
      assert.equal(items[0].id, "synthetic-check");
      assert.deepEqual(items[1].numericMismatch, {
        submitted: "72",
        maxFraction: 0.5,
      });
      return modelReply({
        review: false,
        grades: [
          {
            id: "synthetic-check",
            fraction: 1,
            feedback: { language: "en", text: feedback.en },
          },
          {
            id: "synthetic-numeric-check",
            fraction: 1,
            feedback: {
              language: "vi",
              text: "Phép tính cho ra 72 và em đã giải thích kết quả rất rõ ràng.",
            },
          },
        ],
      });
    },
  );
  assert.ok(await checkLearnGradingApi());
  assert.equal(fetch.mock.callCount(), 1);
  fetch.mock.mockImplementation(
    async () => new Response(null, { status: 401 }),
  );
  await assert.rejects(checkLearnGradingApi(), { message: "http-401" });
});

function modelReply(value: unknown) {
  return Response.json({
    status: "completed",
    output: [
      { content: [{ type: "output_text", text: JSON.stringify(value) }] },
    ],
  });
}

const integration =
  process.env.DATABASE_URL &&
  process.env.DATABASE_URL === process.env.LEARN_TEST_DATABASE_URL;

test(
  "the private grading trial exercises both written slots for the designated admin only",
  { skip: !integration },
  async (t) => {
    const ownerId = randomUUID();
    const otherId = randomUUID();
    const original = process.env.OPENAI_API_KEY;
    process.env.OPENAI_API_KEY = "fixture-only";
    t.after(async () => {
      if (original === undefined) delete process.env.OPENAI_API_KEY;
      else process.env.OPENAI_API_KEY = original;
      await prisma.learnExerciseAttempt.deleteMany({
        where: { userId: ownerId },
      });
      await prisma.course.deleteMany({
        where: { id: gradingTrialCourse, authorId: ownerId },
      });
      await prisma.user.deleteMany({
        where: { id: { in: [ownerId, otherId] } },
      });
    });

    await prisma.user.createMany({
      data: [ownerId, otherId].map((id) => ({
        id,
        email: `${id}@example.invalid`,
        name: "Grading trial fixture",
        passwordHash: "no-login",
        canManageLearn: true,
      })),
    });
    await prisma.$transaction((tx) => provisionGradingTrial(tx, ownerId));
    await prisma.$transaction((tx) => provisionGradingTrial(tx, ownerId));
    const course = await prisma.course.findUniqueOrThrow({
      where: { id: gradingTrialCourse },
    });
    assert.equal(course.isPublished, false);
    await prisma.enrollment.create({
      data: { courseId: course.id, userId: otherId },
    });
    await assert.rejects(
      accessExercise(otherId, gradingTrialSession, { action: "start" }),
      { status: 404 },
    );
    await prisma.user.update({
      where: { id: ownerId },
      data: { canManageLearn: false },
    });
    await assert.rejects(
      accessExercise(ownerId, gradingTrialSession, { action: "start" }),
      { status: 404 },
    );
    await prisma.user.update({
      where: { id: ownerId },
      data: { canManageLearn: true },
    });

    const current = (
      await accessExercise(ownerId, gradingTrialSession, { action: "start" })
    ).active!;
    assert.deepEqual(
      current.questions.map(({ kind, points }) => [kind, points]),
      [
        ["SHORT_ANSWER", 4],
        ["ESSAY", 6],
      ],
    );
    await accessExercise(ownerId, gradingTrialSession, {
      action: "save",
      attemptId: current.id,
      questionId: current.questions[0]!.id,
      answer: "Điểm còn lại là hiệu của số điểm kiếm được và số điểm đã chi.",
    });
    await accessExercise(ownerId, gradingTrialSession, {
      action: "save",
      attemptId: current.id,
      questionId: current.questions[1]!.id,
      answer:
        "The learner gives up the paid shift because there is only time for one activity.",
    });
    const pending = (
      await accessExercise(ownerId, gradingTrialSession, {
        action: "submit",
        attemptId: current.id,
      })
    ).history[0]!;
    assert.equal(pending.score, null);
    assert.equal(
      Date.parse(pending.releaseAt!) - Date.parse(pending.submittedAt),
      gradingDelay,
    );
    assert.equal(pending.gradedAt, null);

    const fetch = t.mock.method(
      globalThis,
      "fetch",
      async (_url: string, req: RequestInit) => {
        const [{ text }] = JSON.parse(String(req.body)).input[0].content;
        const written = JSON.parse(text);
        assert.deepEqual(
          written.map(
            ({
              kind,
              answerLanguageHint,
            }: {
              kind: string;
              answerLanguageHint: string | null;
            }) => [kind, answerLanguageHint],
          ),
          [
            ["SHORT_ANSWER", "vi"],
            ["ESSAY", null],
          ],
        );
        return modelReply({
          review: false,
          grades: [
            {
              id: written[0].id,
              fraction: 1,
              feedback: { language: "vi", text: feedback.vi },
            },
            {
              id: written[1].id,
              fraction: 0.5,
              feedback: { language: "en", text: feedback.en },
            },
          ],
        });
      },
    );
    await processGradingJob();
    assert.equal(fetch.mock.callCount(), 0);
    const now = new Date();
    await prisma.learnGradingJob.update({
      where: { attemptId: current.id },
      data: { releaseAt: now, runAfter: now },
    });
    await processGradingJob();
    const grade = (
      await accessExercise(ownerId, gradingTrialSession, { action: "read" })
    ).history[0]!;
    assert.equal(grade.source, "ai");
    assert.equal(grade.score, 7);
    assert(grade.gradedAt);
    assert.deepEqual(
      grade.feedback.map(({ earned, possible, text }) => [
        earned,
        possible,
        text,
      ]),
      [
        [4, 4, { language: "vi", text: feedback.vi }],
        [3, 6, { language: "en", text: feedback.en }],
      ],
    );
    assert.equal(
      await prisma.sessionCompletion.count({
        where: { userId: ownerId, courseId: course.id },
      }),
      1,
    );
  },
);

test(
  "due grades survive in the database, publish once, and preserve instructor control",
  { skip: !integration },
  async (t) => {
    const original = process.env.OPENAI_API_KEY;
    process.env.OPENAI_API_KEY = "fixture-only";
    const prefix = `grading-${randomUUID()}`;
    const [
      courseId,
      studentId,
      graderId,
      exerciseId,
      sessionId,
      projectId,
      attemptId,
    ] = [
      "course",
      "student",
      "teacher",
      "exercise",
      "quiz",
      "project",
      "attempt",
    ].map((key) => `${prefix}-${key}`) as [
      string,
      string,
      string,
      string,
      string,
      string,
      string,
    ];
    t.after(async () => {
      if (original === undefined) delete process.env.OPENAI_API_KEY;
      else process.env.OPENAI_API_KEY = original;
      await prisma.learnExerciseAttempt.deleteMany({
        where: { userId: studentId },
      });
      await prisma.learnProjectSubmission.deleteMany({
        where: { userId: studentId },
      });
      await prisma.course.deleteMany({ where: { id: courseId } });
      await prisma.user.deleteMany({
        where: { id: { in: [studentId, graderId] } },
      });
      await prisma.$disconnect();
    });
    await prisma.user.createMany({
      data: [graderId, studentId].map((id) => ({
        id,
        email: `${id}@example.invalid`,
        name: "Not provided to the model",
        passwordHash: "no-login",
      })),
    });
    await prisma.course.create({
      data: {
        id: courseId,
        title: "Grading test",
        authorId: graderId,
        isPublished: true,
        enrollments: { create: { userId: studentId } },
        modules: {
          create: {
            title: "Module",
            order: 1,
            sessions: {
              create: [
                {
                  id: sessionId,
                  title: "Written exercise",
                  type: "EXERCISE_QUIZ",
                  order: 1,
                  learnExercise: {
                    create: {
                      id: exerciseId,
                      seconds: 600,
                      blueprint: [
                        {
                          kind: "ESSAY",
                          difficulty: "EASY",
                          points: 1,
                          count: 1,
                        },
                      ],
                    },
                  },
                },
                {
                  id: projectId,
                  title: "Project",
                  content: "Research assignment",
                  type: "PROJECT",
                  order: 2,
                },
              ],
            },
          },
        },
      },
    });
    await prisma.learnExerciseAttempt.create({
      data: {
        id: attemptId,
        exerciseId,
        userId: studentId,
        deadlineAt: new Date(Date.now() + 300_000),
        questions: JSON.parse(JSON.stringify(questions.slice(0, 3))),
        answers: {
          ...answers,
          alternative: "Đó là phần tăng thêm khi xét một đơn vị nữa.",
        },
      },
    });
    const files = projectFileSlots.map(({ kind, extension }) => ({
      kind,
      filename: `private-name.${extension}`,
      data: Buffer.from(
        kind === "REFERENCES" ? "TY  - JOUR\nER  -\n" : "test content",
      ),
    }));
    const pending = await accessExercise(studentId, sessionId, {
      action: "submit",
      attemptId,
    });
    assert.equal(pending.history[0]?.score, null);
    assert.equal(pending.history[0]?.feedback.length, 0);
    const project = await prisma.$transaction((tx) =>
      submitProject(tx, projectId, studentId, files),
    );
    const projectJob = await prisma.learnGradingJob.findUniqueOrThrow({
      where: { projectId: project.id },
      include: { project: true },
    });
    assert.equal(
      projectJob.releaseAt.getTime() -
        projectJob.project!.submittedAt.getTime(),
      gradingDelay,
    );
    const attemptJob = await prisma.learnGradingJob.findUniqueOrThrow({
      where: { attemptId },
    });
    const now = new Date();
    const tooSoon = await claimGradingJob(
      new Date(attemptJob.releaseAt.getTime() - 1),
    );
    assert.equal(tooSoon, null);
    await prisma.learnGradingJob.updateMany({
      where: { id: { in: [attemptJob.id, projectJob.id] } },
      data: { releaseAt: now, runAfter: now },
    });
    const fetch = t.mock.method(
      globalThis,
      "fetch",
      async (_url: string, req: RequestInit) => {
        const body = JSON.parse(String(req.body));
        const items = body.input[0].content;
        assert.ok(!JSON.stringify(items).includes("private-name"));
        assert.ok(!JSON.stringify(items).includes(studentId));
        if (body.text.format.name === "project_grade") {
          assert.equal(
            items.filter(({ type }: { type: string }) => type === "input_file")
              .length,
            2,
          );
          return modelReply({ review: false, rubric, criteria, feedback });
        }
        const written = JSON.parse(items[0].text);
        assert.deepEqual(
          written.map(
            ({
              id,
              answerLanguageHint,
            }: {
              id: string;
              answerLanguageHint: string | null;
            }) => [id, answerLanguageHint],
          ),
          [
            ["written", null],
            ["alternative", "vi"],
          ],
        );
        return modelReply({
          review: false,
          grades: written.map(({ id }: { id: string }) => ({
            id,
            fraction: 0.75,
            feedback:
              id === "written"
                ? { language: "en", text: feedback.en }
                : {
                    language: "vi",
                    text: "Bạn đã nhận ra phần tăng thêm. Hãy nêu rõ đại lượng nào thay đổi khi đầu vào tăng một đơn vị.",
                  },
          })),
        });
      },
    );
    await Promise.all([
      processGradingJob(),
      processGradingJob(),
      processGradingJob(),
    ]);
    assert.equal(fetch.mock.callCount(), 2);
    const history = (
      await accessExercise(studentId, sessionId, { action: "read" })
    ).history[0]!;
    assert.equal(history.score, 8.33);
    assert.equal(history.source, "ai");
    assert.deepEqual(history.feedback[0]?.text, {
      language: "en",
      text: feedback.en,
    });
    assert.equal(
      displayedWrittenFeedback(history.feedback[0]!.text, "vi"),
      feedback.en,
    );
    assert.equal(history.feedback[1]?.earned, 0.75);
    assert.match(
      displayedWrittenFeedback(history.feedback[1]!.text, "en"),
      /phần tăng thêm/,
    );
    assert.equal(
      await prisma.sessionCompletion.count({ where: { userId: studentId } }),
      2,
    );
    await prisma.$transaction((tx) =>
      gradeWrittenAttempt(
        tx,
        attemptId,
        ["written", "alternative"].map((id) => ({ id, fraction: 0, feedback })),
        { graderId },
      ),
    );
    await prisma.$transaction((tx) =>
      gradeProject(
        tx,
        project.id,
        graderId,
        Object.fromEntries(projectRubric.map(({ key }) => [key, 1])),
        "Revise the sources.",
      ),
    );
    assert.equal(
      await prisma.sessionCompletion.count({ where: { userId: studentId } }),
      0,
    );
    const revision = await prisma.$transaction((tx) =>
      submitProject(tx, projectId, studentId, files),
    );
    const failed = await prisma.learnGradingJob.update({
      where: { projectId: revision.id },
      data: { releaseAt: now, runAfter: now },
    });
    fetch.mock.mockImplementation(
      async () => new Response(null, { status: 403 }),
    );
    assert.equal(await processGradingJob(), true);
    assert.equal(
      (
        await prisma.learnGradingJob.findUniqueOrThrow({
          where: { id: failed.id },
        })
      ).reviewReason,
      "http-403",
    );
    assert.equal(
      (
        await prisma.learnProjectSubmission.findUniqueOrThrow({
          where: { id: revision.id },
        })
      ).score,
      null,
    );
    assert.equal(await retryGradingJob(failed.id), true);
  },
);
