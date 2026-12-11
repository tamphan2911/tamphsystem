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
  policyMemoSessionId,
  projectSlotsFor,
  projectRubricFor,
} from "./projectRules";
import { gradeProject, submitProject } from "./projectStore";
import {
  analyticsProjectSessionId,
  crowdCapstoneId,
  businessAnalysisCapstoneId,
  fintechCapstoneId,
  projectDownloadName,
  projectInstructionsFor,
  projectUploadErrorFor,
  requiresProjectInstructor,
} from "./projectRules";
import vi from "./ui.vi.json";
import { bisCapstoneId } from "@repo/db/prisma/learning-content/business-information-systems/capstone";
import { capstoneId as chartAuditCapstoneId } from "@repo/db/prisma/learning-content/data-visualization/readability-data";

test("the chart audit requires two PDFs and a translated instructor rubric", () => {
  assert.ok(requiresProjectInstructor(chartAuditCapstoneId));
  assert.deepEqual(projectSlotsFor(chartAuditCapstoneId).map(({ kind, extension }) => [kind, extension]),
    [["PROPOSAL", "pdf"], ["LITERATURE_REVIEW", "pdf"]]);
  const rubric = projectRubricFor(chartAuditCapstoneId);
  assert.equal(rubric.length, 5);
  for (const phrase of [
    ...rubric.flatMap(({ label, detail }) => [label, detail]),
    projectUploadErrorFor(chartAuditCapstoneId),
    projectInstructionsFor(chartAuditCapstoneId),
  ]) {
    assert.ok(Object.hasOwn(vi, phrase), phrase);
  }
});

const below = {
  question: 1,
  literature: 1,
  methods: 1,
  search: 1.5,
  references: 1.5,
};
const pass = { ...below, question: 2 };

test("the policy memo uses two PDF artifacts and a subject rubric without changing the standard project", () => {
  assert.deepEqual(
    projectSlotsFor(policyMemoSessionId).map((slot) => [
      slot.label,
      slot.extension,
    ]),
    [
      ["Policy memo", "pdf"],
      ["Calculation appendix", "pdf"],
    ],
  );
  assert.deepEqual(
    projectSlotsFor("research-methods-project"),
    projectFileSlots,
  );
  assert.equal(projectRubricFor(policyMemoSessionId).length, 5);
  assert.equal(
    projectRubricFor(policyMemoSessionId)[0]?.label,
    "Calculations and chart",
  );
  assert.equal(projectScore(pass), 7);
});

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

test("analytics uses its localized instructor rubric and exactly two PDF slots", () => {
  assert.equal(requiresProjectInstructor(analyticsProjectSessionId), true);
  assert.equal(requiresProjectInstructor(policyMemoSessionId), true);
  assert.equal(requiresProjectInstructor("research-methods-project"), false);
  assert.deepEqual(
    projectSlotsFor(analyticsProjectSessionId).map(({ label, extension }) => [
      label,
      extension,
    ]),
    [
      ["Decision brief", "pdf"],
      ["Reproduction appendix", "pdf"],
    ],
  );
  assert.equal(
    projectDownloadName(analyticsProjectSessionId, "PROPOSAL"),
    "decision-brief.pdf",
  );
  assert.equal(
    projectDownloadName(analyticsProjectSessionId, "LITERATURE_REVIEW"),
    "reproduction-appendix.pdf",
  );
  assert.equal(
    projectDownloadName(analyticsProjectSessionId, "REFERENCES"),
    null,
  );
  assert.equal(
    projectDownloadName(policyMemoSessionId, "LITERATURE_REVIEW"),
    "calculation-appendix.pdf",
  );
  assert.equal(
    projectDownloadName("research-methods-project", "SEARCH_LOG"),
    "search-log.csv",
  );
  const rubric = projectRubricFor(analyticsProjectSessionId);
  assert.deepEqual(
    rubric.map(({ key }) => key),
    Object.keys(pass),
  );
  for (const phrase of [
    ...rubric.flatMap(({ label, detail }) => [label, detail]),
    ...projectSlotsFor(analyticsProjectSessionId).map(({ label }) => label),
    projectInstructionsFor(analyticsProjectSessionId),
  ])
    assert(Object.hasOwn(vi, phrase), phrase);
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

test("crowdfunding uses a fully localized two-PDF instructor project", () => {
  assert.equal(requiresProjectInstructor(crowdCapstoneId), true);
  const slots = projectSlotsFor(crowdCapstoneId);
  const rubric = projectRubricFor(crowdCapstoneId);
  assert.deepEqual(
    slots.map(({ label, extension }) => [label, extension]),
    [
      ["Decision brief", "pdf"],
      ["Calculation appendix", "pdf"],
    ],
  );
  assert.deepEqual(
    rubric.map(({ key }) => key),
    Object.keys(pass),
  );
  for (const phrase of [
    ...rubric.flatMap(({ label, detail }) => [label, detail]),
    ...slots.map(({ label }) => label),
    projectInstructionsFor(crowdCapstoneId),
    projectUploadErrorFor(crowdCapstoneId),
  ])
    assert(Object.hasOwn(vi, phrase), phrase);
});

test("the FinTech capstone has translated instructor-only requirements and two PDF slots", () => {
  assert.ok(requiresProjectInstructor(fintechCapstoneId));
  const slots = projectSlotsFor(fintechCapstoneId);
  assert.deepEqual(
    slots.map(({ kind, extension }) => [kind, extension]),
    [
      ["PROPOSAL", "pdf"],
      ["LITERATURE_REVIEW", "pdf"],
    ],
  );
  assert.deepEqual(
    slots.map(({ kind }) => projectDownloadName(fintechCapstoneId, kind)),
    ["investor-brief.pdf", "risk-calculation-appendix.pdf"],
  );
  const rubric = projectRubricFor(fintechCapstoneId);
  assert.deepEqual(
    rubric.map(({ key }) => key),
    ["question", "literature", "methods", "search", "references"],
  );
  const translations: Record<string, string> = vi;
  for (const key of [
    ...slots.map(({ label }) => label),
    ...rubric.flatMap(({ label, detail }) => [label, detail]),
    projectInstructionsFor(fintechCapstoneId),
    projectUploadErrorFor(fintechCapstoneId),
  ])
    assert.ok(translations[key], key);
});

test("the ERP capstone requires two translated PDFs and an instructor rubric", () => {
  assert.ok(requiresProjectInstructor(bisCapstoneId));
  const slots = projectSlotsFor(bisCapstoneId);
  assert.deepEqual(
    slots.map(({ kind }) => projectDownloadName(bisCapstoneId, kind)),
    ["release-decision.pdf", "reconciliation-and-tests.pdf"],
  );
  const translations: Record<string, string> = vi;
  for (const key of [
    ...slots.map(({ label }) => label),
    ...projectRubricFor(bisCapstoneId).flatMap(({ label, detail }) => [
      label,
      detail,
    ]),
    projectInstructionsFor(bisCapstoneId),
    projectUploadErrorFor(bisCapstoneId),
  ])
    assert.ok(translations[key], key);
});

const database = process.env.LEARN_TEST_DATABASE_URL;

for (const sessionId of [
  policyMemoSessionId,
  analyticsProjectSessionId,
  crowdCapstoneId,
  businessAnalysisCapstoneId,
  fintechCapstoneId,
  bisCapstoneId,
  chartAuditCapstoneId,
])
  test(
    `${sessionId} is graded by an instructor and completes on a passing score`,
    { skip: !database },
    async () => {
      const db = new PrismaClient({ datasourceUrl: database });
      class Rollback extends Error {}
      try {
        await assert.rejects(
          db.$transaction(async (tx) => {
            const token = randomUUID();
            const [userId, graderId] = ["student", "teacher"].map(
              (role) => `${role}-${token}`,
            ) as [string, string];
            await tx.user.createMany({
              data: [userId, graderId].map((id) => ({
                id,
                email: id + "@example.invalid",
                passwordHash: "not-a-login",
              })),
            });
            const course = await tx.course.create({
              data: {
                title: "Instructor project fixture",
                authorId: graderId,
                isPublished: true,
                enrollments: { create: { userId } },
                modules: {
                  create: {
                    title: "Fixture",
                    order: 1,
                    sessions: {
                      create: {
                        id: sessionId,
                        title: "Project",
                        order: 1,
                        type: "PROJECT",
                      },
                    },
                  },
                },
              },
            });
            const files = projectSlotsFor(sessionId).map(({ kind }) => ({
              kind,
              filename: kind + ".pdf",
              data: Buffer.from("%PDF-1.4\n%%EOF\n"),
            }));
            const first = await submitProject(tx, sessionId, userId, files);
            const row = await tx.learnProjectSubmission.findUniqueOrThrow({
              where: { id: first.id },
              include: { files: true, gradingJob: true },
            });
            assert.equal(row.files.length, 2);
            assert.equal(row.gradingJob, null);
            await gradeProject(
              tx,
              row.id,
              graderId,
              pass,
              "Evidence and units reconcile.",
            );
            const milestone = await tx.sessionCompletion.findUniqueOrThrow({
              where: {
                userId_sessionId: { userId, sessionId },
              },
            });
            assert.equal(milestone.courseId, course.id);
            assert.equal(milestone.method, "GRADED_PROJECT");
            throw new Rollback();
          }),
          Rollback,
        );
      } finally {
        await db.$disconnect();
      }
    },
  );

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
