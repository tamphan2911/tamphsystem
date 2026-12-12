import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { crowdReadingSources } from "../packages/db/prisma/learning-content/crowdfunding/reading-sources";
import { provisionCrowdfundingSources } from "./provision-crowdfunding-sources";

const url = process.env.CROWD_BANKING_TEST_DATABASE_URL;
test(
  "the two source links update both stock lessons without changing instructor wording",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback reading links");
    try {
      await assert.rejects(
        db.$transaction(async (tx) => {
          const ids = crowdReadingSources.map(
            ({ lesson, moduleId }) => `${moduleId}-${lesson.key}`,
          );
          const before = await tx.session.findMany({
            where: { id: { in: ids } },
            orderBy: { id: "asc" },
          });
          assert.equal(before.length, 2);
          const customized =
            before[0]!.contentVi + "\n\nGhi chú riêng của giảng viên.";
          await tx.session.update({
            where: { id: before[0]!.id },
            data: { contentVi: customized },
          });
          assert.equal(await provisionCrowdfundingSources(tx), 3);
          assert.equal(await provisionCrowdfundingSources(tx), 0);
          const after = await tx.session.findMany({
            where: { id: { in: ids } },
            orderBy: { id: "asc" },
          });
          for (const [index, row] of after.entries()) {
            const source = crowdReadingSources.find(
              ({ moduleId, lesson }) => row.id === `${moduleId}-${lesson.key}`,
            )!;
            const original = before[index]!;
            const replacement = (lang: 0 | 1) =>
              (lang ? original.contentVi : original.content)!.replace(
                `[${source.previousLabel[lang]}](${source.from})`,
                `[${source.label[lang]}](${source.to})`,
              );
            assert.notEqual(replacement(0), original.content);
            assert.notEqual(replacement(1), original.contentVi);
            assert.deepEqual(row, {
              ...original,
              content: replacement(0),
              contentVi: index ? replacement(1) : customized,
            });
          }
          throw rollback;
        }),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
