import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { crowdDraft } from "../packages/db/prisma/learning-content/crowdfunding";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import {
  openingClarity,
  rewriteOpeningPractice,
} from "../packages/db/prisma/learning-content/crowdfunding/opening-clarity";
import { provisionCrowdfundingFeedback } from "./provision-crowdfunding-feedback";
import { provisionCrowdfundingOpeningClarity } from "./provision-crowdfunding-opening-clarity";

const module = crowdDraft.find(({ key }) => key === "crowd-financing-models")!;
const moduleId = `${crowdCourseId}-${module.key}`;
const urls = (body: string) =>
  [...body.matchAll(/\]\(([^\s)]+)\)/g)].map(([, url]) => url);

test("each bilingual edit updates the intended practice and retains links and collapsed solutions", () => {
  assert.equal(openingClarity.length, 10);
  assert.equal(
    new Set(openingClarity.map(({ key }) => key)).size,
    openingClarity.length,
  );
  for (const revision of openingClarity) {
    const lesson = module.lessons.find(({ key }) => key === revision.key)!;
    for (const lang of [0, 1] as const) {
      const body = lang ? lesson.contentVi : lesson.content;
      const next = rewriteOpeningPractice(body, revision, lang);
      const blocks = readingBlocks(next);
      assert.ok(
        blocks
          .filter(({ kind }) => kind === "text")
          .some(({ content }) => content.includes(revision.after[lang])),
      );
      const answers = blocks.filter(({ kind }) => kind === "answer");
      assert.equal(answers.length, 1);
      if (revision.answer)
        assert.ok(answers[0]!.content.includes(revision.answer.after[lang]));
      else
        assert.deepEqual(
          answers,
          readingBlocks(body).filter(({ kind }) => kind === "answer"),
        );
      assert.deepEqual(urls(next), urls(body));
      assert.match(revision.after[lang], lang ? /(?:triệu|nghìn) đồng/ : /VND/);
    }
  }
});

const url = process.env.CROWD_BANKING_TEST_DATABASE_URL;
test(
  "the published opening update preserves edits, checks, lesson order and learner progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback opening clarity rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            await provisionCrowdfundingFeedback(tx);
            const ids = openingClarity.map(({ key }) => `${moduleId}-${key}`);
            const [protectedId, learnerId] = ids as [
              string,
              string,
              ...string[],
            ];
            const custom = await tx.session.findUniqueOrThrow({
              where: { id: protectedId },
            });
            await tx.session.update({
              where: { id: protectedId },
              data: {
                contentVi:
                  custom.contentVi + "\n\nGhi chú riêng của giảng viên.",
              },
            });
            const user = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: user.id,
                courseId: crowdCourseId,
                progressPercentage: 19,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId: crowdCourseId,
                sessionId: learnerId,
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: learnerId,
                selfCheckAnswer: 0,
                readingSeconds: 287,
              },
            });
            const sessions = () =>
              tx.session.findMany({
                where: { moduleId },
                orderBy: { id: "asc" },
              });
            const before = await sessions();
            const byId = new Map(
              openingClarity.map((revision) => [
                `${moduleId}-${revision.key}`,
                revision,
              ]),
            );
            assert.equal(
              await provisionCrowdfundingOpeningClarity(tx),
              ids.length - 1,
            );
            assert.deepEqual(
              await sessions(),
              before.map((row) => {
                const revision = byId.get(row.id);
                if (!revision || row.id === protectedId) return row;
                assert.ok(row.content && row.contentVi);
                return {
                  ...row,
                  content: rewriteOpeningPractice(row.content, revision, 0),
                  contentVi: rewriteOpeningPractice(row.contentVi, revision, 1),
                };
              }),
            );
            assert.equal(await provisionCrowdfundingOpeningClarity(tx), 0);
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
                where: {
                  userId_sessionId: { userId: user.id, sessionId: learnerId },
                },
              }),
              progress,
            );
            await tx.session.update({
              where: { id: protectedId },
              data: { contentVi: custom.contentVi },
            });
            assert.equal(await provisionCrowdfundingOpeningClarity(tx), 1);
            assert.equal(await provisionCrowdfundingOpeningClarity(tx), 0);
            throw rollback;
          },
          { timeout: 60_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
