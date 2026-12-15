import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { curriculumReferences, ecommercePreparation, ecommerceRoadmap } from "../packages/db/prisma/learning-content/ecommerce/roadmap";
import { commercePdf } from "../packages/db/prisma/learning-content/ecommerce/model";
import { commerceLabs, commerceNotebook } from "../packages/db/prisma/learning-content/ecommerce/labs";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import { ecommerceIds, ecommerceProjectId, initialPrograms } from "../packages/db/prisma/learning-content/programs";
import { projectRubricFor, projectSlotsFor, requiresProjectInstructor } from "../apps/web/sites/learn/lib/projectRules";
import { provisionCoursePrograms, refineEcommerceProgramTags } from "./provision-course-programs";
import { buildCommerceModules, provisionEcommerce, releasedCommerceCourses } from "./provision-ecommerce";

test("e-commerce roadmap separates shared courses and specialist releases", () => {
  const roadmap = ecommerceRoadmap.flatMap((stage) => [...stage.courses]);
  const ids = new Set(roadmap.map(({ id }) => id));
  assert.equal(ids.size, roadmap.length);
  assert.deepEqual(ids, new Set(Object.values(ecommerceIds)));
  assert.deepEqual(Object.keys(initialPrograms).filter((id) => initialPrograms[id]?.includes("ECOMMERCE")).sort(), Object.keys(ecommercePreparation).sort());
  assert.equal(curriculumReferences.length, 7);
});

test("release units have credited downloads, bilingual lessons, local links, unique assessment rows and expandable answers", async () => {
  for (const course of releasedCommerceCourses) {
    assert.deepEqual(course.programs, ["ECOMMERCE"]);
    assert.equal(course.units.length, 4);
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
        if (course.id !== ecommerceIds.foundations && session.type === "LESSON_WORKSHOP") assert.match(session.content, /\|---/);
      }
      for (const text of [session.content, session.contentVi]) for (const [, link] of text.matchAll(/\]\(\/courses\/[^/]+\/sessions\/([^\s)]+)\)/g)) assert(sessions.some((item) => item.id === link), link);
      const data = session.learnBank?.create?.questions?.createMany?.data;
      if (!Array.isArray(data)) continue;
      assert.equal(new Set(data.map(({ id }) => id)).size, data.length);
      for (const question of data) {
        assert(question.promptVi && question.definitionVi);
        if (course.id === ecommerceIds.foundations) continue;
        const en = question.definition as { options: string[]; correct: number[] };
        const vi = question.definitionVi as typeof en;
        assert.deepEqual(en.correct, vi.correct);
        assert.equal(new Set(en.options).size, en.options.length, question.prompt);
        assert.equal(new Set(vi.options).size, vi.options.length, question.promptVi);
        assert(en.correct.every((index) => index >= 0 && index < en.options.length));
      }
      if (course.id !== ecommerceIds.foundations) assert.equal(new Set(data.map((q) => `${q.poolKey}:${q.difficulty}:${q.prompt}`)).size, data.length);
    }
  }
});

test("analytics has matching local Jupyter assets and a purpose-built instructor project", async () => {
  const course = releasedCommerceCourses.find(({ id }) => id === ecommerceIds.analytics)!;
  const labs = buildCommerceModules(course).flatMap((module) => module.sessions.create).filter((session) => session.type === "EXERCISE_CODING");
  assert.equal(labs.length, 4);
  for (const [i, { lab: key }] of course.units.entries()) {
    const session = labs[i]!;
    assert.equal(session.codingLanguage, "python");
    assert.deepEqual(session.completionTests, commerceLabs[key!]!.tests);
    for (const lang of [0, 1] as const) for (const solved of [false, true]) {
      const url = commerceNotebook(key!, lang, solved);
      const content = lang ? session.contentVi! : session.content!;
      assert(content.includes(url));
      if (solved) assert(content.indexOf("::reading-answer") < content.indexOf(url));
      const notebook = JSON.parse(await readFile(`apps/web/public${url}`, "utf8"));
      assert.equal(notebook.nbformat, 4);
      const cells = notebook.cells.filter((cell: { cell_type: string }) => cell.cell_type === "code");
      assert.equal(cells.length, 3);
      const program = cells.map(({ source }: { source: string }) => source).join("\n");
      if (process.env.COMMERCE_TEST_PYTHON) {
        const run = (code: string, input?: string) => execFileSync(process.env.COMMERCE_TEST_PYTHON!, ["-c", code], { input, encoding: "utf8" }).trim();
        const lab = commerceLabs[key!]!;
        if (solved) {
          assert.equal(run(program), lab.tests[0]!.expectedOutput);
          for (const example of lab.tests) assert.equal(run(lab.solution, example.input + "\n"), example.expectedOutput);
        } else assert.doesNotThrow(() => run(program));
      }
    }
  }
  assert(requiresProjectInstructor(ecommerceProjectId));
  assert.equal(projectSlotsFor(ecommerceProjectId).length, 1);
  assert.equal(projectRubricFor(ecommerceProjectId).length, 5);
});

test("course tagging preserves old timestamps and overrides; commercial courses provision only once", { skip: !process.env.COMMERCE_TEST_DATABASE_URL }, async () => {
  const url = new URL(process.env.COMMERCE_TEST_DATABASE_URL!);
  assert(["127.0.0.1", "localhost"].includes(url.hostname) && /verification|test/.test(url.pathname));
  const db = new PrismaClient({ datasourceUrl: url.toString() });
  const rollback = new Error("rollback test fixture");
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      await tx.learnProvisioning.deleteMany({ where: { key: { in: ["learn-content:programs:catalog-v1", "learn-content:programs:ecommerce-core-v2", ...releasedCommerceCourses.map(({ id }) => `learn-content:${id}:v1`)] } } });
      await tx.course.deleteMany({ where: { id: { in: ["microeconomics", "corporate-finance", "data-mining", "sql", ...releasedCommerceCourses.map(({ id }) => id)] } } });
      const user = await tx.user.create({ data: { email: `commerce-provision-${Date.now()}@example.test`, passwordHash: "not-a-login" } });
      const created = await tx.course.create({ data: { id: "microeconomics", title: "Fixture 1", authorId: user.id } });
      await tx.course.create({ data: { id: "corporate-finance", title: "Customized", authorId: user.id, programs: ["ECOMMERCE"] } });
      const tags = ["FINANCE_BANKING", "FINTECH", "ECOMMERCE"] as const;
      const legacy = await tx.course.create({ data: { id: "data-mining", title: "Legacy defaults", authorId: user.id, programs: [...tags] } });
      await tx.course.create({ data: { id: "sql", title: "Optional preparation", authorId: user.id, programs: [...tags] } });
      await provisionCoursePrograms(tx);
      await refineEcommerceProgramTags(tx);
      await refineEcommerceProgramTags(tx);
      const assigned = await tx.course.findUniqueOrThrow({ where: { id: "microeconomics" } });
      assert.deepEqual(assigned.programs, initialPrograms.microeconomics);
      assert.deepEqual(assigned.updatedAt, created.updatedAt);
      assert.deepEqual((await tx.course.findUniqueOrThrow({ where: { id: "corporate-finance" } })).programs, ["ECOMMERCE"]);
      const trimmed = await tx.course.findUniqueOrThrow({ where: { id: legacy.id } });
      assert.deepEqual(trimmed.programs, tags.slice(0, 2));
      assert.deepEqual(trimmed.updatedAt, legacy.updatedAt);
      assert.deepEqual((await tx.course.findUniqueOrThrow({ where: { id: "sql" } })).programs, tags);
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
