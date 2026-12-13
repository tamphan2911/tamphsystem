import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import { withCodingLessonSupport } from "../packages/db/prisma/learning-content/coding-lesson-support";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import { pythonSetupBody, firstNotebookCompanion } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-setup";
import { financeConsoleExercises, financeConsoleStarter } from "../packages/db/prisma/learning-content/uel/finance-console-companions";
import { renameAnalyticsCourse } from "./provision-large-scale-data-analytics";

const intro = "introduction-to-python-in-finance";
const finance = "financial-software-python";
const locales = [0, 1] as const;
const publicFile = (link: string) => resolve("apps/web/public", "." + link);
const notebookLinks = (body: string) =>
  Array.from(body.matchAll(/\]\((\/course-materials\/practice\/[^\s)]+\.ipynb)\)/g), ([, link]) => link!);

test("the first notebook has localized starters and a collapsed checked solution", () => {
  for (const lang of locales) {
    const rendered = withCodingLessonSupport(intro, "setup", "python-finance-setup-desktop-setup", null, pythonSetupBody[lang], lang)!;
    const blocks = readingBlocks(rendered);
    assert(blocks.some(({ kind, content }) => kind === "directive" && content.endsWith("intro-code-setup")));
    assert(blocks.some(({ kind, content }) => kind === "text" && content.includes(companionPath(firstNotebookCompanion, lang))));
    assert(blocks.some(({ kind, content }) => kind === "answer" && content.includes(companionPath(firstNotebookCompanion, lang, true))));
  }
});

test("code-structure diagrams precede each of the eight Python ledger applications", () => {
  for (const section of ["setup", "numbers", "control", "functions", "strings", "lists", "files", "tkinter"]) {
    const key = `intro-code-${section}`;
    const figure = readingFigure(key);
    assert(figure?.kind === "flow" && figure.steps.length === 3);
    assert.notEqual(figure.title[0], figure.title[1]);
    for (const lesson of ["intro", "submit"]) {
      const body = "Application";
      const result = withCodingLessonSupport(intro, section, `python-finance-${section}-ledger-${lesson}-v1`, null, body, 0);
      assert.deepEqual(readingBlocks(result).map(({ kind }) => kind), ["directive", "text"]);
    }
  }
});

test("all nine stock Python for Finance console exercises have runnable bilingual companions", () => {
  assert.equal(financeConsoleExercises.length, 9);
  for (const exercise of financeConsoleExercises) {
    for (const lang of locales) {
      const rendered = withCodingLessonSupport(finance, "", exercise.id, financeConsoleStarter, exercise.rule[lang], lang)!;
      const blocks = readingBlocks(rendered);
      assert(blocks.some(({ kind, content }) => kind === "answer" && content.includes(companionPath(exercise.plan, lang, true))));
      assert.equal(withCodingLessonSupport(finance, "", exercise.id, "custom starter", exercise.rule[lang], lang), exercise.rule[lang]);
    }
  }
});

const databaseUrl = process.env.LEARN_CODING_AUDIT_DATABASE_URL;
test("local stock Python tasks expose a matching starter and a collapsed solution for both locales", { skip: !databaseUrl }, async () => {
  assert.equal(new URL(databaseUrl!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: databaseUrl });
  try {
    const assets = new Set<string>();
    for (const [courseId, type, count] of [
      [intro, "EXERCISE_CODING", 42],
      [intro, "LESSON_WORKSHOP", 9],
      [finance, "EXERCISE_CODING", 9],
    ] as const) {
      const rows = await db.session.findMany({
        where: { module: { courseId }, type },
        select: { id: true, moduleId: true, initialCode: true, content: true, contentVi: true },
      });
      assert.equal(rows.length, count, courseId);
      for (const row of rows) for (const lang of locales) {
        const body = withCodingLessonSupport(courseId, row.moduleId, row.id, row.initialCode, lang ? row.contentVi : row.content, lang);
        const blocks = readingBlocks(body);
        const starters = blocks.filter((b) => b.kind === "text").flatMap((b) => notebookLinks(b.content));
        const answers = blocks.filter((b) => b.kind === "answer").flatMap((b) => notebookLinks(b.content));
        const suffix = lang ? "-vi.ipynb" : "-en.ipynb";
        assert(starters.some((link) => link.endsWith(suffix) && !link.includes("-solution-")), row.id);
        assert(answers.some((link) => link.endsWith(suffix) && link.includes("-solution-")), row.id);
        for (const link of [...starters, ...answers]) {
          assert(existsSync(publicFile(link)), link);
          assets.add(publicFile(link));
        }
      }
    }
    for (const lang of locales) for (const solution of [false, true]) {
      assets.add(publicFile(companionPath(firstNotebookCompanion, lang, solution)));
    }
    const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
      "import contextlib, io, json, sys",
      "from pathlib import Path",
      "for name in json.load(sys.stdin.buffer):",
      "    book = json.loads(Path(name).read_text(encoding='utf-8'))",
      "    scope = {}",
      "    for cell in book['cells']:",
      "        if cell['cell_type'] == 'code':",
      "            src = cell['source'] if isinstance(cell['source'], str) else ''.join(cell['source'])",
      "            with contextlib.redirect_stdout(io.StringIO()):",
      "                exec(compile(src, name, 'exec'), scope)",
    ].join("\n")], {
      input: JSON.stringify([...assets]),
      encoding: "utf8",
      timeout: 60000,
    });
    assert.equal(run.status, 0, run.error?.message ?? run.stderr);
  } finally {
    await db.$disconnect();
  }
});

test("Big Data rename changes only the bilingual title and is idempotent", { skip: !databaseUrl }, async () => {
  assert.equal(new URL(databaseUrl!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: databaseUrl });
  const rollback = new Error("rollback");
  const where = { id: "large-scale-data-analytics" };
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      await tx.course.update({ where, data: { title: "Large-Scale Data Analytics", titleVi: null } });
      const before = await tx.course.findUniqueOrThrow({ where, include: { _count: true } });
      assert.equal(await renameAnalyticsCourse(tx), 1);
      assert.equal(await renameAnalyticsCourse(tx), 0);
      const after = await tx.course.findUniqueOrThrow({ where, include: { _count: true } });
      assert.deepEqual(after, { ...before, title: "Big Data", titleVi: "Big Data", updatedAt: after.updatedAt });
      throw rollback;
    }), (error) => error === rollback);
  } finally {
    await db.$disconnect();
  }
});
