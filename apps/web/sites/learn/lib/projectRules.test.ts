import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  projectFileMatches,
  projectFileSlots,
  projectPassedError,
  projectPendingError,
  projectScore,
  projectVersionState,
  readProjectScores,
} from "./projectRules";
import { gradeProject, submitProject } from "./projectStore";

const below = {
  question: 1,
  literature: 1,
  methods: 1,
  search: 1.5,
  references: 1.5,
};
const pass = { ...below, question: 2 };

test("the final project rubric requires all five criteria and sums half points", () => {
  assert.equal(projectScore(pass), 7);
  assert.equal(projectScore(below), 6);
  assert.equal(readProjectScores({ ...pass, search: 1.3 }), null);
  assert.equal(readProjectScores({ ...pass, question: "2" }), null);
  assert.equal(readProjectScores({ question: 1 }), null);
  assert.equal(projectVersionState(), "Not submitted");
  assert.equal(
    projectVersionState({ gradedAt: null, score: null }),
    "Awaiting grade",
  );
  assert.equal(
    projectVersionState({ gradedAt: new Date(), score: 6 }),
    "Revision needed",
  );
  assert.equal(
    projectVersionState({ gradedAt: new Date(), score: 7 }),
    "Passed",
  );
});

test("project uploads allow normal PDFs, quoted CSV queries, and RIS; reject unsupported content", () => {
  const bytes = (content: string) => new TextEncoder().encode(content);
  assert.ok(projectFileMatches("pdf", bytes("%PDF-1.7\nexample\n%%EOF\n")));
  assert.ok(!projectFileMatches("pdf", bytes("%PDF-1.7\nmissing end marker")));
  assert.ok(
    projectFileMatches(
      "ris",
      bytes("TY  - JOUR\nTI  - Demonstration\nER  -\n"),
    ),
  );
  assert.ok(!projectFileMatches("ris", bytes("TI  - No record tags")));
  assert.ok(
    projectFileMatches(
      "csv",
      bytes(
        'source,exact query\r\nScholar,"mobile wallets, -excluded, ""phrase"""\r\n',
      ),
    ),
  );
  assert.ok(
    !projectFileMatches("csv", bytes('source,count\nScholar,"=SUM(A1)"\n')),
  );
  assert.ok(
    !projectFileMatches("csv", bytes('source,count\nScholar,  " +test"')),
  );
  assert.ok(!projectFileMatches("csv", new Uint8Array([0xff, 44, 1])));
});

const database = process.env.LEARN_TEST_DATABASE_URL;

test(
  "versioned projects preserve grading history and complete only on a passing grade",
  { skip: !database },
  async () => {
    const db = new PrismaClient({ datasourceUrl: database });
    const token = randomUUID();
    const [userId, graderId, otherId] = ["student", "teacher", "other"].map(
      (role) => `project-${role}-${token}`,
    ) as [string, string, string];
    const courseId = `project-course-${token}`;
    const sessionId = `project-session-${token}`;
    const files = projectFileSlots.map(({ kind, extension }) => ({
      kind,
      filename: `${kind}.${extension}`,
      data: Buffer.from("local fixture"),
    }));
    const submit = (id: string) =>
      db.$transaction((tx) => submitProject(tx, sessionId, id, files));
    const grade = (
      id: string,
      scores: typeof pass,
      feedback: string,
      teacher = graderId,
    ) =>
      db.$transaction((tx) => gradeProject(tx, id, teacher, scores, feedback));
    const completion = () =>
      db.sessionCompletion.findUnique({
        where: { userId_sessionId: { userId, sessionId } },
      });
    try {
      await db.user.createMany({
        data: [userId, graderId, otherId].map((id) => ({
          id,
          email: id + "@example.invalid",
          passwordHash: "not-a-login",
        })),
      });
      await db.course.create({
        data: {
          id: courseId,
          title: "Project fixture",
          authorId: graderId,
          isPublished: true,
          modules: {
            create: {
              title: "Fixture",
              order: 1,
              sessions: {
                create: {
                  id: sessionId,
                  title: "Final project",
                  type: "PROJECT",
                  order: 1,
                },
              },
            },
          },
          enrollments: { create: { userId } },
        },
      });
      await assert.rejects(submit(otherId), {
        message: "Only enrolled students can submit this project.",
      });
      const race = await Promise.allSettled([submit(userId), submit(userId)]);
      assert.equal(
        race.filter((result) => result.status === "fulfilled").length,
        1,
      );
      const first = await db.learnProjectSubmission.findFirstOrThrow({
        where: { sessionId, userId },
        include: { files: true },
      });
      assert.equal(first.version, 1);
      assert.equal(first.files.length, 4);
      assert.equal(await completion(), null);
      await assert.rejects(submit(userId), { message: projectPendingError });
      await assert.rejects(grade(first.id, pass, "Self-grade", userId), {
        message: "You cannot grade your own project.",
      });
      await grade(first.id, below, "Clarify the measurement.");
      await assert.rejects(grade(first.id, pass, "Duplicate grade"), {
        message: "This project version has already been graded.",
      });
      assert.equal(await completion(), null);
      const second = await submit(userId);
      await grade(second.id, pass, "The measurement now matches the question.");
      assert.equal((await completion())?.method, "GRADED_PROJECT");
      assert.equal(
        (
          await db.enrollment.findUniqueOrThrow({
            where: { userId_courseId: { userId, courseId } },
          })
        ).progressPercentage,
        100,
      );
      await assert.rejects(submit(userId), { message: projectPassedError });
      const versions = await db.learnProjectSubmission.findMany({
        where: { sessionId, userId },
        orderBy: { version: "asc" },
      });
      assert.deepEqual(
        versions.map((v) => [v.version, v.score, v.feedback]),
        [
          [1, 6, "Clarify the measurement."],
          [2, 7, "The measurement now matches the question."],
        ],
      );
    } finally {
      await db.learnProjectSubmission.deleteMany({ where: { sessionId } });
      await db.course.deleteMany({ where: { id: courseId } });
      await db.user.deleteMany({
        where: { id: { in: [userId, graderId, otherId] } },
      });
      await db.$disconnect();
    }
  },
);
