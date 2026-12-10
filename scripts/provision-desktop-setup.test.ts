import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  desktopSetupCourses,
  provisionDesktopSetup,
} from "./provision-desktop-setup";

test("every desktop guide has localized instructions, illustrations and a practical check", () => {
  for (const { guides } of desktopSetupCourses) {
    assert.equal(new Set(guides.map(({ key }) => key)).size, guides.length);
    for (const { content, contentVi, title, titleVi } of guides) {
      assert.notEqual(title, titleVi);
      assert.match(content, /^## (?:Check your setup|Practice and verify)$/m);
      assert.match(contentVi, /^## (?:Tự kiểm tra|Thực hành và đối chiếu)$/m);
      const images = (body: string) => [
        ...body.matchAll(
          /!\[([^\]]+)\]\((\/course-materials\/desktop-setup\/[^)]+\.webp)\)/g,
        ),
      ];
      const en = images(content);
      const vi = images(contentVi);
      assert.ok(en.length);
      assert.deepEqual(
        en.map((entry) => entry[2]),
        vi.map((entry) => entry[2]),
      );
      for (const [i, [, alt, asset]] of en.entries()) {
        assert.notEqual(alt, vi[i]![1]);
        const { size } = statSync(resolve("apps/web/public", "." + asset));
        assert.ok(size > 0 && size < 160_000, `${asset}: ${size} bytes`);
      }
    }
  }
});

test(
  "setup inserts once after each introduction without changing assessment placement or student records",
  { skip: !process.env.LEARN_DESKTOP_SETUP_DB_TEST },
  async () => {
    const db = new PrismaClient();
    const rollback = new Error("rollback desktop setup rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const snapshot = async (courseId: string) => ({
              sequence: await courseSequence(tx, courseId),
              enrollments: await tx.enrollment.findMany({
                where: { courseId },
                orderBy: { id: "asc" },
              }),
              completions: await tx.sessionCompletion.findMany({
                where: { courseId },
                orderBy: { id: "asc" },
              }),
            });
            const before = await Promise.all(
              desktopSetupCourses.map(({ courseId }) => snapshot(courseId)),
            );
            assert.equal(await provisionDesktopSetup(tx), 7);
            assert.equal(await provisionDesktopSetup(tx), 0);
            for (const [
              i,
              { courseId, after, guides },
            ] of desktopSetupCourses.entries()) {
              const previous = before[i]!;
              const current = await snapshot(courseId);
              const guideIds = guides.map(
                ({ key }) => `${courseId}-desktop-${key}`,
              );
              const opening = current.sequence[0]!.sessions;
              const start = opening.findIndex(({ id }) => id === after) + 1;
              assert.equal(start, 1);
              assert.deepEqual(
                opening.slice(start, start + guides.length).map(({ id }) => id),
                guideIds,
              );
              const unchanged = (sequence: typeof current.sequence) =>
                sequence.flatMap(({ sessions }) =>
                  sessions
                    .filter(({ id }) => !guideIds.includes(id))
                    .map(({ order: _, ...s }) => s),
                );
              assert.deepEqual(
                unchanged(current.sequence),
                unchanged(previous.sequence),
              );
              assert.deepEqual(
                assessmentPlacement(current.sequence),
                assessmentPlacement(previous.sequence),
              );
              assert.deepEqual(current.enrollments, previous.enrollments);
              assert.deepEqual(current.completions, previous.completions);
              await validateCourseAssessments(tx, courseId);
            }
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
