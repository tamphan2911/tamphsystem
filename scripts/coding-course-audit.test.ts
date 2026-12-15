import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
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
import { analyticsCapstone } from "../packages/db/prisma/learning-content/large-scale-data-analytics/capstone";
import { dispatchProjectFiles, dispatchProjectPlan } from "../packages/db/prisma/learning-content/large-scale-data-analytics/capstone-companion";
import { courseFiles } from "../packages/db/prisma/learning-content/large-scale-data-analytics/contract";
import { econometricsReferences } from "../packages/db/prisma/learning-content/econometrics/capstone-companions";
import { econometricsCapstone } from "../packages/db/prisma/learning-content/econometrics/capstone";
import { replicationCapstone } from "../packages/db/prisma/learning-content/econometrics-2/capstone";
import { webDesignCapstone } from "../packages/db/prisma/learning-content/web-design-and-security/capstone";
import { directoryKitRoot } from "../packages/db/prisma/learning-content/web-design-and-security/capstone-kit";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { sqlLocalPath, sqlLocalPlans } from "../packages/db/prisma/learning-content/sql/local-companions";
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
test("PostgreSQL workshop downloads match their bilingual tasks and execute in PostgreSQL", {
  skip: !databaseUrl || process.env.LEARN_SQL_COMPANION_TEST !== "1",
}, async () => {
  const url = new URL(databaseUrl!);
  assert.equal(url.hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: databaseUrl });
  try {
    const links: [string, string, boolean][] = [];
    for (const item of sqlLocalPlans) {
      const row = await db.session.findUniqueOrThrow({ where: { id: item.id } });
      for (const lang of locales) {
        const body = withCodingLessonSupport("sql", row.moduleId, row.id, null, lang ? row.contentVi : row.content, lang);
        const blocks = readingBlocks(body);
        assert.equal(blocks[0]?.kind, "directive", item.id);
        for (const answer of [false, true]) {
          const path = sqlLocalPath(item.stem, lang, answer);
          assert(blocks.some((b) => b.kind === (answer ? "answer" : "text") && b.content.includes(path)), item.id);
          assert(isLessonPracticeFile(path));
          links.push([item.stem, publicFile(path), answer]);
        }
      }
    }
    const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
      "import json, sys, psycopg",
      "from pathlib import Path",
      "for stem, path, answer in json.load(sys.stdin.buffer):",
      "    with psycopg.connect(sys.argv[1], autocommit=True) as db, db.cursor() as cur:",
      "        sql = Path(path).read_text(encoding='utf-8')",
      "        if stem == 'workshop-check-csv':",
      "            before, command, after = sql.partition(chr(92) + 'copy batch_raw')",
      "            assert command",
      "            cur.execute(before)",
      "            with cur.copy('COPY batch_raw FROM STDIN WITH (FORMAT csv, HEADER MATCH)') as copy:",
      "                copy.write(Path(path).with_name('import-batch.csv').read_bytes())",
      "            sql = after.splitlines()[1:]",
      "            sql = chr(10).join(sql)",
      "        cur.execute(sql, prepare=False)",
      "        results = []",
      "        while True:",
      "            if cur.description:",
      "                results.append(cur.fetchall())",
      "            if not cur.nextset(): break",
      "        assert results, stem",
      "        if answer and stem == 'workshop-check-csv':",
      "            assert results[0] == [(8, 3, 1)] and results[1][0][1] == '0007', results",
      "        if answer and stem == 'workshop-constraints':",
      "            assert results[-1] == [(13, None)], results",
      "        if answer and stem == 'workshop-zone-boundaries':",
      "            assert results[0] == results[1], results",
      "        if answer and stem == 'workshop-exists-joins':",
      "            assert results == [[('A',)], [('A',), ('A',)], [('B',), ('C',)], []], results",
    ].join("\n"), url.toString()], { input: JSON.stringify(links), encoding: "utf8", timeout: 45000 });
    assert.equal(run.status, 0, run.error?.message ?? run.stderr);
  } finally {
    await db.$disconnect();
  }
});

test("Defensive web capstone opens locally and distinguishes the wrong room from a valid restore", () => {
  for (const lang of locales) {
    const task = webDesignCapstone;
    const blocks = readingBlocks(withCodingLessonSupport("web-design-and-security", "", task.id, null, lang ? task.contentVi : task.content, lang));
    assert.deepEqual(blocks.map(({ kind }) => kind), ["directive", "text", "answer"]);
    for (const answer of [false, true]) {
      const file = directoryKitRoot + "/directory-capstone-" + (answer ? "solution-" : "starter-") + (lang ? "vi" : "en") + ".zip";
      assert(isLessonPracticeFile(file));
      assert(blocks[answer ? 2 : 1]!.content.includes(file));
      const dir = mkdtempSync(resolve(tmpdir(), "learn-directory-"));
      try {
        const extracted = spawnSync(process.env.PYTHON_BIN ?? "python", ["-m", "zipfile", "-e", publicFile(file), dir], {
          encoding: "utf8", timeout: 10000,
        });
        assert.equal(extracted.status, 0, extracted.error?.message ?? extracted.stderr);
        const verifying = spawnSync(process.execPath, ["verify-capstone.mjs"], {
          cwd: dir, encoding: "utf8", timeout: 15000,
        });
        assert.equal(verifying.status, answer ? 0 : 1, verifying.error?.message ?? verifying.stderr);
        if (answer) {
          assert.equal(verifying.stdout.match(/^PASS/gm)?.length, 4);
        } else {
          assert.match(verifying.stderr, /weekday opening-hour boundaries/);
        }
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    }
  }
});

test("Econometrics capstones run localized files without exposing the Econometrics I graded solution", {
  skip: !process.env.LEARN_RSCRIPT_BIN,
}, () => {
  for (const [i, project] of [econometricsCapstone, replicationCapstone].entries()) {
    const course = i === 0 ? "econometrics" : "econometrics-2";
    for (const lang of locales) {
      const files = i === 0
        ? [lang ? "branch-study-vi.r" : "branch-study.r"]
        : ["dispatch-replication-panel.csv", "replication-starter-" + (lang ? "vi" : "en") + ".r"];
      const reference = companionPath(i === 0 ? { course, stem: "branch-study", base: "r" } : econometricsReferences[0]!.plan, lang, true);
      const blocks = readingBlocks(withCodingLessonSupport(course, "", project.id, null, lang ? project.contentVi : project.content, lang));
      assert.equal(blocks[0]?.kind, "directive");
      if (i === 0) {
        assert(!existsSync(publicFile(reference)));
        assert(blocks.every((b) => b.kind !== "answer" && !b.content.includes(reference)));
        assert(blocks.some((b) => b.content.includes("/sessions/econometrics-multiple-multiple-regression-r-lab")));
      } else assert(blocks.some((b) => b.kind === "answer" && b.content.includes(reference)));
      const dir = mkdtempSync(resolve(tmpdir(), "learn-econometrics-"));
      try {
        for (const file of files) copyFileSync(publicFile("/course-materials/practice/" + course + "/" + file), resolve(dir, file));
        const cases = i === 0 ? [resolve(dir, files[0]!)] : [publicFile(reference), resolve(dir, files.at(-1)!)];
        for (const path of cases) {
          const run = spawnSync(process.env.LEARN_RSCRIPT_BIN!, ["--vanilla", path], {
            cwd: dir, encoding: "utf8", timeout: 20000,
          });
          assert.equal(run.status, 0, run.error?.message ?? run.stderr);
          if (i === 1 && path === cases[0]) assert.match(run.stdout, /with_N1/);
        }
        if (i === 1) assert(existsSync(resolve(dir, "replication-event-profiles.png")));
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    }
  }
});

test("Big Data capstone runs from clean folders and produces matching Spark reports", {
  skip: !process.env.LEARN_CODING_SPARK_PYTHON,
}, () => {
  const reports: string[] = [];
  for (const lang of locales) {
    const project = analyticsCapstone;
    const blocks = readingBlocks(withCodingLessonSupport(
      dispatchProjectPlan.course, "", project.id, null, lang ? project.contentVi : project.content, lang,
    ));
    assert.deepEqual(blocks.map(({ kind }) => kind), ["directive", "text", "answer"]);
    for (const solution of [false, true]) {
      const path = companionPath(dispatchProjectPlan, lang, solution);
      assert.deepEqual(notebookLinks(blocks[solution ? 2 : 1]!.content), [path]);
      const dir = mkdtempSync(resolve(tmpdir(), "learn-dispatch-"));
      try {
        for (const file of dispatchProjectFiles) copyFileSync(publicFile(courseFiles + "/" + file), resolve(dir, file));
        const python = process.env.LEARN_CODING_SPARK_PYTHON!;
        const run = spawnSync(python, ["-c", [
          "import json, sys",
          "from pathlib import Path",
          "book = Path(sys.argv[1])",
          "for cell in json.loads(book.read_text(encoding='utf-8'))['cells']:",
          "    if cell['cell_type'] == 'code':",
          "        exec(compile(cell['source'], str(book), 'exec'))",
        ].join("\n"), publicFile(path)], {
          cwd: dir,
          env: { ...process.env, SPARK_LOCAL_IP: "127.0.0.1", PYSPARK_PYTHON: python, PYTHONUTF8: "1" },
          encoding: "utf8",
          timeout: 90000,
        });
        assert.equal(run.status, 0, run.error?.message ?? run.stderr);
        const output = resolve(dir, "dispatch-project-result.json");
        assert.equal(existsSync(output), solution);
        if (solution) reports.push(readFileSync(output, "utf8"));
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    }
  }
  assert.equal(reports[0], reports[1]);
});

test("Data Visualization capstone starter loads the CSV without exposing a finished submission", {
  skip: process.env.LEARN_FINANCE_LAB_TEST !== "1",
}, () => {
  for (const lang of locales) {
    const project = chartAuditCapstone;
    const blocks = readingBlocks(withCodingLessonSupport("data-visualization", "", project.id, null, lang ? project.contentVi : project.content, lang));
    assert.deepEqual(blocks.map(({ kind }) => kind), ["directive", "text"]);
    assert.equal(notebookLinks(blocks[1]!.content)[0], companionPath(chartAuditPlan, lang));
    assert.ok(blocks[1]!.content.includes("/sessions/data-visualization-readability-repair-rounded-waits"));
    assert.ok(!existsSync(publicFile(companionPath(chartAuditPlan, lang, true))));
  }
  const assets = locales.map((lang) => publicFile(companionPath(chartAuditPlan, lang)));
  const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
    "import json, os, shutil, sys",
    "from pathlib import Path",
    "from tempfile import TemporaryDirectory",
    "for name in json.load(sys.stdin.buffer):",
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
    "            assert not list(Path('.').glob('*.png'))",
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
