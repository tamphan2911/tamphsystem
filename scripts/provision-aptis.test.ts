import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { provisionAptis } from "./provision-aptis";
import { aptisCourses, aptisSession } from "../packages/db/prisma/learning-content/aptis";
import {
  aptisCourseIds,
  enrollAptisAdmins,
  learnCatalogWhere,
} from "../packages/db/prisma/learning-content/aptis/access";
import { recordSessionCompletion } from "../apps/web/sites/learn/lib/progress";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";

test("five private courses resolve every timed session and its media", async () => {
  assert.deepEqual(
    aptisCourses.map(({ id }) => id),
    aptisCourseIds,
  );
  assert.equal(aptisCourses.length, 5);
  const files = ["check.mp3", "speaking.webp"];
  const ids = new Set<string>();
  for (const course of aptisCourses) {
    for (const section of course.sections) {
      assert.ok(section.sessions.length);
      for (const session of section.sessions) {
        assert.equal(aptisSession(course.id, session.id), session);
        assert.equal(aptisSession("unrelated", session.id), undefined);
        ids.add(session.id);
        if (session.skill === "listening")
          session.paper.blocks.forEach((_, i) =>
            files.push(`${session.mock ? "mock" : session.paper.id}-${i + 1}.mp3`),
          );
      }
    }
  }
  assert.equal(ids.size, 25);
  assert.equal(new Set(files).size, 24);
  for (const file of files)
    assert.ok((await readFile(`apps/web/sites/learn/aptis-media/${file}`)).length > 10000);
});

const database = process.env.LEARN_TEST_DATABASE_URL;
test(
  "only current admins can discover Aptis, with no code, duplicate enrollment, or progress loss",
  { skip: !database },
  async () => {
    const db = new PrismaClient({ datasourceUrl: database });
    const [admin, manager, student] = [randomUUID(), randomUUID(), randomUUID()] as const;
    const rollback = new Error("rollback test fixtures");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            await tx.user.createMany({
              data: [admin, manager, student].map((id) => ({
                id,
                email: id + "@example.test",
                passwordHash: "invalid",
                emailVerified: new Date(),
                roles: id === admin ? ["ADMIN"] : ["STUDENT"],
                canManageLearn: id === manager,
              })),
            });
            await provisionAptis(tx);
            const scope = { courseId: { in: aptisCourseIds } };
            const enrolled = (userId: string) => tx.enrollment.count({ where: { ...scope, userId } });
            assert.equal(await enrolled(admin), 5);
            assert.equal(await enrolled(manager), 5);
            assert.equal(await enrolled(student), 0);
            assert.equal(await enrollAptisAdmins(tx, student), false);
            const first = aptisCourses[0]!;
            const courseId = first.id;
            const sessionId = first.sections[0]!.sessions[0]!.id;
            await recordSessionCompletion(tx, admin, courseId, sessionId, "TIMED_EXERCISE");
            const enrollment = () =>
              tx.enrollment.findUniqueOrThrow({ where: { userId_courseId: { courseId, userId: admin } } });
            const saved = await enrollment();
            assert.ok(saved.progressPercentage > 0);
            await provisionAptis(tx);
            assert.deepEqual(await enrollment(), saved);
            assert.equal(await tx.course.count({ where: { id: scope.courseId, isPublished: true } }), 0);
            // Even if an admin accidentally publishes the course, a code cannot expose it.
            await tx.course.update({ where: { id: courseId }, data: { isPublished: true } });
            await assert.rejects(redeemEnrollmentCode(tx, student, courseId, "anything"), /not available/);
            await tx.user.update({ where: { id: manager }, data: { canManageLearn: false } });
            const visible = async (userId: string) =>
              tx.course.count({
                where: {
                  AND: [{ id: scope.courseId }, learnCatalogWhere(await enrollAptisAdmins(tx, userId))],
                },
              });
            assert.equal(await visible(manager), 0);
            assert.equal(await visible(student), 0);
            await tx.user.update({ where: { id: student }, data: { canManageLearn: true } });
            assert.equal(await visible(student), 5);
            assert.equal(await enrolled(student), 5);
            assert.equal(await visible(admin), 5);
            throw rollback;
          },
          { timeout: 15000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
