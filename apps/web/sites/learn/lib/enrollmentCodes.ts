import { randomInt } from "node:crypto";
import type { Prisma } from "@repo/db";
import { isAptisCourse } from "@repo/db/prisma/learning-content/aptis/access";

const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
export const invalidCode =
  "That enrollment code is invalid, expired, or no longer available.";

export function createEnrollmentCode() {
  return Array.from(
    { length: 16 },
    () => alphabet[randomInt(alphabet.length)],
  ).join("");
}

export function normalizeEnrollmentCode(value: unknown) {
  if (typeof value !== "string" || value.length > 40) return null;
  const code = value.replace(/[\s-]/g, "").toUpperCase();
  return code.length === 16 &&
    [...code].every((char) => alphabet.includes(char))
    ? code
    : null;
}

export async function redeemEnrollmentCode(
  tx: Prisma.TransactionClient,
  userId: string,
  courseId: string,
  value: unknown,
) {
  if (isAptisCourse(courseId)) throw new Error("Course is not available.");
  const course = await tx.course.findFirst({
    where: { id: courseId, isPublished: true },
    select: { id: true },
  });
  if (!course) throw new Error("Course is not available.");
  const scope = { userId, courseId };
  if (
    await tx.enrollment.findUnique({
      where: { userId_courseId: scope },
      select: { id: true },
    })
  )
    return;
  const code = normalizeEnrollmentCode(value);
  if (!code) throw new Error(invalidCode);
  const grant = await tx.learnEnrollmentCode.findFirst({
    where: { code, courseId },
    select: { id: true },
  });
  if (!grant) throw new Error(invalidCode);

  // An enrollment and a use of the code commit together, including under concurrent requests.
  const inserted = await tx.enrollment.createMany({
    data: scope,
    skipDuplicates: true,
  });
  if (!inserted.count) return;
  const used = await tx.learnEnrollmentCode.updateMany({
    where: {
      id: grant.id,
      revokedAt: null,
      course: { isPublished: true },
      AND: [
        { OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] },
        {
          OR: [
            { maxUses: null },
            { maxUses: { gt: tx.learnEnrollmentCode.fields.usedCount } },
          ],
        },
      ],
    },
    data: { usedCount: { increment: 1 } },
  });
  if (!used.count) throw new Error(invalidCode);
  await tx.user.updateMany({
    where: { id: userId, NOT: { activeSites: { has: "learn" } } },
    data: { activeSites: { push: "learn" } },
  });
}
