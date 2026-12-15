import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import { securitiesAuditAdditions } from "./provision-securities-manual-audit";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { securitiesClaimsReview } from "../packages/db/prisma/learning-content/securities-analysis/claims-review";
import { securitiesClaims } from "../packages/db/prisma/learning-content/securities-analysis/claims";
import {
  claimsPractice,
  claimsWorked,
  distributeClaimProceeds,
} from "../packages/db/prisma/learning-content/securities-analysis/claims-workshop";
import {
  securitiesAnalysisId,
  securityClaimsId,
  securityClaimsReadings as passages,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  buildSecuritiesClaims,
  provisionSecuritiesAnalysisDraft,
} from "./provision-securities-analysis";

test("theory precedes application and each assigned passage is also in the sidebar", () => {
  const sessions = buildSecuritiesClaims().sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.deepEqual(
    sessions.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      ...Array(6).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(sessions.at(-1)?.assessmentKind, "SECTION_REVIEW");
  assert.deepEqual(
    sessions.map(({ order }) => order),
    sessions.map((_, i) => i + 1),
  );
  const links = [
    [],
    [passages.equity],
    [passages.preferred],
    [passages.access],
    [passages.debt],
    [passages.execution],
    [passages.filings],
    [],
    [passages.problems],
  ];
  for (const [i, lesson] of securitiesClaims.lessons.entries()) {
    assert.notEqual(lesson.title, lesson.titleVi);
    for (const content of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        content.match(/https:\/\/[^)]+/g) ?? [],
        links[i]?.map(([, url]) => url),
      );
      assert.equal(
        readingBlocks(content).filter(({ kind }) => kind === "answer").length,
        i === 7 ? 1 : i === 8 ? 7 : 0,
      );
    }
  }
  const sidebar = courseReadings(securitiesAnalysisId, [securityClaimsId]);
  assert.equal(sidebar.book?.title, "Equity Asset Valuation");
  assert.deepEqual(
    sidebar.groups.filter(({ id }) => id !== "securities-open-excerpts").flatMap(({ items }) => items.map(({ source }) => source)),
    links.flatMap((list) => list.map(([, url]) => url)),
  );
});

test("manual review maps all legacy concepts and six Vietnam lessons to bilingual solutions", () => {
  const changes = securitiesAuditAdditions();
  assert.equal(changes.size, 68);
  const practice = [...changes].filter(([, { after }]) => after[0].includes("::reading-answer"));
  assert.equal(practice.length, 49);
  for (const [id, { after }] of practice) {
    assert.notEqual(after[0], after[1], id);
    for (const body of after) assert.equal(readingBlocks(body).filter(({ kind }) => kind === "answer").length, 1, id);
  }
  for (const [lang, expected] of ["675.83", "675,83"].entries()) {
    const body = changes.get("securities-analysis-bond-risk-acb12501-disclosure")!.after[lang];
    assert.ok(body?.includes(expected));
  }
  for (const [kind, count] of [["midterm", 6], ["final", 8]] as const) {
    for (const body of changes.get(`securities-analysis-${kind}`)!.after) {
      assert.equal([...body.matchAll(/-textbook-chapter-practice-v1\)/g)].length, count);
      assert.ok(!body.includes("::reading-answer"));
    }
  }
});

test("the liquidation cases reconcile and test the exact common-share threshold", () => {
  for (const [c, input, expected] of [
    [claimsWorked, "net", [600, 300, 240, 90]],
    [claimsWorked, "stress", [600, 170, 0, 0]],
    [claimsPractice, "net", [350, 180, 0, 0]],
    [claimsPractice, "stress", [350, 200, 90, 0]],
  ] as const) {
    const paid = distributeClaimProceeds(
      c[input],
      c.first,
      c.second,
      c.preferred,
    );
    assert.deepEqual(Object.values(paid), expected);
    assert.equal(
      Object.values(paid).reduce((total, n) => total + n, 0),
      c[input],
    );
  }
  assert.equal(distributeClaimProceeds(700, 350, 200, 150).common, 0);
  assert.equal(distributeClaimProceeds(701, 350, 200, 150).common, 1);
  const workshop = securitiesClaims.lessons[7]!;
  for (const content of [workshop.content, workshop.contentVi]) {
    assert.match(content, /\| 240 \| 240 \| 90 \|/);
    assert.match(content, /56[.,]7%/);
    const answer = readingBlocks(content).find(
      ({ kind }) => kind === "answer",
    )?.content;
    assert.match(answer ?? "", /350, 180, 0/);
    assert.match(answer ?? "", /700/);
  }
});

test("the review has ten unique bilingual forms and verified applied answer keys", () => {
  const { blueprint, questions, seconds } = securitiesClaimsReview();
  assert.equal(questions.length, 100);
  assert.equal(seconds, 32 * 60);
  assert.equal(new Set(questions.map(({ id }) => id)).size, 100);
  const checked = { priority: 0, order: 0, votes: 0 };
  for (const {
    prompt,
    promptVi,
    definition,
    definitionVi,
    kind,
  } of questions) {
    assert.ok(promptVi && promptVi !== prompt && definitionVi);
    assert.deepEqual(definition.correct, definitionVi.correct);
    for (const locale of [definition, definitionVi]) {
      if (kind === "MATCHING") {
        assert.equal(new Set(locale.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(locale.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(locale.options).size, 4);
        assert.equal(locale.correct?.length, kind === "SINGLE_CHOICE" ? 1 : 2);
        assert.ok(locale.correct?.every((index) => locale.options?.[index]));
      }
    }
    const answers = definition.correct?.map((i) => definition.options?.[i]);
    const numbers = [...prompt.matchAll(/\d+/g)].map(([n]) => Number(n));
    if (prompt.startsWith("Net proceeds cover")) {
      const [first, second, preference, low, high] = numbers as [
        number,
        number,
        number,
        number,
        number,
      ];
      assert.ok(low > first && low < first + second && high > first + second);
      const extraDebt = first + second - low;
      const extraPreferred = Math.min(high - first - second, preference);
      assert.ok(
        answers?.includes(
          `The unsecured creditors receive ${extraDebt} million VND more`,
        ),
      );
      assert.ok(
        answers?.includes(
          `Preferred holders receive ${extraPreferred} million VND more`,
        ),
      );
      checked.priority++;
    }
    if (prompt.startsWith("The book offers")) {
      const [size, ask, higher, order] = numbers as [
        number,
        number,
        number,
        number,
      ];
      assert.ok(
        answers?.some((answer) =>
          answer?.includes(
            `cost of ${size * ask + (order - size) * higher} thousand`,
          ),
        ),
      );
      assert.ok(
        answers?.some((answer) =>
          answer?.includes(`leaves ${order - size} shares unfilled`),
        ),
      );
      checked.order++;
    }
    if (prompt.startsWith("A firm has")) {
      const [a, b, votes] = numbers as [number, number, number];
      assert.ok(
        answers?.includes(`They have ${b * votes} of ${a + b * votes} votes`),
      );
      assert.ok(answers?.some((answer) => answer?.includes(`${b} / ${a + b}`)));
      checked.votes++;
    }
  }
  assert.deepEqual(checked, { priority: 10, order: 10, votes: 10 });
  const seen = new Set<string>();
  for (let form = 0; form < QUESTION_ROTATION; form++) {
    const draw = drawQuestions(blueprint, questions, seen, (items) => items);
    assert.equal(draw.length, 10);
    for (const item of draw) {
      assert.ok(item.vi?.prompt && !seen.has(item.id));
      seen.add(item.id);
    }
  }
  assert.equal(seen.size, 100);
});

const url = process.env.SECURITIES_ANALYSIS_TEST_DATABASE_URL;
test(
  "the migration creates just the unpublished draft and preserves edited rows and progress",
  {
    skip: !url,
  },
  async () => {
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("discard isolated test fixture");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionSecuritiesAnalysisDraft(tx), false);
            const user = await tx.user.create({
              data: {
                email: "securities-draft-fixture@example.test",
                passwordHash: "unused",
                roles: [],
              },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, user.id),
              true,
            );
            const draft = await tx.course.findUniqueOrThrow({
              where: { id: securitiesAnalysisId },
              include: {
                modules: {
                  include: {
                    sessions: {
                      orderBy: { order: "asc" },
                      include: {
                        learnBank: {
                          include: { _count: { select: { questions: true } } },
                        },
                      },
                    },
                  },
                },
                enrollmentCodes: true,
              },
            });
            assert.equal(draft.isPublished, false);
            assert.equal(draft.level, "INTERMEDIATE");
            assert.equal(draft.enrollmentCodes.length, 0);
            assert.equal(draft.modules.length, 1);
            const sessions = draft.modules[0]!.sessions;
            assert.equal(sessions.length, 10);
            assert.equal(sessions.at(-1)?.learnBank?._count.questions, 100);
            const { id: sessionId } = sessions[1]!;
            await tx.session.update({
              where: { id: sessionId },
              data: { titleVi: "Nội dung đã chỉnh sửa" },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: user.id,
                courseId: draft.id,
                progressPercentage: 23,
              },
            });
            await tx.sessionCompletion.create({
              data: { userId: user.id, sessionId, courseId: draft.id },
            });
            assert.equal(
              await provisionSecuritiesAnalysisDraft(tx, user.id),
              false,
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: sessionId } }))
                .titleVi,
              "Nội dung đã chỉnh sửa",
            );
            assert.equal(
              (
                await tx.enrollment.findUniqueOrThrow({
                  where: { id: enrollment.id },
                })
              ).progressPercentage,
              23,
            );
            assert.equal(
              await tx.sessionCompletion.count({
                where: { userId: user.id, sessionId },
              }),
              1,
            );
            assert.equal(
              await tx.course.count({
                where: { id: draft.id, isPublished: true },
              }),
              0,
            );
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
