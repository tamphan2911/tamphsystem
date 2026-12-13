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
import { financeLabPractices, renderFinanceLab } from "../packages/db/prisma/learning-content/uel/finance-python-lab-structure";
import { appliedRCompanions } from "../packages/db/prisma/learning-content/uel/r-applied/companions";
import outcomes from "../packages/db/prisma/learning-content/uel/r-applied/outcomes.json";
import { legacyScienceHelloPlan, legacyScienceHelloStarter, scienceCodingPlans, scienceStudioCoding } from "../packages/db/prisma/learning-content/data-science-coding-companions";
import { scienceStudios } from "../packages/db/prisma/learning-content/studios/data-science";
import { studioSessions } from "../packages/db/prisma/learning-content/studios/model";
import { mlCasework, modelProgram } from "../packages/db/prisma/learning-content/uel/machine-learning-remaster";
import { chartAuditPlan } from "../packages/db/prisma/learning-content/data-visualization/chart-audit-reference";
import { chartAuditCapstone } from "../packages/db/prisma/learning-content/data-visualization/readability-unit";
import { provisionAppliedDataScience } from "./provision-applied-learning";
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

test("Machine Learning introduces each model's code structure before the graded task", () => {
  for (const [key, model] of Object.entries(mlCasework)) {
    const course = "machine-learning";
    const module = course + "-" + key;
    for (const lang of locales) {
      const blocks = readingBlocks(withCodingLessonSupport(
        course, module, module + "-uel-machine-learning-" + key + "-code",
        modelProgram("raise NotImplementedError"), model.task[lang], lang,
      ));
      assert.deepEqual(blocks.map(({ kind }) => kind), ["directive", "text", "answer"]);
      const figure = readingFigure("ml-code-structure-" + key);
      assert(figure?.kind === "flow" && figure.steps.length === 3);
      for (const [i, block] of [blocks[1], blocks[2]].entries()) {
        const [file] = notebookLinks(block!.content);
        assert(file && existsSync(publicFile(file)), key);
        assert.equal(file.includes("-solution-"), i === 1);
      }
    }
  }
});

const databaseUrl = process.env.LEARN_CODING_AUDIT_DATABASE_URL;
test("Data Visualization capstone recreates three charts without changing the CSV", {
  skip: process.env.LEARN_FINANCE_LAB_TEST !== "1",
}, () => {
  for (const lang of locales) {
    const project = chartAuditCapstone;
    const blocks = readingBlocks(withCodingLessonSupport("data-visualization", "", project.id, null, lang ? project.contentVi : project.content, lang));
    assert.deepEqual(blocks.map(({ kind }) => kind), ["directive", "text", "answer"]);
    assert.equal(notebookLinks(blocks[1]!.content)[0], companionPath(chartAuditPlan, lang));
    assert.equal(notebookLinks(blocks[2]!.content)[0], companionPath(chartAuditPlan, lang, true));
  }
  const assets = locales.flatMap((lang) => [false, true].map((finish) => [publicFile(companionPath(chartAuditPlan, lang, finish)), finish]));
  const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
    "import json, os, shutil, sys",
    "from pathlib import Path",
    "from tempfile import TemporaryDirectory",
    "for name, finished in json.load(sys.stdin.buffer):",
    "    book = Path(name)",
    "    with TemporaryDirectory() as directory:",
    "        try:",
    "            os.chdir(directory)",
    "            data = Path('quarter-chart-audit.csv')",
    "            shutil.copyfile(book.parent / data, data)",
    "            original = data.read_bytes()",
    "            scope = {}",
    "            for cell in json.loads(book.read_text(encoding='utf-8'))['cells']:",
    "                if cell['cell_type'] == 'code':",
    "                    exec(compile(cell['source'], name, 'exec'), scope)",
    "            assert data.read_bytes() == original",
    "            assert len(list(Path('.').glob('*.png'))) == (3 if finished else 0)",
    "        finally:",
    "            os.chdir(book.parent)",
  ].join("\n")], {
    input: JSON.stringify(assets),
    encoding: "utf8",
    timeout: 30000,
    env: { ...process.env, MPLBACKEND: "Agg" },
  });
  assert.equal(run.status, 0, run.error?.message ?? run.stderr);
});

test("Masterclass labs use their grader inputs and keep the reference collapsed on a generated course ID", {
  skip: !databaseUrl,
}, async () => {
  assert.equal(new URL(databaseUrl!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: databaseUrl });
  const rollback = new Error("rollback Masterclass fixture");
  const assets: string[] = [];
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      await tx.learnProvisioning.deleteMany({ where: { key: "python-data-science-applied-practice-v1" } });
      const author = await tx.user.findFirstOrThrow({ select: { id: true } });
      const course = await tx.course.create({ data: {
        title: "Python for Data Science Masterclass",
        authorId: author.id,
        modules: { create: { title: "Section 1: Introduction to Python", order: 1 } },
      } });
      await provisionAppliedDataScience(tx);
      const rows = await tx.session.findMany({ where: { module: { courseId: course.id }, type: "EXERCISE_CODING" } });
      assert.equal(rows.length, 4);
      for (const lang of locales) {
        const blocks = readingBlocks(withCodingLessonSupport(course.id, "", "generated", legacyScienceHelloStarter, null, lang));
        assert.deepEqual(blocks.map(({ kind }) => kind), ["directive", "text", "answer"]);
        for (const solution of [false, true]) {
          const file = companionPath(legacyScienceHelloPlan, lang, solution);
          assert.deepEqual(notebookLinks(blocks[solution ? 2 : 1]!.content), [file]);
          assets.push(publicFile(file));
        }
        assert.equal(withCodingLessonSupport(course.id, "", "generated", legacyScienceHelloStarter, "Instructor prompt", lang), "Instructor prompt");
      }
      for (const task of scienceCodingPlans) {
        const row = rows.find(({ id }) => id === task.id)!;
        assert.deepEqual(row.completionTests, task.cases.map(({ input, expected }) => ({
          input: input.join(" "),
          expectedOutput: String(expected),
        })));
        for (const lang of locales) {
          const blocks = readingBlocks(withCodingLessonSupport(course.id, row.moduleId, row.id, row.initialCode, lang ? row.contentVi : row.content, lang));
          assert.deepEqual(blocks.map(({ kind }) => kind), ["directive", "text", "answer"]);
          for (const solution of [false, true]) {
            const file = companionPath(task.plan, lang, solution);
            assert.deepEqual(notebookLinks(blocks[solution ? 2 : 1]!.content), [file]);
            assets.push(publicFile(file));
          }
        }
      }
      assert.equal(scienceStudioCoding.length, 27);
      for (const [index, section] of scienceStudios.entries()) {
        const module = await tx.module.findFirstOrThrow({ where: { courseId: course.id, order: index + 1 } });
        for (const studio of section) {
          const task = scienceStudioCoding.find((entry) => entry.id === studio.id + "-code")!;
          for (const lesson of studioSessions(studio).filter(({ key }) => key === task.id || key === task.practiceId)) {
            const id = module.id + "-study-studios-v1-" + lesson.key;
            for (const lang of locales) {
              const body = withCodingLessonSupport(course.id, module.id, id, lesson.initialCode ?? null, (lang ? lesson.contentVi : lesson.content) ?? null, lang);
              const blocks = readingBlocks(body);
              const visible = blocks.find((b) => b.kind === "text");
              const solution = blocks.find((b) => b.kind === "answer");
              assert(visible && solution, id);
              for (const answer of [false, true]) {
                const file = companionPath(task.plan, lang, answer);
                assert.deepEqual(notebookLinks((answer ? solution : visible).content), [file]);
                assets.push(publicFile(file));
              }
            }
          }
        }
      }
      throw rollback;
    }), (error) => error === rollback);
    const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
      "import json, sys",
      "from pathlib import Path",
      "for name in json.load(sys.stdin.buffer):",
      "    scope = {}",
      "    for cell in json.loads(Path(name).read_text(encoding='utf-8'))['cells']:",
      "        if cell['cell_type'] == 'code':",
      "            exec(compile(cell['source'], name, 'exec'), scope)",
    ].join("\n")], { input: JSON.stringify(assets), encoding: "utf8", timeout: 30000 });
    assert.equal(run.status, 0, run.error?.message ?? run.stderr);
  } finally {
    await db.$disconnect();
  }
});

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
    for (const exercise of financeConsoleExercises) {
      const row = await db.session.findUniqueOrThrow({ where: { id: exercise.practiceId } });
      for (const lang of locales) {
        const body = withCodingLessonSupport(finance, row.moduleId, row.id, null, lang ? row.contentVi : row.content, lang);
        const blocks = readingBlocks(body);
        assert.deepEqual(notebookLinks(blocks.find(({ kind }) => kind === "answer")?.content ?? ""), [companionPath(exercise.plan, lang, true)], row.id);
        assert.match(body!, lang ? /trường hợp 3/ : /case 3/);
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

test("twelve Python for Finance labs have distinct runnable setups and revealed references", {
  skip: !databaseUrl || process.env.LEARN_FINANCE_LAB_TEST !== "1",
}, async () => {
  assert.equal(new URL(databaseUrl!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: databaseUrl });
  try {
    const assets: [string, string, boolean][] = [];
    assert.equal(financeLabPractices.length, 12);
    for (const lab of financeLabPractices) {
      assert(lab.seed && lab.analysis && lab.seed.length + 1 + lab.analysis.length === lab.code.length, lab.id);
      const row = await db.session.findUniqueOrThrow({ where: { id: lab.id } });
      for (const lang of locales) {
        const source = lang ? row.contentVi! : row.content!;
        const blocks = readingBlocks(renderFinanceLab(lab.id, source, lang));
        assert.deepEqual(blocks.map((block) => block.kind), ["directive", "text", "answer"], lab.id);
        const starter = companionPath(lab.plan, lang);
        const answer = companionPath(lab.plan, lang, true);
        assert.deepEqual(notebookLinks(blocks[1]!.content), [starter]);
        assert.deepEqual(notebookLinks(blocks[2]!.content), [answer]);
        assert.equal(renderFinanceLab(lab.id, source + "\n\nInstructor notes", lang), undefined);
        assets.push([lab.key, publicFile(starter), false], [lab.key, publicFile(answer), true]);
      }
    }
    const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
      "import contextlib, io, json, sys",
      "from pathlib import Path",
      "from tempfile import TemporaryDirectory",
      "import os",
      "import matplotlib.pyplot as plt",
      "for key, name, solution in json.load(sys.stdin.buffer):",
      "    with TemporaryDirectory() as directory:",
      "        os.chdir(directory)",
      "        output, scope = io.StringIO(), {}",
      "        book = json.loads(Path(name).read_text(encoding='utf-8'))",
      "        with contextlib.redirect_stdout(output):",
      "            for cell in book['cells']:",
      "                if cell['cell_type'] == 'code':",
      "                    exec(compile(cell['source'], name, 'exec'), scope)",
      "        text = output.getvalue()",
      "        if not solution:",
      "            assert not text, name",
      "        if solution:",
      "            assert text, name",
      "            if key == 'table-lab':",
      "                assert 'Duplicate asset code rejected' in text and '012' in text, text",
      "            if key == 'rolling-regression':",
      "                assert 'holdout MAE, model:' in text and 'holdout MAE, naive:' in text, text",
      "            if key == 'visual-lab':",
      "                assert 'Independent count axes:' in text, text",
      "        plt.close('all')",
      "        os.chdir(Path(name).parent)",
    ].join("\n")], {
      input: JSON.stringify(assets),
      encoding: "utf8",
      timeout: 60000,
      env: { ...process.env, MPLBACKEND: "Agg" },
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

test("applied R scripts for seven sections match their recorded worked and transfer outputs", {
  skip: !databaseUrl || !process.env.LEARN_RSCRIPT_BIN,
}, async () => {
  assert.equal(new URL(databaseUrl!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: databaseUrl });
  try {
    const courseId = "financial-software-r";
    const rows = await db.session.findMany({ where: { module: { courseId } } });
    const checks: string[] = [];
    let workshops = 0;
    let sessions = 0;
    for (const row of rows) {
      const item = appliedRCompanions.find(({ ids }) => ids.includes(row.id));
      if (!item) continue;
      let paired = false;
      for (const lang of locales) {
        const body = withCodingLessonSupport(courseId, row.moduleId, row.id, row.initialCode, lang ? row.contentVi : row.content, lang);
        const starter = companionPath(item.plan, lang);
        const answer = companionPath(item.plan, lang, true);
        if (!body?.includes(starter) && row.type !== "LESSON_WORKSHOP") continue;
        const blocks = readingBlocks(body);
        assert(blocks.some((b) => b.kind === "text" && b.content.includes(starter)), row.id);
        assert(blocks.some((b) => b.kind === "answer" && b.content.includes(answer)), row.id);
        assert(blocks.some((b) => b.kind === "directive" && b.content.includes("structure-" + item.plan.stem)), row.id);
        paired = true;
      }
      if (paired) sessions++;
      if (row.type === "LESSON_WORKSHOP") workshops++;
    }
    assert.equal(sessions, 120);
    assert.equal(workshops, 71);
    for (const item of appliedRCompanions) for (const lang of locales) for (const solution of [false, true]) {
      const mode = solution ? "transfer" : "worked";
      const name = publicFile(companionPath(item.plan, lang, solution));
      assert(existsSync(name), name);
      assert(existsSync(publicFile("/course-materials/practice/r-finance/" + item.section.file)));
      const expected = (outcomes as Record<string, string>)[item.section.key + "/" + item.slug + "/" + mode];
      assert(expected, name);
      checks.push("check(" + JSON.stringify(item.plan.stem + "/" + lang + "/" + mode) + ", " + JSON.stringify(name.replaceAll("\\", "/")) + ", " + JSON.stringify(expected.trimEnd()) + ")");
    }
    const dir = publicFile("/course-materials/practice/r-finance").replaceAll("\\", "/");
    const run = spawnSync(process.env.LEARN_RSCRIPT_BIN!, ["--vanilla", "-"], {
      input: [
        "setwd(" + JSON.stringify(dir) + ")",
        "pdf(NULL)",
        "check <- function(label, script, expected) {",
        '  actual <- paste(capture.output(sys.source(script, envir = new.env(), keep.source = FALSE)), collapse = "\\n")',
        '  if (!identical(trimws(actual), trimws(expected))) stop(label, ": expected ", expected, "; got ", actual)',
        "}",
        ...checks,
      ].join("\n"),
      encoding: "utf8",
      timeout: 90000,
    });
    assert.equal(run.status, 0, run.error?.message ?? run.stderr);
  } finally {
    await db.$disconnect();
  }
});
