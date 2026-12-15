import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  drawQuestions,
  exactShortAnswer,
  publicQuestions,
  scoreAttempt,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { writtenQuestions } from "../apps/web/sites/learn/lib/gradingRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { taxAssessment } from "../packages/db/prisma/learning-content/taxation-in-vietnam/assessment";
import { scenario } from "../packages/db/prisma/learning-content/taxation-in-vietnam/assessment-cases";
import {
  legacyVatSessions,
  previousTaxCurriculum,
  taxCurriculum,
  taxUnits,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/curriculum";
import {
  taxNote,
  taxReadingGroups,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/sources";
import { vatDepthQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/vat-assessment";
import { taxExamFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/exam-figures";
import { taxExamQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/exam-bank";
import { taxDepthQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/depth-bank";
import { taxDepthFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/depth-figures";
import { customsLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/customs-lab-figures";
import { customsLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/customs-lab-bank";
import { exciseLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/excise-lab-bank";
import { exciseLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/excise-lab-figures";
import { vatLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/vat-lab-bank";
import { vatLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/vat-lab-figures";
import { citLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/cit-lab-bank";
import { citLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/cit-lab-figures";
import { pitLabQuestions } from "../packages/db/prisma/learning-content/taxation-in-vietnam/pit-lab-bank";
import { pitLabFigures } from "../packages/db/prisma/learning-content/taxation-in-vietnam/pit-lab-figures";
import {
  citClinicCurriculum,
  expandedTaxCurriculum,
  customsClinicCurriculum,
  exciseClinicCurriculum,
  exciseClinicCurriculum,
  otherTaxModule,
  pitClinicCurriculum,
  previousDepthCurriculum,
  vatClinicCurriculum,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/expanded-curriculum";
import {
  taxMockMinutes,
  taxMockModuleId,
  taxMockQuestions,
  taxMockSession,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/mock-final";
import { assessmentPlacement } from "../apps/web/sites/learn/lib/assessmentStructure";
import { buildTaxationCourse } from "./provision-taxation-in-vietnam";
import { taxAuditAdditions } from "./provision-taxation-manual-audit";

test("manual review adds nine bilingual opening checks, a separate workshop and scoped assessment links", () => {
  const additions = taxAuditAdditions();
  assert.equal(additions.size, 20);
  const opening = [...additions].filter(([id]) => id.endsWith("-overview"));
  assert.equal(opening.length, 9);
  for (const [id, { after }] of opening) {
    for (const body of after) assert.equal(readingBlocks(body).filter(({ kind }) => kind === "answer").length, 1, id);
  }
  for (const lang of [0, 1] as const) {
    const workshop = additions.get("taxation-in-vietnam-other-taxes-practice")!.after[lang];
    const blocks = readingBlocks(workshop);
    assert.match(blocks[0]!.content, /\| .* \| .* \| .* \|/);
    assert.match(blocks[1]!.content, lang ? /260\.000 đồng/ : /260,000 VND/);
    assert.ok(workshop.includes(taxNote("other-taxes", lang)));
    const links = (id: string) => [...additions.get(id)!.after[lang].matchAll(/\/sessions\/([a-z-]+-practice)\)/g)].map((match) => match[1]);
    const practiceIds = taxUnits.map(({ key }) => `taxation-in-vietnam-${key}-practice`);
    assert.deepEqual(links("taxation-in-vietnam-midterm"), practiceIds.slice(0, 6));
    assert.deepEqual(links("taxation-in-vietnam-final"), practiceIds);
    for (const { key } of taxUnits) assert.deepEqual(links(`taxation-in-vietnam-${key}-review`), [`taxation-in-vietnam-${key}-practice`]);
  }
});

test("five optional calculation workshops have two worked examples and three independent bilingual solutions", () => {
  const checks: Record<string, readonly string[]> = {
    customs: ["65.52", "34.8", "39.6"],
    excise: ["23.4", "27.3", "36"],
    vat: ["15.5", "15", "295"],
    cit: ["9.97", "10", "7.2"],
    pit: ["11.24", "1.3", "12.25"],
  };
  const seen: string[] = [];
  for (const [i, module] of expandedTaxCurriculum.entries()) {
    const prior = pitClinicCurriculum[i]!;
    const old = new Set(prior.sessions.map(({ id }) => id));
    const added = module.sessions.filter(({ id }) => !old.has(id));
    const key = module.id.split("-").at(-1)!;
    if (!checks[key]) {
      assert.deepEqual(module, prior);
      continue;
    }
    seen.push(key);
    assert.equal(added.length, 1);
    const [lesson] = added;
    assert.equal(lesson!.type, "LESSON_EXPLORATION");
    assert.equal(module.sessions.at(-2)?.id, lesson!.id);
    assert.deepEqual(
      module.sessions.filter(({ id }) => old.has(id)).slice(1),
      prior.sessions.slice(1),
    );
    for (const [lang, body] of [lesson!.content, lesson!.contentVi].entries()) {
      assert.ok(
        module.sessions[0]![lang ? "contentVi" : "content"].includes(
          lang ? lesson!.titleVi : lesson!.title,
        ),
      );
      const blocks = readingBlocks(body);
      const solutions = blocks.filter(({ kind }) => kind === "answer");
      assert.equal(solutions.length, 3);
      assert.match(blocks[0]!.content, /\*\*A\./);
      assert.match(blocks[0]!.content, /\*\*B\./);
      assert.ok(blocks[0]!.content.includes("https://"));
      for (const [j, expected] of checks[key]!.entries()) {
        const result = lang ? expected.replace(".", ",") : expected;
        assert.ok(
          solutions[j]!.content.includes(result),
          `${key} / ${lang} / ${j}: ${result}`,
        );
      }
    }
  }
  assert.deepEqual(seen, Object.keys(checks));
  assert.deepEqual(
    assessmentPlacement(expandedTaxCurriculum),
    assessmentPlacement(pitClinicCurriculum),
  );
});

test("PIT clinic adds six paired lessons and leaves required assessment placement unchanged", () => {
  const pit = (modules: typeof expandedTaxCurriculum) =>
    modules.find(({ id }) => id === "taxation-in-vietnam-pit")!.sessions;
  const before = pit(citClinicCurriculum);
  const after = pit(pitClinicCurriculum);
  const originalIds = new Set(before.map(({ id }) => id));
  const added = after.filter(({ id }) => !originalIds.has(id));
  assert.equal(added.length, 6);
  assert.deepEqual(
    after.filter(({ id }) => originalIds.has(id)).map(({ id }) => id),
    [...originalIds],
  );
  assert.equal(
    after.at(-2)?.id,
    "taxation-in-vietnam-pit-pit-multisource-capstone",
  );
  assert.deepEqual(
    assessmentPlacement(expandedTaxCurriculum),
    assessmentPlacement(citClinicCurriculum),
  );
  for (const [key, figure] of Object.entries(pitLabFigures)) {
    const item = added.find(({ id }) => figure.target.id === id)!;
    assert.equal(item.type, "LESSON_EXPLORATION");
    for (const [lang, content] of [item.content, item.contentVi].entries()) {
      const concept = content.indexOf(lang ? "## Khái niệm" : "## Concept");
      assert.ok(
        concept >= 0 &&
          content.indexOf(lang ? "## Ví dụ" : "## Worked example") > concept,
      );
      assert.ok(content.includes(`::reading-figure ${key}`));
      assert.ok(content.includes("vanban.chinhphu.vn"));
      assert.equal(
        readingBlocks(content).filter(({ kind }) => kind === "answer").length,
        1,
      );
      assert.ok(
        after[0]![lang ? "contentVi" : "content"].includes(
          lang ? item.titleVi : item.title,
        ),
      );
    }
  }
  for (const [suffix, checks] of [
    ["residency-tax-period", ["200", "45"]],
    ["payroll-deduction-ledger", ["365.4", "31.08", "13.92"]],
    ["withholding-and-filing", ["38", "52.4", "11.2"]],
    ["investment-and-property", ["0.25", "59.05", "3.05"]],
    ["business-and-rental", ["14.35", "70.5"]],
    [
      "multisource-capstone",
      ["486.2", "55.24", "8.75", "68.13", "52.14", "15.99"],
    ],
  ] as const) {
    const item = added.find(({ id }) => id.endsWith(suffix))!;
    for (const [lang, content] of [item.content, item.contentVi].entries()) {
      const answer = readingBlocks(content).find(
        ({ kind }) => kind === "answer",
      )!.content;
      for (const amount of checks)
        assert.ok(answer.includes(lang ? amount.replace(".", ",") : amount));
    }
  }
});

test("PIT review and exam pools draw bilingual variants with consistent keys", () => {
  const ids = new Set<string>();
  for (const [i, kind] of (
    ["SECTION_REVIEW", "MIDTERM", "FINAL"] as const
  ).entries()) {
    const sessionId = `taxation-in-vietnam-${["pit-review", "midterm", "final"][i]}`;
    const added = pitLabQuestions(sessionId, ["pit"]);
    const { blueprint, questions } = taxAssessment(sessionId, ["pit"], kind);
    assert.equal(added.length, 10);
    for (const row of added) {
      assert.ok(row.promptVi && !ids.has(row.id));
      ids.add(row.id);
      assert.equal(questions.filter(({ id }) => id === row.id).length, 1);
      assert.ok(
        blueprint.some(
          ({ poolKey, kind, difficulty }) =>
            poolKey === row.poolKey &&
            kind === row.kind &&
            difficulty === row.difficulty,
        ),
      );
      assert.deepEqual(row.definitionVi?.correct, row.definition.correct);
      assert.deepEqual(row.definitionVi?.accepted, row.definition.accepted);
    }
    const numbers = added.filter(({ kind }) => kind === "SHORT_ANSWER");
    assert.deepEqual(
      numbers.map(({ definition }) => definition.accepted![0]),
      [
        ["6.2", "10.5", "50", "40"],
        ["10.2", "14", "55", "48"],
        ["14.2", "17.5", "0", "56"],
      ][i],
    );
    assert.ok(
      numbers[0]!.definition.accepted!.some((answer) => answer.endsWith(",20")),
    );
  }
  assert.deepEqual(
    pitLabQuestions("taxation-in-vietnam-cit-review", ["cit"]),
    [],
  );
});

test("CIT adds six optional bilingual lessons with figures, citations and checked solutions", () => {
  const cit = (modules: typeof expandedTaxCurriculum) =>
    modules.find(({ id }) => id === "taxation-in-vietnam-cit")!.sessions;
  const before = cit(vatClinicCurriculum);
  const after = cit(citClinicCurriculum);
  const originalIds = new Set(before.map(({ id }) => id));
  const added = after.filter(({ id }) => !originalIds.has(id));
  assert.equal(added.length, 6);
  assert.deepEqual(
    after.filter(({ id }) => originalIds.has(id)).map(({ id }) => id),
    [...originalIds],
  );
  assert.equal(
    after.at(-2)?.id,
    "taxation-in-vietnam-cit-cit-finalization-case",
  );
  assert.deepEqual(
    assessmentPlacement(expandedTaxCurriculum),
    assessmentPlacement(vatClinicCurriculum),
  );
  for (const [key, figure] of Object.entries(citLabFigures)) {
    const item = added.find(({ id }) => figure.target.id === id)!;
    assert.equal(item.type, "LESSON_EXPLORATION");
    for (const [lang, content] of [item.content, item.contentVi].entries()) {
      const concept = content.indexOf(lang ? "## Khái niệm" : "## Concept");
      assert.ok(
        concept >= 0 &&
          content.indexOf(lang ? "## Ví dụ" : "## Worked example") > concept,
      );
      assert.ok(content.includes(`::reading-figure ${key}`));
      assert.ok(content.includes("vanban.chinhphu.vn"));
      assert.equal(
        readingBlocks(content).filter(({ kind }) => kind === "answer").length,
        1,
      );
      assert.ok(
        after[0]![lang ? "contentVi" : "content"].includes(
          lang ? item.titleVi : item.title,
        ),
      );
    }
  }
  for (const [suffix, checks] of [
    ["expenses-evidence-and-limits", ["483", "96.6"]],
    ["rates-and-revenue-tests", ["85.4", "15.4", "52"]],
    [
      "investment-incentive-timeline",
      ["2026–2040", "2029–2032", "2033–2041", "130"],
    ],
    ["loss-vintage-ledger", ["215", "140", "75", "40 / 8"]],
    ["finalization-case", ["829", "709", "14.371", "50.53"]],
  ] as const) {
    const item = added.find(({ id }) => id.endsWith(suffix))!;
    for (const [lang, content] of [item.content, item.contentVi].entries()) {
      const answer = readingBlocks(content).find(
        ({ kind }) => kind === "answer",
      )!.content;
      for (const amount of checks)
        assert.ok(answer.includes(lang ? amount.replace(".", ",") : amount));
    }
  }
});

test("CIT applied scenarios are usable in the review, midterm and final", () => {
  const ids = new Set<string>();
  for (const [i, kind] of (
    ["SECTION_REVIEW", "MIDTERM", "FINAL"] as const
  ).entries()) {
    const sessionId = `taxation-in-vietnam-${["cit-review", "midterm", "final"][i]}`;
    const added = citLabQuestions(sessionId, ["cit"]);
    const { blueprint, questions } = taxAssessment(sessionId, ["cit"], kind);
    assert.equal(added.length, 10);
    for (const row of added) {
      assert.ok(row.promptVi && !ids.has(row.id));
      ids.add(row.id);
      assert.equal(questions.filter(({ id }) => id === row.id).length, 1);
      assert.ok(
        blueprint.some(
          ({ poolKey, kind, difficulty }) =>
            poolKey === row.poolKey &&
            kind === row.kind &&
            difficulty === row.difficulty,
        ),
      );
      assert.deepEqual(row.definitionVi?.correct, row.definition.correct);
      assert.deepEqual(row.definitionVi?.accepted, row.definition.accepted);
    }
    const numbers = added.filter(({ kind }) => kind === "SHORT_ANSWER");
    assert.deepEqual(
      numbers.map(({ definition }) => definition.accepted![0]),
      [
        ["422", "17.6", "65", "91"],
        ["462", "45", "75", "101.5"],
        ["502", "21.4", "85", "112"],
      ][i],
    );
    assert.ok(
      numbers[0]!.definition.accepted!.includes(
        `${numbers[0]!.definition.accepted![0]},00`,
      ),
    );
  }
  assert.deepEqual(
    citLabQuestions("taxation-in-vietnam-vat-review", ["vat"]),
    [],
  );
});

test("VAT adds six illustrated bilingual lessons without moving required checkpoints", () => {
  const vat = (modules: typeof expandedTaxCurriculum) =>
    modules.find(({ id }) => id === "taxation-in-vietnam-vat")!.sessions;
  const before = vat(exciseClinicCurriculum);
  const after = vat(vatClinicCurriculum);
  const originalIds = new Set(before.map(({ id }) => id));
  const added = after.filter(({ id }) => !originalIds.has(id));
  assert.equal(added.length, 6);
  assert.deepEqual(
    after.filter(({ id }) => originalIds.has(id)).map(({ id }) => id),
    [...originalIds],
  );
  assert.equal(
    after.at(-2)?.id,
    "taxation-in-vietnam-vat-vat-return-reconciliation",
  );
  assert.deepEqual(
    assessmentPlacement(expandedTaxCurriculum),
    assessmentPlacement(exciseClinicCurriculum),
  );
  for (const [key, figure] of Object.entries(vatLabFigures)) {
    const item = added.find(({ id }) => id === figure.target.id)!;
    assert.equal(item.type, "LESSON_EXPLORATION");
    for (const [lang, content] of [item.content, item.contentVi].entries()) {
      const concept = content.indexOf(lang ? "## Khái niệm" : "## Concept");
      assert.ok(
        concept >= 0 &&
          content.indexOf(lang ? "## Ví dụ" : "## Worked example") > concept,
      );
      assert.ok(content.includes(`::reading-figure ${key}`));
      assert.ok(content.includes("vanban.chinhphu.vn"));
      assert.equal(
        readingBlocks(content).filter(({ kind }) => kind === "answer").length,
        1,
      );
      assert.ok(
        after[0]![lang ? "contentVi" : "content"].includes(
          lang ? item.titleVi : item.title,
        ),
      );
    }
  }
  for (const [suffix, checks] of [
    ["export-refund-ledger", ["450", "410", "300", "110"]],
    ["input-deduction-ledger", ["60%", "45"]],
    ["return-reconciliation", ["138", "170", "125"]],
  ] as const) {
    const item = added.find(({ id }) => id.endsWith(suffix))!;
    for (const content of [item.content, item.contentVi]) {
      const answer = readingBlocks(content).find(
        ({ kind }) => kind === "answer",
      )!.content;
      for (const amount of checks) assert.ok(answer.includes(amount));
    }
  }
});

test("VAT review, midterm and final can draw every new VAT scenario type", () => {
  const ids = new Set<string>();
  for (const [i, kind] of (
    ["SECTION_REVIEW", "MIDTERM", "FINAL"] as const
  ).entries()) {
    const id = `taxation-in-vietnam-${["vat-review", "midterm", "final"][i]}`;
    const items = vatLabQuestions(id, ["vat"]);
    const { blueprint, questions } = taxAssessment(id, ["vat"], kind);
    assert.equal(items.length, 10);
    for (const row of items) {
      assert.ok(row.promptVi && !ids.has(row.id));
      ids.add(row.id);
      assert.equal(questions.filter((q) => q.id === row.id).length, 1);
      assert.ok(
        blueprint.some(
          (rule) =>
            rule.kind === row.kind && rule.difficulty === row.difficulty,
        ),
      );
      assert.deepEqual(row.definitionVi?.correct, row.definition.correct);
      assert.deepEqual(row.definitionVi?.accepted, row.definition.accepted);
    }
    assert.deepEqual(
      items
        .filter(({ kind }) => kind === "SHORT_ANSWER")
        .map(({ definition }) => definition.accepted![0]),
      [
        ["27", "3", "260", "300"],
        ["29", "4.5", "0", "310"],
        ["31", "6", "300", "320"],
      ][i],
    );
  }
  assert.deepEqual(
    vatLabQuestions("taxation-in-vietnam-customs-review", ["customs"]),
    [],
  );
});

test("excise clinic adds six bilingual sessions and preserves required assessment placement", () => {
  const before = customsClinicCurriculum[2]!.sessions;
  const after = exciseClinicCurriculum[2]!.sessions;
  const old = new Set(before.map(({ id }) => id));
  const added = after.filter(({ id }) => !old.has(id));
  assert.equal(added.length, 6);
  assert.deepEqual(
    after.filter(({ id }) => old.has(id)).map(({ id }) => id),
    [...old],
  );
  assert.equal(
    after.at(-2)?.id,
    "taxation-in-vietnam-excise-sct-reconciliation-capstone",
  );
  assert.deepEqual(
    assessmentPlacement(expandedTaxCurriculum),
    assessmentPlacement(customsClinicCurriculum),
  );
  for (const item of added) {
    assert.equal(item.type, "LESSON_EXPLORATION");
    for (const [lang, body] of [item.content, item.contentVi].entries()) {
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        1,
      );
      const concept = body.indexOf(lang ? "## Khái niệm" : "## Concept");
      assert.ok(
        concept >= 0 &&
          body.indexOf(lang ? "## Ví dụ" : "## Worked example") > concept,
      );
      assert.ok(
        after[0]![lang ? "contentVi" : "content"].includes(
          lang ? item.titleVi : item.title,
        ),
      );
    }
  }
  for (const [key, figure] of Object.entries(exciseLabFigures)) {
    const item = added.find(({ id }) => id === figure.target.id);
    assert.ok(item?.content.includes(`::reading-figure ${key}`));
    assert.ok(item?.contentVi.includes(`::reading-figure ${key}`));
  }
  for (const [lang, content] of [
    added.at(-1)!.content,
    added.at(-1)!.contentVi,
  ].entries()) {
    const answer = readingBlocks(content).find(
      ({ kind }) => kind === "answer",
    )!.content;
    for (const expected of ["163.8", "41.58", "98.28", "65.52", "50.1"]) {
      assert.ok(answer.includes(lang ? expected.replace(".", ",") : expected));
    }
  }
  assert.ok(
    after
      .find(({ id }) => id.endsWith("included-tax"))!
      .content.includes("Art. 5(1)(d)"),
  );
});

test("excise review, midterm and final draw bilingual applied questions with checked amounts", () => {
  for (const [i, kind] of (
    ["SECTION_REVIEW", "MIDTERM", "FINAL"] as const
  ).entries()) {
    const suffix = ["excise-review", "midterm", "final"][i];
    const id = `taxation-in-vietnam-${suffix}`;
    const items = exciseLabQuestions(id, ["excise"]);
    const { questions } = taxAssessment(id, ["excise"], kind);
    assert.equal(items.length, 10);
    assert.equal(
      items.filter(({ kind }) => kind === "MULTIPLE_CHOICE").length,
      2,
    );
    assert.ok(
      items.every(
        (item) =>
          item.promptVi &&
          questions.filter(({ id }) => item.id === id).length === 1,
      ),
    );
    assert.deepEqual(
      items
        .filter(({ kind }) => kind === "SHORT_ANSWER")
        .map(({ definition }) => definition.accepted![0]),
      [
        ["149.5", "50", "20"],
        ["182", "62.5", "24"],
        ["214.5", "75", "28"],
      ][i],
    );
    for (const row of items) {
      assert.deepEqual(row.definitionVi?.correct, row.definition.correct);
      assert.deepEqual(row.definitionVi?.accepted, row.definition.accepted);
    }
  }
  assert.deepEqual(
    exciseLabQuestions("taxation-in-vietnam-customs-review", ["customs"]),
    [],
  );
});

test("tax depth adds 20 bilingual sessions before assessment or in the optional module", () => {
  const original = new Set(
    taxCurriculum.flatMap(({ sessions }) => sessions.map(({ id }) => id)),
  );
  const added = previousDepthCurriculum
    .flatMap(({ sessions }) => sessions)
    .filter(({ id }) => !original.has(id));
  assert.equal(added.length, 15);
  assert.equal(otherTaxModule.sessions.length, 5);
  for (const [i, { sessions }] of previousDepthCurriculum.entries()) {
    const ordered = sessions.filter(({ id }) => original.has(id));
    assert.deepEqual(
      ordered.map(({ id }) => id),
      taxCurriculum[i]!.sessions.map(({ id }) => id),
    );
    for (const session of sessions.filter(({ id }) => !original.has(id))) {
      assert.ok(sessions[0]!.content.includes(session.title));
      assert.ok(sessions[0]!.contentVi.includes(session.titleVi));
    }
  }
  for (const session of [...added, ...otherTaxModule.sessions]) {
    assert.equal(session.type, "LESSON_EXPLORATION");
    if (session.id.endsWith("-overview")) continue;
    for (const [locale, content] of [
      session.content,
      session.contentVi,
    ].entries()) {
      assert.equal(
        readingBlocks(content).filter(({ kind }) => kind === "answer").length,
        1,
      );
      if (session.id.endsWith("-practice")) continue;
      const theory = content.indexOf(locale ? "## Khái niệm" : "## Concept");
      const example = content.indexOf(
        locale ? "## Ví dụ" : "## Worked example",
      );
      assert.ok(theory >= 0 && example > theory);
      assert.ok(content.includes("https://"));
    }
  }
  for (const [key, figure] of Object.entries(taxDepthFigures)) {
    const session = added.find(({ id }) => id === figure.target.id);
    assert.ok(session?.content.includes(`::reading-figure ${key}`));
    assert.ok(session?.contentVi.includes(`::reading-figure ${key}`));
  }
  for (const locale of [0, 1] as const) {
    const pdf = readFileSync(
      new URL(
        "../apps/web/public" + taxNote("other-taxes", locale),
        import.meta.url,
      ),
    );
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  }
});

test("customs clinic adds six ordered bilingual lessons without replacing prior lessons", () => {
  const baseline = previousDepthCurriculum[1]!.sessions;
  const revised = customsClinicCurriculum[1]!.sessions;
  const oldIds = new Set(baseline.map(({ id }) => id));
  const added = revised.filter(({ id }) => !oldIds.has(id));
  assert.equal(added.length, 6);
  assert.deepEqual(
    revised.filter(({ id }) => oldIds.has(id)).slice(1),
    baseline.slice(1),
  );
  assert.equal(
    revised.at(-2)?.id,
    "taxation-in-vietnam-customs-customs-declaration-capstone",
  );
  assert.deepEqual(
    assessmentPlacement(expandedTaxCurriculum),
    assessmentPlacement(previousDepthCurriculum),
  );
  for (const session of added) {
    assert.equal(session.type, "LESSON_EXPLORATION");
    for (const [locale, content] of [
      session.content,
      session.contentVi,
    ].entries()) {
      const blocks = readingBlocks(content);
      assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
      assert.ok(
        content.indexOf(locale ? "## Khái niệm" : "## Concept") <
          content.indexOf(locale ? "## Ví dụ" : "## Worked example"),
      );
      assert.ok(
        revised[0]![locale ? "contentVi" : "content"].includes(
          locale ? session.titleVi : session.title,
        ),
      );
    }
  }
  for (const [key, figure] of Object.entries(customsLabFigures)) {
    const session = added.find(({ id }) => id === figure.target.id);
    assert.ok(session?.content.includes(`::reading-figure ${key}`));
    assert.ok(session?.contentVi.includes(`::reading-figure ${key}`));
  }
  const capstone = added.at(-1)!;
  const answer = (body: string) =>
    readingBlocks(body).find(({ kind }) => kind === "answer")!.content;
  for (const value of ["12.4", "7.6", "520"]) {
    assert.ok(answer(capstone.content).includes(value));
    assert.ok(answer(capstone.contentVi).includes(value.replace(".", ",")));
  }
});

test("customs bank expands each graded pool with translated choices and accurate calculation variants", () => {
  for (const [i, kind] of (
    ["SECTION_REVIEW", "MIDTERM", "FINAL"] as const
  ).entries()) {
    const suffix = ["customs-review", "midterm", "final"][i];
    const id = `taxation-in-vietnam-${suffix}`;
    const pool = customsLabQuestions(id, ["customs"]);
    const { questions } = taxAssessment(id, ["customs"], kind);
    assert.equal(pool.length, 10);
    assert.deepEqual(
      new Set(pool.map(({ kind }) => kind)),
      new Set([
        "TRUE_FALSE",
        "SINGLE_CHOICE",
        "MULTIPLE_CHOICE",
        "SHORT_ANSWER",
      ]),
    );
    assert.ok(
      pool.every(
        (row) => questions.filter(({ id }) => id === row.id).length === 1,
      ),
    );
    for (const row of pool)
      assert.deepEqual(row.definition, {
        ...row.definitionVi,
        ...(row.definition.options ? { options: row.definition.options } : {}),
      });
    assert.deepEqual(
      pool
        .filter(({ kind }) => kind === "SHORT_ANSWER")
        .map(({ definition }) => definition.accepted![0]!),
      [
        ["20", "24", "14.4"],
        ["25", "28", "16.8"],
        ["30", "32", "19.2"],
      ][i],
    );
    assert.deepEqual(customsLabQuestions(id, ["vat"]), []);
  }
});

test("the depth update adds translated, distinct questions in each relevant graded scope", () => {
  const keys = taxUnits.map(({ key }) => key);
  for (const [id, scope, kind] of [
    ...keys.slice(0, 6).map((key) => [key, [key], "SECTION_REVIEW"] as const),
    ["midterm", keys.slice(0, 6), "MIDTERM"] as const,
    ["final", keys, "FINAL"] as const,
  ]) {
    const added = taxDepthQuestions(id, scope);
    assert.equal(added.length, kind === "SECTION_REVIEW" ? 2 : 12);
    const all = taxAssessment(id, scope, kind).questions;
    for (const q of added) {
      assert.equal(all.filter(({ id }) => id === q.id).length, 1);
      assert.deepEqual(q.definition.correct, q.definitionVi?.correct);
      assert.equal(new Set(q.definition.options).size, 4);
      assert.equal(new Set(q.definitionVi?.options).size, 4);
    }
  }
});

test("all sections start with a reading map; theory precedes worked examples and practice solutions collapse", () => {
  assert.equal(taxCurriculum.length, 8);
  for (const [i, unit] of taxCurriculum.entries()) {
    assert.deepEqual(
      unit.sessions.map(({ type }) => type),
      ["LESSON_INTRODUCTION", "LESSON_TEXT", "LESSON_TEXT", "LESSON_WORKSHOP"],
    );
    for (const [lang, field] of ["content", "contentVi"].entries()) {
      const locale = lang as 0 | 1;
      const label = field as "content" | "contentVi";
      const note = taxNote(taxUnits[i]!.key, locale);
      assert.ok(unit.sessions[0]![label].includes(note));
      assert.ok(
        taxReadingGroups.some((group) =>
          group.items.some(
            (item) => "pdf" in item && item.pdf[locale] === note,
          ),
        ),
      );
      const pdf = readFileSync(
        new URL("../apps/web/public" + note, import.meta.url),
      );
      assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
      for (const session of unit.sessions.slice(1)) {
        const blocks = readingBlocks(session[label]);
        assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
        assert.ok(blocks.at(-1)!.content.includes("https://"));
        if (session.type !== "LESSON_TEXT") continue;
        const core = blocks
          .slice(
            0,
            blocks.findIndex(({ kind }) => kind === "answer"),
          )
          .filter(({ kind }) => kind === "text")
          .map(({ content }) => content)
          .join("\n");
        const concept = core.indexOf(locale ? "## Khái niệm" : "## Concept");
        const worked = core.indexOf(locale ? "## Ví dụ" : "## Worked example");
        assert.ok(concept >= 0 && worked > concept);
      }
    }
  }
});

test("each review and exam draws ten non-repeating translated forms without sending answer keys", () => {
  const keys = taxUnits.map(({ key }) => key);
  const assessments = [
    ...keys.map((key) => [key, [key], "SECTION_REVIEW", 8] as const),
    ["midterm", keys.slice(0, 6), "MIDTERM", 21] as const,
    ["final", keys, "FINAL", 28] as const,
  ];
  for (const [id, scope, kind, count] of assessments) {
    const { blueprint, questions } = taxAssessment(id, scope, kind);
    assert.equal(new Set(questions.map(({ id }) => id)).size, questions.length);
    const used = new Set<string>();
    assert.ok(
      questions.every(
        (item) =>
          item.definitionVi?.correct?.join() ===
          item.definition.correct?.join(),
      ),
    );
    for (let attempt = 0; attempt < 10; attempt++) {
      const drawn = drawQuestions(blueprint, questions, used, (items) => items);
      assert.equal(drawn.length, count);
      for (const kind of [
        "TRUE_FALSE",
        "SINGLE_CHOICE",
        "MULTIPLE_CHOICE",
        "SHORT_ANSWER",
      ] as const) {
        assert.ok(drawn.some((q) => q.kind === kind));
      }
      const visible = publicQuestions(drawn);
      for (const [i, q] of drawn.entries()) {
        assert.ok(!used.has(q.id));
        used.add(q.id);
        assert.ok(q.vi?.prompt && q.vi.options.length === q.options.length);
        assert.ok(!("definition" in visible[i]!));
      }
    }
  }
});

test("remastered exam practice preserves lesson keys, resolves every original figure and has the same arithmetic in both languages", () => {
  const ids = (units: typeof taxCurriculum) =>
    units.flatMap(({ sessions }) => sessions.map(({ id }) => id));
  assert.deepEqual(ids(taxCurriculum), ids(previousTaxCurriculum));
  for (const [key, figure] of Object.entries(taxExamFigures)) {
    assert.ok("id" in figure.target);
    const row = taxCurriculum
      .flatMap(({ sessions }) => sessions)
      .find(({ id }) => id === figure.target.id)!;
    for (const lang of ["content", "contentVi"] as const) {
      assert.ok(
        readingBlocks(row[lang]).some(
          ({ kind, content }) =>
            kind === "directive" && content === `::reading-figure ${key}`,
        ),
      );
    }
  }
  const practice = (key: string) =>
    taxCurriculum.find(({ id }) => id.endsWith(key))!.sessions[3]!;
  assert.match(practice("pit").content, /324\.96.*350\.46/);
  assert.match(practice("pit").contentVi, /324,96.*350,46/);
  assert.match(practice("reconciliation").content, /77\.956.*17\.956/);
  assert.match(practice("reconciliation").contentVi, /77,956.*17,956/);
});

test("calculation and short-text responses accept localized forms and score deterministically", () => {
  const keys = taxUnits.map(({ key }) => key);
  const questions = taxExamQuestions("test-calculation", keys);
  for (const key of keys)
    for (const kind of ["SHORT_ANSWER", "MULTIPLE_CHOICE"]) {
      const rows = questions.filter(
        (q) => q.poolKey?.endsWith(key) && q.kind === kind,
      );
      assert.equal(rows.length, 12);
      assert.equal(new Set(rows.map((q) => q.prompt)).size, 12);
      assert.ok(
        rows.every((q) =>
          q.definition.options
            ? new Set(q.definition.options).size === 4
            : q.definition.accepted!.length > 0,
        ),
      );
    }
  const vat = questions.find(
    (q) => q.kind === "SHORT_ANSWER" && q.poolKey?.endsWith("-vat"),
  )!;
  const [drawn] = drawQuestions(
    [
      {
        kind: vat.kind,
        difficulty: vat.difficulty,
        poolKey: vat.poolKey,
        count: 1,
        points: 5,
      },
    ],
    [vat],
    new Set(),
    (items) => items,
  );
  assert.ok(exactShortAnswer(drawn!, "9.2"));
  assert.ok(exactShortAnswer(drawn!, "9,20"));
  assert.equal(scoreAttempt([drawn!], { [vat.id]: "9,20" }), 10);
  assert.equal(scoreAttempt([drawn!], { [vat.id]: "99" }), 0);
  assert.equal(writtenQuestions([drawn!], { [vat.id]: "99" }).length, 0);
  assert.equal(
    writtenQuestions([{ ...drawn!, definition: { accepted: ["9.2"] } }], {
      [vat.id]: "99",
    }).length,
    1,
  );
});

test("known scenario results check statutory bases, relief, payroll and outstanding amounts", () => {
  assert.deepEqual(scenario.customs!(0).medium[1], [
    "10.5 million VND",
    "10,5 triệu đồng",
  ]);
  assert.deepEqual(scenario.excise!(0).hard[1], ["21 / 9.1", "21 / 9,1"]);
  assert.deepEqual(scenario.vat!(0).hard[1], ["16 / 15.4", "16 / 15,4"]);
  assert.deepEqual(scenario.cit!(0).hard[1], [
    "49.135 million VND",
    "49,135 triệu đồng",
  ]);
  assert.deepEqual(scenario.pit!(0).hard[1], [
    "1.33 million VND",
    "1,33 triệu đồng",
  ]);
  assert.deepEqual(scenario.administration!(0).hard[1], [
    "0.1725 million VND",
    "0,1725 triệu đồng",
  ]);
  assert.deepEqual(scenario.reconciliation!(0).hard[1], ["47 / 10", "47 / 10"]);
});

test("the VAT revision preserves IDs and connects each decision to a precise reference and bilingual solution", () => {
  const vat = taxCurriculum.find(({ id }) => id === "taxation-in-vietnam-vat")!;
  assert.deepEqual(
    vat.sessions.map(({ id }) => id),
    legacyVatSessions.map(({ id }) => id),
  );
  const [, rates, input, workshop] = vat.sessions;
  assert.match(rates!.content, /Annex I, code 241006/);
  assert.match(rates!.contentVi, /các mục b\.1 và b\.2/);
  assert.match(input!.content, /Art\. 26\(2\)\(g\)/);
  assert.match(input!.contentVi, /khoản 2 Điều 23/);
  for (const [text, figure] of [
    [workshop!.content, "10.08"],
    [workshop!.contentVi, "10,08"],
  ]) {
    assert.ok(
      readingBlocks(text)
        .find(({ kind }) => kind === "answer")
        ?.content.includes(figure),
    );
  }
});

test("the VAT bank covers invoice correction, advances, allocation and deferred payment in every applicable assessment", () => {
  for (const [suffix, kind] of [
    ["vat-review", "SECTION_REVIEW"],
    ["midterm", "MIDTERM"],
    ["final", "FINAL"],
  ] as const) {
    const id = `taxation-in-vietnam-${suffix}`;
    const questions = vatDepthQuestions(id);
    const { questions: bank } = taxAssessment(id, ["vat"], kind);
    assert.equal(new Set(bank.map(({ id }) => id)).size, bank.length);
    assert.equal(questions.length, 22);
    for (const row of questions) {
      assert.ok(bank.some(({ id }) => id === row.id));
      assert.ok(row.promptVi);
      assert.deepEqual(row.definition.correct, row.definitionVi?.correct);
      for (const variant of [row.definition, row.definitionVi!]) {
        assert.equal(new Set(variant.options).size, variant.options!.length);
        assert.equal(variant.correct?.length, 1);
        assert.ok(variant.options![variant.correct![0]!]);
      }
    }
    const correct = (prompt: RegExp) => {
      const row = questions.find((row) => prompt.test(row.prompt))!;
      return row.definition.options![row.definition.correct![0]!]!;
    };
    assert.match(correct(/coded December/), /adjustment or replacement/);
    assert.match(correct(/usual percentage|standard percentage/), /0\.8%/);
    assert.equal(correct(/pre-tax fee of 24 /), "0.40 / 1.52");
    assert.equal(correct(/80 million VND taxable rental/), "3.20");
    assert.match(correct(/due in December/), /reduce in December/);
  }
});

test("release prepares eight reviews, the midterm after PIT and the final after the integrated workshop", () => {
  const modules = buildTaxationCourse();
  const assessments = modules.flatMap((mod) => {
    assert.ok(Array.isArray(mod.sessions?.create));
    return mod.sessions.create
      .filter((session) => session.assessmentKind)
      .map((session) => [mod.id, session.assessmentKind]);
  });
  assert.equal(assessments.filter(([, k]) => k === "SECTION_REVIEW").length, 8);
  assert.deepEqual(
    assessments.filter(([, k]) => k !== "SECTION_REVIEW"),
    [
      ["taxation-in-vietnam-pit", "MIDTERM"],
      ["taxation-in-vietnam-reconciliation", "FINAL"],
    ],
  );
});

test("the mock is optional and preserves the assessed course placement", () => {
  const built = buildTaxationCourse();
  const mock = built.at(-1)!;
  assert.equal(mock.id, taxMockModuleId);
  assert.deepEqual(mock.sessions?.create, [taxMockSession]);
  const placements = built.map(({ id, sessions }) => ({
    id,
    sessions: sessions?.create as {
      id: string;
      type: (typeof taxMockSession)["type"];
    }[],
  }));
  assert.deepEqual(
    assessmentPlacement(placements),
    assessmentPlacement(placements.slice(0, -1)),
  );
  assert.equal(
    taxMockQuestions.reduce((sum, item) => sum + item.minutes, 0),
    taxMockMinutes,
  );
  assert.equal(
    taxMockQuestions.reduce((sum, item) => sum + item.points, 0),
    10,
  );
});

test("the mock has three separate, hidden bilingual solutions with rubrics matching the paper", () => {
  for (const [lang, content] of [
    taxMockSession.content,
    taxMockSession.contentVi,
  ].entries()) {
    const blocks = readingBlocks(content);
    assert.deepEqual(
      blocks.map(({ kind }) => kind),
      ["text", "directive", "text", "answer", "answer", "answer"],
    );
    assert.equal(blocks[1]?.content, "::tax-mock-workspace");
    const prompts = blocks[2]!.content;
    const answers = blocks.slice(3);
    for (const [i, item] of taxMockQuestions.entries()) {
      assert.ok(prompts.includes(item.title[lang as 0 | 1]));
      const body = answers[i]!.content;
      assert.ok(body.includes(lang ? "### Thang điểm" : "### Marking rubric"));
      assert.ok(
        body.includes(
          lang ? `| Tổng | ${item.points} |` : `| Total | ${item.points} |`,
        ),
      );
    }
    assert.ok(!prompts.includes(lang ? "301,88" : "301.88"));
    assert.ok(!prompts.includes(lang ? "27,385" : "27.385"));
  }
});

test("the mock solution reconciles boundary taxes, net VAT, income and final payments", () => {
  const importValue = ((12000 + 800 + 200) * 25000) / 1e6;
  const duty = importValue * 0.08;
  const borderSct = (importValue + duty) * 0.65;
  const borderVat = (importValue + duty + borderSct) * 0.1;
  const turnover = (1500 * 0.605) / 1.1;
  const sctNet = (turnover / 1.65) * 0.65 - borderSct * (1500 / 2000);
  const netVat =
    turnover * 0.1 + 90 * 0.08 + (22 / 1.1) * 0.1 - borderVat - 6.4;
  const wageTax = 246 + (1584 - 48 - 186 - 6.2 * 6 - 1200) * 0.35;
  const totalPit = wageTax + (1240 - 1000) * 0.05 * 0.7 + (64 + 96) * 0.05;
  const citRemaining = (900 + 15 + 600 * (0.22 - 0.2) - 50) * 0.2 - 145;
  const correct = [
    borderVat.toFixed(3),
    sctNet.toFixed(3),
    netVat.toFixed(3),
    totalPit.toFixed(2),
    citRemaining.toFixed(2),
  ];
  for (const number of correct) {
    assert.ok(taxMockSession.content.includes(number));
    assert.ok(taxMockSession.contentVi.includes(number.replace(".", ",")));
  }
});
