import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  createEnrollmentCode,
  invalidCode,
  normalizeEnrollmentCode,
  redeemEnrollmentCode,
} from "./enrollmentCodes";

test("generated codes accept lowercase and grouping separators, but reject malformed input", () => {
  const code = createEnrollmentCode();
  assert.equal(
    normalizeEnrollmentCode(code.match(/.{4}/g)!.join("-").toLowerCase()),
    code,
  );
  assert.equal(normalizeEnrollmentCode("0OI1-ABCD-EFGH-JKLM"), null);
  assert.equal(normalizeEnrollmentCode("X".repeat(41)), null);
  assert.equal(normalizeEnrollmentCode(null), null);
});

const database = process.env.LEARN_TEST_DATABASE_URL;

test(
  "course codes enforce scope, expiry, revocation and atomic use limits",
  { skip: !database },
  async () => {
    const client = new PrismaClient({ datasourceUrl: database });
    const digest = randomUUID();
    const ids = ["admin", "first", "second"].map(
      (role) => `code-test-${role}-${digest}`,
    );
    const [admin, first, second] = ids as [string, string, string];
    const courseId = `code-test-course-${digest}`;
    const otherId = `code-test-other-${digest}`;
    const claim = (userId: string, course: string, code: string) =>
      client.$transaction((tx) =>
        redeemEnrollmentCode(tx, userId, course, code),
      );
    const publish = (id: string) =>
      client.course.create({
        data: { id, title: id, isPublished: true, authorId: admin },
      });
    try {
      await client.user.createMany({
        data: ids.map((id) => ({
          id,
          email: `${id}@example.invalid`,
          passwordHash: "not-a-login",
        })),
      });
      await publish(courseId);
      await publish(otherId);
      const issued = await client.learnEnrollmentCode.create({
        data: {
          courseId,
          code: createEnrollmentCode(),
          label: "One seat",
          maxUses: 1,
        },
      });
      const expired = await client.learnEnrollmentCode.create({
        data: {
          courseId,
          code: createEnrollmentCode(),
          label: "Expired",
          expiresAt: new Date(0),
        },
      });
      const revoked = await client.learnEnrollmentCode.create({
        data: {
          courseId,
          code: createEnrollmentCode(),
          label: "Revoked",
          revokedAt: new Date(),
        },
      });
      await assert.rejects(claim(first, otherId, issued.code), {
        message: invalidCode,
      });
      await assert.rejects(claim(first, courseId, expired.code), {
        message: invalidCode,
      });
      await assert.rejects(claim(first, courseId, revoked.code), {
        message: invalidCode,
      });
      assert.equal(await client.enrollment.count({ where: { courseId } }), 0);
      const results = await Promise.allSettled([
        claim(first, courseId, issued.code),
        claim(second, courseId, issued.code),
      ]);
      assert.equal(
        results.filter((result) => result.status === "fulfilled").length,
        1,
      );
      const enrollments = await client.enrollment.findMany({
        where: { courseId },
      });
      assert.equal(enrollments.length, 1);
      const winner = enrollments[0]!.userId;
      await claim(winner, courseId, issued.code);
      await client.learnEnrollmentCode.update({
        where: { id: issued.id },
        data: { revokedAt: new Date() },
      });
      assert.equal(await client.enrollment.count({ where: { courseId } }), 1);
      assert.equal(
        (
          await client.learnEnrollmentCode.findUniqueOrThrow({
            where: { id: issued.id },
          })
        ).usedCount,
        1,
      );
      assert.ok(
        (
          await client.user.findUniqueOrThrow({ where: { id: winner } })
        ).activeSites.includes("learn"),
      );
    } finally {
      await client.course.deleteMany({
        where: { id: { in: [courseId, otherId] } },
      });
      await client.user.deleteMany({ where: { id: { in: ids } } });
      await client.$disconnect();
    }
  },
);
