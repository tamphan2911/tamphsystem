import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { curriculumReferences, ecommerceRoadmap } from "../packages/db/prisma/learning-content/ecommerce/roadmap";
import { commercePdf } from "../packages/db/prisma/learning-content/ecommerce/model";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import { ecommerceIds, initialPrograms } from "../packages/db/prisma/learning-content/programs";
import { provisionCoursePrograms } from "./provision-course-programs";
import { buildCommerceModules, provisionEcommerce, releasedCommerceCourses } from "./provision-ecommerce";

test("e-commerce roadmap separates shared courses and specialist releases", () => {
  const roadmap = ecommerceRoadmap.flatMap((stage) => [...stage.courses]);
  const ids = new Set(roadmap.map(({ id }) => id));
  assert.equal(ids.size, roadmap.length);
  for (const id of Object.values(ecommerceIds)) assert(ids.has(id));
  for (const item of roadmap.filter((course) => !Object.values(ecommerceIds).some((id) => id === course.id))) assert(initialPrograms[item.id]?.includes("ECOMMERCE"));
  assert.equal(curriculumReferences.length, 7);
});

test("release units have credited downloads, bilingual lessons, local links, unique assessment rows and expandable answers", async () => {
  for (const course of releasedCommerceCourses) {
    const modules = buildCommerceModules(course);
    const sessions = modules.flatMap((module) => module.sessions.create);
    assert.equal(sessions.filter((s) => s.assessmentKind).length, course.units.length + 2);
    assert.equal(new Set(sessions.map((s) => s.id)).size, sessions.length);
    for (const unit of course.units) {
      const pdf = commercePdf(unit.key);
      assert.equal((await readFile(`apps/web/public${pdf}`)).subarray(0, 5).toString(), "%PDF-");
      for (const concept of unit.concepts) {
        if (concept.figure) assert(readingFigure(concept.figure));
        if (concept.figure) assert(sessions.some((s) => s.id === readingFigure(concept.figure!)?.target.id));
      }
    }
    for (const session of sessions) {
      assert(session.content && session.contentVi, session.id);
      if (session.type === "LESSON_WORKSHOP" || session.type === "LESSON_EXPLORATION") {
        for (const text of [session.content, session.contentVi]) assert.match(text, /::reading-answer/);
      }
      for (const text of [session.content, session.contentVi]) for (const [, link] of text.matchAll(/\]\(\/courses\/[^/]+\/sessions\/([^\s)]+)\)/g)) assert(sessions.some((item) => item.id === link), link);
      const data = session.learnBank?.create?.questions?.createMany?.data;
      if (!Array.isArray(data)) continue;
      assert.equal(new Set(data.map(({ id }) => id)).size, data.length);
      for (const question of data) assert(question.promptVi && question.definitionVi);
    }
  }
});

test("course tagging preserves old timestamps and overrides; commercial courses provision only once", { skip: !process.env.COMMERCE_TEST_DATABASE_URL }, async () => {
  const url = new URL(process.env.COMMERCE_TEST_DATABASE_URL!);
  assert(["127.0.0.1", "localhost"].includes(url.hostname) && /verification|test/.test(url.pathname));
  const db = new PrismaClient({ datasourceUrl: url.toString() });
  const rollback = new Error("rollback test fixture");
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      await tx.learnProvisioning.deleteMany({ where: { key: { in: ["learn-content:programs:catalog-v1", ...releasedCommerceCourses.map(({ id }) => `learn-content:${id}:v1`)] } } });
      await tx.course.deleteMany({ where: { id: { in: ["microeconomics", "econometrics-2", ...releasedCommerceCourses.map(({ id }) => id)] } } });
      const user = await tx.user.create({ data: { email: `commerce-provision-${Date.now()}@example.test`, passwordHash: "not-a-login" } });
      const created = await tx.course.create({ data: { id: "microeconomics", title: "Fixture 1", authorId: user.id } });
      await tx.course.create({ data: { id: "econometrics-2", title: "Fixture 2", authorId: user.id, programs: ["ECOMMERCE"] } });
      await provisionCoursePrograms(tx);
      const assigned = await tx.course.findUniqueOrThrow({ where: { id: "microeconomics" } });
      assert.deepEqual(assigned.programs, initialPrograms.microeconomics);
      assert.deepEqual(assigned.updatedAt, created.updatedAt);
      assert.deepEqual((await tx.course.findUniqueOrThrow({ where: { id: "econometrics-2" } })).programs, ["ECOMMERCE"]);
      await tx.course.update({ where: { id: "microeconomics" }, data: { programs: [] } });
      await provisionCoursePrograms(tx);
      assert.deepEqual((await tx.course.findUniqueOrThrow({ where: { id: "microeconomics" } })).programs, []);
      await provisionEcommerce(tx, user.id);
      await provisionEcommerce(tx, user.id);
      const courses = await tx.course.findMany({ where: { id: { in: releasedCommerceCourses.map(({ id }) => id) }, programs: { has: "ECOMMERCE" } } });
      assert.equal(courses.length, releasedCommerceCourses.length);
      assert(courses.every((course) => course.isPublished));
      throw rollback;
    }, { timeout: 30000 }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
