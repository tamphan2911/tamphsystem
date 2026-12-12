import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { crowdDraft } from "../packages/db/prisma/learning-content/crowdfunding";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { rewriteCrowdPractice } from "../packages/db/prisma/learning-content/crowdfunding/practice-revision";
import { provisionCrowdfundingFeedback } from "./provision-crowdfunding-feedback";
import {
  crowdPracticeRevisions,
  provisionCrowdfundingPracticeClarity,
} from "./provision-crowdfunding-practice-clarity";

const urls = (body: string) =>
  [...body.matchAll(/\]\(([^\s)]+)\)/g)].map(([, url]) => url);

const entries = Object.entries(crowdPracticeRevisions).flatMap(
  ([section, revisions]) => {
    const module = crowdDraft.find(({ key }) => key === section)!;
    return revisions.map((revision) => {
      const lesson = module.lessons.find(({ key }) => key === revision.key)!;
      return {
        id: `${crowdCourseId}-${section}-${revision.key}`,
        section,
        lesson,
        revision,
      };
    });
  },
);

test("each bilingual edit updates the intended practice and retains links and collapsed solutions", () => {
  assert.equal(entries.length, 33);
  assert.equal(new Set(entries.map(({ id }) => id)).size, entries.length);
  for (const { lesson, revision, section } of entries) {
    for (const lang of [0, 1] as const) {
      const body = lang ? lesson.contentVi : lesson.content;
      const next = rewriteCrowdPractice(body, revision, lang);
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
      if (
        section === "crowd-financing-models" ||
        section === "lending-and-investment"
      )
        assert.match(
          revision.after[lang],
          lang ? /(?:triệu|nghìn) đồng/ : /VND/,
        );
    }
  }
});

test("the clarified marketplace inputs reconcile to the existing results", () => {
  assert.deepEqual(
    [420 - 35, 420 - 35 + 50, 500 - 35 - (420 - 35 + 50)],
    [385, 435, 30],
  );
  assert.equal(3600 - 420 - 95 - 180 + 40, 2945);
  const paid = 8;
  const stillReserved = 2;
  const seats = 12;
  assert.equal(seats - paid - stillReserved, 2);
  assert.deepEqual(
    [(12 / 15 - 9 / 15) * 100, (96 / 300 - 80 / 200) * 100].map(Math.round),
    [20, -8],
  );
});

test("the governance and outcomes cases reconcile without changing the comparison groups", () => {
  assert.equal(72 - 35 - 11, 26);
  assert.deepEqual([16 + 18 - 6, 96 - (16 + 18 - 6)], [28, 68]);
  const finishes: number[] = [];
  for (let i = 0; i < 3; i++) {
    finishes.push(
      Math.max(14 * 60 + 30 + 8 * (i + 1), finishes.at(-1) ?? 0) + 12,
    );
  }
  assert.deepEqual(finishes, [14 * 60 + 50, 15 * 60 + 2, 15 * 60 + 14]);
  const means = [0.25 * 12 + 0.75 * 32, 0.75 * 10 + 0.25 * 30];
  assert.deepEqual(means, [27, 15]);
  assert.equal(means[0]! - means[1]!, 12);
  assert.deepEqual([12 - 10, 32 - 30], [2, 2]);
});

const url = process.env.CROWD_BANKING_TEST_DATABASE_URL;
test(
  "the published practice update preserves edits, checks, lesson order and learner progress",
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
            const ids = entries.map(({ id }) => id);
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
                where: { module: { courseId: crowdCourseId } },
                orderBy: { id: "asc" },
              });
            const before = await sessions();
            const byId = new Map(
              entries.map(({ id, revision }) => [id, revision]),
            );
            assert.equal(
              await provisionCrowdfundingPracticeClarity(tx),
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
                  content: rewriteCrowdPractice(row.content, revision, 0),
                  contentVi: rewriteCrowdPractice(row.contentVi, revision, 1),
                };
              }),
            );
            assert.equal(await provisionCrowdfundingPracticeClarity(tx), 0);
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
            assert.equal(await provisionCrowdfundingPracticeClarity(tx), 1);
            assert.equal(await provisionCrowdfundingPracticeClarity(tx), 0);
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
