import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  fintechCourseId,
  fintechExitReading,
} from "../packages/db/prisma/learning-content/fintech-entrepreneurship/model";
import { buildFintechModules } from "./provision-fintech-entrepreneurship";
import { provisionFintechExitReading } from "./provision-fintech-exit-reading";

const oldReading = "https://www.bis.org/bcbs/publ/d577.pdf#page=19";
const ids = [
  "test-an-exit-before-it-is-needed",
  "separate-an-export-from-a-repeatable-partner-exit",
].map((key) => `${fintechCourseId}-competition-${key}`);

test("new courses assign the final guidance only in the two exit workshops", () => {
  const sessions = buildFintechModules().flatMap(
    ({ sessions }) => sessions.create,
  );
  assert.deepEqual(
    sessions
      .filter((row) => row.content?.includes(fintechExitReading))
      .map((row) => row.id)
      .sort(),
    [...ids].sort(),
  );
  assert.deepEqual(
    sessions
      .filter((row) => row.contentVi?.includes(fintechExitReading))
      .map((row) => row.id)
      .sort(),
    [...ids].sort(),
  );
  assert.ok(
    sessions.every(
      (row) =>
        !row.content?.includes(oldReading) &&
        !row.contentVi?.includes(oldReading),
    ),
  );
});

const url = process.env.FINTECH_EXIT_READING_TEST_DATABASE_URL;
test(
  "existing workshops get only a URL change and instructor changes are kept",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("FinTech reading rehearsal");
    try {
      await assert.rejects(
        db.$transaction(async (tx) => {
          const sessions = () =>
            tx.session.findMany({
              where: { id: { in: ids } },
              orderBy: { id: "asc" },
            });
          const original = await sessions();
          const [custom, standard] = original;
          assert.ok(custom && standard);
          const editedContent = custom.contentVi + "\n\nGhi chú riêng.";
          await tx.session.update({
            where: { id: custom.id },
            data: { contentVi: editedContent },
          });
          assert.equal(await provisionFintechExitReading(tx), 1);
          assert.equal(await provisionFintechExitReading(tx), 0);
          assert.deepEqual(await sessions(), [
            { ...custom, contentVi: editedContent },
            {
              ...standard,
              content: standard.content!.replace(
                oldReading,
                fintechExitReading,
              ),
              contentVi: standard.contentVi!.replace(
                oldReading,
                fintechExitReading,
              ),
            },
          ]);
          await tx.session.update({
            where: { id: custom.id },
            data: { contentVi: custom.contentVi },
          });
          assert.equal(await provisionFintechExitReading(tx), 1);
          throw rollback;
        }),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
