import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient, type Prisma } from "@prisma/client";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import { hasRotationCapacity } from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { focusedBlueprint, practiceBank, practiceLessons } from "../packages/db/prisma/learning-content/applied-practice";
import { composeAssessment, moduleAssessmentBank } from "../packages/db/prisma/learning-content/assessment-banks";
import { withCodingLessonSupport } from "../packages/db/prisma/learning-content/coding-lesson-support";
import { legacyScienceIds, masterclassId, masterclassSections, scienceDownloads } from "../packages/db/prisma/learning-content/data-science-audit-readings";
import { scienceAuditEdits } from "../packages/db/prisma/learning-content/data-science-audit-sessions";
import { masterclassQuestionAdditions } from "../packages/db/prisma/learning-content/data-science-audit-bank";
import { scienceAuditFigures } from "../packages/db/prisma/learning-content/data-science-audit-figures";
import { legacyScienceHelloStarter } from "../packages/db/prisma/learning-content/data-science-coding-companions";
import { dataSciencePractice } from "../packages/db/prisma/learning-content/data-science-practice-units";
import { scienceStudios } from "../packages/db/prisma/learning-content/studios/data-science";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import { scienceLibraryLabs, scienceLibraryPlan, type ScienceLibraryKey } from "../packages/db/prisma/learning-content/data-science-library-labs";
import { studioBlock } from "../packages/db/prisma/learning-content/studios";
import { provisionScienceManualAudit } from "./provision-science-manual-audit";

const idList = masterclassSections.map(({ id }) => id);
const modules = idList.map((id, i) => moduleAssessmentBank("science", i, id, ""));
const assessments = masterclassSections.flatMap((s, i) => [
  { id: `python-data-science-${s.key}-focused-exercise`, moduleId: s.id, blueprint: focusedBlueprint, questions: practiceBank(dataSciencePractice[i]!, "focus").map(({ key, ...q }) => ({ ...q, id: `test-${s.key}-${key}` })) },
  { id: `${s.id}-section-review-v1`, moduleId: s.id, ...composeAssessment(`${s.id}-section-review-v1`, [modules[i]!], "SECTION_REVIEW") },
  ...(i === 2 ? [{ id: `${masterclassId}-midterm-v1`, moduleId: s.id, ...composeAssessment(`${masterclassId}-midterm-v1`, modules.slice(0, 3), "MIDTERM") }] : []),
  ...(i === 3 ? [{ id: `${masterclassId}-final-v1`, moduleId: s.id, ...composeAssessment(`${masterclassId}-final-v1`, modules, "FINAL") }] : []),
]);

test("Masterclass inventory reconciles 163 live session IDs and every opening has a related PDF and figure", () => {
  const planned = scienceAuditEdits();
  assert.equal(planned.size, 163);
  for (const section of masterclassSections) {
    assert.equal([...planned.values()].filter(({ moduleId }) => moduleId === section.id).length, section.total);
    for (const lang of [0, 1] as const) {
      const opening = planned.get(section.opening)!.render("", lang);
      assert.match(opening, /jakevdp\.github\.io\/PythonDataScienceHandbook/);
      assert.match(opening, /\/course-materials\/further-reading\/.+\.pdf/);
      const marker = /::reading-figure ([a-z-]+)/.exec(opening)![1]!;
      assert.deepEqual(scienceAuditFigures[marker as keyof typeof scienceAuditFigures].target, { id: section.opening });
      assert(readingBlocks(opening).some(({ kind }) => kind === "answer"));
    }
  }
  for (const { href } of Object.values(scienceDownloads)) assert.equal(readFileSync("apps/web/public" + href).subarray(0, 5).toString(), "%PDF-");
});

test("every question bank retains rotation capacity; new questions' bilingual keys match executed Python", () => {
  const ideas: { code: string[]; expected: string[] }[] = [];
  for (const bank of assessments) {
    const questions = masterclassQuestionAdditions(bank.id, bank.blueprint, idList, bank.moduleId);
    assert(questions.length > 15, bank.id);
    assert(hasRotationCapacity(bank.blueprint, [...bank.questions, ...questions]), bank.id);
    assert.equal(new Set(questions.map(({ id }) => id)).size, questions.length);
    for (const { kind, prompt, promptVi, definition, definitionVi } of questions) {
      const code = [...prompt.matchAll(/```python\n([\s\S]*?)\n```/g)].map((match) => match[1]!);
      assert.deepEqual([...promptVi!.matchAll(/```python\n([\s\S]*?)\n```/g)].map((match) => match[1]), code);
      assert.notEqual(prompt, promptVi);
      if (kind === "SINGLE_CHOICE") {
        assert.deepEqual(definition.correct, definitionVi?.correct);
        if (!code.length) {
          assert.equal(new Set(definition.options).size, 3);
          continue;
        }
        ideas.push({ code, expected: [definition.options![definition.correct![0]!]!] });
      } else if (kind === "MULTIPLE_CHOICE") {
        assert.deepEqual(definition.correct, definitionVi?.correct);
        const expected = code.map((cell) => {
          const inputs = cell.split("\n")[0]!.split(" = ")[1]!;
          return definition.correct!.map((at) => definition.options![at]!).find((label) => label.startsWith(`(${inputs})`))!.split(" prints ")[1]!;
        });
        assert.equal(new Set(definition.options).size, 4);
        ideas.push({ code, expected });
      } else if (kind === "MATCHING") {
        assert.equal(new Set(definition.pairs?.map(({ right }) => right)).size, definition.pairs?.length);
        assert.deepEqual(definition.pairs?.map(({ left }) => left), definitionVi?.pairs?.map(({ left }) => left));
        ideas.push({ code: definition.pairs!.map(({ left }) => left.replaceAll(", ", "; ") + "\n" + code[0]!), expected: definition.pairs!.map(({ right }) => right) });
      } else if (kind === "SHORT_ANSWER") {
        assert(definitionVi?.accepted?.length);
        ideas.push({ code, expected: ["delta", definition.accepted![0]!] });
      }
    }
  }
  const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
    "import contextlib, io, json, math, sys",
    "for item in json.load(sys.stdin.buffer):",
    "    observed = []",
    "    for cell in item['code']:",
    "        out = io.StringIO()",
    "        with contextlib.redirect_stdout(out):",
    "            exec(cell, {})",
    "        observed.append(float(out.getvalue().strip()))",
    "    expected = item['expected']",
    "    if expected[0] == 'delta':",
    "        observed, expected = [round(observed[1] - observed[0], 4)], expected[1:]",
    "    assert len(observed) == len(expected) and all(math.isclose(a, float(b)) for a, b in zip(observed, expected)), (item, observed)",
  ].join("\n")], { input: JSON.stringify(ideas), encoding: "utf8", timeout: 30000 });
  assert.equal(run.status, 0, run.error?.message ?? run.stderr);
});

test("all 16 localized Masterclass library notebook files execute in a clean kernel", () => {
  const files = Object.entries(scienceLibraryLabs).flatMap(([key, lab]) =>
    ([0, 1] as const).flatMap((l) => [false, true].map((solved) => ({
      file: "apps/web/public" + companionPath(scienceLibraryPlan(key as ScienceLibraryKey), l, solved),
      output: solved ? lab.output : "",
    }))),
  );
  const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
    "import contextlib, io, json, sys",
    "from pathlib import Path",
    "import matplotlib.pyplot as plt",
    "for item in json.load(sys.stdin.buffer):",
    "    notebook = json.loads(Path(item['file']).read_text(encoding='utf-8'))",
    "    names, out = {}, io.StringIO()",
    "    with contextlib.redirect_stdout(out):",
    "        for cell in notebook['cells']:",
    "            if cell['cell_type'] == 'code':",
    "                exec(compile(cell['source'], item['file'], 'exec'), names)",
    "    assert out.getvalue().strip() == item['output'], (item, out.getvalue())",
    "    if 'audit-solution' in item['file']:",
    "        fig = plt.gcf()",
    "        fig.canvas.draw()",
    "        assert len(fig.axes[0].lines[0].get_ydata()) == 2",
    "    plt.close('all')",
  ].join("\n")], { input: JSON.stringify(files), encoding: "utf8", timeout: 30000, env: { ...process.env, MPLBACKEND: "Agg" } });
  assert.equal(run.status, 0, run.error?.message ?? run.stderr);
});

const dbUrl = process.env.SCIENCE_AUDIT_DATABASE_URL;
const json = (value: unknown) => value as Prisma.InputJsonValue;
test("the 163-session release is repeatable and preserves course IDs, quiz rules and code contracts", { skip: !dbUrl }, async () => {
  assert.equal(new URL(dbUrl!).hostname, "127.0.0.1");
  const db = new PrismaClient({ datasourceUrl: dbUrl });
  const rollback = new Error("discard Masterclass audit fixture");
  try {
    await assert.rejects(db.$transaction(async (tx) => {
      const author = await tx.user.findFirstOrThrow({ select: { id: true } });
      await tx.course.create({ data: {
        id: masterclassId, isPublished: true, title: "Python for Data Science Masterclass", authorId: author.id,
        modules: { create: masterclassSections.map(({ id, key }, i) => ({ id, title: key, order: i + 1 })) },
      } });
      const first = masterclassSections[0].id;
      await tx.session.createMany({ data: [
        { id: legacyScienceIds.welcome, moduleId: first, title: "Welcome to the Course", type: "LESSON_TEXT", order: 1, content: "Instructor's saved note", contentVi: "Ghi chú của giảng viên" },
        { id: legacyScienceIds.video, moduleId: first, title: "How Python Works (Video)", type: "LESSON_VIDEO", order: 2, videoUrl: "https://www.youtube.com/embed/xk4_1vDrzzo" },
        { id: legacyScienceIds.hello, moduleId: first, title: "Your First Python Program", type: "EXERCISE_CODING", order: 3, initialCode: legacyScienceHelloStarter, expectedOutput: "Hello World!\n", codingLanguage: "python" },
      ] });
      for (const [i, section] of masterclassSections.entries()) {
        await tx.session.createMany({ data: [
          ...practiceLessons(dataSciencePractice[i]!).map(({ key, ...row }, order) => ({
            ...row, id: `python-data-science-${section.key}-${key}`, order: 4 + order, moduleId: section.id,
          })),
          ...scienceStudios[i]!.flatMap(studioBlock).map(({ key, ...row }, order) => ({
            ...row, id: `${section.id}-study-studios-v1-${key}`, order: 7 + order, moduleId: section.id,
          })),
        ] });
      }
      for (const bank of assessments) await tx.session.create({ data: {
        id: bank.id, moduleId: bank.moduleId, title: bank.id, type: "EXERCISE_QUIZ", order: 90,
        learnExercise: { create: { blueprint: json(bank.blueprint), seconds: 600 } },
        learnBank: { create: { title: "Bank", questions: { createMany: { data: bank.questions.map(({ definition, definitionVi, ...q }) => ({ ...q, definition: json(definition), definitionVi: json(definitionVi) })) } } } },
      } });
      const actual = await provisionScienceManualAudit(tx);
      assert.deepEqual([actual?.sessions, actual?.lessons, actual?.banks], [163, 162, 10]);
      assert(actual!.questions > 300);
      assert.equal(await provisionScienceManualAudit(tx), null);
      const rows = await tx.session.findMany({ where: { module: { courseId: masterclassId } }, include: { learnExercise: true } });
      assert.match(rows.find(({ id }) => id === legacyScienceIds.welcome)!.content!, /Instructor's saved note/);
      for (const { id, initialCode, moduleId, content, contentVi, type, learnExercise, completionCheck } of rows) {
        if (type === "EXERCISE_QUIZ") assert.deepEqual(learnExercise?.blueprint, assessments.find((b) => b.id === id)!.blueprint);
        const check = readCompletionCheck(completionCheck);
        if (check && !id.includes("watch-")) assert(check.explanation && check.explanationVi, id);
        for (const l of [0, 1] as const) {
          const text = withCodingLessonSupport(masterclassId, moduleId, id, initialCode, l ? contentVi : content, l);
          assert(text, id);
          if (type !== "EXERCISE_CODING" && !/-ds-.+-(?:trace|practice)$/.test(id)) continue;
          const blocks = readingBlocks(text);
          const visible = blocks.filter(({ kind }) => kind === "text").map(({ content }) => content).join("\n");
          const hidden = blocks.filter(({ kind }) => kind === "answer").map(({ content }) => content).join("\n");
          assert.match(visible, new RegExp(`-${l ? "vi" : "en"}\\.ipynb`), id);
          assert(!visible.includes("-solution-"), id);
          assert.match(hidden, new RegExp(`-solution-${l ? "vi" : "en"}\\.ipynb`), id);
        }
      }
      throw rollback;
    }, { timeout: 45000 }), (err) => err === rollback);
  } finally {
    await db.$disconnect();
  }
});
